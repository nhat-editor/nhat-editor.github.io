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

    "work.anim1.alt": "Motion Graphics in DaVinci Resolve",
    "work.anim1.title": "DaVinci Resolve Motion Graphics",
    "work.anim1.brief": "Bring key ideas to life with custom motion graphics built natively in DaVinci Resolve.",
    "work.anim1.approach": "Smooth easing, crisp typography, and custom Fusion animations.",
    "work.anim1.outcome": "A crisp, high-energy sequence that keeps the message clear and engaging.",
    "work.anim1.buttonTitle": "DaVinci Resolve Motion Graphics",
    "work.watchVideo": "Watch Video",

    "work.video6.alt": "Talking-Head Video Editing",
    "work.video6.title": "Talking-Head Editing",
    "work.video6.brief": "Turn raw A-roll into a tight, engaging talking-head video ready for YouTube.",
    "work.video6.approach": "Crisp jump cuts, kinetic captions, and seamless visual transitions.",
    "work.video6.outcome": "Strong viewer retention without distracting from the speaker.",
    "work.video6.buttonTitle": "Talking-Head Editing",

    "about.cta": "Let’s work together",
    "about.intro.prefix": "I’m",
    "about.intro.suffix": ", a video editor and motion designer focused on clean storytelling, intentional pacing, and motion that serves the message.",
    "about.kicker": "02 — About Me",
    "about.portraitAlt": "Portrait of Nguyen Quang Nhat",
    "about.principle.detail": "Detail-focused",
    "about.principle.remote": "Remote-ready",
    "about.principle.story": "Story-led",
    "about.remote": "I work remotely with creators and teams worldwide, turning raw footage into clear, polished videos people actually finish watching.",
    "about.skill.aiEditing": "AI-Assisted Editing",
    "about.skill.motion3d": "3D Motion Graphics",
    "about.skill.subtitles": "Kinetic Captions",
    "about.skill.talkingHead": "Talking-Head Videos",
    "about.software": "Core Software",
    "about.specialties": "Key Specialties",
    "about.title.first": "Story first,",
    "about.title.second": "frames second.",
    "case.approach": "Approach:",
    "case.brief": "Brief:",
    "case.outcome": "Goal:",
    "contact.email": "Email ↗",
    "contact.kicker": "05 — Contact",
    "contact.quick": "Quick Contact",
    "contact.quickLabel": "Jump to quick contact",
    "contact.title.first": "Let’s bring your",
    "contact.title.second": "next video to life.",
    "contact.upwork": "Upwork ↗",
    "contact.upworkCta": "Hire me on Upwork ↗",
    "expectations.communication.body": "Clear updates, direct questions, and zero guesswork about what happens next.",
    "expectations.communication.title": "Clear communication",
    "expectations.delivery.body": "Clean versioning, tidy exports, and final files formatted for every platform you publish on.",
    "expectations.delivery.title": "Organized delivery",
    "expectations.intro": "No fluff—just the standards I hold myself to on every project.",
    "expectations.kicker": "04 — Working Together",
    "expectations.story.body": "Effects serve the message. Rhythm, clarity, and audience attention come first.",
    "expectations.story.title": "Story-first decisions",
    "expectations.title": "What you can expect",
    "footer.copyright": "© 2026 Nguyen Quang Nhat",
    "footer.top": "Back to top ↑",
    "hero.kicker": "Available worldwide · DaVinci Resolve + AI",
    "hero.playReel": "Play Showreel",
    "hero.reelChip": "3D CAMERA · 60FPS",
    "hero.specialtiesLabel": "Editing specialties",
    "hero.start": "Start a Project",
    "hero.subtitle": "Video Editor & Motion Designer specializing in talking-head videos, documentaries, and 3D camera motion.",
    "hero.title.accent": "Keep Viewers Watching.",
    "hero.title.prefix": "Visual Stories That",
    "hero.tools": "DaVinci Resolve Studio · Fusion 3D · AI Workflow · Color & Sound",
    "hero.watch": "Watch Showreel",
    "language.label": "Language",
    "meta.description": "Video editor and motion designer crafting story-first talking-head videos, documentaries, faceless explainers, and 3D motion graphics for clients worldwide.",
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
    "preloader.label": "Loading portfolio",
    "process.brief.body": "We align on your audience, goals, references, deliverables, and what a great cut looks like.",
    "process.brief.output": "Brief & Refs",
    "process.brief.title": "Brief & Direction",
    "process.delivery.body": "Feedback stays organized, revisions stay focused, and final files arrive in the exact formats you need.",
    "process.delivery.output": "4K Master",
    "process.delivery.title": "Review & Delivery",
    "process.finish.body": "Captions, motion graphics, sound design, and color grading bring everything together into a cohesive finish.",
    "process.finish.output": "✦ AI & Grade",
    "process.finish.title": "Motion, Sound & Color",
    "process.kicker": "03 — Process",
    "process.outputLabel": "Output",
    "process.structure.body": "I shape the narrative and pacing first, so every visual decision rests on a strong foundation.",
    "process.structure.output": "Rough Cut",
    "process.structure.title": "Structure & Rough Cut",
    "process.title": "A clear workflow from brief to delivery",
    "showreel.iframeTitle": "Nguyen Quang Nhat — video editing showreel",
    "showreel.intro": "A focused selection of editing, pacing, motion, and visual storytelling work.",
    "showreel.kicker": "01 — Real Work",
    "showreel.playLabel": "Play Nguyen Quang Nhat’s showreel",
    "showreel.posterAlt": "Nguyen Quang Nhat video editing showreel",
    "showreel.title": "Featured Showreel",
    "skip.content": "Skip to content",
    "specialty.aiWorkflow": "AI Workflow",
    "specialty.cleanEdits": "Clean Edits",
    "specialty.colorGrading": "Color Grading",
    "specialty.dynamicCaptions": "Kinetic Captions",
    "specialty.motionGraphics": "Motion Graphics",
    "specialty.soundDesign": "Sound Design",
    "specialty.talkingHead": "Talking Head",
    "work.intro": "A look at how I handle pacing, motion design, and storytelling across different video formats.",
    "work.kicker": "01 — Portfolio",
    "work.nextLabel": "Next project",
    "work.prevLabel": "Previous project",
    "work.previewAction": "View Motion Preview",
    "work.previewHint": "Hover to preview",
    "work.sfx1.alt": "SFX & UI Motion Graphics",
    "work.sfx1.approach": "Halftone UI animation, frame-accurate SFX hits, and tight audio-visual rhythm.",
    "work.sfx1.brief": "Pair crisp UI motion graphics with tactile sound effects built in DaVinci Resolve.",
    "work.sfx1.buttonTitle": "SFX & UI Motion Graphics",
    "work.sfx1.outcome": "Every visual move feels snappy, tactile, and immediately engaging.",
    "work.anim1.origin": "DaVinci Resolve · Fusion Motion & Typography",
    "work.anim1.summary": "Custom motion graphics built natively in DaVinci Resolve with smooth easing, crisp typography, and high-energy pacing.",
    "work.camera3d.origin": "DaVinci Resolve + AI · Fusion 3D Camera Rig",
    "work.camera3d.summary": "Technical data and infrastructure visualized in one continuous 3D camera journey with depth lighting and clean HUD callouts.",
    "work.color1.origin": "DaVinci Resolve Color Grading · Before & After",
    "work.color1.summary": "Targeted hue correction and contrast shaping to balance skin tones and elevate flat footage into a natural, cinematic grade.",
    "work.faceless.origin": "DaVinci Resolve + AI · Visual Storytelling",
    "work.faceless.summary": "Faceless explainer driven entirely by AI-assisted visual assets, custom motion graphics, and tight audio-visual rhythm.",
    "work.sfx1.origin": "DaVinci Resolve · Halftone UI & Sound Design",
    "work.sfx1.summary": "Pair crisp UI motion graphics with tactile sound effects built in DaVinci Resolve — halftone animation, frame-accurate SFX hits, and tight rhythm.",
    "work.vault.origin": "Google Drive · Complete Video Collection",
    "work.video6.origin": "DaVinci Resolve · YouTube Talking-Head Cut",
    "work.video6.summary": "Raw A-roll shaped into a tight, engaging talking-head cut with crisp jump cuts, kinetic captions, and seamless transitions.",
    "work.sfx1.title": "SFX & UI Motion Graphics",
    "work.swipeHint": "Swipe to explore →",
    "work.camera3d.alt": "3D Camera Motion Graphics",
    "work.camera3d.approach": "AI-enhanced visual assets combined with Fusion 3D camera rigs, depth lighting, and clean HUD callouts.",
    "work.camera3d.brief": "Visualize technical data and infrastructure in one continuous 3D camera move.",
    "work.camera3d.buttonTitle": "3D Camera Motion",
    "work.camera3d.outcome": "Abstract technical concepts turned into a clear, memorable visual sequence.",
    "work.camera3d.title": "3D Camera Motion",
    "work.color1.alt": "DaVinci Resolve Color Grading",
    "work.color1.approach": "Targeted hue correction, contrast shaping, and clean skin-tone preservation in DaVinci Resolve.",
    "work.color1.brief": "Balance skin tones and transform flat footage into a natural, cinematic grade.",
    "work.color1.buttonTitle": "Color Grading",
    "work.color1.outcome": "Deliver a lifelike, filmic look with consistent color and rich texture.",
    "work.color1.title": "Color Grading",
    "work.faceless.alt": "Faceless Video Editing",
    "work.faceless.approach": "AI-assisted visual assets, custom motion graphics, and tight audio-visual sync in DaVinci Resolve.",
    "work.faceless.brief": "Build a compelling faceless explainer carried entirely by visuals and rhythm.",
    "work.faceless.buttonTitle": "Faceless Video Editing",
    "work.faceless.outcome": "High audience retention with zero on-camera presence needed.",
    "work.faceless.title": "Faceless Video Editing",
    "work.tag.contentSystem": "Content System",
    "work.tag.dataMotion": "Data Motion",
    "work.tag.kineticType": "Kinetic Type",
    "work.tag.uiMotion": "UI Motion",
    "work.tag.verticalEditing": "Vertical Editing",
    "work.tag.visualRhythm": "Visual Rhythm",
    "work.title": "Selected Works",
    "work.vault.alt": "Nguyen Quang Nhat Google Drive Project Archive",
    "work.vault.badge": "✦ Full Archive · Drive",
    "work.vault.chip1": "Documentary + AI",
    "work.vault.chip2": "Motion Tests",
    "work.vault.chip3": "Color Reels",
    "work.vault.cta": "Open Drive Archive ↗",
    "work.vault.desc": "Browse the complete Google Drive collection — extra client edits, documentaries, AI workflows, and color tests.",
    "work.vault.shortcut": "All Projects (Drive) ↗",
    "work.vault.shortcutShort": "Drive Archive ↗",
    "work.vault.title": "Full Project Archive",
    "work.thumb.vault": "Drive Archive",
    "work.thumb.sfx1": "SFX & UI",
    "work.thumb.anim1": "Motion 2D",
    "work.thumb.video6": "Talking Head",
    "work.thumb.color1": "Color Grade",
    "work.thumb.faceless": "Faceless AI",
    "work.thumb.camera3d": "Camera 3D",
  },
  vi: {

    "work.anim1.alt": "Đồ họa chuyển động DaVinci Resolve",
    "work.anim1.title": "Đồ họa chuyển động DaVinci Resolve",
    "work.anim1.brief": "Minh họa ý tưởng sinh động bằng hệ thống motion graphics dựng trực tiếp trên DaVinci Resolve.",
    "work.anim1.approach": "Chuyển động mượt, typography rõ nét và keyframe tinh chỉnh kỹ trên Fusion.",
    "work.anim1.outcome": "Tạo nên nhịp hình sắc nét, giàu năng lượng mà vẫn giữ trọn thông điệp.",
    "work.anim1.buttonTitle": "Đồ họa chuyển động DaVinci Resolve",
    "work.watchVideo": "Phát video",

    "work.video6.alt": "Dựng Video Talking Head",
    "work.video6.title": "Dựng Video Talking Head",
    "work.video6.brief": "Biến file quay thô thành một video talking head gọn gàng, cuốn hút cho YouTube.",
    "work.video6.approach": "Cắt nhịp chắc tay, kết hợp phụ đề động và chuyển cảnh mượt mà.",
    "work.video6.outcome": "Giữ chân người xem xuyên suốt mà vẫn tôn lên người nói.",
    "work.video6.buttonTitle": "Dựng Video Talking Head",

    "about.cta": "Trao đổi về dự án",
    "about.intro.prefix": "Tôi là",
    "about.intro.suffix": ", Video Editor & Motion Designer tập trung vào lối kể chuyện mạch lạc, nhịp dựng có chủ đích và chuyển động phục vụ đúng thông điệp.",
    "about.kicker": "02 — Giới thiệu",
    "about.portraitAlt": "Chân dung Nguyen Quang Nhat",
    "about.principle.detail": "Tỉ mỉ từng chi tiết",
    "about.principle.remote": "Làm việc từ xa linh hoạt",
    "about.principle.story": "Ưu tiên câu chuyện",
    "about.remote": "Tôi làm việc từ xa cùng các nhà sáng tạo nội dung và đội ngũ quốc tế, biến file quay thô thành những video chỉn chu, dễ xem và cuốn hút.",
    "about.skill.aiEditing": "Dựng phim kết hợp AI",
    "about.skill.motion3d": "Đồ họa chuyển động 3D",
    "about.skill.subtitles": "Phụ đề động",
    "about.skill.talkingHead": "Video Talking Head",
    "about.software": "Phần mềm chính",
    "about.specialties": "Chuyên môn nổi bật",
    "about.title.first": "Câu chuyện trước,",
    "about.title.second": "khung hình sau.",
    "case.approach": "Cách làm:",
    "case.brief": "Đề bài:",
    "case.outcome": "Mục tiêu:",
    "contact.email": "Email ↗",
    "contact.kicker": "05 — Liên hệ",
    "contact.quick": "Liên hệ nhanh",
    "contact.quickLabel": "Chuyển nhanh đến phần liên hệ",
    "contact.title.first": "Cùng biến ý tưởng",
    "contact.title.second": "thành thước phim.",
    "contact.upwork": "Upwork ↗",
    "contact.upworkCta": "Hợp tác qua Upwork ↗",
    "expectations.communication.body": "Cập nhật tiến độ đều đặn, trao đổi thẳng thắn và luôn rõ ràng về bước tiếp theo.",
    "expectations.communication.title": "Trao đổi rõ ràng",
    "expectations.delivery.body": "Phiên bản đặt tên khoa học, file xuất chỉn chu và đúng chuẩn từng nền tảng đăng tải.",
    "expectations.delivery.title": "Bàn giao gọn gàng",
    "expectations.intro": "Không hoa mỹ — đây là tiêu chuẩn tôi luôn giữ trong từng dự án.",
    "expectations.kicker": "04 — Đồng hành cùng nhau",
    "expectations.story.body": "Hiệu ứng chỉ để phục vụ thông điệp. Nhịp điệu, sự rõ ràng và trải nghiệm người xem luôn đặt lên hàng đầu.",
    "expectations.story.title": "Ưu tiên câu chuyện",
    "expectations.title": "Những gì bạn có thể kỳ vọng",
    "footer.copyright": "© 2026 Nguyen Quang Nhat",
    "footer.top": "Về đầu trang ↑",
    "hero.kicker": "Sẵn sàng nhận dự án · DaVinci Resolve + AI",
    "hero.playReel": "Phát Showreel",
    "hero.reelChip": "3D CAMERA · 60FPS",
    "hero.specialtiesLabel": "Chuyên môn dựng phim",
    "hero.start": "Bắt đầu dự án",
    "hero.subtitle": "Video Editor & Motion Designer chuyên video Talking Head, phim tài liệu và đồ họa Camera 3D.",
    "hero.title.accent": "câu chuyện cuốn hút.",
    "hero.title.prefix": "Biến từng khung hình thành",
    "hero.tools": "DaVinci Resolve Studio · Fusion 3D · Quy trình AI · Chỉnh màu & Âm thanh",
    "hero.watch": "Xem Showreel",
    "language.label": "Ngôn ngữ",
    "meta.description": "Video Editor & Motion Designer chuyên dựng video talking head, phim tài liệu, video faceless và đồ họa chuyển động 3D cho khách hàng toàn cầu.",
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
    "preloader.label": "Đang tải portfolio",
    "process.brief.body": "Thống nhất rõ về khán giả mục tiêu, phong cách tham khảo, định dạng đầu ra và tiêu chí hoàn thiện.",
    "process.brief.output": "Brief & Refs",
    "process.brief.title": "Đề bài & Định hướng",
    "process.delivery.body": "Ghi nhận góp ý rõ ràng, chỉnh sửa đúng trọng tâm và bàn giao file đúng chuẩn từng nền tảng.",
    "process.delivery.output": "4K Master",
    "process.delivery.title": "Duyệt & Bàn giao",
    "process.finish.body": "Hoàn thiện bằng phụ đề động, đồ họa, thiết kế âm thanh và chỉnh màu để tổng thể video liền mạch và sắc nét.",
    "process.finish.output": "✦ AI & Grade",
    "process.finish.title": "Chuyển động, Âm thanh & Màu sắc",
    "process.kicker": "03 — Quy trình",
    "process.outputLabel": "Đầu ra",
    "process.structure.body": "Tôi xử lý mạch truyện và nhịp dựng trước tiên, để mọi yếu tố hình ảnh phía sau đều có điểm tựa vững chắc.",
    "process.structure.output": "Rough Cut",
    "process.structure.title": "Cấu trúc & Bản dựng thô",
    "process.title": "Quy trình gọn gàng từ ý tưởng đến bản dựng cuối",
    "showreel.iframeTitle": "Showreel dựng phim của Nguyen Quang Nhat",
    "showreel.intro": "Tuyển chọn tập trung vào kỹ thuật dựng, nhịp điệu, chuyển động và kể chuyện bằng hình ảnh.",
    "showreel.kicker": "01 — Dự án thực tế",
    "showreel.playLabel": "Phát showreel của Nguyen Quang Nhat",
    "showreel.posterAlt": "Showreel dựng phim của Nguyen Quang Nhat",
    "showreel.title": "Showreel nổi bật",
    "skip.content": "Bỏ qua đến nội dung chính",
    "specialty.aiWorkflow": "Quy trình AI",
    "specialty.cleanEdits": "Dựng phim sắc nét",
    "specialty.colorGrading": "Chỉnh màu",
    "specialty.dynamicCaptions": "Phụ đề động",
    "specialty.motionGraphics": "Đồ họa chuyển động",
    "specialty.soundDesign": "Thiết kế âm thanh",
    "specialty.talkingHead": "Talking Head",
    "work.intro": "Một vài dự án thể hiện cách tôi xử lý nhịp dựng, đồ họa chuyển động và kể chuyện qua nhiều thể loại video.",
    "work.kicker": "01 — Sản phẩm thực tế",
    "work.nextLabel": "Dự án tiếp theo",
    "work.prevLabel": "Dự án trước",
    "work.previewAction": "Xem bản xem trước",
    "work.previewHint": "Rê chuột để xem trước",
    "work.sfx1.alt": "SFX & Đồ họa chuyển động UI",
    "work.sfx1.approach": "Chuyển động UI phong cách halftone, điểm nhấn SFX khớp từng khung hình và nhịp dựng gọn.",
    "work.sfx1.brief": "Kết hợp đồ họa giao diện sắc nét với thiết kế âm thanh (SFX) đồng bộ trên DaVinci Resolve.",
    "work.sfx1.buttonTitle": "SFX & Đồ họa chuyển động UI",
    "work.sfx1.outcome": "Mỗi chuyển động đều có lực, sắc nét và thu hút ngay từ giây đầu tiên.",
    "work.anim1.origin": "DaVinci Resolve · Fusion Motion & Typography",
    "work.anim1.summary": "Hệ thống motion graphics dựng trực tiếp trên DaVinci Resolve với chuyển động mượt, typography rõ nét và nhịp hình giàu năng lượng.",
    "work.camera3d.origin": "DaVinci Resolve + AI · Fusion 3D Camera Rig",
    "work.camera3d.summary": "Trực quan hóa dữ liệu và hạ tầng kỹ thuật bằng một cú máy camera 3D liền mạch kết hợp hình ảnh AI, ánh sáng chiều sâu và HUD tinh gọn.",
    "work.color1.origin": "Chỉnh màu DaVinci Resolve · Before & After",
    "work.color1.summary": "Cân bằng sắc da và nâng khung hình thô lên tông màu tự nhiên, có chiều sâu bằng tinh chỉnh tương phản và khử ám màu chuẩn xác.",
    "work.faceless.origin": "DaVinci Resolve + AI · Kể chuyện bằng hình ảnh",
    "work.faceless.summary": "Video giải thích dạng faceless cuốn hút hoàn toàn bằng hình ảnh tạo cùng AI, motion graphics thiết kế riêng và nhịp âm thanh chặt chẽ.",
    "work.sfx1.origin": "DaVinci Resolve · Halftone UI & Thiết kế âm thanh",
    "work.sfx1.summary": "Kết hợp đồ họa giao diện phong cách halftone sắc nét với các điểm nhấn SFX khớp từng khung hình, tạo nhịp xem có lực và cuốn hút.",
    "work.vault.origin": "Google Drive · Thư mục tổng hợp dự án",
    "work.video6.origin": "DaVinci Resolve · Dựng Talking Head cho YouTube",
    "work.video6.summary": "Biến file quay thô thành video talking head gọn gàng, cuốn hút với nhịp cắt chắc tay, phụ đề động và chuyển cảnh mượt mà.",
    "work.sfx1.title": "SFX & Đồ họa chuyển động UI",
    "work.swipeHint": "Vuốt ngang để xem thêm →",
    "work.camera3d.alt": "Đồ họa Camera 3D",
    "work.camera3d.approach": "Kết hợp tài nguyên hình ảnh AI với chuyển động camera 3D trên Fusion, ánh sáng chiều sâu và thông số HUD tinh gọn.",
    "work.camera3d.brief": "Trực quan hóa dữ liệu và hạ tầng kỹ thuật bằng một cú máy camera 3D liền mạch.",
    "work.camera3d.buttonTitle": "Đồ họa Camera 3D",
    "work.camera3d.outcome": "Biến các con số kỹ thuật khô khan thành thước phim trực quan, dễ nhớ.",
    "work.camera3d.title": "Đồ họa Camera 3D",
    "work.color1.alt": "Chỉnh màu điện ảnh trên DaVinci Resolve",
    "work.color1.approach": "Khử ám màu, tinh chỉnh tương phản và giữ nguyên chi tiết da trên DaVinci Resolve.",
    "work.color1.brief": "Cân bằng sắc da và nâng chất lượng khung hình thô lên tông màu tự nhiên, có chiều sâu.",
    "work.color1.buttonTitle": "Chỉnh màu điện ảnh",
    "work.color1.outcome": "Tạo chất màu điện ảnh chân thực, đồng nhất và giữ trọn cảm xúc khung hình.",
    "work.color1.title": "Chỉnh màu điện ảnh",
    "work.faceless.alt": "Dựng video Faceless",
    "work.faceless.approach": "Kết hợp hình ảnh tạo bằng AI, motion graphics thiết kế riêng và khớp nhịp âm thanh chặt chẽ trên DaVinci Resolve.",
    "work.faceless.brief": "Dựng video giải thích dạng faceless cuốn hút hoàn toàn bằng hình ảnh và nhịp điệu.",
    "work.faceless.buttonTitle": "Dựng video Faceless",
    "work.faceless.outcome": "Giữ nhịp xem ổn định từ đầu đến cuối mà không cần người dẫn lên hình.",
    "work.faceless.title": "Dựng video Faceless",
    "work.tag.contentSystem": "Hệ thống nội dung",
    "work.tag.dataMotion": "Chuyển động dữ liệu",
    "work.tag.kineticType": "Chữ chuyển động",
    "work.tag.uiMotion": "Chuyển động UI",
    "work.tag.verticalEditing": "Dựng video dọc",
    "work.tag.visualRhythm": "Nhịp điệu hình ảnh",
    "work.title": "Dự án tiêu biểu",
    "work.vault.alt": "Kho tổng hợp dự án trên Google Drive của Nguyen Quang Nhat",
    "work.vault.badge": "✦ Kho dự án · Drive",
    "work.vault.chip1": "Phim tài liệu + AI",
    "work.vault.chip2": "Bản thử Motion",
    "work.vault.chip3": "Mẫu chỉnh màu",
    "work.vault.cta": "Mở kho Drive ↗",
    "work.vault.desc": "Xem trọn bộ thư mục Google Drive gồm thêm nhiều dự án khách hàng, phim tài liệu + AI, motion và chỉnh màu.",
    "work.vault.shortcut": "Tất cả dự án (Drive) ↗",
    "work.vault.shortcutShort": "Kho Drive ↗",
    "work.vault.title": "Kho dự án đầy đủ",
    "work.thumb.vault": "Kho Drive",
    "work.thumb.sfx1": "SFX & UI",
    "work.thumb.anim1": "Motion 2D",
    "work.thumb.video6": "Talking Head",
    "work.thumb.color1": "Chỉnh màu",
    "work.thumb.faceless": "Faceless AI",
    "work.thumb.camera3d": "Camera 3D",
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

  if (typeof window.syncWorkTheaterLanguage === "function") {
    window.syncWorkTheaterLanguage();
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
  const CURSOR_IDLE_SCALE = 0.48;
  const CURSOR_HOVER_SCALE = 0.78;
  const CURSOR_LABEL_SCALE = 1;
  let ringScale = CURSOR_IDLE_SCALE;
  let targetScale = CURSOR_IDLE_SCALE;
  let cursorVisible = false;
  let ringRaf = null;

  function animateRing() {
    ringX += (mouseX - ringX) * 0.16;
    ringY += (mouseY - ringY) * 0.16;
    ringScale += (targetScale - ringScale) * 0.18;
    const settled =
      Math.abs(mouseX - ringX) <= 0.1 &&
      Math.abs(mouseY - ringY) <= 0.1 &&
      Math.abs(targetScale - ringScale) <= 0.004;
    if (settled) {
      ringX = mouseX;
      ringY = mouseY;
      ringScale = targetScale;
    }
    ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) scale(${ringScale})`;
    if (!settled) {
      ringRaf = window.requestAnimationFrame(animateRing);
    } else {
      ringRaf = null;
    }
  }

  function scheduleRing() {
    if (ringRaf === null) ringRaf = window.requestAnimationFrame(animateRing);
  }

  window.addEventListener("mousemove", (event) => {
    mouseX = event.clientX;
    mouseY = event.clientY;
    if (!cursorVisible) {
      cursorVisible = true;
      ringX = mouseX;
      ringY = mouseY;
      dot.classList.add("is-visible");
      ring.classList.add("is-visible");
    }
    dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
    scheduleRing();
  }, { passive: true });

  document.addEventListener("mouseleave", () => {
    cursorVisible = false;
    dot.classList.remove("is-visible");
    ring.classList.remove("is-visible");
  });

  const setCursorMode = (scale, { hover = false, label = "", vault = false } = {}) => {
    targetScale = scale;
    const hasLabel = Boolean(label);
    ring.classList.toggle("hover", hover);
    ring.classList.toggle("is-labeled", hasLabel);
    ring.classList.toggle("is-vault", vault);
    dot.classList.toggle("is-hidden-for-label", hasLabel);
    if (label) ring.dataset.label = label;
    else ring.removeAttribute("data-label");
    scheduleRing();
  };

  const updateCursorFromTarget = (target) => {
    const el = target && target.closest ? target.closest("a, button, [data-cursor='hover'], [data-cursor='play'], .work-card") : null;
    if (!el) {
      setCursorMode(CURSOR_IDLE_SCALE);
      return;
    }
    const isTheaterVault = (el.id === "theaterStage" || el.id === "theaterPlayBtn") && Boolean(el.closest("#theaterStage.is-vault"));
    if (el.classList.contains("work-card--vault") || isTheaterVault) {
      setCursorMode(CURSOR_LABEL_SCALE, { label: "OPEN ↗", vault: true });
    } else if (el.dataset.cursor === "play" || el.classList.contains("work-card")) {
      setCursorMode(CURSOR_LABEL_SCALE, { label: "PLAY" });
    } else {
      setCursorMode(CURSOR_HOVER_SCALE, { hover: true });
    }
  };

  document.addEventListener("mouseover", (event) => updateCursorFromTarget(event.target), { passive: true });

  /* Smooth GPU spotlight glow on interactive cards */
  $$(".work-card, .service-card.fusion-node, .expectations-grid article").forEach((card) => {
    let rect = null;
    card.addEventListener("mouseenter", () => { rect = card.getBoundingClientRect(); }, { passive: true });
    card.addEventListener("mousemove", (event) => {
      if (!rect) rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${event.clientX - rect.left}px`);
      card.style.setProperty("--my", `${event.clientY - rect.top}px`);
    }, { passive: true });
    card.addEventListener("mouseleave", () => { rect = null; }, { passive: true });
  });

  $$(".magnetic").forEach((button) => {
    button.addEventListener("mousemove", (event) => {
      const bounds = button.getBoundingClientRect();
      button.style.transform = `translate3d(${(event.clientX - bounds.left - bounds.width / 2) * 0.25}px, ${(event.clientY - bounds.top - bounds.height / 2) * 0.35}px, 0)`;
    }, { passive: true });
    button.addEventListener("mouseleave", () => { button.style.transform = ""; });
  });
}

