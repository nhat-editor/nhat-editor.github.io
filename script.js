/* Nguyen Quang Nhat — portfolio interactions */
const $ = (selector, context = document) => context.querySelector(selector);
const $$ = (selector, context = document) => Array.from(context.querySelectorAll(selector));
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const hoverCapable = window.matchMedia("(hover: hover) and (pointer: fine)");

/* Analytics stays inactive until a real provider ID is supplied. */
const ANALYTICS_MEASUREMENT_ID = "";
function trackEvent(name, parameters = {}) {
  const label = parameters.project_title || parameters.label || "";
  if (typeof window.goatcounter?.count === "function") {
    window.goatcounter.count({
      path: label ? `${name}:${label}` : name,
      title: label || name,
      event: true,
    });
  }
  if (!ANALYTICS_MEASUREMENT_ID || typeof window.gtag !== "function") return;
  window.gtag("event", name, parameters);
}

/* ---------- Language ---------- */
const translations = {
  en: {

    "work.anim1.alt": "DaVinci Resolve Animations",
    "work.anim1.title": "DaVinci Resolve Animations",
    "work.anim1.brief": "Create dynamic animations using DaVinci Resolve.",
    "work.anim1.approach": "Fluid motion, clean typography, and precise keyframing.",
    "work.anim1.outcome": "Deliver a polished, high-energy visual experience.",
    "work.anim1.buttonTitle": "DaVinci Resolve Animations",
    "work.watchVideo": "Watch Video",

    "work.video6.alt": "Video Talking Head",
    "work.video6.title": "Video Talking Head",
    "work.video6.brief": "Turn raw footage into a clean, engaging talking head video.",
    "work.video6.approach": "Tight pacing, dynamic captions, and smooth transitions.",
    "work.video6.outcome": "Keep the viewer engaged from start to finish.",
    "work.video6.buttonTitle": "Video Talking Head",

    "about.cta": "Let’s work together",
    "about.intro.prefix": "I’m",
    "about.intro.suffix": ", a video editor and motion designer focused on clean storytelling, intentional pacing, and motion that supports the message.",
    "about.kicker": "02 — About Me",
    "about.portraitAlt": "Portrait of Nguyen Quang Nhat",
    "about.principle.detail": "Detail-focused",
    "about.principle.remote": "Remote-ready",
    "about.principle.story": "Story-led",
    "about.remote": "I work remotely with international creators and teams, shaping raw footage into videos that feel clear, polished, and easy to keep watching.",
    "about.skill.motion3d": "3D Motion Graphics",
    "about.skill.subtitles": "Dynamic Subtitles",
    "about.skill.talkingHead": "Talking Head Videos",
    "about.software": "Core Software",
    "about.specialties": "Key Specialties",
    "about.title.first": "Story first,",
    "about.title.second": "frames second.",
    "case.approach": "Approach:",
    "case.brief": "Brief:",
    "case.outcome": "Intended outcome:",
    "contact.email": "Email ↗",
    "contact.kicker": "05 — Contact",
    "contact.quick": "Quick Contact",
    "contact.quickLabel": "Jump to quick contact",
    "contact.title.first": "Let’s bring your",
    "contact.title.second": "video ideas to life.",
    "contact.upwork": "Upwork ↗",
    "contact.upworkCta": "Hire me on Upwork ↗",
    "expectations.communication.body": "Practical updates, direct questions, and no mystery around the next step.",
    "expectations.communication.title": "Clear communication",
    "expectations.delivery.body": "Predictable versions, tidy exports, and files prepared for the platforms that matter.",
    "expectations.delivery.title": "Organized delivery",
    "expectations.intro": "Not borrowed testimonials—just the standards I bring to every collaboration.",
    "expectations.kicker": "04 — Working Together",
    "expectations.story.body": "Effects serve the message. Rhythm, clarity, and audience attention come first.",
    "expectations.story.title": "Story-first decisions",
    "expectations.title": "What clients can expect",
    "footer.copyright": "© 2026 Nguyen Quang Nhat",
    "footer.top": "Back to top ↑",
    "hero.kicker": "Available worldwide",
    "hero.reelChip": "3D CAMERA · 60FPS",
    "hero.specialtiesLabel": "Editing specialties",
    "hero.start": "Start a Project",
    "hero.subtitle": "Video Editor & Motion Designer specializing in Talking Head, Documentary & 3D Camera Motion.",
    "hero.title": "Crafting Visual Stories That Keep Viewers Watching.",
    "hero.tools": "DaVinci Resolve Studio · Fusion 3D · Color & Sound",
    "hero.watch": "Watch Showreel",
    "language.label": "Language",
    "meta.description": "Video editor and motion designer creating story-first talking head videos, product films, social campaigns, and clean motion graphics for international clients.",
    "meta.title": "Nguyen Quang Nhat — Video Editor & Motion Designer",
    "modal.close": "Close preview",
    "modal.defaultTitle": "Project preview",
    "modal.iframeTitle": "Project video",
    "nav.about": "About",
    "nav.closeMenu": "Close menu",
    "nav.contact": "Contact",
    "nav.homeLabel": "Nguyen Quang Nhat — home",
    "nav.mobileLabel": "Mobile navigation",
    "nav.openMenu": "Open menu",
    "nav.primaryLabel": "Primary navigation",
    "nav.process": "Process",
    "nav.showreel": "Showreel",
    "nav.why": "Why Me",
    "nav.work": "Work",
    "preloader.label": "Loading cinematic experience",
    "process.brief.body": "We align on the audience, purpose, references, deliverables, and what success should feel like.",
    "process.brief.title": "Brief & Direction",
    "process.delivery.body": "Feedback stays organized, revisions stay focused, and final files arrive in the formats you need.",
    "process.delivery.title": "Review & Delivery",
    "process.finish.body": "Captions, graphics, sound design, and grading add clarity and a cohesive finish.",
    "process.finish.title": "Motion, Sound & Color",
    "process.kicker": "03 — Process",
    "process.structure.body": "I shape the narrative and pacing first, so every visual decision supports a strong foundation.",
    "process.structure.title": "Structure & Rough Cut",
    "process.title": "A clear path from brief to delivery",
    "showreel.iframeTitle": "Nguyen Quang Nhat — video editing showreel",
    "showreel.intro": "A focused selection of editing, pacing, motion, and visual storytelling work.",
    "showreel.kicker": "01 — Real Work",
    "showreel.playLabel": "Play Nguyen Quang Nhat’s showreel",
    "showreel.posterAlt": "Nguyen Quang Nhat video editing showreel",
    "showreel.title": "Featured Showreel",
    "skip.content": "Skip to content",
    "specialty.cleanEdits": "Clean Edits",
    "specialty.colorGrading": "Color Grading",
    "specialty.dynamicCaptions": "Dynamic Captions",
    "specialty.motionGraphics": "Motion Graphics",
    "specialty.soundDesign": "Sound Design",
    "specialty.talkingHead": "Talking Head",
    "work.intro": "Concept studies showing how I think about structure, rhythm, and visual communication.",
    "work.kicker": "01 — Selected Works",
    "work.previewAction": "View Motion Preview",
    "work.previewHint": "Hover to preview",
    "work.camera3d.alt": "3D Camera Motion Graphics",
    "work.camera3d.approach": "Fusion 3D camera moves, depth-layered lighting, and clean HUD callouts.",
    "work.camera3d.brief": "Visualize technical data and infrastructure through a continuous 3D camera journey.",
    "work.camera3d.buttonTitle": "3D Camera Motion",
    "work.camera3d.outcome": "Turn abstract technical scale into a memorable visual story.",
    "work.camera3d.title": "3D Camera Motion",
    "work.doc1.alt": "Documentary Video Editing",
    "work.doc1.approach": "Clean map animations, narrative pacing, and layered sound design.",
    "work.doc1.brief": "Turn a complex map and history topic into a clear, engaging documentary sequence.",
    "work.doc1.buttonTitle": "Documentary Editing",
    "work.doc1.outcome": "Help viewers follow the story effortlessly from start to finish.",
    "work.doc1.title": "Documentary Editing",
    "work.faceless.alt": "Faceless Video Editing",
    "work.faceless.approach": "Custom motion graphics, crisp visual metaphors, and tight audio-visual rhythm.",
    "work.faceless.brief": "Build an engaging faceless explainer video driven purely by visuals and pacing.",
    "work.faceless.buttonTitle": "Faceless Video Editing",
    "work.faceless.outcome": "Hold viewer attention without relying on on-camera talent.",
    "work.faceless.title": "Faceless Video Editing",
    "work.tag.contentSystem": "Content System",
    "work.tag.dataMotion": "Data Motion",
    "work.tag.kineticType": "Kinetic Type",
    "work.tag.uiMotion": "UI Motion",
    "work.tag.verticalEditing": "Vertical Editing",
    "work.tag.visualRhythm": "Visual Rhythm",
    "work.title": "Editing Scenarios",
  },
  vi: {

    "work.anim1.alt": "Đồ họa chuyển động DaVinci Resolve",
    "work.anim1.title": "Đồ họa chuyển động DaVinci Resolve",
    "work.anim1.brief": "Tạo các chuyển động linh hoạt bằng DaVinci Resolve.",
    "work.anim1.approach": "Chuyển động mượt mà, typography gọn gàng và keyframe chính xác.",
    "work.anim1.outcome": "Mang lại trải nghiệm hình ảnh chỉn chu và đầy năng lượng.",
    "work.anim1.buttonTitle": "Đồ họa chuyển động DaVinci Resolve",
    "work.watchVideo": "Xem Video",

    "work.video6.alt": "Video Talking Head",
    "work.video6.title": "Video Talking Head",
    "work.video6.brief": "Biến cảnh quay thô thành video talking head rõ ràng, cuốn hút.",
    "work.video6.approach": "Nhịp dựng chặt chẽ, phụ đề động và chuyển cảnh mượt mà.",
    "work.video6.outcome": "Giữ chân người xem từ đầu đến cuối video.",
    "work.video6.buttonTitle": "Video Talking Head",

    "about.cta": "Cùng hợp tác nhé",
    "about.intro.prefix": "Tôi là",
    "about.intro.suffix": ", một video editor và motion designer tập trung vào kể chuyện mạch lạc, nhịp dựng có chủ đích và các chuyển động tôn lên thông điệp.",
    "about.kicker": "02 — Giới thiệu",
    "about.portraitAlt": "Chân dung Nguyen Quang Nhat",
    "about.principle.detail": "Chú trọng chi tiết",
    "about.principle.remote": "Sẵn sàng làm việc từ xa",
    "about.principle.story": "Ưu tiên câu chuyện",
    "about.remote": "Tôi làm việc từ xa cùng các nhà sáng tạo và đội ngũ quốc tế, biến những thước phim thô thành sản phẩm rõ ràng, chỉn chu và cuốn hút.",
    "about.skill.motion3d": "Đồ họa chuyển động 3D",
    "about.skill.subtitles": "Phụ đề động",
    "about.skill.talkingHead": "Video talking head",
    "about.software": "Phần mềm chính",
    "about.specialties": "Chuyên môn nổi bật",
    "about.title.first": "Câu chuyện trước,",
    "about.title.second": "khung hình sau.",
    "case.approach": "Cách thực hiện:",
    "case.brief": "Đề bài:",
    "case.outcome": "Mục tiêu:",
    "contact.email": "Email ↗",
    "contact.kicker": "05 — Liên hệ",
    "contact.quick": "Liên hệ nhanh",
    "contact.quickLabel": "Chuyển nhanh đến phần liên hệ",
    "contact.title.first": "Cùng biến ý tưởng",
    "contact.title.second": "thành thước phim.",
    "contact.upwork": "Upwork ↗",
    "contact.upworkCta": "Thuê tôi qua Upwork ↗",
    "expectations.communication.body": "Cập nhật tiến độ thực tế, trao đổi thẳng thắn và luôn minh bạch về các bước tiếp theo.",
    "expectations.communication.title": "Trao đổi rõ ràng",
    "expectations.delivery.body": "Các phiên bản nhất quán, file xuất gọn gàng và đúng chuẩn cho từng nền tảng.",
    "expectations.delivery.title": "Bàn giao có tổ chức",
    "expectations.intro": "Không cần những lời khen có cánh — đây là tiêu chuẩn tôi mang đến trong mỗi lần hợp tác.",
    "expectations.kicker": "04 — Đồng hành cùng nhau",
    "expectations.story.body": "Hiệu ứng phải tôn lên thông điệp. Nhịp điệu, sự rõ ràng và sự chú ý của người xem luôn được đặt lên hàng đầu.",
    "expectations.story.title": "Quyết định dựa trên câu chuyện",
    "expectations.title": "Điều khách hàng có thể mong đợi",
    "footer.copyright": "© 2026 Nguyen Quang Nhat",
    "footer.top": "Về đầu trang ↑",
    "hero.kicker": "Sẵn sàng nhận dự án toàn cầu",
    "hero.reelChip": "3D CAMERA · 60FPS",
    "hero.specialtiesLabel": "Chuyên môn dựng phim",
    "hero.start": "Bắt đầu dự án",
    "hero.subtitle": "Video Editor & Motion Designer chuyên dựng Talking Head, Phim tài liệu & Đồ họa Camera 3D.",
    "hero.title": "Dựng câu chuyện hình ảnh giữ chân người xem.",
    "hero.tools": "DaVinci Resolve Studio · Fusion 3D · Màu sắc & Âm thanh",
    "hero.watch": "Xem showreel",
    "language.label": "Ngôn ngữ",
    "meta.description": "Video editor và motion designer chuyên video talking head, phim sản phẩm, chiến dịch mạng xã hội và motion graphics cho khách hàng quốc tế.",
    "meta.title": "Nguyen Quang Nhat — Video Editor & Motion Designer",
    "modal.close": "Đóng bản xem trước",
    "modal.defaultTitle": "Xem trước dự án",
    "modal.iframeTitle": "Video dự án",
    "nav.about": "Giới thiệu",
    "nav.closeMenu": "Đóng menu",
    "nav.contact": "Liên hệ",
    "nav.homeLabel": "Nguyen Quang Nhat — trang chủ",
    "nav.mobileLabel": "Điều hướng di động",
    "nav.openMenu": "Mở menu",
    "nav.primaryLabel": "Điều hướng chính",
    "nav.process": "Quy trình",
    "nav.showreel": "Showreel",
    "nav.why": "Vì sao chọn tôi",
    "nav.work": "Dự án",
    "preloader.label": "Đang khởi tạo không gian",
    "process.brief.body": "Cùng thống nhất về đối tượng khán giả, mục tiêu, tài liệu tham khảo, sản phẩm bàn giao và tiêu chí thành công.",
    "process.brief.title": "Đề bài & Định hướng",
    "process.delivery.body": "Phản hồi được sắp xếp rõ ràng, chỉnh sửa đúng trọng tâm và bàn giao đúng định dạng bạn cần.",
    "process.delivery.title": "Duyệt & Bàn giao",
    "process.finish.body": "Phụ đề, đồ họa, thiết kế âm thanh và chỉnh màu giúp tăng tính rõ ràng và tạo sự nhất quán cho toàn bộ video.",
    "process.finish.title": "Chuyển động, Âm thanh & Màu sắc",
    "process.kicker": "03 — Quy trình",
    "process.structure.body": "Tôi định hình câu chuyện và nhịp dựng trước để mọi quyết định hình ảnh đều có nền tảng vững chắc.",
    "process.structure.title": "Cấu trúc & Bản dựng thô",
    "process.title": "Lộ trình rõ ràng từ đề bài đến bàn giao",
    "showreel.iframeTitle": "Showreel dựng phim của Nguyen Quang Nhat",
    "showreel.intro": "Tuyển chọn tập trung vào kỹ thuật dựng, nhịp điệu, chuyển động và kể chuyện bằng hình ảnh.",
    "showreel.kicker": "01 — Dự án thực tế",
    "showreel.playLabel": "Phát showreel của Nguyen Quang Nhat",
    "showreel.posterAlt": "Showreel dựng phim của Nguyen Quang Nhat",
    "showreel.title": "Showreel nổi bật",
    "skip.content": "Bỏ qua đến nội dung chính",
    "specialty.cleanEdits": "Dựng phim gọn gàng",
    "specialty.colorGrading": "Chỉnh màu",
    "specialty.dynamicCaptions": "Phụ đề động",
    "specialty.motionGraphics": "Đồ họa chuyển động",
    "specialty.soundDesign": "Thiết kế âm thanh",
    "specialty.talkingHead": "Video talking head",
    "work.intro": "Những bản nghiên cứu ý tưởng thể hiện cách tôi tư duy về cấu trúc, nhịp điệu và truyền đạt hình ảnh.",
    "work.kicker": "01 — Dự án chọn lọc",
    "work.previewAction": "Xem bản xem trước",
    "work.previewHint": "Rê chuột để xem trước",
    "work.camera3d.alt": "Đồ họa Camera 3D",
    "work.camera3d.approach": "Chuyển động camera 3D trong Fusion, ánh sáng đa lớp chiều sâu và đồ họa thông số gọn gàng.",
    "work.camera3d.brief": "Trực quan hóa dữ liệu kỹ thuật và hạ tầng qua hành trình camera 3D liền mạch.",
    "work.camera3d.buttonTitle": "Đồ họa Camera 3D",
    "work.camera3d.outcome": "Biến quy mô kỹ thuật trừu tượng thành câu chuyện hình ảnh ấn tượng.",
    "work.camera3d.title": "Đồ họa Camera 3D",
    "work.doc1.alt": "Dựng phim tài liệu",
    "work.doc1.approach": "Đồ họa bản đồ gọn gàng, nhịp kể chuyện tự nhiên và thiết kế âm thanh có chiều sâu.",
    "work.doc1.brief": "Biến chủ đề bản đồ và lịch sử phức tạp thành đoạn phim tài liệu mạch lạc, cuốn hút.",
    "work.doc1.buttonTitle": "Dựng phim tài liệu",
    "work.doc1.outcome": "Giúp người xem theo dõi câu chuyện dễ dàng từ đầu đến cuối.",
    "work.doc1.title": "Dựng phim tài liệu",
    "work.faceless.alt": "Dựng video Faceless",
    "work.faceless.approach": "Đồ họa chuyển động tùy chỉnh, hình ảnh ẩn dụ sắc nét và nhịp âm thanh – hình ảnh chặt chẽ.",
    "work.faceless.brief": "Xây dựng video giải thích dạng faceless cuốn hút chỉ bằng hình ảnh và nhịp dựng.",
    "work.faceless.buttonTitle": "Dựng video Faceless",
    "work.faceless.outcome": "Giữ chân người xem xuyên suốt mà không cần người dẫn xuất hiện trước ống kính.",
    "work.faceless.title": "Dựng video Faceless",
    "work.tag.contentSystem": "Hệ thống nội dung",
    "work.tag.dataMotion": "Chuyển động dữ liệu",
    "work.tag.kineticType": "Chữ chuyển động",
    "work.tag.uiMotion": "Chuyển động UI",
    "work.tag.verticalEditing": "Dựng video dọc",
    "work.tag.visualRhythm": "Nhịp điệu hình ảnh",
    "work.title": "Kịch bản dựng phim",
  },
};

