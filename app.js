const PROTECTED_BRANDS = [
  { id: "vietcombank", name: "Vietcombank", category: "bank", officialDomains: ["vietcombank.com.vn"], officialUrl: "https://www.vietcombank.com.vn", aliases: ["vietcombank", "vcbdigibank", "vcb"], hotline: "1900 54 54 13" },
  { id: "techcombank", name: "Techcombank", category: "bank", officialDomains: ["techcombank.com", "techcombank.com.vn"], officialUrl: "https://techcombank.com", aliases: ["techcombank", "tcb"], hotline: "1800 588 822" },
  { id: "mbbank", name: "MB Bank", category: "bank", officialDomains: ["mbbank.com.vn"], officialUrl: "https://www.mbbank.com.vn", aliases: ["mbbank", "quan-doi"], hotline: "1900 54 54 26" },
  { id: "bidv", name: "BIDV", category: "bank", officialDomains: ["bidv.com.vn"], officialUrl: "https://bidv.com.vn", aliases: ["bidv", "smartbanking"], hotline: "1900 9247" },
  { id: "vietinbank", name: "VietinBank", category: "bank", officialDomains: ["vietinbank.vn"], officialUrl: "https://www.vietinbank.vn", aliases: ["vietinbank", "ipayvietin"], hotline: "1900 558 868" },
  { id: "acb", name: "ACB", category: "bank", officialDomains: ["acb.com.vn"], officialUrl: "https://acb.com.vn", aliases: ["acbone", "acbbank", "acb"], hotline: "1900 54 54 86" },
  { id: "vpbank", name: "VPBank", category: "bank", officialDomains: ["vpbank.com.vn"], officialUrl: "https://www.vpbank.com.vn", aliases: ["vpbank", "vpbankneo"], hotline: "1900 54 54 15" },
  { id: "tpbank", name: "TPBank", category: "bank", officialDomains: ["tpb.vn", "tpbank.vn"], officialUrl: "https://tpb.vn", aliases: ["tpbank"], hotline: "1900 58 58 85" },
  { id: "sacombank", name: "Sacombank", category: "bank", officialDomains: ["sacombank.com.vn"], officialUrl: "https://www.sacombank.com.vn", aliases: ["sacombank", "sacombankpay"], hotline: "1800 5858 88" },
  { id: "agribank", name: "Agribank", category: "bank", officialDomains: ["agribank.com.vn"], officialUrl: "https://www.agribank.com.vn", aliases: ["agribank"], hotline: "1900 55 88 18" },
  { id: "vib", name: "VIB", category: "bank", officialDomains: ["vib.com.vn"], officialUrl: "https://www.vib.com.vn", aliases: ["myvib", "vibbank"], hotline: "1800 8180" },
  { id: "hdbank", name: "HDBank", category: "bank", officialDomains: ["hdbank.com.vn"], officialUrl: "https://hdbank.com.vn", aliases: ["hdbank"], hotline: "1900 6060" },
  { id: "zalopay", name: "ZaloPay", category: "wallet", officialDomains: ["zalopay.vn", "zalopay.com"], officialUrl: "https://zalopay.vn", aliases: ["zalopay"], hotline: "1900 54 54 36" },
  { id: "vnpay", name: "VNPAY", category: "wallet", officialDomains: ["vnpay.vn", "vnpayment.vn"], officialUrl: "https://vnpay.vn", aliases: ["vnpay", "vnpayment"], hotline: "1900 55 55 77" },
  { id: "vneid", name: "Dịch vụ công Quốc gia / VNeID", category: "gov", officialDomains: ["dichvucong.gov.vn", "vneid.gov.vn", "bocongan.gov.vn", "chinhphu.vn", "gdt.gov.vn"], officialUrl: "https://dichvucong.gov.vn", aliases: ["vneid", "dichvucong", "bocongan", "dvcquocgia"], hotline: "1900 0368" },
  { id: "evn", name: "Tập đoàn Điện lực EVN", category: "gov", officialDomains: ["evn.com.vn"], officialUrl: "https://www.evn.com.vn", aliases: ["dienluc", "evnhanoi", "evnhcmc"], hotline: "1900 6769" },
  { id: "vnpost", name: "Vietnam Post", category: "logistics", officialDomains: ["vnpost.vn"], officialUrl: "https://vnpost.vn", aliases: ["vnpost", "buudien"], hotline: "1900 54 54 81" },
  { id: "viettelpost", name: "Viettel Post", category: "logistics", officialDomains: ["viettelpost.com.vn"], officialUrl: "https://viettelpost.com.vn", aliases: ["viettelpost"], hotline: "1900 8095" },
  { id: "ghn", name: "Giao Hàng Nhanh", category: "logistics", officialDomains: ["ghn.vn"], officialUrl: "https://ghn.vn", aliases: ["giaohangnhanh"], hotline: "1900 636677" },
  { id: "ghtk", name: "Giao Hàng Tiết Kiệm", category: "logistics", officialDomains: ["giaohangtietkiem.vn", "ghtk.vn"], officialUrl: "https://giaohangtietkiem.vn", aliases: ["giaohangtietkiem"], hotline: "1900 6092" },
  { id: "shopee", name: "Shopee", category: "ecom", officialDomains: ["shopee.vn", "shopee.com"], officialUrl: "https://shopee.vn", aliases: ["shopee"], hotline: "1900 1221" },
  { id: "lazada", name: "Lazada", category: "ecom", officialDomains: ["lazada.vn", "lazada.com"], officialUrl: "https://www.lazada.vn", aliases: ["lazada"], hotline: "1900 6509" },
  { id: "tiki", name: "Tiki", category: "ecom", officialDomains: ["tiki.vn"], officialUrl: "https://tiki.vn", aliases: ["tikivn"], hotline: "1900 6035" },
  { id: "tgdd", name: "Thế Giới Di Động", category: "ecom", officialDomains: ["thegioididong.com", "dienmayxanh.com"], officialUrl: "https://www.thegioididong.com", aliases: ["thegioididong", "dienmayxanh"], hotline: "1900 232 460" },
  { id: "fptshop", name: "FPT Shop", category: "ecom", officialDomains: ["fptshop.com.vn"], officialUrl: "https://fptshop.com.vn", aliases: ["fptshop"], hotline: "1800 6601" },
  { id: "viettel", name: "Viettel", category: "telco", officialDomains: ["viettel.vn", "vietteltelecom.vn"], officialUrl: "https://viettel.vn", aliases: ["viettel", "myviettel"], hotline: "1800 8098" },
  { id: "vnpt", name: "VNPT", category: "telco", officialDomains: ["vnpt.com.vn", "vinaphone.com.vn"], officialUrl: "https://vnpt.com.vn", aliases: ["vinaphone", "myvnpt"], hotline: "1800 1091" },
  { id: "github", name: "GitHub", category: "tech", officialDomains: ["github.com", "github.io"], officialUrl: "https://github.com", aliases: ["github"], hotline: "" },
  { id: "google", name: "Google", category: "tech", officialDomains: ["google.com", "google.com.vn", "youtube.com"], officialUrl: "https://www.google.com", aliases: ["google", "gmail"], hotline: "" },
  { id: "microsoft", name: "Microsoft", category: "tech", officialDomains: ["microsoft.com", "live.com", "office.com"], officialUrl: "https://www.microsoft.com", aliases: ["microsoft", "outlook"], hotline: "" },
  { id: "apple", name: "Apple", category: "tech", officialDomains: ["apple.com", "icloud.com"], officialUrl: "https://www.apple.com", aliases: ["icloud", "appleid"], hotline: "" },
  { id: "facebook", name: "Facebook / Meta", category: "tech", officialDomains: ["facebook.com", "fb.com", "messenger.com"], officialUrl: "https://www.facebook.com", aliases: ["facebook", "messenger"], hotline: "" }
];

const BANK_BINS = {
  "970436": "Vietcombank",
  "970407": "Techcombank",
  "970422": "MB Bank",
  "970418": "BIDV",
  "970415": "VietinBank",
  "970416": "ACB",
  "970432": "VPBank",
  "970423": "TPBank",
  "970403": "Sacombank",
  "970405": "Agribank",
  "970441": "VIB",
  "970437": "HDBank",
  "970448": "OCB",
  "970426": "MSB",
  "970443": "SHB",
  "970431": "Eximbank",
  "970440": "SeABank",
  "970454": "VietCapital Bank"
};

const RISKY_TLDS = new Set(["xyz", "top", "click", "site", "vip", "icu", "buzz", "club", "tk", "ml", "ga", "cf", "gq", "online", "live", "shop", "work", "rest", "zip"]);
const SHORTENERS = new Set(["bit.ly", "tinyurl.com", "t.co", "short.gy", "s.id", "cutt.ly", "rb.gy", "is.gd", "rebrand.ly"]);
const LURE_KEYWORDS = ["xacthuc", "xac-thuc", "xac-nhan", "hoantien", "hoan-tien", "sinhtrac", "sinh-trac", "nhanqua", "nhan-qua", "thuong", "otp", "login", "verify", "update", "khoa-tai-khoan", "khan-cap", "donhang", "don-hang"];

const CONFUSABLE_MAP = {
  "0": "o",
  "1": "l",
  "3": "e",
  "5": "s",
  "8": "b",
  "а": "a",
  "е": "e",
  "і": "i",
  "о": "o",
  "р": "p",
  "с": "c",
  "у": "y",
  "х": "x",
  "ѕ": "s",
  "ɑ": "a",
  "ɡ": "g",
  "ɩ": "l"
};

const LIGATURES = [
  { seq: "rn", looksLike: "m" },
  { seq: "vv", looksLike: "w" },
  { seq: "cl", looksLike: "d" },
  { seq: "nn", looksLike: "m" }
];

