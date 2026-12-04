import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const STATUS_PATH = path.join(ROOT_DIR, 'edge-status.json');
const INDEX_PATH = path.join(ROOT_DIR, 'index.html');

const DROPDOWN_START = '<!-- EDGE_DROPDOWN_START -->';
const DROPDOWN_END = '<!-- EDGE_DROPDOWN_END -->';
const MODAL_START = '<!-- EDGE_MODAL_START -->';
const MODAL_END = '<!-- EDGE_MODAL_END -->';

function compareSemver(a, b) {
  const pa = String(a).trim().split('.').map((n) => Number.parseInt(n, 10) || 0);
  const pb = String(b).trim().split('.').map((n) => Number.parseInt(n, 10) || 0);
  const len = Math.max(pa.length, pb.length);
  for (let i = 0; i < len; i += 1) {
    const va = pa[i] ?? 0;
    const vb = pb[i] ?? 0;
    if (va > vb) return 1;
    if (va < vb) return -1;
  }
  return 0;
}

function replaceMarkedSection(html, startMarker, endMarker, replacementBody) {
  const startIdx = html.indexOf(startMarker);
  const endIdx = html.indexOf(endMarker);
  if (startIdx === -1 || endIdx === -1 || endIdx <= startIdx) {
    throw new Error(`Missing or invalid HTML markers: ${startMarker} .. ${endMarker}`);
  }
  const before = html.slice(0, startIdx + startMarker.length);
  const after = html.slice(endIdx);
  return `${before}\n${replacementBody}\n${after}`;
}

function buildUnlockedDropdownHtml(storeUrl, liveVersion) {
  return `                <a
                  id="edge-install-dropdown-item"
                  role="menuitem"
                  class="install-dropdown-item"
                  data-edge-store-link="dropdown"
                  data-store-url="${storeUrl}"
                  href="${storeUrl}"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span class="install-item-icon is-edge" aria-hidden="true">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                      <path d="M20.5 14.5A8.5 8.5 0 1 1 12 3.5c4.2 0 7.7 3 8.4 7-.4-1.5-2.1-2.5-4.4-2.5-2.8 0-5 2-5 4.5 0 1.9 1.4 3.5 3.6 3.5 1.8 0 3.2-.8 5.9-1.5Z" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
                    </svg>
                  </span>
                  <span class="install-item-body">
                    <span class="install-item-title">
                      <span>Edge Add-on</span>
                      <span class="install-item-tag is-official" data-edge-tag>Chính thức · v${liveVersion}</span>
                    </span>
                    <span class="install-item-sub" data-edge-sub>Cài 1 chạm trên Microsoft Edge</span>
                  </span>
                </a>`;
}

function buildUnlockedModalHtml(storeUrl) {
  return `        <a
          id="edge-install-modal-card"
          class="install-option-card"
          data-edge-store-link="modal"
          data-store-url="${storeUrl}"
          href="${storeUrl}"
          target="_blank"
          rel="noopener noreferrer"
        >
          <span class="install-item-icon is-edge" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M20.5 14.5A8.5 8.5 0 1 1 12 3.5c4.2 0 7.7 3 8.4 7-.4-1.5-2.1-2.5-4.4-2.5-2.8 0-5 2-5 4.5 0 1.9 1.4 3.5 3.6 3.5 1.8 0 3.2-.8 5.9-1.5Z" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </span>
          <span class="install-option-body">
            <span class="install-item-title">
              <span>Microsoft Edge Add-on</span>
              <span class="install-item-tag is-official" data-edge-tag>Chính thức · 1 chạm</span>
            </span>
            <span class="install-item-sub" data-edge-sub>Dành cho Microsoft Edge — mở trang Add-on và bấm Nhận / Get.</span>
          </span>
          <span class="install-option-arrow" data-edge-arrow aria-hidden="true">↗</span>
        </a>`;
}

async function fetchEdgeLiveVersion(crxId) {
  const endpoint = `https://microsoftedge.microsoft.com/addons/getproductdetailsbycrxid/${encodeURIComponent(crxId)}`;
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 15000);
  try {
    const resp = await fetch(endpoint, {
      headers: { Accept: 'application/json' },
      signal: ctrl.signal,
    });
    if (!resp.ok) {
      throw new Error(`Edge Store API returned HTTP ${resp.status}`);
    }
    const payload = await resp.json();
    const version = String(payload?.version ?? '').trim();
    if (!/^\d+\.\d+(?:\.\d+)*$/.test(version)) {
      throw new Error(`Invalid version returned by Edge Store API: "${version}"`);
    }
    return version;
  } finally {
    clearTimeout(timer);
  }
}

async function main() {
  const args = process.argv.slice(2);
  const dryRun = args.includes('--dry-run');
  const force = args.includes('--force');
  const mockArg = args.find((a) => a.startsWith('--mock-version='));
  const mockVersion = mockArg ? mockArg.slice('--mock-version='.length).trim() : '';

  const rawStatus = await fs.readFile(STATUS_PATH, 'utf8');
  const status = JSON.parse(rawStatus);

  if (!force && !mockVersion && status.approved === true && compareSemver(status.liveVersion, status.targetVersion) >= 0) {
    console.log(`Already approved (v${status.liveVersion} >= v${status.targetVersion}). Skipping.`);
    return;
  }

  const liveVersion = mockVersion || (await fetchEdgeLiveVersion(status.crxId));
  if (!/^\d+\.\d+(?:\.\d+)*$/.test(liveVersion)) {
    throw new Error(`Invalid liveVersion format: "${liveVersion}"`);
  }

  const nowIso = new Date().toISOString();

  if (compareSemver(liveVersion, status.targetVersion) < 0) {
    console.log(
      `Still pending: Edge Store liveVersion=${liveVersion} < targetVersion=${status.targetVersion}. Keeping button locked (no git changes).`,
    );
    return;
  }

  const html = await fs.readFile(INDEX_PATH, 'utf8');
  let updatedHtml = replaceMarkedSection(
    html,
    DROPDOWN_START,
    DROPDOWN_END,
    buildUnlockedDropdownHtml(status.storeUrl, liveVersion),
  );
  updatedHtml = replaceMarkedSection(
    updatedHtml,
    MODAL_START,
    MODAL_END,
    buildUnlockedModalHtml(status.storeUrl),
  );

  const nextStatus = {
    ...status,
    liveVersion,
    approved: true,
    approvedAt: nowIso,
    checkedAt: nowIso,
  };

  if (dryRun) {
    console.log(
      `DRY-RUN APPROVED: liveVersion=${liveVersion} >= targetVersion=${status.targetVersion}. Markers verified (${updatedHtml.length} chars). No files modified.`,
    );
    return;
  }

  await fs.writeFile(STATUS_PATH, `${JSON.stringify(nextStatus, null, 2)}\n`, 'utf8');
  await fs.writeFile(INDEX_PATH, updatedHtml, 'utf8');
  console.log(`APPROVED! Unlocked Edge Add-on button for v${liveVersion}.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