const SUPPORTED_LANGUAGES = new Set(["en", "vi"]);
const LANGUAGE_STORAGE_KEY = "portfolio-language";
let currentLanguage = "en";

function translate(key, language = currentLanguage) {
  const selectedLanguage = SUPPORTED_LANGUAGES.has(language) ? language : "en";
  return translations[selectedLanguage][key] ?? translations.en[key] ?? key;
}

const VIETNAM_TIMEZONES = new Set(["Asia/Ho_Chi_Minh", "Asia/Saigon"]);

function detectDefaultLanguage() {
  try {
    const browserLanguages = Array.isArray(navigator.languages) && navigator.languages.length
      ? navigator.languages
      : [navigator.language].filter(Boolean);
    if (browserLanguages.some((lang) => /^vi\b/i.test(lang))) {
      return "vi";
    }
    const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (VIETNAM_TIMEZONES.has(timeZone)) {
      return "vi";
    }
  } catch { }
  return "en";
}

function getSavedLanguage() {
  try {
    const savedLanguage = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (SUPPORTED_LANGUAGES.has(savedLanguage)) return savedLanguage;
  } catch { }
  return detectDefaultLanguage();
}

function applyLanguage(language, { persist = true } = {}) {
  currentLanguage = SUPPORTED_LANGUAGES.has(language) ? language : "en";
  document.documentElement.lang = currentLanguage;

  $$('[data-i18n]').forEach((element) => {
    element.textContent = translate(element.dataset.i18n);
  });
  $$('[data-i18n-attr]').forEach((element) => {
    element.dataset.i18nAttr.split(";").forEach((mapping) => {
      const separator = mapping.indexOf(":");
      if (separator < 1) return;
      const attribute = mapping.slice(0, separator);
      const key = mapping.slice(separator + 1);
      element.setAttribute(attribute, translate(key));
    });
  });
  $$('[data-language]').forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.language === currentLanguage));
  });

  const menuToggle = $(".nav-toggle");
  if (menuToggle?.getAttribute("aria-expanded") === "true") {
    menuToggle.setAttribute("aria-label", translate("nav.closeMenu"));
  }

  if (persist) {
    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, currentLanguage);
    } catch { }
  }
}