const showcaseData = {
  link: {
    tone: "danger",
    url: "https://hoantien-donhang-24h.xyz/xac-nhan-the",
    badge: "ĐÃ CHẶN TRANG GIẢ MẠO HOÀN TIỀN",
    badgeClass: "status-badge badge-danger",
    title: "Phát hiện trang giả mạo hoàn tiền đơn hàng đánh cắp thẻ & OTP",
    desc: "Trang web này mạo danh trung tâm hỗ trợ khách hàng thông báo đơn hàng giao lỗi để dụ người dùng nhập số thẻ thanh toán, mật khẩu ngân hàng và mã xác thực. ShieldLink đã tự động khóa toàn bộ ô nhập liệu để bảo vệ tài khoản của bạn.",
    lock1: "Mật khẩu ngân hàng • Đã khóa nhập",
    lock2: "Mã OTP giao dịch • Đã chặn gửi đi",
    score: "Mức nguy hiểm: 96/100",
    scoreClass: "status-badge badge-danger",
    f1: ["Tên miền lạ mới đăng ký 2 ngày", "Sử dụng đuôi tên miền giá rẻ, không thuộc bất kỳ sàn thương mại hay đơn vị vận chuyển chính thức nào."],
    f2: ["Thúc giục hoàn tiền khẩn cấp", "Đồng hồ đếm ngược tự đặt lại thông báo hủy hoàn tiền sau 5 phút để ép người dùng nhập thẻ vội vàng."],
    f3: ["Cảnh báo xác nhận từ cộng đồng", "Đã có 42 người dùng báo cáo đường dẫn lừa đảo này trong vòng 60 phút qua."]
  },
  qr: {
    tone: "warn",
    url: "Giải mã QR → https://vcb-xacthuc-sinh-trac-hoc.top/verify",
    badge: "CẢNH BÁO MÃ QR DẪN TỚI TRANG ĐỘC HẠI",
    badgeClass: "status-badge badge-warning",
    title: "Xem trước đích đến của mã QR ngay trên màn hình máy tính",
    desc: "Hình ảnh mã QR đính kèm không dẫn đến cổng thanh toán hợp lệ mà chuyển hướng sang trang thu thập ảnh hai mặt căn cước công dân và mật khẩu đăng nhập ngân hàng.",
    lock1: "Đích đến ẩn • Đã giải mã trước",
    lock2: "Biểu mẫu giả mạo • Đã chặn mở",
    score: "Cảnh báo QR: 94/100",
    scoreClass: "status-badge badge-warning",
    f1: ["Chuyển hướng qua 2 tầng trung gian", "Mã QR dùng đường dẫn rút gọn để che giấu tên miền giả mạo thực sự ở phía sau."],
    f2: ["Yêu cầu tải ảnh giấy tờ tùy thân", "Ngân hàng không yêu cầu gửi ảnh căn cước công dân qua đường dẫn web không chính chủ."],
    f3: ["Khuyến nghị an toàn", "Tuyệt đối không dùng điện thoại quét mã QR này để tránh rủi ro mất quyền kiểm soát tài khoản."]
  },
  fakenews: {
    tone: "warn",
    url: "https://thongbao-khan-cap-24h.site/khoa-tai-khoan",
    badge: "CẢNH BÁO NỘI DUNG MẠO DANH & GIẬT GÂN",
    badgeClass: "status-badge badge-warning",
    title: "Phát hiện bài đăng mạo danh hù dọa khóa tài khoản trong 24 giờ",
    desc: "Nội dung trang sử dụng biểu trưng và văn phong giả danh cơ quan chức năng nhằm gây tâm lý hoang mang, thúc ép người đọc nhấp vào liên kết xác minh ngoài luồng.",
    lock1: "Ngôn từ hù dọa • Đã gắn nhãn",
    lock2: "Liên kết đính kèm • Đã cách ly",
    score: "Nghi ngờ cao: 89/100",
    scoreClass: "status-badge badge-warning",
    f1: ["Mạo danh thông báo khẩn cấp", "Sử dụng tiêu đề in hoa đe dọa phong tỏa tài khoản để gây hoảng loạn cho người đọc."],
    f2: ["Nguồn phát tán không xác thực", "Trang đăng tải không nằm trong danh sách cổng thông tin chính thức của ngân hàng hay cơ quan nhà nước."],
    f3: ["Đã hiển thị dải băng cảnh báo", "Nhắc người dùng kiểm chứng lại qua tổng đài chính thức trước khi làm theo hướng dẫn."]
  },
  otp: {
    tone: "danger",
    url: "https://xac-nhan-giao-dich-nhanh.click/otp",
    badge: "ĐÃ KHÓA BIỂU MẪU THU THẬP MÃ XÁC THỰC",
    badgeClass: "status-badge badge-danger",
    title: "Tự động vô hiệu hóa ô nhập mật khẩu và mã OTP trên tên miền lạ",
    desc: "Ngay khi phát hiện trang không chính chủ hiển thị ô yêu cầu mã PIN hoặc mã OTP giao dịch, tiện ích lập tức phủ lớp khóa an toàn để ngăn người dùng gõ nhầm.",
    lock1: "Ô nhập mã PIN • Đã vô hiệu hóa",
    lock2: "Ô nhập mã OTP • Đã vô hiệu hóa",
    score: "Bảo vệ tức thì: Bật",
    scoreClass: "status-badge badge-pink",
    f1: ["Yêu cầu mật khẩu kèm OTP cùng lúc", "Dấu hiệu điển hình của bộ giao diện đánh cắp quyền đăng nhập trực tiếp."],
    f2: ["Khóa bàn phím trên biểu mẫu lạ", "Ngăn gửi bất kỳ ký tự mật khẩu nào ra bên ngoài ngay cả khi bạn lỡ tay bấm chuột vào ô nhập."],
    f3: ["Gợi ý quay về trang an toàn", "Điều hướng người dùng thoát khỏi trang nguy hiểm chỉ với một cú nhấp chuột."]
  },
  lookup: {
    tone: "cyan",
    url: "Tra cứu nhanh trên trang • STK 1903 8829 xxxx",
    badge: "KẾT QUẢ TRA CỨU TÍN NHIỆM CỘNG ĐỒNG",
    badgeClass: "status-badge badge-cyan",
    title: "Cảnh báo số tài khoản nhận tiền từng bị phản ánh lừa đặt cọc",
    desc: "Khi mua sắm trên mạng xã hội, bạn chỉ cần bôi đen số tài khoản hoặc số điện thoại người bán để xem ngay lịch sử phản ánh từ cộng đồng trước khi chuyển khoản.",
    lock1: "STK 1903 8829 xxxx • 3 cảnh báo",
    lock2: "SĐT liên hệ • Mới đăng bài 1 ngày",
    score: "Cần thận trọng",
    scoreClass: "status-badge badge-warning",
    f1: ["Trùng khớp 3 báo cáo lừa tiền cọc", "Nhiều người mua phản ánh tài khoản này chặn liên lạc ngay sau khi nhận tiền giữ hàng."],
    f2: ["Tra cứu ngay tại chỗ không rời trang", "Hiển thị thẻ tóm tắt ngay cạnh đoạn văn bản vừa bôi đen trên trình duyệt."],
    f3: ["Giúp quyết định thanh toán an toàn", "Khuyến nghị chỉ giao dịch qua hình thức nhận hàng kiểm tra hoặc trung gian uy tín."]
  },
  report: {
    tone: "cyan",
    url: "Đóng góp cảnh báo • Thanh công cụ ShieldLink",
    badge: "CHUNG TAY BẢO VỆ CỘNG ĐỒNG SỐ",
    badgeClass: "status-badge badge-safe",
    title: "Báo cáo trang lừa đảo mới chỉ với 1 cú nhấp chuột",
    desc: "Mỗi đường dẫn giả mạo hoặc số tài khoản đáng ngờ bạn gửi lên sẽ giúp hàng triệu người dùng khác nhận được cảnh báo sớm ngay khi chạm mặt thủ đoạn tương tự.",
    lock1: "Gửi đường dẫn lạ • Chỉ 3 giây",
    lock2: "Bảo vệ người thân • Cập nhật sớm",
    score: "Cộng đồng đồng hành",
    scoreClass: "status-badge badge-safe",
    f1: ["Thao tác gọn nhẹ trên thanh trình duyệt", "Tự động điền sẵn đường dẫn trang đang mở để bạn gửi báo cáo mà không cần sao chép thủ công."],
    f2: ["Phân loại tình huống rõ ràng", "Chọn nhanh nhóm giả mạo ngân hàng, hoàn tiền đơn hàng, mã QR lạ hoặc tin giả mạo danh."],
    f3: ["Lan tỏa lá chắn an toàn", "Giúp người lớn tuổi và người thân tránh sập bẫy trước các chiến dịch phát tán tin nhắn rác mới."]
  }
};

const state = {
  activeScreen: "landing",
  tryMode: "link",
  viewportMode: "desktop",
  currentTargetUrl: "https://github.com",
  currentRiskLevel: "safe",
  extSwitches: {
    homograph: true,
    formGuard: true
  },
  lookupToken: 0
};

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function formatViDate(isoStr) {
  if (!isoStr) return "Chưa công bố";
  const d = new Date(isoStr);
  if (Number.isNaN(d.getTime())) return isoStr;
  return d.getDate() + " tháng " + (d.getMonth() + 1) + ", " + d.getFullYear();
}

function formatNowVi() {
  const d = new Date();
  const hh = String(d.getHours()).padStart(2, "0");
  const mm = String(d.getMinutes()).padStart(2, "0");
  return "lúc " + hh + ":" + mm + ", " + d.getDate() + " tháng " + (d.getMonth() + 1) + ", " + d.getFullYear();
}

function splitRegistrableDomain(hostname) {
  const parts = hostname.toLowerCase().replace(/\.$/, "").split(".").filter(Boolean);
  if (parts.length <= 2) {
    return { sld: parts[0] || "", tld: parts.slice(1).join("."), registrable: parts.join("."), subdomains: [] };
  }
  const twoPartSuffixes = new Set(["com.vn", "net.vn", "org.vn", "gov.vn", "edu.vn", "co.uk", "com.au", "co.jp", "com.sg"]);
  const lastTwo = parts.slice(-2).join(".");
  if (twoPartSuffixes.has(lastTwo) && parts.length >= 3) {
    return {
      sld: parts[parts.length - 3],
      tld: lastTwo,
      registrable: parts.slice(-3).join("."),
      subdomains: parts.slice(0, -3)
    };
  }
  return {
    sld: parts[parts.length - 2],
    tld: parts[parts.length - 1],
    registrable: parts.slice(-2).join("."),
    subdomains: parts.slice(0, -2)
  };
}

function buildSkeleton(word) {
  let out = word.toLowerCase();
  const ligatureHits = [];
  for (const lig of LIGATURES) {
    let idx = out.indexOf(lig.seq);
    while (idx !== -1) {
      ligatureHits.push({ index: idx, length: lig.seq.length, seq: lig.seq, looksLike: lig.looksLike });
      idx = out.indexOf(lig.seq, idx + 1);
    }
  }
  let normalized = "";
  const nonAsciiHits = [];
  for (let i = 0; i < word.length; i++) {
    const ch = word[i];
    const lower = ch.toLowerCase();
    if (CONFUSABLE_MAP[lower]) {
      normalized += CONFUSABLE_MAP[lower];
      if (ch.charCodeAt(0) > 127) {
        nonAsciiHits.push({ index: i, char: ch, mapped: CONFUSABLE_MAP[lower] });
      }
    } else {
      normalized += lower;
    }
  }
  for (const lig of LIGATURES) {
    normalized = normalized.split(lig.seq).join(lig.looksLike);
  }
  normalized = normalized.replace(/-/g, "");
  return { skeleton: normalized, ligatureHits, nonAsciiHits };
}

