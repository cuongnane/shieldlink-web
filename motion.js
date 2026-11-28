(function () {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const landingEl = document.getElementById("view-landing");

  function isLandingVisible() {
    return landingEl && !landingEl.classList.contains("hidden-view");
  }

  /* Smooth Scroller Controller (Lenis-style exponential inertia, zero conflict with CSS scroll-behavior) */
  const smoothScroll = (function createSmoothScroller() {
    let currentY = window.scrollY;
    let targetY = window.scrollY;
    let lastProgrammaticY = window.scrollY;
    let rafId = null;
    let lastTime = 0;
    const listeners = [];

    function maxScrollY() {
      return Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    }

    function notify(y) {
      for (let i = 0; i < listeners.length; i++) {
        listeners[i](y);
      }
    }

    function applyScroll(y) {
      lastProgrammaticY = y;
      window.scrollTo({ top: y, left: 0, behavior: "instant" });
      notify(y);
    }

    function step(now) {
      const dt = lastTime ? Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000)) : 0.016;
      lastTime = now;

      // Time-independent exponential damping (silky Lenis feel at 60Hz, 120Hz, 144Hz+)
      const alpha = 1 - Math.exp(-6.5 * dt);
      const diff = targetY - currentY;

      if (Math.abs(diff) < 0.4) {
        currentY = targetY;
        applyScroll(currentY);
        rafId = null;
        lastTime = 0;
        return;
      }

      currentY += diff * alpha;
      applyScroll(currentY);
      rafId = requestAnimationFrame(step);
    }

    function ensureRunning() {
      if (!rafId) {
        currentY = window.scrollY;
        lastProgrammaticY = currentY;
        lastTime = 0;
        rafId = requestAnimationFrame(step);
      }
    }

    function scrollToY(y, instant = false) {
      const clamped = Math.min(maxScrollY(), Math.max(0, y));
      if (instant || prefersReducedMotion) {
        if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = null;
          lastTime = 0;
        }
        currentY = clamped;
        targetY = clamped;
        applyScroll(clamped);
        return;
      }
      targetY = clamped;
      ensureRunning();
    }

    if (!prefersReducedMotion) {
      window.addEventListener("wheel", (e) => {
        if (!isLandingVisible()) return;
        if (e.ctrlKey || e.metaKey) return;
        if (document.querySelector(".modal-backdrop.open, .sl-lightbox-backdrop.open")) return;
        if (e.target && e.target.closest("input, textarea, select")) return;

        // Normalize deltaY across line-mode mice, pixel mice, and trackpads
        let delta = e.deltaY;
        if (e.deltaMode === 1) delta *= 36;
        else if (e.deltaMode === 2) delta *= window.innerHeight * 0.85;

        if (Math.abs(delta) < 0.01) return;

        e.preventDefault();
        if (!rafId) {
          currentY = window.scrollY;
          targetY = window.scrollY;
          lastProgrammaticY = currentY;
        }
        targetY = Math.min(maxScrollY(), Math.max(0, targetY + delta * 1.08));
        ensureRunning();
      }, { passive: false });
    }

    // Sync cleanly ONLY on genuine external scrolls (scrollbar drag, PageDown/Home, middle-click autoscroll),
    // never canceling RAF on the asynchronous scroll event fired by our own window.scrollTo()
    window.addEventListener("scroll", () => {
      const sy = window.scrollY;
      if (rafId && Math.abs(sy - lastProgrammaticY) <= 4) {
        return;
      }
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
        lastTime = 0;
      }
      currentY = sy;
      targetY = sy;
      lastProgrammaticY = sy;
      notify(sy);
    }, { passive: true });

    // Smoothly glide for anchor links inside landing
    document.querySelectorAll('a.js-landing-anchor[href^="#"]').forEach((link) => {
      link.addEventListener("click", (e) => {
        const href = link.getAttribute("href");
        if (!href || href === "#") return;
        const targetEl = document.querySelector(href);
        if (targetEl && isLandingVisible()) {
          e.preventDefault();
          const top = targetEl.getBoundingClientRect().top + window.scrollY - 74;
          scrollToY(top, false);
        }
      });
    });

    // Reset immediately to top when switching views
    document.querySelectorAll("#nav-btn-try, .js-open-try, .js-scenario-try, .js-go-landing, #nav-btn-landing").forEach((el) => {
      el.addEventListener("click", () => {
        scrollToY(0, true);
      });
    });

    return {
      onScroll(fn) {
        listeners.push(fn);
      },
      scrollToY
    };
  })();

  /* 1. Preloader Curtain */
  function initPreloader() {
    const preloader = document.getElementById("sl-preloader");
    if (!preloader) return;
    const pctEl = document.getElementById("sl-preloader-pct");
    const fillEl = document.getElementById("sl-preloader-fill");
    const statusEl = document.getElementById("sl-preloader-status");

    const steps = [
      "Đang nạp cơ sở dữ liệu 32 thương hiệu...",
      "Đang kích hoạt bộ soi đồng tự Homograph...",
      "Đang chuẩn bị video demo & bộ giải mã VietQR...",
      "Lá chắn ShieldLink đã sẵn sàng"
    ];

    if (prefersReducedMotion) {
      preloader.classList.add("is-done");
      setTimeout(() => preloader.remove(), 200);
      return;
    }

    let pct = 14;
    const timer = setInterval(() => {
      pct = Math.min(100, pct + Math.floor(Math.random() * 18 + 12));
      if (pctEl) pctEl.textContent = pct + "%";
      if (fillEl) fillEl.style.width = pct + "%";
      if (statusEl) {
        const idx = pct < 35 ? 0 : pct < 65 ? 1 : pct < 95 ? 2 : 3;
        statusEl.textContent = steps[idx];
      }
      if (pct >= 100) {
        clearInterval(timer);
        setTimeout(() => {
          preloader.classList.add("is-done");
          setTimeout(() => preloader.remove(), 760);
        }, 140);
      }
    }, 60);
  }

  /* 2. Global Scroll Rail & Circular Back-To-Top Ring */
  function initScrollChrome() {
    const railFill = document.getElementById("sl-scroll-rail-fill");
    const backTop = document.getElementById("sl-back-top");
    const ringProgress = document.getElementById("sl-ring-progress");
    const circumference = 138.23;

    function updateScrollChrome(scrollY) {
      const y = typeof scrollY === "number" ? scrollY : window.scrollY;
      const docHeight = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const ratio = Math.min(1, Math.max(0, y / docHeight));

      if (railFill) railFill.style.height = (ratio * 100).toFixed(2) + "%";
      if (ringProgress) {
        ringProgress.style.strokeDashoffset = (circumference * (1 - ratio)).toFixed(2);
      }
      if (backTop) {
        backTop.classList.toggle("visible", y > 360);
      }
    }

    if (backTop) {
      backTop.addEventListener("click", () => {
        smoothScroll.scrollToY(0, false);
      });
    }

    smoothScroll.onScroll(updateScrollChrome);
    window.addEventListener("resize", () => updateScrollChrome(window.scrollY), { passive: true });
    updateScrollChrome(window.scrollY);
  }

  /* 3. Sticky Scroll-Expanding 60s Brand Film (#phim-gioi-thieu) */
  function initBrandFilmSection() {
    const section = document.getElementById("phim-gioi-thieu");
    const stage = document.getElementById("sl-film-stage");
    const video = document.getElementById("sl-brand-video");
    const btnPlay = document.getElementById("sl-film-play");
    const btnMute = document.getElementById("sl-film-mute");
    const track = document.getElementById("sl-film-track");
    const fill = document.getElementById("sl-film-progress");
    const timeEl = document.getElementById("sl-film-time");
    if (!section || !stage || !video) return;

    let userPaused = false;
    let inView = false;

    function fmt(sec) {
      const s = Math.max(0, Math.floor(sec || 0));
      return String(Math.floor(s / 60)).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0");
    }

    const io = new IntersectionObserver((entries) => {
      inView = Boolean(entries[0] && entries[0].isIntersecting);
      if (inView && !userPaused && isLandingVisible()) {
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    }, { threshold: 0.25 });
    io.observe(stage);

    function syncButtons() {
      if (btnPlay) btnPlay.textContent = video.paused ? "▶ Phát tiếp" : "❚❚ Tạm dừng";
      if (btnMute) btnMute.textContent = video.muted ? "🔇 Bật tiếng" : "🔊 Đang bật tiếng";
    }

    if (btnPlay) {
      btnPlay.addEventListener("click", () => {
        if (video.paused) {
          userPaused = false;
          video.play().catch(() => {});
        } else {
          userPaused = true;
          video.pause();
        }
        syncButtons();
      });
    }

    if (btnMute) {
      btnMute.addEventListener("click", () => {
        video.muted = !video.muted;
        if (video.paused) {
          userPaused = false;
          video.play().catch(() => {});
        }
        syncButtons();
      });
    }

    if (track) {
      track.addEventListener("click", (e) => {
        const r = track.getBoundingClientRect();
        const ratio = Math.min(1, Math.max(0, (e.clientX - r.left) / Math.max(1, r.width)));
        if (video.duration) video.currentTime = ratio * video.duration;
      });
    }

    video.addEventListener("timeupdate", () => {
      const dur = video.duration || 60;
      const pct = Math.min(100, (video.currentTime / dur) * 100);
      if (fill) fill.style.width = pct.toFixed(2) + "%";
      if (timeEl) timeEl.textContent = fmt(video.currentTime) + " / " + fmt(dur);
    });
    video.addEventListener("play", syncButtons);
    video.addEventListener("pause", syncButtons);
    syncButtons();

    function updateFilmScale() {
      if (window.innerWidth <= 980 || prefersReducedMotion) {
        stage.style.transform = "none";
        return;
      }
      const rect = section.getBoundingClientRect();
      const scrollable = Math.max(1, section.offsetHeight - window.innerHeight);
      const prog = Math.min(1, Math.max(0, (-rect.top) / scrollable));
      // Smooth bell expansion: 0.86 -> 1.0 -> 0.96
      const expand = prog < 0.5 ? (prog / 0.5) : (1 - (prog - 0.5) * 0.2);
      const scale = 0.86 + Math.max(0, Math.min(1, expand)) * 0.14;
      stage.style.transform = "scale(" + scale.toFixed(4) + ")";
    }

    smoothScroll.onScroll(updateFilmScale);
    window.addEventListener("resize", updateFilmScale, { passive: true });
    updateFilmScale();
  }

  /* 4. Full-Screen Video Zoom Lightbox (Click "Phóng to" or any short clip) */
  function initVideoLightbox() {
    const backdrop = document.getElementById("sl-video-lightbox");
    const video = document.getElementById("sl-lightbox-video");
    const titleEl = document.getElementById("sl-lightbox-title");
    const closeBtn = document.getElementById("sl-lightbox-close");
    const playBtn = document.getElementById("sl-lightbox-play");
    const range = document.getElementById("sl-lightbox-range");
    const timeEl = document.getElementById("sl-lightbox-time");
    if (!backdrop || !video) return { open() {} };

    let draggingRange = false;

    function syncPlayLabel() {
      if (playBtn) playBtn.textContent = video.paused ? "▶ Phát" : "❚❚ Tạm dừng";
    }

    function syncTime() {
      const dur = video.duration || 0;
      const cur = video.currentTime || 0;
      if (timeEl) timeEl.textContent = cur.toFixed(1) + "s / " + dur.toFixed(1) + "s";
      if (range && dur > 0 && !draggingRange) {
        range.value = String(Math.round((cur / dur) * 1000));
      }
    }

    function close() {
      backdrop.classList.remove("open");
      video.pause();
    }

    function open(src, title, startTime) {
      if (!src) return;
      if (titleEl) titleEl.textContent = title || "Xem phóng to clip tính năng";
      backdrop.classList.add("open");
      const targetStart = Math.max(0, Number(startTime) || 0);
      if (video.getAttribute("src") !== src) {
        video.setAttribute("src", src);
        video.load();
      }
      const applyStart = () => {
        if (video.duration && targetStart < video.duration) {
          video.currentTime = targetStart;
        }
        video.play().catch(() => {});
        syncPlayLabel();
        syncTime();
      };
      if (video.readyState >= 1) {
        applyStart();
      } else {
        video.addEventListener("loadedmetadata", applyStart, { once: true });
      }
    }

    if (closeBtn) closeBtn.addEventListener("click", close);
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) close();
    });
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && backdrop.classList.contains("open")) close();
    });

    if (playBtn) {
      playBtn.addEventListener("click", () => {
        if (video.paused) video.play().catch(() => {});
        else video.pause();
        syncPlayLabel();
      });
    }

    if (range) {
      range.addEventListener("input", () => {
        draggingRange = true;
        video.pause();
        syncPlayLabel();
        if (video.duration) {
          video.currentTime = (Number(range.value) / 1000) * video.duration;
          syncTime();
        }
      });
      range.addEventListener("change", () => {
        draggingRange = false;
      });
    }

    video.addEventListener("timeupdate", syncTime);
    video.addEventListener("play", syncPlayLabel);
    video.addEventListener("pause", syncPlayLabel);

    return { open, close };
  }

  /* 4B. Scroll-Scrubbed Forward/Reverse + Scroll-Zoom Short Feature Clips (Desktop) */
  function initScrollScrubClips(lightbox) {
    const containers = Array.from(document.querySelectorAll("[data-scrub-clip]"));
    if (!containers.length) return;

    const items = containers.map((box) => {
      const video = box.querySelector("video.sl-clip-video");
      const fill = box.querySelector(".sl-scrub-fill");
      const viewport = box.querySelector(".sl-clip-viewport");
      const zoomBtn = box.querySelector(".js-zoom-video");
      const title = box.getAttribute("data-clip-title") || "Clip tính năng ShieldLink";

      if (video) {
        video.pause();
        const openZoom = (e) => {
          if (e) e.stopPropagation();
          lightbox.open(video.getAttribute("src"), title, video.currentTime || 0);
        };
        if (zoomBtn) zoomBtn.addEventListener("click", openZoom);
        if (viewport) viewport.addEventListener("click", openZoom);
      }

      return {
        box,
        video,
        fill,
        inView: false,
        targetProg: 0,
        visualProg: 0
      };
    }).filter((it) => it.video);

    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const it = items.find((x) => x.box === entry.target);
        if (!it) return;
        it.inView = entry.isIntersecting;
        if (window.innerWidth <= 980 || prefersReducedMotion) {
          it.video.loop = true;
          if (it.inView && isLandingVisible()) it.video.play().catch(() => {});
          else it.video.pause();
        } else {
          it.video.pause();
        }
      });
    }, { rootMargin: "120px 0px 120px 0px", threshold: 0.01 });

    items.forEach((it) => io.observe(it.box));

    function updateTargets() {
      if (window.innerWidth <= 980 || prefersReducedMotion) return;
      const vh = window.innerHeight;
      for (const it of items) {
        if (!it.inView) continue;
        const r = it.box.getBoundingClientRect();
        // Progress 0 when box enters near bottom -> 1 when box nears top (reverses smoothly when scrolling up!)
        const raw = (vh * 0.92 - r.top) / (vh * 0.82 + r.height * 0.35);
        it.targetProg = Math.min(1, Math.max(0, raw));
      }
    }

    smoothScroll.onScroll(updateTargets);
    window.addEventListener("resize", updateTargets, { passive: true });
    updateTargets();

    function scrubLoop() {
      requestAnimationFrame(scrubLoop);
      if (window.innerWidth <= 980 || prefersReducedMotion || !isLandingVisible()) return;

      for (const it of items) {
        if (!it.inView) continue;
        it.visualProg += (it.targetProg - it.visualProg) * 0.22;
        const p = Math.min(1, Math.max(0, it.visualProg));

        // Subtle cinema zoom peaking at center of viewport (1.00 -> 1.11 -> 1.00)
        const zoom = 1 + Math.sin(p * Math.PI) * 0.11;
        it.video.style.transform = "scale(" + zoom.toFixed(4) + ")";
        if (it.fill) it.fill.style.width = (p * 100).toFixed(1) + "%";

        if (!it.video.seeking && it.video.readyState >= 2 && it.video.duration > 0) {
          const desired = Math.min(it.video.duration - 0.04, Math.max(0.01, p * it.video.duration));
          if (Math.abs(it.video.currentTime - desired) > 0.025) {
            it.video.currentTime = desired;
          }
        }
      }
    }

    scrubLoop();
  }

  /* 5. Hero Ambient Mesh Canvas */
  function initHeroMeshCanvas() {
    const canvas = document.getElementById("hero-mesh-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let dpr = 1;
    let mouse = { x: 0.5, y: 0.4 };
    let visible = true;
    const nodes = Array.from({ length: 44 }, (_, i) => ({
      x: Math.random(),
      y: Math.random(),
      vx: (Math.random() - 0.5) * 0.00055,
      vy: (Math.random() - 0.5) * 0.00045,
      r: 1.4 + (i % 3) * 0.7,
      pink: i % 3 === 0
    }));

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    const io = new IntersectionObserver((entries) => {
      visible = entries[0] ? entries[0].isIntersecting : true;
    });
    io.observe(canvas);

    window.addEventListener("mousemove", (e) => {
      mouse.x = e.clientX / Math.max(1, window.innerWidth);
      mouse.y = e.clientY / Math.max(1, window.innerHeight);
    }, { passive: true });

    window.addEventListener("resize", resize, { passive: true });
    resize();

    function draw() {
      requestAnimationFrame(draw);
      if (!visible || !isLandingVisible() || w < 10) return;

      ctx.clearRect(0, 0, w, h);

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        if (!prefersReducedMotion) {
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < 0 || n.x > 1) n.vx *= -1;
          if (n.y < 0 || n.y > 1) n.vy *= -1;
        }
        const px = n.x * w + (mouse.x - 0.5) * 26;
        const py = n.y * h + (mouse.y - 0.5) * 18;

        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const mx = m.x * w + (mouse.x - 0.5) * 26;
          const my = m.y * h + (mouse.y - 0.5) * 18;
          const dist = Math.hypot(px - mx, py - my);
          if (dist < 155) {
            ctx.strokeStyle = "rgba(6, 182, 212, " + ((1 - dist / 155) * 0.22).toFixed(3) + ")";
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(px, py);
            ctx.lineTo(mx, my);
            ctx.stroke();
          }
        }

        ctx.fillStyle = n.pink ? "rgba(216, 45, 139, 0.78)" : "rgba(103, 232, 249, 0.72)";
        ctx.beginPath();
        ctx.arc(px, py, n.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    draw();
  }

  /* 6. Sticky 4-Stage 3D Globe & Scroll-Scrubbed Video Narrative (#la-chan-so) */
  function initNarrativeSection(lightbox) {
    const section = document.getElementById("la-chan-so");
    const canvas = document.getElementById("sl-globe-canvas");
    if (!section || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const stages = [
      {
        kicker: "01 / SOI ĐỒNG TỰ DOMAIN X-RAY",
        title: 'Phát hiện <span class="accent">ký tự Cyrillic giả</span> trong tích tắc',
        desc: "Kẻ gian thay chữ 'o' Latin bằng chữ 'о' Cyrillic hoặc ghép 'rn' giả chữ 'm'. ShieldLink soi rõ từng ký tự và chặn ở lớp mạng MV3.",
        hud1Tag: "CẢNH BÁO HOMOGRAPH",
        hud1Tone: "badge-danger",
        hud1Val: "vietcоmbank.com → Ký tự Cyrillic U+043E",
        hud1Sub: "Tô đỏ từng ký tự giả mạo và đưa về trang chính chủ",
        clip: "media/clip-xray.mp4",
        clipLabel: "SCRUB TIẾN/LÙI · DOMAIN X-RAY (16s–28s)",
        zoomTitle: "Tầng 01 • Domain X-Ray soi ký tự Cyrillic giả mạo",
        alertMode: "is-alert",
        colorRGB: "239, 68, 68"
      },
      {
        kicker: "02 / QUÉT MÃ VIETQR & CHỐNG QUISHING",
        title: 'Bóc tách <span class="accent">mã QR dán đè</span> ngay trên màn hình',
        desc: "Kiểm tra số tài khoản, ngân hàng thụ hưởng, chuẩn EMVCo VietQR và phát hiện sớm mã QR chứa đường dẫn lừa đảo trước khi quét.",
        hud1Tag: "QUÉT VIETQR / QUISHING",
        hud1Tone: "badge-cyan",
        hud1Val: "Cảnh báo QR chứa URL rút gọn ẩn",
        hud1Sub: "Phân biệt rõ mã chuyển khoản thật và link giả mạo",
        clip: "media/clip-vietqr.mp4",
        clipLabel: "SCRUB TIẾN/LÙI · QUÉT VIETQR (44.5s–49s)",
        zoomTitle: "Tầng 02 • Keri AI quét mã VietQR & chống Quishing",
        alertMode: "",
        colorRGB: "6, 182, 212"
      },
      {
        kicker: "03 / FORM GUARD KHÓA Ô OTP 2 GIÂY",
        title: 'Ngăn thao tác <span class="accent">nhập OTP theo quán tính</span>',
        desc: "Khi biểu mẫu trên tên miền lạ đòi mật khẩu ngân hàng hay mã OTP, Form Guard lập tức tạm khóa 2 giây để bạn kịp nhận ra bẫy.",
        hud1Tag: "FORM GUARD ĐANG KHÓA",
        hud1Tone: "badge-pink",
        hud1Val: "Tạm khóa ô OTP 2 giây • Chặn gửi đi",
        hud1Sub: "Một cú bấm chặn hoàn toàn trang lừa đảo",
        clip: "media/clip-formguard.mp4",
        clipLabel: "SCRUB TIẾN/LÙI · FORM GUARD (28s–38s)",
        zoomTitle: "Tầng 03 • Form Guard tạm khóa ô nhập OTP 2 giây",
        alertMode: "is-alert",
        colorRGB: "216, 45, 139"
      },
      {
        kicker: "04 / CỤC BỘ 0MS + KERI CLOUD TÙY CHỌN",
        title: 'Bảo vệ tức thì <span class="accent">không cần đăng nhập</span>',
        desc: "Mọi phân tích cơ bản chạy ngay trên trình duyệt 0ms. Khi cần kiểm chứng sâu hơn, bạn chủ động bật Keri Cloud và báo cáo cộng đồng.",
        hud1Tag: "KIẾN TRÚC MINH BẠCH",
        hud1Tone: "badge-safe",
        hud1Val: "Tầng 1 Cục bộ 0ms • Tầng 2 Keri Cloud",
        hud1Sub: "Tôn trọng quyền riêng tư & kiểm soát hoàn toàn bởi bạn",
        clip: "media/clip-trust-arch.mp4",
        clipLabel: "SCRUB TIẾN/LÙI · KIẾN TRÚC 2 TẦNG (49s–56s)",
        zoomTitle: "Tầng 04 • Kiến trúc 0ms cục bộ & Keri Cloud tùy chọn",
        alertMode: "is-safe",
        colorRGB: "16, 185, 129"
      }
    ];

    const kickerEl = document.getElementById("sl-stage-kicker");
    const headingEl = document.getElementById("sl-stage-heading");
    const descEl = document.getElementById("sl-stage-desc");
    const hudCard1 = document.getElementById("sl-hud-card-1");
    const hud1Tag = document.getElementById("sl-hud1-tag");
    const hud1Val = document.getElementById("sl-hud1-val");
    const hud1Sub = document.getElementById("sl-hud1-sub");
    const stageVideoLabel = document.getElementById("sl-stage-video-label");
    const stageVideoLayers = Array.from(document.querySelectorAll(".sl-stage-video-layer"));
    const stageScrubFill = document.getElementById("sl-stage-scrub-fill");
    const stageZoomBtn = document.getElementById("sl-stage-zoom-btn");
    const stageStack = document.getElementById("sl-stage-video-stack");
    const tabEls = Array.from(document.querySelectorAll(".sl-stage-tab"));

    let activeStage = -1;
    let scrollProg = 0;
    let visualProg = 0;
    let w = 0;
    let h = 0;
    let dpr = 1;
    let visible = true;

    const spherePoints = [];
    const N = 160;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < N; i++) {
      const y = 1 - (i / (N - 1)) * 2;
      const radius = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      spherePoints.push({
        x: Math.cos(theta) * radius,
        y,
        z: Math.sin(theta) * radius
      });
    }

    const stars = Array.from({ length: 70 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.7 + Math.random() * 1.4,
      a: 0.25 + Math.random() * 0.5
    }));

    function openActiveStageLightbox(e) {
      if (e) e.stopPropagation();
      const idx = Math.max(0, activeStage);
      const s = stages[idx];
      const layer = stageVideoLayers[idx];
      lightbox.open(s.clip, s.zoomTitle, layer ? layer.currentTime : 0);
    }

    if (stageZoomBtn) stageZoomBtn.addEventListener("click", openActiveStageLightbox);
    if (stageStack) stageStack.addEventListener("click", openActiveStageLightbox);

    function applyStage(idx) {
      if (idx === activeStage) return;
      activeStage = idx;
      const s = stages[idx];
      if (kickerEl) kickerEl.textContent = s.kicker;
      if (headingEl) headingEl.innerHTML = s.title;
      if (descEl) descEl.textContent = s.desc;
      if (hudCard1) hudCard1.className = "sl-hud-float-card " + (s.alertMode || "");
      if (hud1Tag) {
        hud1Tag.textContent = s.hud1Tag;
        hud1Tag.className = "status-badge " + s.hud1Tone;
      }
      if (hud1Val) hud1Val.textContent = s.hud1Val;
      if (hud1Sub) hud1Sub.textContent = s.hud1Sub;
      if (stageVideoLabel) stageVideoLabel.textContent = s.clipLabel;

      stageVideoLayers.forEach((vid, i) => {
        const isCurrent = i === idx;
        vid.classList.toggle("is-active", isCurrent);
        if (window.innerWidth <= 980 || prefersReducedMotion) {
          vid.loop = true;
          if (isCurrent && visible && isLandingVisible()) vid.play().catch(() => {});
          else vid.pause();
        } else {
          vid.pause();
        }
      });
    }

    tabEls.forEach((tab, idx) => {
      tab.addEventListener("click", () => {
        if (window.innerWidth <= 980) {
          applyStage(idx);
          tabEls.forEach((t, i) => t.classList.toggle("active", i === idx));
          return;
        }
        const rect = section.getBoundingClientRect();
        const sectionTop = window.scrollY + rect.top;
        const scrollable = Math.max(1, section.offsetHeight - window.innerHeight);
        const targetTop = sectionTop + (idx / stages.length + 0.12) * scrollable;
        smoothScroll.scrollToY(targetTop, false);
      });
    });

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    const io = new IntersectionObserver((entries) => {
      visible = Boolean(entries[0] && entries[0].isIntersecting);
      if (window.innerWidth <= 980 || prefersReducedMotion) {
        const currentVid = stageVideoLayers[Math.max(0, activeStage)];
        if (currentVid) {
          if (visible && isLandingVisible()) currentVid.play().catch(() => {});
          else currentVid.pause();
        }
      }
    });
    io.observe(section);
    window.addEventListener("resize", resize, { passive: true });
    resize();

    function updateProgressFromScroll() {
      if (window.innerWidth <= 980) {
        if (activeStage < 0) applyStage(0);
        return;
      }
      const rect = section.getBoundingClientRect();
      const scrollable = Math.max(1, section.offsetHeight - window.innerHeight);
      const raw = (-rect.top) / scrollable;
      scrollProg = Math.min(1, Math.max(0, raw));
      const idx = Math.min(stages.length - 1, Math.floor(scrollProg * stages.length));
      applyStage(idx);

      tabEls.forEach((tab, i) => {
        tab.classList.toggle("active", i === idx);
        const fill = tab.querySelector(".sl-stage-tab-fill");
        if (fill) {
          const segStart = i / stages.length;
          const segEnd = (i + 1) / stages.length;
          const segProg = Math.min(1, Math.max(0, (scrollProg - segStart) / (segEnd - segStart)));
          fill.style.width = (segProg * 100).toFixed(1) + "%";
        }
      });
    }

    smoothScroll.onScroll(updateProgressFromScroll);
    updateProgressFromScroll();

    let time = 0;
    function render3D() {
      requestAnimationFrame(render3D);
      if (!visible || !isLandingVisible() || w < 10) return;

      time += prefersReducedMotion ? 0 : 0.011;
      visualProg += (scrollProg - visualProg) * 0.14;

      // Scrub active stage All-Intra video smoothly forward & backward + zoom
      if (window.innerWidth > 980 && !prefersReducedMotion) {
        const idx = Math.min(stages.length - 1, Math.max(0, Math.floor(visualProg * stages.length)));
        const segStart = idx / stages.length;
        const segEnd = (idx + 1) / stages.length;
        const segProg = Math.min(1, Math.max(0, (visualProg - segStart) / (segEnd - segStart)));
        const activeVid = stageVideoLayers[idx];

        if (stageScrubFill) stageScrubFill.style.width = (segProg * 100).toFixed(1) + "%";
        if (activeVid) {
          const zoom = 1 + Math.sin(segProg * Math.PI) * 0.085;
          activeVid.style.transform = "scale(" + zoom.toFixed(4) + ")";
          if (!activeVid.seeking && activeVid.readyState >= 2 && activeVid.duration > 0) {
            const desired = Math.min(activeVid.duration - 0.04, Math.max(0.01, segProg * activeVid.duration));
            if (Math.abs(activeVid.currentTime - desired) > 0.025) {
              activeVid.currentTime = desired;
            }
          }
        }
      }

      const stageColor = stages[Math.max(0, activeStage)].colorRGB;

      ctx.clearRect(0, 0, w, h);

      for (const st of stars) {
        ctx.fillStyle = "rgba(203, 213, 225, " + (st.a * (0.65 + 0.35 * Math.sin(time * 2 + st.x * 10))).toFixed(2) + ")";
        ctx.beginPath();
        ctx.arc(st.x * w, st.y * h, st.r, 0, Math.PI * 2);
        ctx.fill();
      }

      const cx = w > 980 ? w * 0.48 : w * 0.5;
      const cy = h * 0.48;
      const R = Math.min(w, h) * (w > 980 ? 0.28 : 0.24);
      const rotY = time + visualProg * Math.PI * 2.4;
      const tiltX = 0.26 + Math.sin(visualProg * Math.PI) * 0.24;

      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(tiltX);
      const sinX = Math.sin(tiltX);

      const grad = ctx.createRadialGradient(cx, cy, R * 0.1, cx, cy, R * 1.45);
      grad.addColorStop(0, "rgba(" + stageColor + ", 0.22)");
      grad.addColorStop(0.55, "rgba(6, 182, 212, 0.08)");
      grad.addColorStop(1, "rgba(5, 8, 17, 0)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cx, cy, R * 1.45, 0, Math.PI * 2);
      ctx.fill();

      for (let ringIdx = 0; ringIdx < 2; ringIdx++) {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(ringIdx === 0 ? -0.35 + visualProg * 0.4 : 0.48 - visualProg * 0.3);
        ctx.scale(1, 0.34);
        ctx.strokeStyle = ringIdx === 0 ? "rgba(6, 182, 212, 0.45)" : "rgba(" + stageColor + ", 0.42)";
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.arc(0, 0, R * (ringIdx === 0 ? 1.32 : 1.52), 0, Math.PI * 2);
        ctx.stroke();

        const orbAngle = time * (ringIdx === 0 ? 1.5 : -1.1) + ringIdx * 2;
        const ox = Math.cos(orbAngle) * R * (ringIdx === 0 ? 1.32 : 1.52);
        const oy = Math.sin(orbAngle) * R * (ringIdx === 0 ? 1.32 : 1.52);
        ctx.fillStyle = ringIdx === 0 ? "#67e8f9" : "#f9a8d4";
        ctx.beginPath();
        ctx.arc(ox, oy, 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      const projected = [];
      for (let i = 0; i < spherePoints.length; i++) {
        const p = spherePoints[i];
        const x1 = p.x * cosY - p.z * sinY;
        const z1 = p.x * sinY + p.z * cosY;
        const y2 = p.y * cosX - z1 * sinX;
        const z2 = p.y * sinX + z1 * cosX;
        const perspective = 2.6 / (2.6 - z2);
        const sx = cx + x1 * R * perspective;
        const sy = cy + y2 * R * perspective;
        projected.push({ sx, sy, z2, perspective, idx: i });
      }

      ctx.lineWidth = 0.8;
      for (let i = 0; i < projected.length; i++) {
        const a = projected[i];
        if (a.z2 < -0.15) continue;
        for (let j = i + 1; j < projected.length; j++) {
          const b = projected[j];
          if (b.z2 < -0.15) continue;
          const d = Math.hypot(a.sx - b.sx, a.sy - b.sy);
          if (d < R * 0.34) {
            ctx.strokeStyle = "rgba(6, 182, 212, " + ((1 - d / (R * 0.34)) * 0.25).toFixed(2) + ")";
            ctx.beginPath();
            ctx.moveTo(a.sx, a.sy);
            ctx.lineTo(b.sx, b.sy);
            ctx.stroke();
          }
        }
      }

      for (const pt of projected) {
        const depthAlpha = Math.min(1, Math.max(0.15, (pt.z2 + 1) * 0.5));
        const isSpike = pt.idx % 11 === 0 && visualProg > 0.45;
        if (isSpike) {
          const spikeLen = 14 + 18 * Math.sin(time * 2 + pt.idx);
          const dx = pt.sx - cx;
          const dy = pt.sy - cy;
          const mag = Math.max(1, Math.hypot(dx, dy));
          ctx.strokeStyle = "rgba(" + stageColor + ", " + (depthAlpha * 0.85).toFixed(2) + ")";
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(pt.sx, pt.sy);
          ctx.lineTo(pt.sx + (dx / mag) * spikeLen, pt.sy + (dy / mag) * spikeLen);
          ctx.stroke();
        }
        ctx.fillStyle = pt.idx % 7 === 0
          ? "rgba(" + stageColor + ", " + depthAlpha.toFixed(2) + ")"
          : "rgba(103, 232, 249, " + (depthAlpha * 0.85).toFixed(2) + ")";
        ctx.beginPath();
        ctx.arc(pt.sx, pt.sy, 1.8 * pt.perspective, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    render3D();
  }

  /* 7. Browser Frame Interactive Tilt */
  function initBrowserTilt() {
    const frame = document.querySelector(".browser-frame");
    if (!frame || prefersReducedMotion || window.innerWidth <= 980) return;
    frame.addEventListener("mousemove", (e) => {
      const r = frame.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width - 0.5;
      const ny = (e.clientY - r.top) / r.height - 0.5;
      frame.style.transform = "perspective(1100px) rotateX(" + (-ny * 3.5).toFixed(2) + "deg) rotateY(" + (nx * 4.5).toFixed(2) + "deg)";
    });
    frame.addEventListener("mouseleave", () => {
      frame.style.transform = "perspective(1100px) rotateX(0deg) rotateY(0deg)";
    });
  }

  /* 8. Sticky Radar & Live Matrix Section (#giam-sat-lien-tuc) */
  function initRadarSection() {
    const section = document.getElementById("giam-sat-lien-tuc");
    if (!section) return;

    const phases = Array.from(section.querySelectorAll(".sl-phase-item"));
    const clockEl = document.getElementById("sl-radar-clock");
    const feedEl = document.getElementById("sl-telemetry-feed");
    const matrixEl = document.getElementById("sl-matrix-grid");
    const phaseTagEl = document.getElementById("sl-radar-phase-tag");

    const feedMessages = [
      "[0.12s] Soi ký tự đồng tự: Chặn techcornbank.com (rn → m)",
      "[0.18s] VietQR CRC16: Xác thực nguyên vẹn BIDV 970418",
      "[0.09s] Khóa biểu mẫu: Vô hiệu hóa ô OTP trên miền .top mới",
      "[0.24s] RDAP & DNS: Tên miền vừa đăng ký 2 ngày — Cảnh báo đỏ"
    ];

    if (matrixEl && matrixEl.children.length === 0) {
      for (let i = 0; i < 32; i++) {
        const cell = document.createElement("div");
        cell.className = "sl-matrix-cell";
        matrixEl.appendChild(cell);
      }
    }

    function setPhase(idx) {
      phases.forEach((p, i) => p.classList.toggle("active", i === idx));
      if (feedEl) feedEl.textContent = feedMessages[idx % feedMessages.length];
      if (phaseTagEl) phaseTagEl.textContent = "TẦNG 0" + (idx + 1) + " / 04 · ĐANG QUÉT";
    }

    phases.forEach((p, idx) => {
      p.addEventListener("click", () => setPhase(idx));
    });

    function onScroll() {
      if (window.innerWidth <= 980) return;
      const rect = section.getBoundingClientRect();
      const scrollable = Math.max(1, section.offsetHeight - window.innerHeight);
      const prog = Math.min(0.999, Math.max(0, (-rect.top) / scrollable));
      const idx = Math.floor(prog * phases.length);
      setPhase(idx);
    }

    smoothScroll.onScroll(onScroll);
    setPhase(0);

    setInterval(() => {
      if (!isLandingVisible()) return;
      if (clockEl) {
        const now = new Date();
        clockEl.textContent = now.toTimeString().slice(0, 8) + " • LIVE";
      }
      if (matrixEl && !prefersReducedMotion) {
        const cells = matrixEl.children;
        for (let i = 0; i < cells.length; i++) {
          cells[i].classList.remove("is-hot", "is-warn");
          const r = Math.random();
          if (r > 0.88) cells[i].classList.add("is-warn");
          else if (r > 0.72) cells[i].classList.add("is-hot");
        }
      }
    }, 950);
  }

  /* 9. Interactive Bezier Node Graph (#so-do-la-chan) */
  function initNodeGraph() {
    const btns = Array.from(document.querySelectorAll(".sl-tier-btn"));
    const nodes = Array.from(document.querySelectorAll(".sl-graph-node"));
    const pulses = Array.from(document.querySelectorAll(".sl-bezier-pulse"));
    if (!btns.length) return;

    const tierSets = {
      basic: [0, 3],
      active: [0, 1, 3, 4],
      full: [0, 1, 2, 3, 4, 5]
    };

    function activateTier(tier) {
      btns.forEach((b) => b.classList.toggle("active", b.dataset.tier === tier));
      const litIndices = tierSets[tier] || tierSets.full;
      nodes.forEach((n, idx) => n.classList.toggle("is-lit", litIndices.includes(idx)));
      pulses.forEach((p, idx) => p.classList.toggle("is-lit", litIndices.includes(idx)));
    }

    btns.forEach((btn) => {
      btn.addEventListener("click", () => activateTier(btn.dataset.tier));
    });

    activateTier("full");
  }

  /* 10. Word-by-Word Scroll Reveal & Staggered Card Entrances */
  function initWordAndCardReveals() {
    const wordTargets = Array.from(document.querySelectorAll(".sl-reveal-words"));
    wordTargets.forEach((el) => {
      const text = el.textContent.trim();
      const words = text.split(/\s+/);
      el.innerHTML = words.map((w) => '<span class="sl-word">' + w + "</span>").join(" ");
    });

    function updateWords() {
      const vh = window.innerHeight;
      wordTargets.forEach((el) => {
        const r = el.getBoundingClientRect();
        const prog = Math.min(1, Math.max(0, (vh * 0.88 - r.top) / (vh * 0.45)));
        const spans = el.querySelectorAll(".sl-word");
        const litCount = Math.ceil(prog * spans.length);
        spans.forEach((sp, idx) => sp.classList.toggle("is-lit", idx < litCount));
      });
    }

    smoothScroll.onScroll(updateWords);
    updateWords();

    const cards = Array.from(document.querySelectorAll(".pillars-grid .glass-card, .bento-grid .glass-card, .scenarios-grid .glass-card"));
    cards.forEach((c) => c.classList.add("sl-reveal-card"));

    const cardIo = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          cardIo.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14 });

    cards.forEach((c, idx) => {
      c.style.transitionDelay = ((idx % 3) * 85) + "ms";
      cardIo.observe(c);
    });
  }

  /* 11. Closing 3D Shield Emblem Canvas */
  function initClosingEmblem() {
    const canvas = document.getElementById("sl-closing-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let visible = true;
    const io = new IntersectionObserver((entries) => {
      visible = entries[0] ? entries[0].isIntersecting : true;
    });
    io.observe(canvas);

    const particles = Array.from({ length: 34 }, () => ({
      x: Math.random() * 440,
      y: Math.random() * 210,
      vy: -0.25 - Math.random() * 0.45,
      r: 1.1 + Math.random() * 1.8,
      pink: Math.random() > 0.55
    }));

    let t = 0;
    function draw() {
      requestAnimationFrame(draw);
      if (!visible || !isLandingVisible()) return;
      t += prefersReducedMotion ? 0 : 0.02;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cw = 440;
      const ch = 210;
      if (canvas.width !== cw * dpr) {
        canvas.width = cw * dpr;
        canvas.height = ch * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }

      ctx.clearRect(0, 0, cw, ch);

      for (const p of particles) {
        if (!prefersReducedMotion) {
          p.y += p.vy;
          if (p.y < -6) {
            p.y = ch + 6;
            p.x = Math.random() * cw;
          }
        }
        ctx.fillStyle = p.pink ? "rgba(216, 45, 139, 0.65)" : "rgba(6, 182, 212, 0.72)";
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }

      const cx = cw / 2;
      const cy = ch / 2 + 4;
      const scaleX = Math.cos(t * 0.85);

      const glow = ctx.createRadialGradient(cx, cy, 8, cx, cy, 92);
      glow.addColorStop(0, "rgba(6, 182, 212, 0.28)");
      glow.addColorStop(0.55, "rgba(216, 45, 139, 0.14)");
      glow.addColorStop(1, "rgba(5, 8, 17, 0)");
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(cx, cy, 92, 0, Math.PI * 2);
      ctx.fill();

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-0.18);
      ctx.scale(1, 0.34);
      ctx.strokeStyle = "rgba(6, 182, 212, 0.45)";
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(0, 0, 82, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(Math.max(0.24, Math.abs(scaleX)), 1);

      ctx.beginPath();
      ctx.moveTo(0, -54);
      ctx.lineTo(44, -36);
      ctx.quadraticCurveTo(44, 20, 0, 56);
      ctx.quadraticCurveTo(-44, 20, -44, -36);
      ctx.closePath();

      const shieldGrad = ctx.createLinearGradient(0, -54, 0, 56);
      shieldGrad.addColorStop(0, "rgba(216, 45, 139, 0.36)");
      shieldGrad.addColorStop(1, "rgba(6, 182, 212, 0.22)");
      ctx.fillStyle = shieldGrad;
      ctx.fill();
      ctx.lineWidth = 2.2;
      ctx.strokeStyle = scaleX >= 0 ? "#67e8f9" : "#f9a8d4";
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(-15, 2);
      ctx.lineTo(-4, 14);
      ctx.lineTo(18, -12);
      ctx.lineWidth = 3.2;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.strokeStyle = "#6ee7b7";
      ctx.stroke();

      ctx.restore();
    }

    draw();
  }

  initPreloader();
  initScrollChrome();
  initBrandFilmSection();
  const lightbox = initVideoLightbox();
  initScrollScrubClips(lightbox);
  initHeroMeshCanvas();
  initNarrativeSection(lightbox);
  initBrowserTilt();
  initRadarSection();
  initNodeGraph();
  initWordAndCardReveals();
  initClosingEmblem();
})();