applyLanguage(getSavedLanguage(), { persist: false });
$$('[data-language]').forEach((button) => {
  button.addEventListener("click", () => applyLanguage(button.dataset.language));
});

/* ---------- Preloader ---------- */
document.addEventListener("DOMContentLoaded", () => {
  const preloader = $(".preloader");
  const number = $(".preloader-num");
  const bar = $(".preloader-bar");
  if (!preloader) return;

  let preloaderSeen = false;
  try {
    preloaderSeen = window.sessionStorage.getItem("preloader-seen") === "1";
  } catch { }

  if (reducedMotion.matches || preloaderSeen) {
    if (number) number.textContent = "100";
    if (bar) bar.style.width = "100%";
    preloader.classList.add("done");
    return;
  }

  try {
    window.sessionStorage.setItem("preloader-seen", "1");
  } catch { }

  let progress = 0;
  const interval = window.setInterval(() => {
    progress = Math.min(100, progress + Math.random() * 28 + 18);
    if (number) number.textContent = String(Math.floor(progress));
    if (bar) bar.style.width = `${progress}%`;
    if (progress === 100) {
      window.clearInterval(interval);
      window.setTimeout(() => preloader.classList.add("done"), 120);
    }
  }, 35);
});

/* ---------- Mobile navigation ---------- */
const navToggle = $(".nav-toggle");
const mobileMenu = $(".mobile-menu");