function editDistance(a, b) {
  const m = a.length;
  const n = b.length;
  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
    }
  }
  return dp[m][n];
}

function normalizeUrlInput(raw) {
  const trimmed = String(raw || "").trim();
  if (!trimmed) return null;
  const withProto = /^[a-z][a-z0-9+.-]*:\/\//i.test(trimmed) ? trimmed : "https://" + trimmed;
  try {
    const u = new URL(withProto);
    if (!u.hostname || (!u.hostname.includes(".") && !/^\d{1,3}(\.\d{1,3}){3}$/.test(u.hostname))) {
      return null;
    }
    return u;
  } catch {
    return null;
  }
}

function analyzeUrlWithExtensionEngine(rawInput) {
  const parsed = normalizeUrlInput(rawInput);
  if (!parsed) {
    return {
      valid: false,
      errorVi: "Chuỗi nhập vào chưa đúng định dạng tên miền hoặc đường dẫn web (cần có đuôi miền như .vn, .com)."
    };
  }

  const hostname = parsed.hostname.toLowerCase();
  const isHttps = parsed.protocol === "https:";
  const isPunycode = hostname.includes("xn--");
  const domParts = splitRegistrableDomain(hostname);
  const sld = domParts.sld;
  const tld = domParts.tld;
  const registrable = domParts.registrable;

  for (const brand of PROTECTED_BRANDS) {
    const isExactOfficial = brand.officialDomains.some((d) => hostname === d || hostname.endsWith("." + d));
    if (isExactOfficial) {
      return {
        valid: true,
        url: parsed.href,
        hostname,
        registrable,
        riskLevel: "safe",
        riskOutOf10: 1,
        verdictText: "Có thể an toàn",
        matchedBrand: brand,
        isOfficial: true,
        xrayHtml: escapeHtml(hostname),
        reasons: [
          "Tên miền <strong>" + escapeHtml(registrable) + "</strong> khớp hoàn toàn với địa chỉ chính thức đã xác minh của <strong>" + escapeHtml(brand.name) + "</strong>.",
          "Kiểm tra ký tự đồng tự: <strong>0 ký tự giả mạo</strong>. Không phát hiện thủ thuật ghép nét chữ (như rn giả m) hay ký tự quốc tế đánh lừa thị giác.",
          "Cấu trúc đường dẫn tiêu chuẩn, sử dụng kết nối mã hóa an toàn và không chứa chuỗi chuyển hướng che giấu.",
          "Không phát hiện dấu hiệu giả mạo thương hiệu hay biểu mẫu đánh cắp mã xác thực."
        ],
        pillars: [
          { label: "Tên miền chính chủ", earned: 35, max: 35, status: "good" },
          { label: "Soi chữ đồng tự", earned: 30, max: 30, status: "good" },
          { label: "Cấu trúc đường dẫn", earned: 20, max: 20, status: "good" },
          { label: "Kết nối mã hóa", earned: isHttps ? 15 : 5, max: 15, status: isHttps ? "good" : "warn" }
        ]
      };
    }
  }

  if (hostname.endsWith(".gov.vn") || hostname.endsWith(".edu.vn")) {
    return {
      valid: true,
      url: parsed.href,
      hostname,
      registrable,
      riskLevel: "safe",
      riskOutOf10: 1,
      verdictText: "Có thể an toàn",
      matchedBrand: null,
      isOfficial: true,
      xrayHtml: escapeHtml(hostname),
      reasons: [
        "Tên miền thuộc nhóm cơ quan nhà nước hoặc tổ chức giáo dục tại Việt Nam (<strong>" + escapeHtml(registrable) + "</strong>).",
        "Không phát hiện ký tự đồng tự giả mạo hay đuôi tên miền rủi ro cao.",
        "Đường dẫn sử dụng giao thức chuẩn, không có dấu hiệu mạo danh ngân hàng hay cổng thanh toán."
      ],
      pillars: [
        { label: "Tên miền chính chủ", earned: 35, max: 35, status: "good" },
        { label: "Soi chữ đồng tự", earned: 30, max: 30, status: "good" },
        { label: "Cấu trúc đường dẫn", earned: 20, max: 20, status: "good" },
        { label: "Kết nối mã hóa", earned: isHttps ? 15 : 5, max: 15, status: isHttps ? "good" : "warn" }
      ]
    };
  }

  let score = 0;
  let matchedBrand = null;
  const reasons = [];
  const badRanges = [];
  const sldSkel = buildSkeleton(sld);
  const fullSubStr = domParts.subdomains.join(".");

  if (isPunycode) {
    score += 45;
    reasons.push("Tên miền sử dụng mã Punycode quốc tế (<strong>" + escapeHtml(hostname) + "</strong>) — thường bị lợi dụng để cài ký tự đồng tự đánh lừa mắt nhìn.");
  }

  if (state.extSwitches.homograph) {
    for (const brand of PROTECTED_BRANDS) {
      const brandTokens = Array.from(new Set([
        ...brand.officialDomains.map((d) => splitRegistrableDomain(d).sld),
        ...brand.aliases
      ])).filter((w) => w.length >= 3);

      for (const token of brandTokens) {
        const cleanToken = token.replace(/-/g, "").toLowerCase();
        if (cleanToken.length >= 4 && sldSkel.skeleton === cleanToken && sld !== token) {
          matchedBrand = brand;
          score = Math.max(score, 92);
          const sldOffset = hostname.indexOf(sld);
          if (sldSkel.ligatureHits.length > 0) {
            for (const h of sldSkel.ligatureHits) {
              if (sldOffset >= 0) badRanges.push({ start: sldOffset + h.index, end: sldOffset + h.index + h.length });
            }
            const descLig = sldSkel.ligatureHits.map((h) => '"' + h.seq + '" giả chữ "' + h.looksLike + '"').join(", ");
            reasons.push("Phát hiện giả mạo thị giác thương hiệu <strong>" + escapeHtml(brand.name) + "</strong>: dùng cụm ký tự <strong>" + escapeHtml(descLig) + "</strong> khiến tên miền nhìn thoáng qua giống hệt <strong>" + escapeHtml(brand.officialDomains[0]) + "</strong>.");
          } else {
            for (let i = 0; i < sld.length; i++) {
              if (CONFUSABLE_MAP[sld[i]] && sldOffset >= 0) {
                badRanges.push({ start: sldOffset + i, end: sldOffset + i + 1 });
              }
            }
            reasons.push("Phát hiện thay thế ký tự dễ nhầm lẫn (như số 0 thay chữ o, số 1 thay chữ l) để giả mạo <strong>" + escapeHtml(brand.name) + "</strong> (trang thật: <strong>" + escapeHtml(brand.officialDomains[0]) + "</strong>).");
          }
          break;
        }

        if (sld === token && (brand.category === "bank" || brand.category === "wallet" || brand.category === "gov" || RISKY_TLDS.has(tld))) {
          matchedBrand = brand;
          score = Math.max(score, RISKY_TLDS.has(tld) ? 88 : 72);
          reasons.push("Sử dụng đúng tên thương hiệu <strong>" + escapeHtml(brand.name) + "</strong> nhưng đặt trên đuôi tên miền không chính chủ (<strong>." + escapeHtml(tld) + "</strong> thay vì <strong>" + escapeHtml(brand.officialDomains[0]) + "</strong>).");
          break;
        }

        if ((sld.includes(token) && sld !== token) || (fullSubStr.includes(token) && token.length >= 3)) {
          const lureHits = LURE_KEYWORDS.filter((kw) => hostname.includes(kw) || parsed.pathname.toLowerCase().includes(kw));
          if (lureHits.length > 0 || RISKY_TLDS.has(tld) || brand.category === "bank" || brand.category === "gov") {
            matchedBrand = brand;
            score = Math.max(score, RISKY_TLDS.has(tld) ? 90 : 76);
            if (fullSubStr.includes(token)) {
              reasons.push("Gắn tên <strong>" + escapeHtml(brand.name) + "</strong> vào phần tên miền phụ trong khi tên miền gốc thực sự lại là <strong>" + escapeHtml(registrable) + "</strong>.");
            } else {
              reasons.push("Ghép tên gợi nhắc <strong>" + escapeHtml(brand.name) + "</strong> kèm từ khóa xác thực/nhận quà trên tên miền lạ <strong>" + escapeHtml(registrable) + "</strong>.");
            }
            break;
          }
        }

        if (cleanToken.length >= 5 && Math.abs(sldSkel.skeleton.length - cleanToken.length) <= 1) {
          const dist = editDistance(sldSkel.skeleton, cleanToken);
          if (dist === 1) {
            matchedBrand = brand;
            score = Math.max(score, 78);
            reasons.push("Tên miền <strong>" + escapeHtml(sld) + "</strong> chỉ sai khác 1 ký tự so với thương hiệu <strong>" + escapeHtml(brand.name) + "</strong> (<strong>" + escapeHtml(brand.officialDomains[0]) + "</strong>) — dấu hiệu bẫy gõ nhầm.");
            break;
          }
        }
      }
      if (matchedBrand) break;
    }
  }

  const matchedLures = LURE_KEYWORDS.filter((kw) => hostname.includes(kw) || parsed.pathname.toLowerCase().includes(kw));
  if (RISKY_TLDS.has(tld)) {
    score = Math.min(100, score + (matchedLures.length > 0 ? 58 : 38));
    reasons.push("Sử dụng đuôi tên miền giá rẻ (<strong>." + escapeHtml(tld) + "</strong>) có tỷ lệ bị lạm dụng rất cao trong các chiến dịch phát tán link giả mạo.");
  }

  if (matchedLures.length > 0) {
    score = Math.min(100, Math.max(score + 25, 62));
    reasons.push("Đường dẫn chứa cụm từ khóa nhạy cảm (<strong>" + escapeHtml(matchedLures.slice(0, 3).join(", ")) + "</strong>) thường dùng để dụ nhập thông tin thẻ, mật khẩu hoặc mã xác thực.");
  }

  if (SHORTENERS.has(registrable)) {
    score = Math.max(score, 52);
    reasons.push("Đây là đường dẫn rút gọn (<strong>" + escapeHtml(registrable) + "</strong>) che giấu trang đích thực sự ở phía sau. Cần hết sức thận trọng trước khi mở.");
  }

  if (/^\d{1,3}(\.\d{1,3}){3}$/.test(hostname)) {
    score = Math.max(score, 68);
    reasons.push("Đường dẫn truy cập thẳng bằng địa chỉ số IP thay vì tên miền doanh nghiệp hợp lệ.");
  }

  if (!isHttps) {
    score = Math.min(100, score + 15);
    reasons.push("Trang web không sử dụng giao thức mã hóa an toàn HTTPS, dữ liệu nhập vào dễ bị nghe lén.");
  }

  if (state.extSwitches.formGuard && score >= 65) {
    reasons.push("Chế độ <strong>Khóa biểu mẫu OTP</strong> sẽ tự động vô hiệu hóa ô mật khẩu và mã xác thực nếu bạn mở phải địa chỉ này trên trình duyệt.");
  }

  if (reasons.length === 0) {
    reasons.push("Tên miền <strong>" + escapeHtml(registrable) + "</strong> không chứa ký tự đồng tự giả mạo và không trùng khớp với mẫu mạo danh thương hiệu trong danh sách theo dõi.");
    reasons.push("Đường dẫn sử dụng cấu trúc hợp lệ, không phát hiện từ khóa thúc giục xác thực tài khoản hay hoàn tiền bất thường.");
  }

  let xrayHtml = "";
  if (badRanges.length === 0) {
    xrayHtml = escapeHtml(hostname);
  } else {
    let cursor = 0;
    const sorted = badRanges.sort((a, b) => a.start - b.start);
    for (const r of sorted) {
      if (r.start > cursor) xrayHtml += escapeHtml(hostname.slice(cursor, r.start));
      xrayHtml += '<mark class="bad-char" title="Ký tự giả mạo thị giác">' + escapeHtml(hostname.slice(r.start, r.end)) + "</mark>";
      cursor = Math.max(cursor, r.end);
    }
    if (cursor < hostname.length) xrayHtml += escapeHtml(hostname.slice(cursor));
  }

  const riskLevel = score >= 70 ? "danger" : score >= 40 ? "caution" : "safe";
  const riskOutOf10 = score >= 90 ? 10 : score >= 75 ? 9 : score >= 60 ? 7 : score >= 40 ? 5 : score >= 20 ? 3 : 2;
  const verdictText = riskLevel === "danger"
    ? "Nguy hiểm cao — Nghi giả mạo"
    : riskLevel === "caution"
      ? "Cần thận trọng trước khi thao tác"
      : "Có thể an toàn";

  const p1 = matchedBrand ? 0 : (score >= 60 ? 5 : 28);
  const p2 = badRanges.length > 0 || isPunycode ? 0 : (matchedBrand ? 10 : 30);
  const p3 = RISKY_TLDS.has(tld) || matchedLures.length > 0 ? 4 : (SHORTENERS.has(registrable) ? 10 : 20);
  const p4 = isHttps ? 15 : 3;

  return {
    valid: true,
    url: parsed.href,
    hostname,
    registrable,
    riskLevel,
    riskOutOf10,
    verdictText,
    matchedBrand,
    isOfficial: false,
    xrayHtml,
    reasons,
    pillars: [
      { label: "Tên miền chính chủ", earned: p1, max: 35, status: p1 >= 25 ? "good" : p1 >= 12 ? "warn" : "bad" },
      { label: "Soi chữ đồng tự", earned: p2, max: 30, status: p2 >= 24 ? "good" : p2 >= 12 ? "warn" : "bad" },
      { label: "Cấu trúc đường dẫn", earned: p3, max: 20, status: p3 >= 16 ? "good" : p3 >= 10 ? "warn" : "bad" },
      { label: "Kết nối mã hóa", earned: p4, max: 15, status: p4 >= 12 ? "good" : "bad" }
    ]
  };
}