/* ---------- Smooth anchors (desktop pointer only; native touch scroll on mobile) ---------- */
let lenis = null;
if (!reducedMotion.matches && hoverCapable.matches && typeof Lenis !== "undefined") {
  lenis = new Lenis({
    duration: 1.05,
    easing: (time) => Math.min(1, 1.001 - Math.pow(2, -10 * time)),
    smoothWheel: true,
  });
  if (typeof gsap !== "undefined") {
    if (typeof ScrollTrigger !== "undefined") {
      lenis.on("scroll", ScrollTrigger.update);
    }
    gsap.ticker.add((time) => { lenis.raf(time * 1000); });
    gsap.ticker.lagSmoothing(0);
  } else {
    (function raf(time) {
      lenis.raf(time);
      window.requestAnimationFrame(raf);
    })(performance.now());
  }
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

/* ---------- Progressive reveal (GPU-safe with clearProps so hover transforms stay crisp) ---------- */
if (!reducedMotion.matches && typeof gsap !== "undefined") {
  if (typeof ScrollTrigger !== "undefined") gsap.registerPlugin(ScrollTrigger);
  $$("[data-reveal]").forEach((element) => {
    gsap.from(element, {
      y: 32,
      opacity: 0,
      duration: 0.85,
      ease: "power3.out",
      clearProps: "transform",
      scrollTrigger: { trigger: element, start: "top 92%", once: true },
    });
  });
}

$$('a[href^="mailto:"], .contact-mail, .socials a[target="_blank"], .work-card--vault').forEach((link) => {
  link.addEventListener("click", () => trackEvent("contact_click", { label: link.classList.contains("work-card--vault") ? "Google Drive Archive" : link.textContent.trim() }));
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

/* ---------- Selected Works Cinema Theater Showcase (Option 3 + Drag-to-Switch) ---------- */
const theaterStage = $("#theaterStage");
const theaterThumbs = $$(".theater-thumb", $("#theaterThumbs") || document);

if (theaterStage && theaterThumbs.length) {
  const DRIVE_URL = "https://drive.google.com/drive/folders/14l1jalR6llyBKvd2F3CtHv8CDL-dXqCZ?usp=sharing";
  const theaterProjects = [
    {
      id: "vault",
      type: "vault",
      img: "assets/work-drive-archive.webp",
      duration: "ALL",
      tool: "Google Drive",
      ai: true,
      cats: [{ key: "work.vault.chip1" }, { key: "work.vault.chip2" }, { key: "work.vault.chip3" }],
      titleKey: "work.vault.title",
      originKey: "work.vault.origin",
      altKey: "work.vault.alt",
      summaryKey: "work.vault.desc",
      href: DRIVE_URL,
    },
    {
      id: "sfx1",
      type: "video",
      img: "assets/work-sfx-motion.webp",
      video: "https://www.youtube.com/embed/hQsFsCbcP1c",
      duration: "00:20",
      tool: "DaVinci Resolve",
      cats: [{ key: "specialty.soundDesign" }, { key: "work.tag.uiMotion" }],
      titleKey: "work.sfx1.title",
      originKey: "work.sfx1.origin",
      altKey: "work.sfx1.alt",
      summaryKey: "work.sfx1.summary",
    },
    {
      id: "anim1",
      type: "video",
      img: "assets/work-anim1.webp",
      video: "https://www.youtube.com/embed/9LsYHDiBpqc",
      duration: "00:24",
      tool: "DaVinci Resolve",
      cats: [{ key: "specialty.motionGraphics" }, { key: "work.tag.kineticType" }],
      titleKey: "work.anim1.title",
      originKey: "work.anim1.origin",
      altKey: "work.anim1.alt",
      summaryKey: "work.anim1.summary",
    },
    {
      id: "video6",
      type: "video",
      img: "assets/work-talking-head.webp",
      video: "https://www.youtube.com/embed/3IgO8Hx5WsA",
      duration: "00:18",
      tool: "DaVinci Resolve",
      cats: [{ key: "specialty.talkingHead" }, { key: "specialty.dynamicCaptions" }],
      titleKey: "work.video6.title",
      originKey: "work.video6.origin",
      altKey: "work.video6.alt",
      summaryKey: "work.video6.summary",
    },
    {
      id: "color1",
      type: "video",
      img: "assets/work-color-grading.webp",
      video: "https://www.youtube.com/embed/zfupyAZHkVg",
      duration: "01:00",
      tool: "DaVinci Resolve",
      cats: [{ key: "specialty.colorGrading" }],
      titleKey: "work.color1.title",
      originKey: "work.color1.origin",
      altKey: "work.color1.alt",
      summaryKey: "work.color1.summary",
    },
    {
      id: "faceless",
      type: "video",
      img: "assets/work-faceless.webp",
      video: "https://www.youtube.com/embed/pL4peK2TFtE",
      duration: "01:18",
      tool: "✦ DaVinci Resolve + AI",
      ai: true,
      cats: [{ key: "work.tag.visualRhythm" }, { key: "specialty.motionGraphics" }],
      titleKey: "work.faceless.title",
      originKey: "work.faceless.origin",
      altKey: "work.faceless.alt",
      summaryKey: "work.faceless.summary",
    },
    {
      id: "camera3d",
      type: "video",
      img: "assets/work-camera3d.webp",
      video: "https://www.youtube.com/embed/KQ8s-2CwAxE",
      duration: "01:02",
      tool: "✦ DaVinci Resolve + AI",
      ai: true,
      cats: [{ key: "about.skill.motion3d" }, { key: "work.tag.dataMotion" }],
      titleKey: "work.camera3d.title",
      originKey: "work.camera3d.origin",
      altKey: "work.camera3d.alt",
      summaryKey: "work.camera3d.summary",
    },
  ];

  const ambienceEl = $("#theaterAmbience");
  const imgEl = $("#theaterImg");
  const counterEl = $("#workCounter");
  const durEl = $("#theaterDuration");
  const toolEl = $("#theaterTool");
  const tagsEl = $("#theaterTags");
  const titleEl = $("#theaterTitle");
  const originEl = $("#theaterOrigin");
  const descEl = $("#theaterDesc");
  const playBtn = $("#theaterPlayBtn");
  const playLabelEl = $("#theaterPlayLabel");
  const shortcutBtn = $("#theaterDriveShortcut");
  const prevBtn = $("#workPrev");
  const nextBtn = $("#workNext");
  const thumbsWrap = $("#theaterThumbs");

  let activeIdx = 1;
  let switchTimer = null;
  let autoTimer = null;
  let userPaused = false;
  let suppressNextClick = false;

  const openCurrentItem = (trigger = playBtn) => {
    const item = theaterProjects[activeIdx];
    if (!item) return;
    if (item.type === "vault") {
      trackEvent("contact_click", { label: "Google Drive Archive" });
      window.open(item.href, "_blank", "noopener");
    } else {
      openModal(item.video, translate(item.titleKey), trigger);
    }
  };

  const renderTheater = (idx, { animate = true, scrollThumb = false } = {}) => {
    activeIdx = (idx + theaterProjects.length) % theaterProjects.length;
    const item = theaterProjects[activeIdx];

    theaterThumbs.forEach((btn, i) => {
      const selected = i === activeIdx;
      btn.classList.toggle("is-active", selected);
      btn.setAttribute("aria-selected", String(selected));
      if (selected && scrollThumb && thumbsWrap && thumbsWrap.scrollWidth > thumbsWrap.clientWidth) {
        const targetLeft = btn.offsetLeft - (thumbsWrap.clientWidth - btn.offsetWidth) / 2;
        thumbsWrap.scrollTo({ left: Math.max(0, targetLeft), behavior: reducedMotion.matches ? "auto" : "smooth" });
      }
    });

    const applyContent = () => {
      const isVault = item.type === "vault";
      theaterStage.classList.toggle("is-vault", isVault);
      if (counterEl) counterEl.textContent = String(activeIdx + 1);
      if (durEl) durEl.textContent = item.duration;
      if (toolEl) {
        toolEl.textContent = item.tool;
        toolEl.classList.toggle("is-ai", Boolean(item.ai));
      }
      if (titleEl) titleEl.textContent = translate(item.titleKey);
      if (originEl) originEl.textContent = translate(item.originKey);
      if (descEl) descEl.textContent = translate(item.summaryKey);

      if (tagsEl) {
        tagsEl.innerHTML = "";
        item.cats.forEach((c) => {
          const li = document.createElement("li");
          li.textContent = c.key ? translate(c.key) : c.text;
          tagsEl.append(li);
        });
      }

      if (imgEl && item.img) {
        imgEl.src = item.img;
        imgEl.alt = translate(item.altKey);
      }
      if (ambienceEl && item.img) {
        ambienceEl.style.backgroundImage = `url("${item.img}")`;
      }

      if (isVault) {
        if (playLabelEl) playLabelEl.textContent = translate("work.vault.cta");
        if (playBtn) playBtn.setAttribute("aria-label", translate("work.vault.cta"));
        if (shortcutBtn) shortcutBtn.hidden = true;
      } else {
        if (playLabelEl) playLabelEl.textContent = translate("work.watchVideo");
        if (playBtn) {
          playBtn.setAttribute("aria-label", translate("work.watchVideo"));
          playBtn.dataset.video = item.video;
          playBtn.dataset.title = translate(item.titleKey);
        }
        if (shortcutBtn) shortcutBtn.hidden = false;
      }
    };

    if (!animate || reducedMotion.matches) {
      applyContent();
      return;
    }
    if (switchTimer) window.clearTimeout(switchTimer);
    theaterStage.classList.add("is-switching");
    switchTimer = window.setTimeout(() => {
      applyContent();
      theaterStage.classList.remove("is-switching");
      switchTimer = null;
    }, 150);
  };

  window.syncWorkTheaterLanguage = () => renderTheater(activeIdx, { animate: false });

  const stopAutoRotate = () => {
    if (autoTimer) {
      window.clearInterval(autoTimer);
      autoTimer = null;
    }
    theaterStage.classList.add("is-paused");
  };
  const startAutoRotate = () => {
    if (reducedMotion.matches || userPaused || autoTimer) return;
    theaterStage.classList.remove("is-paused");
    autoTimer = window.setInterval(() => {
      if (modal?.getAttribute("aria-hidden") === "false") return;
      renderTheater(activeIdx + 1, { animate: true, scrollThumb: false });
    }, 7000);
  };

  theaterThumbs.forEach((btn, i) => {
    btn.addEventListener("click", (event) => {
      event.stopPropagation();
      userPaused = true;
      stopAutoRotate();
      renderTheater(i, { animate: true, scrollThumb: true });
    });
  });

  playBtn?.addEventListener("click", (event) => {
    event.stopPropagation();
    openCurrentItem(playBtn);
  });

  prevBtn?.addEventListener("click", (event) => {
    event.stopPropagation();
    userPaused = true;
    stopAutoRotate();
    renderTheater(activeIdx - 1, { animate: true, scrollThumb: true });
  });

  nextBtn?.addEventListener("click", (event) => {
    event.stopPropagation();
    userPaused = true;
    stopAutoRotate();
    renderTheater(activeIdx + 1, { animate: true, scrollThumb: true });
  });

  shortcutBtn?.addEventListener("click", (event) => {
    event.stopPropagation();
    trackEvent("contact_click", { label: "Google Drive Archive" });
  });

  // Giữ chuột trái trên ảnh lớn kéo qua trái / phải để chuyển video
  let mouseDragging = false;
  let dragMoved = false;
  let dragStartX = 0;
  let dragDeltaX = 0;

  theaterStage.addEventListener("mousedown", (event) => {
    if (event.button !== 0) return;
    if (event.target.closest("button, a, .theater-thumbs")) return;
    mouseDragging = true;
    dragMoved = false;
    dragStartX = event.clientX;
    dragDeltaX = 0;
  });

  window.addEventListener("mousemove", (event) => {
    if (!mouseDragging) return;
    dragDeltaX = event.clientX - dragStartX;
    if (Math.abs(dragDeltaX) > 10) {
      dragMoved = true;
      theaterStage.classList.add("is-dragging");
      if (imgEl) {
        const shift = Math.max(-85, Math.min(85, dragDeltaX * 0.32));
        imgEl.style.transform = `translate3d(${shift}px, 0, 0) scale(1.03)`;
      }
    }
  }, { passive: true });

  const finishMouseDrag = () => {
    if (!mouseDragging) return;
    mouseDragging = false;
    theaterStage.classList.remove("is-dragging");
    if (imgEl) imgEl.style.transform = "";
    if (dragMoved) {
      suppressNextClick = true;
      window.setTimeout(() => { suppressNextClick = false; }, 120);
      if (Math.abs(dragDeltaX) >= 55) {
        userPaused = true;
        stopAutoRotate();
        renderTheater(activeIdx + (dragDeltaX < 0 ? 1 : -1), { animate: true, scrollThumb: true });
      }
    }
    dragDeltaX = 0;
    dragMoved = false;
  };

  window.addEventListener("mouseup", finishMouseDrag);
  window.addEventListener("blur", finishMouseDrag);

  // Bấm (không kéo) vào bất kỳ đâu trên ảnh lớn là phát video ngay (hoặc mở Drive nếu đang chọn Kho Drive)
  theaterStage.addEventListener("click", (event) => {
    if (suppressNextClick) return;
    if (event.target.closest("button, a, .theater-thumbs")) return;
    openCurrentItem(playBtn);
  });

  theaterStage.addEventListener("mouseenter", stopAutoRotate);
  theaterStage.addEventListener("mouseleave", startAutoRotate);

  // Hỗ trợ bàn phím mũi tên trái / phải khi đang chọn trong khu vực dự án
  theaterStage.addEventListener("keydown", (event) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    userPaused = true;
    stopAutoRotate();
    renderTheater(activeIdx + (event.key === "ArrowRight" ? 1 : -1), { animate: true, scrollThumb: true });
  });

  // Vuốt cảm ứng trái / phải trên điện thoại & tablet
  let touchStartX = 0;
  let touchStartY = 0;
  theaterStage.addEventListener("touchstart", (event) => {
    if (event.target.closest(".theater-thumbs")) return;
    touchStartX = event.changedTouches[0].clientX;
    touchStartY = event.changedTouches[0].clientY;
  }, { passive: true });
  theaterStage.addEventListener("touchend", (event) => {
    if (event.target.closest(".theater-thumbs")) return;
    const dx = event.changedTouches[0].clientX - touchStartX;
    const dy = event.changedTouches[0].clientY - touchStartY;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      userPaused = true;
      stopAutoRotate();
      renderTheater(activeIdx + (dx < 0 ? 1 : -1), { animate: true, scrollThumb: true });
    }
  }, { passive: true });

  renderTheater(activeIdx, { animate: false });
  startAutoRotate();
}

/* ---------- Touch/Mobile scroll-active hover mirror (smooth IntersectionObserver) ---------- */
if (!hoverCapable.matches && !reducedMotion.matches && "IntersectionObserver" in window) {
  const scrollTargets = $$(".section-title, .contact-title, .work-card, .service-card.fusion-node, .expectations-grid article");
  const activeObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      entry.target.classList.toggle("is-active-view", entry.isIntersecting);
    });
  }, { rootMargin: "-18% 0px -22% 0px", threshold: 0.15 });

  scrollTargets.forEach((el) => activeObserver.observe(el));
}