function setMenuOpen(open) {
  if (!navToggle || !mobileMenu) return;
  navToggle.classList.toggle("active", open);
  navToggle.setAttribute("aria-expanded", String(open));
  navToggle.setAttribute("aria-label", translate(open ? "nav.closeMenu" : "nav.openMenu"));
  mobileMenu.classList.toggle("active", open);
  mobileMenu.setAttribute("aria-hidden", String(!open));
  document.body.classList.toggle("no-scroll", open);
}

navToggle?.addEventListener("click", () => setMenuOpen(navToggle.getAttribute("aria-expanded") !== "true"));
$$("a", mobileMenu || document.createElement("nav")).forEach((link) => link.addEventListener("click", () => setMenuOpen(false)));

/* ---------- Cursor and magnetic controls ---------- */
const dot = $(".cursor-dot");
const ring = $(".cursor-ring");
if (dot && ring && hoverCapable.matches && !reducedMotion.matches) {
  let mouseX = 0;
  let mouseY = 0;
  let ringX = 0;
  let ringY = 0;
  let ringRaf = null;

  function animateRing() {
    ringX += (mouseX - ringX) * 0.15;
    ringY += (mouseY - ringY) * 0.15;
    ring.style.transform = `translate(${ringX}px, ${ringY}px) translate(-50%, -50%)`;
    if (Math.abs(mouseX - ringX) > 0.1 || Math.abs(mouseY - ringY) > 0.1) {
      ringRaf = window.requestAnimationFrame(animateRing);
    } else {
      ringRaf = null;
    }
  }

  window.addEventListener("mousemove", (event) => {
    mouseX = event.clientX;
    mouseY = event.clientY;
    dot.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%)`;
    if (ringRaf === null) {
      ringRaf = window.requestAnimationFrame(animateRing);
    }
  });

  $$("a, button, [data-cursor='hover'], [data-cursor='play']").forEach((element) => {
    element.addEventListener("mouseenter", () => ring.classList.add("hover"));
    element.addEventListener("mouseleave", () => ring.classList.remove("hover"));
  });

  $$(".magnetic").forEach((button) => {
    button.addEventListener("mousemove", (event) => {
      const bounds = button.getBoundingClientRect();
      button.style.transform = `translate(${(event.clientX - bounds.left - bounds.width / 2) * 0.3}px, ${(event.clientY - bounds.top - bounds.height / 2) * 0.4}px)`;
    });
    button.addEventListener("mouseleave", () => { button.style.transform = ""; });
  });
}

/* ---------- Smooth anchors ---------- */
let lenis = null;
if (!reducedMotion.matches && typeof Lenis !== "undefined") {
  lenis = new Lenis({
    duration: 1.2,
    easing: (time) => Math.min(1, 1.001 - Math.pow(2, -10 * time)),
    smoothWheel: true,
  });
  (function raf(time) {
    lenis.raf(time);
    window.requestAnimationFrame(raf);
  })(performance.now());
}

$$('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const id = link.getAttribute("href");
    if (!id || id === "#") return;
    const target = $(id);
    if (!target) return;
    event.preventDefault();
    if (lenis) lenis.scrollTo(target, { offset: -20 });
    else target.scrollIntoView({ behavior: reducedMotion.matches ? "auto" : "smooth" });
    if (link.classList.contains("skip-link")) target.focus({ preventScroll: true });
  });
});

/* ---------- Lazy showreel ---------- */
function loadShowreel() {
  const container = $(".reel-video");
  const poster = $(".reel-poster");
  if (!container || container.querySelector("iframe")) return;

  const iframe = document.createElement("iframe");
  const source = container.dataset.showreelSrc;
  iframe.src = `${source}${source.includes("?") ? "&" : "?"}autoplay=1&rel=0`;
  iframe.title = translate("showreel.iframeTitle");
  iframe.dataset.i18nAttr = "title:showreel.iframeTitle";
  iframe.allow = "autoplay; encrypted-media; picture-in-picture; web-share";
  iframe.referrerPolicy = "strict-origin-when-cross-origin";
  iframe.allowFullscreen = true;
  container.append(iframe);
  poster?.classList.add("hidden");
  trackEvent("play_showreel");
}

$(".reel-play")?.addEventListener("click", loadShowreel);

/* ---------- Capability-aware work previews ---------- */
function initPreviewCards() {
  $$(".work-card[data-preview]").forEach((card) => {
    const video = $(".work-preview", card);
    const source = $("source[data-src]", video);
    if (!video || !source) return;

    const loadPreview = () => {
      if (!source.src) {
        source.src = source.dataset.src;
        video.load();
      }
    };
    const playPreview = () => {
      if (reducedMotion.matches) return;
      loadPreview();
      const playback = video.play();
      if (playback) playback.then(() => card.classList.add("is-previewing")).catch(() => card.classList.remove("is-previewing"));
    };
    const stopPreview = () => {
      video.pause();
      video.currentTime = 0;
      card.classList.remove("is-previewing");
    };

    if (hoverCapable.matches) {
      card.addEventListener("mouseenter", playPreview);
      card.addEventListener("mouseleave", stopPreview);
    }
    card.addEventListener("focusin", playPreview);
    card.addEventListener("focusout", (event) => {
      if (!card.contains(event.relatedTarget)) stopPreview();
    });
    video.addEventListener("error", stopPreview);
  });
}
initPreviewCards();

/* ---------- Accessible project modal ---------- */
const modal = $("#modal");
const modalVideo = $("#modalVideo");
const modalIframe = $("#modalIframe");
const modalTitle = $("#modalTitle");
const modalClose = $(".modal-close", modal || document);
let modalTrigger = null;
let modalFocusTimer = null;

function setPageInert(inert) {
  $$('body > :not(#modal):not(script)').forEach((element) => { element.inert = inert; });
}

function openModal(videoUrl, title, trigger) {
  if (!modal || !modalVideo || !modalIframe || !videoUrl) return;
  modalTrigger = trigger || document.activeElement;
  if (modalTitle) modalTitle.textContent = title || translate("modal.defaultTitle");

  const isLocalVideo = /\.(webm|mp4)(?:$|\?)/i.test(videoUrl);
  if (isLocalVideo) {
    modalVideo.src = videoUrl;
    modalVideo.classList.add("active-media");
    modalIframe.classList.remove("active-media");
  } else {
    modalIframe.src = `${videoUrl}${videoUrl.includes("?") ? "&" : "?"}autoplay=1&rel=0`;
    modalIframe.classList.add("active-media");
    modalVideo.classList.remove("active-media");
  }

  modal.classList.add("active");
  modal.setAttribute("aria-hidden", "false");
  setPageInert(true);
  document.body.classList.add("no-scroll");
  const focusCloseButton = () => {
    if (modal.getAttribute("aria-hidden") === "false") modalClose?.focus({ preventScroll: true });
  };
  if (isLocalVideo) {
    const playback = modalVideo.play();
    if (playback) playback.then(focusCloseButton, focusCloseButton);
  } else {
    focusCloseButton();
  }
  if (modalFocusTimer !== null) window.clearTimeout(modalFocusTimer);
  modalFocusTimer = window.setTimeout(() => {
    modalFocusTimer = null;
    focusCloseButton();
  }, 250);
  trackEvent("open_project", { project_title: title || translate("modal.defaultTitle") });
}

function closeModal() {
  if (!modal || modal.getAttribute("aria-hidden") === "true") return;
  if (modalFocusTimer !== null) {
    window.clearTimeout(modalFocusTimer);
    modalFocusTimer = null;
  }
  modal.classList.remove("active");
  modal.setAttribute("aria-hidden", "true");
  setPageInert(false);
  document.body.classList.remove("no-scroll");

  if (modalVideo) {
    modalVideo.pause();
    modalVideo.removeAttribute("src");
    modalVideo.load();
    modalVideo.classList.remove("active-media");
  }
  if (modalIframe) {
    modalIframe.removeAttribute("src");
    modalIframe.classList.remove("active-media");
  }
  modalTrigger?.focus();
  modalTrigger = null;
}

$$(".work-card").forEach((card) => {
  const button = $(".work-btn[data-video]", card);
  if (!button) return;
  card.addEventListener("click", (event) => {
    if (event.target.closest("a")) return;
    openModal(button.dataset.video, button.dataset.title, button);
  });
});

const heroReelCard = $(".hero-reel-card[data-video]");
if (heroReelCard) {
  const openHeroReel = (trigger = heroReelCard) => {
    openModal(heroReelCard.dataset.video, heroReelCard.dataset.title, trigger);
    trackEvent("play_showreel");
  };
  heroReelCard.addEventListener("click", () => openHeroReel(heroReelCard));
  heroReelCard.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openHeroReel(heroReelCard);
    }
  });
  $$('[data-open-showreel], a[href="#showreel"]').forEach((trigger) => {
    trigger.addEventListener("click", (event) => {
      event.preventDefault();
      setMenuOpen(false);
      openHeroReel(trigger);
    });
  });
}
modalClose?.addEventListener("click", closeModal);
modal?.addEventListener("click", (event) => { if (event.target === modal) closeModal(); });

document.addEventListener("keydown", (event) => {
  if (!modal || modal.getAttribute("aria-hidden") === "true") return;
  if (event.key === "Escape") {
    event.preventDefault();
    closeModal();
    return;
  }
  if (event.key !== "Tab") return;

  const focusable = $$("button, a[href], video[controls], iframe", modal).filter((element) => {
    const style = window.getComputedStyle(element);
    return !element.hidden && !element.disabled && style.display !== "none" && style.visibility !== "hidden";
  });
  if (!focusable.length) return;
  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
});

/* ---------- Progressive reveal ---------- */
if (!reducedMotion.matches && typeof gsap !== "undefined") {
  if (typeof ScrollTrigger !== "undefined") gsap.registerPlugin(ScrollTrigger);
  $$("[data-reveal]").forEach((element) => {
    gsap.from(element, {
      y: 40, opacity: 0, duration: 1, ease: "power3.out",
      scrollTrigger: { trigger: element, start: "top 90%", once: true },
    });
  });
}

$$('a[href^="mailto:"], .contact-mail, .socials a[target="_blank"]').forEach((link) => {
  link.addEventListener("click", () => trackEvent("contact_click", { label: link.textContent.trim() }));
});

/* ---------- Hide floating contact near contact/footer ---------- */
const floatingContact = $(".floating-contact");
if (floatingContact && "IntersectionObserver" in window) {
  const contactVisibility = new Map();
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => contactVisibility.set(entry.target, entry.isIntersecting));
    const nearBottom = Array.from(contactVisibility.values()).some(Boolean);
    floatingContact.classList.toggle("is-hidden", nearBottom);
  }, { threshold: 0.05 });

  $$("#contact, .footer").forEach((section) => {
    contactVisibility.set(section, false);
    observer.observe(section);
  });
}