function analyzeSmsMessage(text) {
  const raw = String(text || "").trim();
  const lower = raw.toLowerCase();
  let score = 0;
  const reasons = [];

  if (/khóa tài khoản|phong tỏa|tạm ngưng|trong 24h|khẩn cấp|lập tức/.test(lower)) {
    score += 38;
    reasons.push("Phát hiện ngôn từ gây áp lực khẩn cấp (đe dọa khóa hoặc phong tỏa tài khoản trong thời gian ngắn) nhằm thúc ép người nhận bấm link vội vàng.");
  }
  if (/sinh trắc học|cập nhật cccd|vneid|\.apk|công an|cơ quan thuế|điện lực/.test(lower)) {
    score += 38;
    reasons.push("Nội dung mạo danh thông báo cập nhật sinh trắc học, định danh hoặc yêu cầu cài đặt tệp ứng dụng ngoài luồng.");
  }
  if (/trúng thưởng|nhận quà|hoàn tiền|đơn hàng lỗi|việc nhẹ lương cao|hoa hồng/.test(lower)) {
    score += 34;
    reasons.push("Sử dụng kịch bản mồi nhử hoàn tiền đơn hàng, tặng quà hoặc tuyển cộng tác viên hưởng hoa hồng.");
  }
  if (/mã otp|mật khẩu|mã pin|số thẻ|cvv/.test(lower)) {
    score += 40;
    reasons.push("Tin nhắn trực tiếp yêu cầu cung cấp mật khẩu, mã PIN hoặc mã xác thực OTP — tuyệt đối không làm theo.");
  }

  const urlMatch = raw.match(/https?:\/\/[^\s]+|(?:[a-z0-9-]+\.)+[a-z]{2,}(?:\/[^\s]*)?/i);
  let extractedUrlRes = null;
  if (urlMatch) {
    extractedUrlRes = analyzeUrlWithExtensionEngine(urlMatch[0]);
    if (extractedUrlRes && extractedUrlRes.valid) {
      if (extractedUrlRes.riskLevel === "danger") score = Math.max(score, 92);
      else if (extractedUrlRes.riskLevel === "caution") score = Math.max(score, 60);
      reasons.push(...extractedUrlRes.reasons.slice(0, 2));
    }
  }

  score = Math.min(100, score);
  if (reasons.length === 0) {
    reasons.push("Không phát hiện mẫu câu hù dọa khóa tài khoản, yêu cầu mã OTP hay đường dẫn giả mạo trong nội dung tin nhắn.");
  }

  const riskLevel = score >= 70 ? "danger" : score >= 40 ? "caution" : "safe";
  const riskOutOf10 = score >= 85 ? 10 : score >= 70 ? 9 : score >= 40 ? 6 : 2;
  const verdictText = riskLevel === "danger"
    ? "Nguy hiểm cao — Tin nhắn lừa đảo"
    : riskLevel === "caution"
      ? "Tin nhắn đáng ngờ — Cần kiểm chứng"
      : "Chưa phát hiện dấu hiệu lừa đảo";

  return {
    kind: "sms",
    raw,
    riskLevel,
    riskOutOf10,
    verdictText,
    extractedUrlRes,
    matchedBrand: extractedUrlRes ? extractedUrlRes.matchedBrand : null,
    xrayHtml: extractedUrlRes && extractedUrlRes.valid ? extractedUrlRes.xrayHtml : "Phân tích nội dung SMS",
    reasons,
    pillars: [
      { label: "Ngôn từ tâm lý", earned: score >= 60 ? 4 : 32, max: 35, status: score >= 60 ? "bad" : "good" },
      { label: "Đường dẫn đính kèm", earned: extractedUrlRes && extractedUrlRes.riskLevel !== "safe" ? 0 : 28, max: 30, status: extractedUrlRes && extractedUrlRes.riskLevel !== "safe" ? "bad" : "good" },
      { label: "Nguồn gửi xác thực", earned: score >= 40 ? 5 : 18, max: 20, status: score >= 40 ? "warn" : "good" },
      { label: "An toàn dữ liệu", earned: score >= 70 ? 2 : 15, max: 15, status: score >= 70 ? "bad" : "good" }
    ]
  };
}

function parseTlv(str) {
  const map = {};
  let i = 0;
  while (i + 4 <= str.length) {
    const tag = str.slice(i, i + 2);
    const len = parseInt(str.slice(i + 2, i + 4), 10);
    if (Number.isNaN(len) || len < 0 || i + 4 + len > str.length) break;
    map[tag] = str.slice(i + 4, i + 4 + len);
    i += 4 + len;
  }
  return map;
}

function computeCrc16Ccitt(str) {
  let crc = 0xFFFF;
  for (let i = 0; i < str.length; i++) {
    crc ^= str.charCodeAt(i) << 8;
    for (let b = 0; b < 8; b++) {
      crc = (crc & 0x8000) ? ((crc << 1) ^ 0x1021) & 0xFFFF : (crc << 1) & 0xFFFF;
    }
  }
  return crc.toString(16).toUpperCase().padStart(4, "0");
}

function analyzeQrPayload(rawPayload) {
  const raw = String(rawPayload || "").trim();
  if (raw.startsWith("000201")) {
    const top = parseTlv(raw);
    const crcIdx = raw.lastIndexOf("6304");
    let crcValid = null;
    if (crcIdx >= 0 && crcIdx + 8 === raw.length) {
      const expected = raw.slice(crcIdx + 4).toUpperCase();
      const actual = computeCrc16Ccitt(raw.slice(0, crcIdx + 4));
      crcValid = expected === actual;
    }

    let bankBin = "";
    let accountNumber = "";
    if (top["38"]) {
      const m38 = parseTlv(top["38"]);
      if (m38["01"]) {
        const sub01 = parseTlv(m38["01"]);
        bankBin = sub01["00"] || "";
        accountNumber = sub01["01"] || "";
      }
    }

    const bankName = BANK_BINS[bankBin] || (bankBin ? "Ngân hàng nội địa (BIN " + bankBin + ")" : "Chưa rõ ngân hàng");
    const merchantName = top["59"] || "Chưa khai báo tên đơn vị";
    const amountRaw = top["54"] || "";
    const formattedAmount = amountRaw && !Number.isNaN(Number(amountRaw))
      ? Number(amountRaw).toLocaleString("vi-VN") + " VND"
      : "Người chuyển tự nhập";

    const riskLevel = crcValid === false ? "danger" : "safe";
    const riskOutOf10 = crcValid === false ? 8 : 2;
    const verdictText = crcValid === false
      ? "Cảnh báo — Mã VietQR sai lệch dữ liệu"
      : "Mã VietQR hợp lệ — Cần đối chiếu người nhận";

    const reasons = [
      "Chuỗi dữ liệu là mã chuyển khoản ngân hàng trực tiếp, <strong>không phải đường dẫn web giả mạo</strong> thu thập mật khẩu.",
      "Ngân hàng thụ hưởng giải mã được: <strong>" + escapeHtml(bankName) + "</strong> • Số tài khoản: <strong>" + escapeHtml(accountNumber || "Đang ẩn") + "</strong>.",
      "Tên người nhận / điểm bán: <strong>" + escapeHtml(merchantName) + "</strong> • Số tiền: <strong>" + escapeHtml(formattedAmount) + "</strong>.",
      crcValid === false
        ? "Mã kiểm chứng toàn vẹn ở cuối chuỗi <strong>không khớp</strong> — có nguy cơ nội dung mã đã bị chỉnh sửa thủ công."
        : "Mã kiểm chứng toàn vẹn hợp lệ. Trước khi xác nhận chuyển tiền, hãy đối chiếu tên người nhận trên ứng dụng ngân hàng khớp đúng chủ quầy để phòng mã QR dán đè."
    ];

    return {
      kind: "vietqr",
      riskLevel,
      riskOutOf10,
      verdictText,
      bankName,
      bankBin,
      accountNumber: accountNumber || "Không hiển thị",
      merchantName,
      formattedAmount,
      crcValid,
      xrayHtml: "VietQR • " + escapeHtml(bankName),
      reasons,
      pillars: [
        { label: "Định dạng chuẩn QR", earned: 35, max: 35, status: "good" },
        { label: "Không chứa link độc", earned: 30, max: 30, status: "good" },
        { label: "Toàn vẹn dữ liệu", earned: crcValid === false ? 2 : 20, max: 20, status: crcValid === false ? "bad" : "good" },
        { label: "Minh bạch người nhận", earned: 13, max: 15, status: "good" }
      ]
    };
  }

  const urlCheck = analyzeUrlWithExtensionEngine(raw);
  if (urlCheck.valid) {
    urlCheck.reasons.unshift("Mã QR này không phải mã chuyển khoản ngân hàng mà chứa đường dẫn mở trang web bên ngoài.");
    return { kind: "qr_url", ...urlCheck };
  }

  return {
    kind: "qr_text",
    riskLevel: "caution",
    riskOutOf10: 4,
    verdictText: "Nội dung văn bản thuần trong mã QR",
    xrayHtml: "Văn bản QR",
    reasons: [
      "Nội dung giải mã không phải mã thanh toán VietQR tiêu chuẩn và không chứa đường dẫn web.",
      "Nội dung trích xuất: <strong>" + escapeHtml(raw.slice(0, 140)) + "</strong>"
    ],
    pillars: [
      { label: "Định dạng chuẩn QR", earned: 20, max: 35, status: "warn" },
      { label: "Không chứa link độc", earned: 30, max: 30, status: "good" },
      { label: "Toàn vẹn dữ liệu", earned: 15, max: 20, status: "good" },
      { label: "Mức độ an toàn", earned: 12, max: 15, status: "good" }
    ]
  };
}

function setExtraInfoFields(fields, statusText, statusClass) {
  const pill = document.getElementById("extra-status-pill");
  pill.textContent = statusText;
  pill.className = "status-badge " + statusClass;
  document.getElementById("info-ip").textContent = fields.ip || "Không xác định";
  document.getElementById("info-location").textContent = fields.location || "Không xác định";
  document.getElementById("info-asn").textContent = fields.asn || "Không xác định";
  document.getElementById("info-registrar").textContent = fields.registrar || "Không công bố";
  document.getElementById("info-created").textContent = fields.created || "Không công bố";
  document.getElementById("info-expires").textContent = fields.expires || "Không công bố";
  document.getElementById("info-updated").textContent = fields.updated || "Không công bố";

  const nsWrap = document.getElementById("info-nameservers");
  const nsList = fields.nameservers && fields.nameservers.length ? fields.nameservers : ["Không có bản ghi"];
  nsWrap.innerHTML = nsList.map((ns) => '<span class="ns-pill mono">' + escapeHtml(String(ns).toUpperCase()) + "</span>").join("");
}

async function fetchJsonWithTimeout(url, options = {}, timeoutMs = 6500) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const res = await fetch(url, { ...options, signal: ctrl.signal });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

function extractRdapRegistrar(rdap) {
  if (!rdap || !Array.isArray(rdap.entities)) return "";
  for (const ent of rdap.entities) {
    if (Array.isArray(ent.roles) && ent.roles.includes("registrar")) {
      const vcard = ent.vcardArray && ent.vcardArray[1];
      if (Array.isArray(vcard)) {
        const fnEntry = vcard.find((row) => row[0] === "fn");
        if (fnEntry && fnEntry[3]) return String(fnEntry[3]);
      }
      if (ent.handle) return String(ent.handle);
    }
  }
  return "";
}

async function fetchLiveDomainIntelAndScreenshot(urlAnalysis, token) {
  const hostname = urlAnalysis.hostname;
  const registrable = urlAnalysis.registrable;
  const fullUrl = urlAnalysis.url;

  setExtraInfoFields({
    ip: "Đang truy vấn...",
    location: "Đang truy vấn...",
    asn: "Đang truy vấn...",
    registrar: "Đang truy vấn...",
    created: "Đang truy vấn...",
    expires: "Đang truy vấn...",
    updated: "Đang truy vấn...",
    nameservers: ["ĐANG TẢI..."]
  }, "Đang tra cứu trực tuyến...", "badge-cyan");

  const shotImg = document.getElementById("shot-live-img");
  const shotVeil = document.getElementById("shot-veil");
  const shotFb = document.getElementById("shot-fallback-card");
  document.getElementById("shot-url-label").textContent = fullUrl;
  shotImg.style.display = "none";
  shotImg.classList.remove("blurred");
  shotVeil.classList.remove("visible");
  shotFb.style.display = "flex";
  document.getElementById("shot-fb-badge").className = "status-badge badge-cyan";
  document.getElementById("shot-fb-badge").textContent = "Đang chụp trang trực tiếp...";
  document.getElementById("shot-fb-title").textContent = hostname;
  document.getElementById("shot-fb-desc").textContent = "Đang lấy khung hình hiển thị thực tế của địa chỉ web để bạn kiểm tra an toàn.";

  const vpParam = state.viewportMode === "mobile"
    ? "&viewport.width=390&viewport.height=780&viewport.isMobile=true"
    : "&viewport.width=1280&viewport.height=800";

  const [dnsA, dnsNs, rdap, microlink] = await Promise.all([
    fetchJsonWithTimeout("https://cloudflare-dns.com/dns-query?name=" + encodeURIComponent(hostname) + "&type=A", { headers: { Accept: "application/dns-json" } }, 5500),
    fetchJsonWithTimeout("https://cloudflare-dns.com/dns-query?name=" + encodeURIComponent(registrable) + "&type=NS", { headers: { Accept: "application/dns-json" } }, 5500),
    fetchJsonWithTimeout("https://rdap.org/domain/" + encodeURIComponent(registrable), {}, 6500),
    fetchJsonWithTimeout("https://api.microlink.io/?url=" + encodeURIComponent(fullUrl) + "&screenshot=true&meta=true" + vpParam, {}, 8500)
  ]);

  if (token !== state.lookupToken) return;

  let ipAddr = "";
  if (dnsA && Array.isArray(dnsA.Answer)) {
    const aRec = dnsA.Answer.find((r) => r.type === 1 && r.data);
    if (aRec) ipAddr = aRec.data;
  }

  let ipGeo = null;
  if (ipAddr) {
    ipGeo = await fetchJsonWithTimeout("https://ipwho.is/" + encodeURIComponent(ipAddr), {}, 5000);
  }
  if (token !== state.lookupToken) return;

  const nsRecords = [];
  if (rdap && Array.isArray(rdap.nameservers)) {
    for (const ns of rdap.nameservers) {
      if (ns.ldhName) nsRecords.push(ns.ldhName.replace(/\.$/, ""));
    }
  }
  if (nsRecords.length === 0 && dnsNs && Array.isArray(dnsNs.Answer)) {
    for (const r of dnsNs.Answer) {
      if (r.type === 2 && r.data) nsRecords.push(String(r.data).replace(/\.$/, ""));
    }
  }

  let regDateIso = "";
  let expDateIso = "";
  let updDateIso = "";
  if (rdap && Array.isArray(rdap.events)) {
    for (const ev of rdap.events) {
      if (ev.eventAction === "registration") regDateIso = ev.eventDate;
      if (ev.eventAction === "expiration") expDateIso = ev.eventDate;
      if (ev.eventAction === "last changed" || ev.eventAction === "last update of RDAP database") {
        if (!updDateIso) updDateIso = ev.eventDate;
      }
    }
  }

  const registrarName = extractRdapRegistrar(rdap);
  const hasDns = Boolean(ipAddr);

  setExtraInfoFields({
    ip: ipAddr || "Chưa phân giải IP (tên miền ảo hoặc đã bị gỡ)",
    location: ipGeo && ipGeo.success !== false
      ? [ipGeo.city, ipGeo.country].filter(Boolean).join(", ")
      : (hasDns ? "Đang ẩn vị trí" : "Không có máy chủ phản hồi"),
    asn: ipGeo && ipGeo.connection
      ? ("AS" + (ipGeo.connection.asn || "") + " " + (ipGeo.connection.org || ipGeo.connection.isp || "")).trim()
      : (hasDns ? "Hạ tầng mạng công cộng" : "Không xác định"),
    registrar: registrarName || (registrable.endsWith(".vn") ? "Trung tâm Internet Việt Nam (VNNIC)" : "Ẩn danh / Chưa đăng ký công khai"),
    created: regDateIso ? formatViDate(regDateIso) : "Không công bố hồ sơ",
    expires: expDateIso ? formatViDate(expDateIso) : "Không công bố hồ sơ",
    updated: updDateIso ? formatViDate(updDateIso) : formatViDate(new Date().toISOString()),
    nameservers: nsRecords.length ? nsRecords.slice(0, 8) : ["KHÔNG PHẢN HỒI NS"]
  }, hasDns ? "Dữ liệu trực tuyến" : "Tên miền không phản hồi", hasDns ? "badge-safe" : "badge-warning");

  if (regDateIso) {
    const ageDays = Math.max(0, Math.floor((Date.now() - new Date(regDateIso).getTime()) / 86400000));
    const firstLi = document.querySelector("#res-bullets li");
    if (firstLi) {
      if (ageDays <= 30 && urlAnalysis.riskLevel !== "safe") {
        const extraWarn = document.createElement("li");
        extraWarn.innerHTML = "Hồ sơ tên miền ghi nhận mới tạo cách đây <strong>" + ageDays + " ngày</strong> (" + escapeHtml(formatViDate(regDateIso)) + ") — dấu hiệu rất điển hình của trang lừa đảo dựng thời vụ.";
        document.getElementById("res-bullets").prepend(extraWarn);
      } else if (urlAnalysis.riskLevel === "safe" && registrarName) {
        const extraSafe = document.createElement("li");
        extraSafe.innerHTML = "Tên miền <strong>" + escapeHtml(registrable) + "</strong> được đăng ký từ ngày <strong>" + escapeHtml(formatViDate(regDateIso)) + "</strong>" + (expDateIso ? " và hết hạn ngày <strong>" + escapeHtml(formatViDate(expDateIso)) + "</strong>" : "") + ", do <strong>" + escapeHtml(registrarName) + "</strong> quản lý hợp pháp.";
        document.getElementById("res-bullets").prepend(extraSafe);
      }
    }
  }

  const shotUrl = microlink && microlink.status === "success" && microlink.data && microlink.data.screenshot && microlink.data.screenshot.url
    ? microlink.data.screenshot.url
    : (hasDns ? "https://s.wordpress.com/mshots/v1/" + encodeURIComponent(fullUrl) + "?w=" + (state.viewportMode === "mobile" ? "400" : "1200") : "");

  if (shotUrl) {
    shotImg.onload = () => {
      if (token !== state.lookupToken) return;
      shotFb.style.display = "none";
      shotImg.style.display = "block";
      if (urlAnalysis.riskLevel === "danger") {
        shotImg.classList.add("blurred");
        shotVeil.classList.add("visible");
      } else {
        shotImg.classList.remove("blurred");
        shotVeil.classList.remove("visible");
      }
    };
    shotImg.onerror = () => {
      if (token !== state.lookupToken) return;
      shotImg.style.display = "none";
      shotVeil.classList.remove("visible");
      shotFb.style.display = "flex";
      document.getElementById("shot-fb-badge").className = urlAnalysis.riskLevel === "danger" ? "status-badge badge-danger" : "status-badge badge-warning";
      document.getElementById("shot-fb-badge").textContent = "Không thể chụp trực tiếp trang đích";
      document.getElementById("shot-fb-title").textContent = hostname;
      document.getElementById("shot-fb-desc").textContent = "Trang đích từ chối kết nối chụp tự động hoặc tên miền giả mạo đã ngưng phản hồi máy chủ.";
    };
    shotImg.src = shotUrl;
  } else {
    shotImg.style.display = "none";
    shotVeil.classList.remove("visible");
    shotFb.style.display = "flex";
    document.getElementById("shot-fb-badge").className = urlAnalysis.riskLevel === "danger" ? "status-badge badge-danger" : "status-badge badge-warning";
    document.getElementById("shot-fb-badge").textContent = urlAnalysis.riskLevel === "danger" ? "Đã cách ly cảnh báo giả mạo" : "Chưa có phản hồi máy chủ web";
    document.getElementById("shot-fb-title").textContent = hostname;
    document.getElementById("shot-fb-desc").textContent = urlAnalysis.riskLevel === "danger"
      ? "Tên miền nằm trong nhóm nguy cơ giả mạo cao và hiện không có máy chủ chính thống phản hồi. Tuyệt đối không truy cập hoặc nhập mật khẩu."
      : "Tên miền hiện chưa trỏ địa chỉ máy chủ web công khai nên chưa thể ghi nhận ảnh chụp màn hình.";
  }
}

function renderAiResultCard(res) {
  document.getElementById("res-xray-domain").innerHTML = res.xrayHtml || "--";

  const banner = document.getElementById("res-verdict-banner");
  banner.textContent = res.verdictText;
  banner.className = "verdict-banner " + (res.riskLevel === "danger" ? "verdict-danger" : res.riskLevel === "caution" ? "verdict-caution" : "verdict-safe");

  const riskPill = document.getElementById("res-risk-pill");
  riskPill.textContent = res.riskOutOf10 + "/10";
  riskPill.className = "risk-score-pill mono " + (res.riskLevel === "danger" ? "badge-danger" : res.riskLevel === "caution" ? "badge-warning" : "badge-safe");

  const brandInfo = document.getElementById("res-brand-info");
  const officialWrap = document.getElementById("res-official-action");
  const officialLink = document.getElementById("res-official-link");

  if (res.matchedBrand) {
    if (res.isOfficial) {
      brandInfo.style.color = "var(--text-safe)";
      brandInfo.textContent = "✓ Trang chính thức của " + res.matchedBrand.name;
      officialWrap.style.display = "none";
    } else {
      brandInfo.style.color = "var(--text-danger)";
      brandInfo.textContent = "⚠ Cảnh báo nhái " + res.matchedBrand.name + (res.matchedBrand.hotline ? " • Tổng đài: " + res.matchedBrand.hotline : "");
      officialWrap.style.display = "block";
      officialLink.href = res.matchedBrand.officialUrl;
      officialLink.textContent = "Mở trang thật " + res.matchedBrand.officialDomains[0] + " ↗";
    }
  } else {
    brandInfo.textContent = "";
    officialWrap.style.display = "none";
  }

  document.getElementById("res-bullets").innerHTML = res.reasons.map((r) => "<li>" + r + "</li>").join("");

  const pillarsEl = document.getElementById("res-pillars");
  pillarsEl.innerHTML = (res.pillars || []).map((p) => {
    const pct = Math.max(5, Math.round((p.earned / p.max) * 100));
    return (
      '<div class="bm-bar-row">' +
      '<span class="bm-bar-label">' + escapeHtml(p.label) + "</span>" +
      '<div class="bm-bar-track"><div class="bm-bar-fill ' + p.status + '" style="width:' + pct + '%"></div></div>' +
      '<span class="bm-bar-val mono">' + p.earned + "/" + p.max + "</span>" +
      "</div>"
    );
  }).join("");

  document.getElementById("res-updated-at").textContent = "Ngày cập nhật: " + formatNowVi();

  const upsellBox = document.getElementById("res-ext-upsell");
  const upsellText = document.getElementById("res-ext-upsell-text");
  if (upsellBox && upsellText) {
    upsellBox.classList.toggle("is-urgent", res.riskLevel === "danger" || res.riskLevel === "caution");
    if (res.riskLevel === "danger") {
      upsellText.innerHTML =
        "Trên <strong>Tiện ích ShieldLink · Keri AI thật</strong>, địa chỉ rủi ro cao này sẽ bị <strong>chặn trực tiếp ở lớp mạng MV3</strong>, <strong>Form Guard khóa cứng ô mật khẩu &amp; OTP</strong> trên trang đích, đồng thời <strong>Keri AI Side Panel</strong> đối chiếu thêm OSINT đa nguồn &amp; ML cục bộ (Web Demo chỉ mô phỏng kiểm tra tĩnh).";
    } else if (res.riskLevel === "caution") {
      upsellText.innerHTML =
        "Web Demo mới kiểm tra phần quy tắc rút gọn trên trình duyệt. Khi dùng <strong>Tiện ích ShieldLink · Keri AI</strong>, hệ thống phân tích sâu thêm nội dung trang thật, hành vi biểu mẫu, Security DNS 1.1.1.2 và dữ liệu tình báo cộng đồng.";
    } else {
      upsellText.innerHTML =
        "Bản Web Demo này chỉ mô phỏng kiểm tra thủ công cho nội dung bạn vừa dán. Cài <strong>Tiện ích ShieldLink · Keri AI</strong> để bảo vệ ngầm 0ms trên mọi tab, quét QR khi di chuột trực tiếp và hỏi đáp cùng Keri AI Side Panel.";
    }
  }
}

async function runTryAnalysis() {
  const token = ++state.lookupToken;
  const rawInput = document.getElementById("try-input").value.trim();
  document.getElementById("report-target-input").value = rawInput;

  if (state.tryMode === "sms") {
    const smsRes = analyzeSmsMessage(rawInput);
    state.currentRiskLevel = smsRes.riskLevel;
    renderAiResultCard(smsRes);
    if (smsRes.extractedUrlRes && smsRes.extractedUrlRes.valid) {
      state.currentTargetUrl = smsRes.extractedUrlRes.url;
      await fetchLiveDomainIntelAndScreenshot(smsRes.extractedUrlRes, token);
    } else {
      setExtraInfoFields({
        ip: "Không chứa đường dẫn web",
        location: "Tin nhắn văn bản",
        asn: "Phân tích nội dung trực tiếp",
        registrar: "Không áp dụng",
        created: "Không áp dụng",
        expires: "Không áp dụng",
        updated: formatViDate(new Date().toISOString()),
        nameservers: ["KHÔNG CÓ URL TRONG TIN NHẮN"]
      }, "Phân tích SMS", "badge-cyan");

      document.getElementById("shot-live-img").style.display = "none";
      document.getElementById("shot-veil").classList.remove("visible");
      const fb = document.getElementById("shot-fallback-card");
      fb.style.display = "flex";
      document.getElementById("shot-url-label").textContent = "Xem trước nội dung tin nhắn";
      document.getElementById("shot-fb-badge").className = smsRes.riskLevel === "danger" ? "status-badge badge-danger" : "status-badge badge-safe";
      document.getElementById("shot-fb-badge").textContent = "Nội dung tin nhắn đang kiểm tra";
      document.getElementById("shot-fb-title").textContent = "Bản xem trước tin nhắn SMS";
      document.getElementById("shot-fb-desc").textContent = rawInput || "Chưa có nội dung tin nhắn.";
    }
    return;
  }

  if (state.tryMode === "qr") {
    const qrRes = analyzeQrPayload(rawInput);
    state.currentRiskLevel = qrRes.riskLevel;
    renderAiResultCard(qrRes);

    if (qrRes.kind === "qr_url") {
      state.currentTargetUrl = qrRes.url;
      await fetchLiveDomainIntelAndScreenshot(qrRes, token);
      return;
    }

    if (qrRes.kind === "vietqr") {
      setExtraInfoFields({
        ip: "Chuyển khoản trực tiếp nội địa",
        location: "Việt Nam",
        asn: qrRes.bankName,
        registrar: "Số tài khoản: " + qrRes.accountNumber,
        created: "Người thụ hưởng: " + qrRes.merchantName,
        expires: "Số tiền: " + qrRes.formattedAmount,
        updated: qrRes.crcValid === false ? "Sai lệch mã kiểm chứng!" : "Toàn vẹn dữ liệu hợp lệ ✓",
        nameservers: ["VIETQR", "BIN-" + (qrRes.bankBin || "VN")]
      }, "Đã giải mã VietQR", qrRes.crcValid === false ? "badge-danger" : "badge-safe");

      document.getElementById("shot-live-img").style.display = "none";
      document.getElementById("shot-veil").classList.remove("visible");
      const fb = document.getElementById("shot-fallback-card");
      fb.style.display = "flex";
      document.getElementById("shot-url-label").textContent = "Thẻ thông tin chuyển khoản VietQR";
      document.getElementById("shot-fb-badge").className = qrRes.crcValid === false ? "status-badge badge-danger" : "status-badge badge-safe";
      document.getElementById("shot-fb-badge").textContent = "Thông tin người nhận từ mã QR";
      document.getElementById("shot-fb-title").textContent = qrRes.merchantName + " • " + qrRes.formattedAmount;
      document.getElementById("shot-fb-desc").textContent = "Ngân hàng: " + qrRes.bankName + " • STK: " + qrRes.accountNumber + ". Luôn đối chiếu tên người nhận trước khi bấm xác nhận chuyển tiền.";
      return;
    }

    setExtraInfoFields({
      ip: "Không chứa địa chỉ mạng",
      location: "Mã QR văn bản",
      asn: "Không áp dụng",
      registrar: "Không áp dụng",
      created: "--",
      expires: "--",
      updated: formatViDate(new Date().toISOString()),
      nameservers: ["QR-TEXT"]
    }, "Mã văn bản", "badge-warning");
    return;
  }

  const urlRes = analyzeUrlWithExtensionEngine(rawInput);
  if (!urlRes.valid) {
    renderAiResultCard({
      xrayHtml: escapeHtml(rawInput || "Chưa nhập địa chỉ"),
      verdictText: "Định dạng địa chỉ chưa hợp lệ",
      riskLevel: "caution",
      riskOutOf10: 5,
      reasons: [escapeHtml(urlRes.errorVi), "Nếu bạn muốn kiểm tra nội dung tin nhắn hoặc mã chuyển khoản, hãy chọn chế độ <strong>Tin nhắn SMS</strong> hoặc <strong>Giải mã VietQR</strong> ở phía trên."],
      pillars: []
    });
    return;
  }

  state.currentTargetUrl = urlRes.url;
  state.currentRiskLevel = urlRes.riskLevel;
  renderAiResultCard(urlRes);
  await fetchLiveDomainIntelAndScreenshot(urlRes, token);
}

async function handleImageFile(file) {
  if (!file || !file.type.startsWith("image/")) return;
  const token = ++state.lookupToken;
  const reader = new FileReader();
  const dataUrl = await new Promise((resolve) => {
    reader.onload = () => resolve(String(reader.result || ""));
    reader.readAsDataURL(file);
  });

  const shotImg = document.getElementById("shot-live-img");
  const shotFb = document.getElementById("shot-fallback-card");
  const shotVeil = document.getElementById("shot-veil");
  shotVeil.classList.remove("visible");
  shotImg.classList.remove("blurred");
  shotFb.style.display = "none";
  shotImg.src = dataUrl;
  shotImg.style.display = "block";
  document.getElementById("shot-url-label").textContent = "Ảnh tải lên: " + file.name;
  document.getElementById("report-target-input").value = "Ảnh đính kèm: " + file.name;

  let decodedQrValue = "";
  if ("BarcodeDetector" in window) {
    try {
      const imgBitmap = await createImageBitmap(file);
      const detector = new window.BarcodeDetector({ formats: ["qr_code"] });
      const codes = await detector.detect(imgBitmap);
      if (codes && codes.length > 0 && codes[0].rawValue) {
        decodedQrValue = codes[0].rawValue;
      }
    } catch {
      decodedQrValue = "";
    }
  }

  if (token !== state.lookupToken) return;

  if (decodedQrValue) {
    const qrRes = analyzeQrPayload(decodedQrValue);
    qrRes.reasons.unshift("Đã tự động quét và giải mã thành công mã QR có trong bức ảnh tải lên.");
    renderAiResultCard(qrRes);
    setExtraInfoFields({
      ip: qrRes.kind === "qr_url" ? qrRes.hostname : "Mã QR trong ảnh",
      location: "Trích xuất từ tệp ảnh " + file.name,
      asn: qrRes.bankName || "Đường dẫn giải mã từ ảnh QR",
      registrar: qrRes.accountNumber ? ("STK: " + qrRes.accountNumber) : decodedQrValue.slice(0, 60),
      created: qrRes.merchantName || formatViDate(new Date().toISOString()),
      expires: qrRes.formattedAmount || "Kiểm tra trực tiếp",
      updated: formatViDate(new Date().toISOString()),
      nameservers: ["QR-IMAGE-DETECTED"]
    }, "Đã đọc mã QR trong ảnh", qrRes.riskLevel === "danger" ? "badge-danger" : "badge-safe");
    return;
  }

  renderAiResultCard({
    xrayHtml: escapeHtml(file.name),
    verdictText: "Đã nạp ảnh chụp màn hình để kiểm tra",
    riskLevel: "caution",
    riskOutOf10: 3,
    reasons: [
      "Tệp ảnh <strong>" + escapeHtml(file.name) + "</strong> (" + Math.max(1, Math.round(file.size / 1024)) + " KB) đã được hiển thị trong khung xem trước bên phải.",
      "Không phát hiện mã QR nhúng trực tiếp trong bức ảnh này.",
      "Lưu ý kiểm tra kỹ thanh địa chỉ trong ảnh chụp màn hình: tuyệt đối không chuyển tiền nếu bên kia hối thúc qua tin nhắn hoặc gửi biên lai chỉnh sửa phông chữ.",
      "Nếu đây là ảnh chụp trang web đáng ngờ, bạn có thể gõ địa chỉ web đó sang tab <strong>Kiểm tra Link</strong> hoặc bấm nút <strong>Báo cáo</strong> ở cột phải."
    ],
    pillars: [
      { label: "Định dạng tệp ảnh", earned: 35, max: 35, status: "good" },
      { label: "Quét mã QR ẩn", earned: 30, max: 30, status: "good" },
      { label: "Cảnh báo biên lai giả", earned: 14, max: 20, status: "warn" },
      { label: "An toàn dữ liệu", earned: 15, max: 15, status: "good" }
    ]
  });

  setExtraInfoFields({
    ip: "Tệp hình ảnh người dùng chọn",
    location: file.type,
    asn: "Dung lượng: " + Math.max(1, Math.round(file.size / 1024)) + " KB",
    registrar: "Không phát hiện mã QR nhúng",
    created: formatViDate(new Date(file.lastModified || Date.now()).toISOString()),
    expires: "Không áp dụng",
    updated: formatViDate(new Date().toISOString()),
    nameservers: ["IMAGE-INSPECT"]
  }, "Đã đọc tệp ảnh", "badge-cyan");
}

function setTryMode(mode, optionalSample) {
  state.tryMode = mode;
  document.querySelectorAll(".mode-pill-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.tryMode === mode);
  });

  const textBox = document.getElementById("try-text-box");
  const imgBox = document.getElementById("try-image-box");
  const input = document.getElementById("try-input");

  if (mode === "image") {
    textBox.classList.add("hidden-view");
    imgBox.classList.remove("hidden-view");
    return;
  }

  imgBox.classList.add("hidden-view");
  textBox.classList.remove("hidden-view");

  if (optionalSample !== undefined) {
    input.value = optionalSample;
  } else if (mode === "link" && (!input.value || input.value.startsWith("000201") || input.value.includes(" "))) {
    input.value = "https://github.com";
  } else if (mode === "sms" && !input.value.includes(" ")) {
    input.value = "Tài khoản VCB sắp bị khóa sau 24h, cập nhật sinh trắc học ngay tại https://vcb-xacthuc-sinh-trac-hoc.top/verify";
  } else if (mode === "qr" && !input.value.startsWith("000201")) {
    input.value = "00020101021138540010A00000072701240006970436011001234567890208QRIBFTTA530370454061500005802VN5912CAFE SAI GON63040D4A";
  }

  const placeholders = {
    link: "Dán đường dẫn web cần kiểm tra (ví dụ: https://github.com hoặc https://techcornbank.com)...",
    sms: "Dán nội dung tin nhắn đáng ngờ để kiểm tra ngôn từ hù dọa và đường dẫn ẩn...",
    qr: "Dán chuỗi dữ liệu mã VietQR (000201...) hoặc đường dẫn giải mã từ mã QR..."
  };
  input.placeholder = placeholders[mode] || placeholders.link;
  runTryAnalysis();
}

function switchScreen(screen, opts = {}) {
  state.activeScreen = screen;
  const landingEl = document.getElementById("view-landing");
  const tryEl = document.getElementById("view-try");
  const navLanding = document.getElementById("nav-btn-landing");
  const navTry = document.getElementById("nav-btn-try");
  const headerTryBtn = document.getElementById("header-try-btn");

  if (screen === "try") {
    landingEl.classList.add("hidden-view");
    tryEl.classList.remove("hidden-view");
    navLanding.classList.remove("active-screen");
    navTry.classList.add("active-screen");
    headerTryBtn.textContent = "Đang ở Màn hình Dùng thử";
    window.scrollTo({ top: 0, behavior: "smooth" });
    setTryMode(opts.mode || state.tryMode, opts.input);
  } else {
    tryEl.classList.add("hidden-view");
    landingEl.classList.remove("hidden-view");
    navTry.classList.remove("active-screen");
    navLanding.classList.add("active-screen");
    headerTryBtn.textContent = "Dùng thử bản Web";
    if (!opts.keepScroll) window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

function initShowcaseTabs() {
  const urlPill = document.getElementById("showcase-url");
  const urlText = document.getElementById("showcase-url-text");
  const badgeEl = document.getElementById("showcase-badge");
  const titleEl = document.getElementById("showcase-title");
  const descEl = document.getElementById("showcase-desc");
  const lock1El = document.getElementById("showcase-lock-1");
  const lock2El = document.getElementById("showcase-lock-2");
  const scoreEl = document.getElementById("showcase-score");

  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const item = showcaseData[btn.dataset.tab];
      if (!item) return;

      urlPill.className = "address-pill mono" + (item.tone === "warn" ? " tone-warn" : item.tone === "cyan" ? " tone-cyan" : "");
      urlText.textContent = item.url;
      badgeEl.className = item.badgeClass;
      badgeEl.textContent = item.badge;
      titleEl.textContent = item.title;
      descEl.textContent = item.desc;
      lock1El.textContent = item.lock1;
      lock2El.textContent = item.lock2;
      scoreEl.className = item.scoreClass;
      scoreEl.textContent = item.score;

      document.getElementById("f1-title").textContent = item.f1[0];
      document.getElementById("f1-desc").textContent = item.f1[1];
      document.getElementById("f2-title").textContent = item.f2[0];
      document.getElementById("f2-desc").textContent = item.f2[1];
      document.getElementById("f3-title").textContent = item.f3[0];
      document.getElementById("f3-desc").textContent = item.f3[1];
    });
  });
}

function initBrandsDrawer() {
  const listEl = document.getElementById("brands-chip-list");
  listEl.innerHTML = PROTECTED_BRANDS.map((b) => (
    '<button type="button" class="brand-item-chip" data-brand-url="' + escapeHtml(b.officialUrl) + '" title="' + escapeHtml(b.officialDomains[0]) + '">' +
    escapeHtml(b.name) +
    "</button>"
  )).join("");

  listEl.querySelectorAll(".brand-item-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      document.getElementById("brands-drawer").classList.remove("open");
      setTryMode("link", chip.dataset.brandUrl);
    });
  });

  document.getElementById("btn-toggle-brands").addEventListener("click", () => {
    document.getElementById("brands-drawer").classList.toggle("open");
  });

  document.getElementById("btn-close-brands").addEventListener("click", () => {
    document.getElementById("brands-drawer").classList.remove("open");
  });
}

function initEvents() {
  initShowcaseTabs();
  initBrandsDrawer();

  document.getElementById("nav-btn-landing").addEventListener("click", () => switchScreen("landing"));
  document.getElementById("nav-btn-try").addEventListener("click", () => switchScreen("try"));

  document.querySelectorAll(".js-go-landing").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      switchScreen("landing");
    });
  });

  document.querySelectorAll(".js-landing-anchor").forEach((link) => {
    link.addEventListener("click", (e) => {
      const href = link.getAttribute("href");
      if (state.activeScreen !== "landing") {
        e.preventDefault();
        switchScreen("landing", { keepScroll: true });
        setTimeout(() => {
          const target = href ? document.querySelector(href) : null;
          if (target) target.scrollIntoView({ behavior: "smooth" });
        }, 60);
      }
    });
  });

  document.querySelectorAll(".js-open-try").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      const presetUrl = btn.dataset.presetUrl;
      switchScreen("try", presetUrl ? { mode: "link", input: presetUrl } : {});
    });
  });

  document.querySelectorAll(".js-scenario-try").forEach((card) => {
    card.addEventListener("click", () => {
      switchScreen("try", {
        mode: card.dataset.mode || "link",
        input: card.dataset.input || ""
      });
    });
  });

  document.querySelectorAll(".mode-pill-btn").forEach((btn) => {
    btn.addEventListener("click", () => setTryMode(btn.dataset.tryMode));
  });

  document.querySelectorAll(".try-preset-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      setTryMode(btn.dataset.pMode || "link", btn.dataset.pVal || "");
    });
  });

  document.getElementById("try-analyze-form").addEventListener("submit", (e) => {
    e.preventDefault();
    runTryAnalysis();
  });

  document.getElementById("btn-reanalyze").addEventListener("click", () => {
    runTryAnalysis();
  });

  document.querySelectorAll(".ext-toggle-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      const key = chip.dataset.extSw;
      state.extSwitches[key] = !state.extSwitches[key];
      const on = state.extSwitches[key];
      chip.classList.toggle("off", !on);
      const labelBase = key === "homograph" ? "Mô phỏng đồng tự" : "Mô phỏng khóa OTP";
      chip.textContent = "● " + labelBase + ": " + (on ? "BẬT" : "TẮT");
      if (state.tryMode !== "image") runTryAnalysis();
    });
  });

  const vpDesktop = document.getElementById("vp-desktop-btn");
  const vpMobile = document.getElementById("vp-mobile-btn");
  const shotWindow = document.getElementById("shot-window");

  vpDesktop.addEventListener("click", () => {
    state.viewportMode = "desktop";
    vpDesktop.classList.add("active");
    vpMobile.classList.remove("active");
    shotWindow.classList.remove("mobile-vp");
    if (state.tryMode === "link") runTryAnalysis();
  });

  vpMobile.addEventListener("click", () => {
    state.viewportMode = "mobile";
    vpMobile.classList.add("active");
    vpDesktop.classList.remove("active");
    shotWindow.classList.add("mobile-vp");
    if (state.tryMode === "link") runTryAnalysis();
  });

  document.getElementById("btn-unblur-shot").addEventListener("click", () => {
    document.getElementById("shot-live-img").classList.remove("blurred");
    document.getElementById("shot-veil").classList.remove("visible");
  });

  const imgInput = document.getElementById("try-image-file");
  const dropzone = document.getElementById("image-dropzone");

  imgInput.addEventListener("change", () => {
    if (imgInput.files && imgInput.files[0]) handleImageFile(imgInput.files[0]);
  });

  dropzone.addEventListener("dragover", (e) => {
    e.preventDefault();
    dropzone.classList.add("dragging");
  });

  dropzone.addEventListener("dragleave", () => {
    dropzone.classList.remove("dragging");
  });

  dropzone.addEventListener("drop", (e) => {
    e.preventDefault();
    dropzone.classList.remove("dragging");
    if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleImageFile(e.dataTransfer.files[0]);
    }
  });

  window.addEventListener("paste", (e) => {
    if (state.activeScreen !== "try") return;
    const items = Array.from((e.clipboardData && e.clipboardData.items) || []);
    const imgItem = items.find((it) => it.type.startsWith("image/"));
    if (imgItem) {
      const file = imgItem.getAsFile();
      if (file) {
        setTryMode("image");
        handleImageFile(file);
      }
    }
  });

  const reportDrawer = document.getElementById("report-drawer");
  const reportMsg = document.getElementById("report-status-msg");
  document.getElementById("btn-toggle-report").addEventListener("click", () => {
    reportDrawer.classList.toggle("open");
    reportMsg.style.display = "none";
  });

  reportDrawer.addEventListener("submit", async (e) => {
    e.preventDefault();
    const submitBtn = document.getElementById("btn-submit-report");
    submitBtn.disabled = true;
    submitBtn.textContent = "Đang gửi báo cáo...";
    const payload = {
      target: document.getElementById("report-target-input").value.trim(),
      category: document.getElementById("report-category-input").value,
      note: document.getElementById("report-note-input").value.trim(),
      reportedAt: new Date().toISOString()
    };
    await fetchJsonWithTimeout("https://httpbin.org/post", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    }, 4500);
    submitBtn.disabled = false;
    submitBtn.textContent = "Gửi báo cáo cảnh báo";
    reportMsg.style.display = "block";
    reportMsg.textContent = "✓ Đã ghi nhận báo cáo trực tuyến cho địa chỉ " + payload.target + ". Cảm ơn bạn đã chung tay bảo vệ cộng đồng!";
    document.getElementById("report-note-input").value = "";
  });

  const heroInstallDropdown = document.getElementById("hero-install-dropdown");
  const heroInstallToggle = document.getElementById("hero-install-toggle");
  const heroInstallMenu = document.getElementById("hero-install-menu");

  function setHeroInstallOpen(open) {
    if (!heroInstallDropdown || !heroInstallToggle) return;
    heroInstallDropdown.classList.toggle("is-open", open);
    heroInstallToggle.setAttribute("aria-expanded", open ? "true" : "false");
  }

  if (heroInstallToggle && heroInstallDropdown) {
    heroInstallToggle.addEventListener("click", (e) => {
      e.stopPropagation();
      const nextOpen = !heroInstallDropdown.classList.contains("is-open");
      setHeroInstallOpen(nextOpen);
    });

    if (heroInstallMenu) {
      heroInstallMenu.querySelectorAll("a, button").forEach((el) => {
        el.addEventListener("click", (e) => {
          if (el.classList.contains("is-locked") || el.getAttribute("aria-disabled") === "true") {
            e.preventDefault();
            e.stopPropagation();
            return;
          }
          setHeroInstallOpen(false);
        });
      });
    }

    document.addEventListener("click", (e) => {
      if (!heroInstallDropdown.contains(e.target)) {
        setHeroInstallOpen(false);
      }
    });
  }

  const installModal = document.getElementById("install-modal");
  document.querySelectorAll(".js-open-install").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      setHeroInstallOpen(false);
      installModal.classList.add("open");
    });
  });

  document.querySelectorAll(".js-close-install").forEach((btn) => {
    btn.addEventListener("click", () => installModal.classList.remove("open"));
  });

  installModal.addEventListener("click", (e) => {
    if (e.target === installModal) installModal.classList.remove("open");
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      setHeroInstallOpen(false);
      installModal.classList.remove("open");
    }
  });

  if (window.location.hash === "#dung-thu") {
    switchScreen("try");
  }
}

async function initEdgeApprovalGate() {
  const edgeLinks = Array.from(document.querySelectorAll("[data-edge-store-link]"));
  if (edgeLinks.length === 0) return;

  edgeLinks.forEach((el) => {
    el.addEventListener("click", (e) => {
      if (el.classList.contains("is-locked") || el.getAttribute("aria-disabled") === "true") {
        e.preventDefault();
        e.stopPropagation();
      }
    });
  });

  try {
    const cacheBucket = Math.floor(Date.now() / 300000);
    const res = await fetch(`edge-status.json?b=${cacheBucket}`, { cache: "no-store" });
    if (!res.ok) return;
    const data = await res.json();
    if (!data || typeof data !== "object") return;

    const targetVer = typeof data.targetVersion === "string" && data.targetVersion ? data.targetVersion : "0.3.8";
    const liveVer = typeof data.liveVersion === "string" && data.liveVersion ? data.liveVersion : "0.2.0";

    if (data.approved === true && typeof data.storeUrl === "string" && data.storeUrl.startsWith("https://")) {
      edgeLinks.forEach((el) => {
        const kind = el.getAttribute("data-edge-store-link");
        el.classList.remove("is-locked");
        el.setAttribute("aria-disabled", "false");
        el.removeAttribute("tabindex");
        el.setAttribute("href", data.storeUrl);
        el.setAttribute("target", "_blank");
        el.setAttribute("rel", "noopener noreferrer");

        const tag = el.querySelector("[data-edge-tag]");
        if (tag) {
          tag.classList.remove("is-pending");
          tag.classList.add("is-official");
          tag.textContent = kind === "dropdown" ? `Chính thức · v${liveVer}` : "Chính thức · 1 chạm";
        }

        const sub = el.querySelector("[data-edge-sub]");
        if (sub) {
          sub.textContent =
            kind === "dropdown"
              ? "Cài 1 chạm trên Microsoft Edge"
              : "Dành cho Microsoft Edge — mở trang Add-on và bấm Nhận / Get.";
        }

        const arrow = el.querySelector("[data-edge-arrow]");
        if (arrow) {
          arrow.textContent = "↗";
        }
      });
    } else if (data.approved === false) {
      edgeLinks.forEach((el) => {
        const kind = el.getAttribute("data-edge-store-link");
        const tag = el.querySelector("[data-edge-tag]");
        if (tag) {
          tag.textContent = `Đang chờ duyệt v${targetVer}`;
        }
        const sub = el.querySelector("[data-edge-sub]");
        if (sub) {
          sub.textContent =
            kind === "dropdown"
              ? `Store đang duyệt v${targetVer} (hiện v${liveVer}) · Dùng bản .zip bên dưới`
              : `Microsoft Edge Store đang duyệt v${targetVer} (hiện v${liveVer}) — tự mở khóa khi duyệt xong.`;
        }
      });
    }
  } catch {
    // Keep initial locked HTML state on transient fetch errors
  }
}

initEvents();
void initEdgeApprovalGate();
