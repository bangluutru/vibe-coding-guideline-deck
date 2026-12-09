(function () {
  window.VibeDeck = window.VibeDeck || {};
  window.VibeDeck.TERMS = window.VibeDeck.TERMS || [];

  window.VibeDeck.TERMS.push(
    {
      id: "bento-grid",
      num: 1,
      category: "visual-styles",
      term: "Bento Grid",
      tagline: "Apple-style cards",
      summaryVi: "Bố cục lưới chia ô bất đối xứng lấy cảm hứng từ hộp cơm Bento Nhật Bản, gom nhóm tính năng hoặc thông số thành các thẻ bo tròn gọn gàng, dễ quét mắt.",
      whenToUse: "Trang giới thiệu tính năng SaaS, Dashboard tổng quan, Portfolio cá nhân hoặc trang thông số sản phẩm (kiểu Apple Keynote).",
      avoid: "Bảng dữ liệu tài chính chi tiết cần so sánh theo hàng/cột thẳng tắp hoặc danh sách bài viết dài đồng nhất.",
      demoHint: "Hover vào thẻ & đổi chế độ 2 / 3 cột",
      designer: {
        figma: "Grid 12 cột (Desktop) / 4 cột (Mobile), gap đồng nhất 16px–24px, corner radius 20px–24px, ưu tiên 1 thẻ Hero span 2×2.",
        tokens: ["gap: 16px", "radius: 20px", "grid-auto-rows: 140px"],
        tip: "Giữ mật độ thông tin mỗi ô ở mức 1 ý chính + 1 visual minh họa; đừng nhồi nhét quá 3 dòng text vào ô nhỏ 1×1."
      },
      dev: {
        stack: "CSS Grid (grid-template-columns, span) · Tailwind CSS",
        perf: "Dùng grid-auto-flow: dense cẩn thận vì có thể làm lệch thứ tự đọc DOM với Tab/Screen Reader.",
        code: `.bento-grid {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  grid-auto-rows: 140px;\n  gap: 16px;\n}\n.bento-hero { grid-column: span 2; grid-row: span 2; }`
      },
      prompt: "Build a feature showcase using a 3-column Bento Grid with Apple-style rounded cards (20px radius, 16px gap), featuring one 2x2 hero card, subtle 1px borders, and responsive collapse to 1 column on mobile."
    },
    {
      id: "glassmorphism",
      num: 2,
      category: "visual-styles",
      term: "Glassmorphism",
      tagline: "Frosted glass",
      summaryVi: "Hiệu ứng kính mờ cho phép nhìn xuyên qua nền phía sau với độ nhòe cao, kết hợp viền sáng mảnh tạo cảm giác lớp giao diện nổi lơ lửng.",
      whenToUse: "Thanh điều hướng nổi, Widget nhạc/thời tiết, Card phủ trên ảnh nền rực rỡ hoặc Modal hệ thống (macOS/visionOS style).",
      avoid: "Đặt chữ nhỏ trên kính mờ có nền phía sau quá lộn xộn hoặc chồng nhiều hơn 2 lớp backdrop-filter gây lag GPU.",
      demoHint: "Kéo thẻ kính qua các khối màu & chỉnh độ Blur",
      designer: {
        figma: "Background Blur 16–24px, Fill trắng/đen opacity 10%–18%, Stroke 1px gradient trắng 30%→5% tạo cạnh bắt sáng.",
        tokens: ["blur(18px)", "saturate(160%)", "border: 1px solid rgba(255,255,255,.24)"],
        tip: "Luôn test độ tương phản chữ (WCAG >= 4.5:1) ở vùng nền sáng nhất và tối nhất mà thẻ kính có thể trôi qua."
      },
      dev: {
        stack: "CSS backdrop-filter · -webkit-backdrop-filter",
        perf: "backdrop-filter tốn chi phí composite GPU trên mobile; chỉ áp dụng cho vùng diện tích vừa phải và cung cấp nền fallback có độ đục cao hơn.",
        code: `.glass-card {\n  background: rgba(255, 255, 255, 0.14);\n  backdrop-filter: blur(18px) saturate(160%);\n  -webkit-backdrop-filter: blur(18px) saturate(160%);\n  border: 1px solid rgba(255, 255, 255, 0.25);\n}`
      },
      prompt: "Create a frosted-glass Glassmorphism card using backdrop-filter: blur(20px) saturate(160%), translucent background rgba(255,255,255,0.14), crisp 1px top-left specular border, over soft colorful ambient orbs."
    },
    {
      id: "neumorphism",
      num: 3,
      category: "visual-styles",
      term: "Neumorphism",
      tagline: "Soft embossed UI",
      summaryVi: "Phong cách 'nhựa dập nổi mềm' dùng cùng một màu nền cho thẻ và mặt phẳng chứa, tạo khối bằng cặp bóng sáng (trên-trái) và bóng tối (dưới-phải).",
      whenToUse: "Bảng điều khiển phần cứng mô phỏng (máy nghe nhạc, smart home thermostat, núm vặn âm lượng, máy tính).",
      avoid: "Form nhập liệu phức tạp hoặc ứng dụng cần tương phản cao vì thiếu đường viền ranh giới dễ gây mù trạng thái với người khiếm thị.",
      demoHint: "Bấm vào các nút để đổi trạng thái lồi (convex) / lõm (concave)",
      designer: {
        figma: "Nền bắt buộc phải là màu trung tính hơi ấm/lạnh (như #E3E8F0, không dùng #FFFFFF hoặc #000000 thuần). Phối 2 Drop Shadow: +X/+Y tối và -X/-Y sáng.",
        tokens: ["bg: #e3e8f0", "shadow-dark: 7px 7px 14px #c1c8d4", "shadow-light: -7px -7px 14px #fff"],
        tip: "Bổ sung thêm 1 dấu chấm LED nhỏ hoặc đổi màu nhãn khi active để người dùng nhận ra trạng thái bật/tắt ngay lập tức."
      },
      dev: {
        stack: "CSS Multi box-shadow (outer & inset)",
        perf: "Chuyển đổi box-shadow qua lại vẫn nhẹ, nhưng tránh animate shadow trên hàng trăm phần tử cùng lúc.",
        code: `.neu-btn {\n  background: #e3e8f0;\n  box-shadow: 7px 7px 14px #c1c8d4, -7px -7px 14px #ffffff;\n}\n.neu-btn.is-active {\n  box-shadow: inset 6px 6px 12px #c1c8d4, inset -6px -6px 12px #ffffff;\n}`
      },
      prompt: "Design a tactile Neumorphism audio control panel on a soft #e3e8f0 surface using dual opposing box-shadows for extruded buttons and inset shadows for pressed active states, plus a clear accent indicator."
    },
    {
      id: "claymorphism",
      num: 4,
      category: "visual-styles",
      term: "Claymorphism",
      tagline: "Clay-like 3D",
      summaryVi: "Thẩm mỹ khối đất sét 3D phồng mịn với góc bo cực lớn, bóng đổ ngoài mềm và 2 lớp bóng đổ trong (sáng trên-trái, tối dưới-phải) tạo cảm giác bóp nảy.",
      whenToUse: "Ứng dụng giáo dục, fintech thân thiện, onboarding card, sticker/avatar hoặc sản phẩm hướng tới Gen Z & sáng tạo.",
      avoid: "Giao diện doanh nghiệp B2B nghiêm túc, công cụ lập trình IDE hoặc bảng tính dày đặc thông tin.",
      demoHint: "Bấm giữ vào các khối đất sét để cảm nhận độ nảy",
      designer: {
        figma: "Corner radius lớn (24px–40px), nền pastel bão hòa nhẹ, kết hợp 1 Outer Shadow màu cùng tông + 2 Inner Shadow (trắng mờ & đậm mờ).",
        tokens: ["radius: 28px", "inset-highlight: 6px 6px 12px #fff", "inset-depth: -6px -8px 14px rgba(...)"],
        tip: "Dùng bóng đổ ngoài pha màu (tinted shadow) thay vì đen xám để khối đất sét giữ được vẻ tươi tắn."
      },
      dev: {
        stack: "CSS border-radius + layered inset box-shadow + spring active scale",
        perf: "Hoạt động 100% bằng CSS thuần không cần thư viện 3D WebGL; hiệu năng rất cao.",
        code: `.clay-card {\n  border-radius: 28px;\n  box-shadow:\n    10px 14px 24px rgba(190, 24, 93, 0.22),\n    inset -6px -8px 14px rgba(190, 24, 93, 0.14),\n    inset 6px 6px 12px rgba(255, 255, 255, 0.9);\n}`
      },
      prompt: "Create puffy 3D Claymorphism cards with 28px border-radius, pastel palette, tinted outer drop shadow, dual inner shadows for clay volume, and a bouncy scale(0.94) press interaction."
    },
    {
      id: "neobrutalism",
      num: 5,
      category: "visual-styles",
      term: "Neobrutalism",
      tagline: "Bold borders, hard shadows",
      summaryVi: "Phong cách phá cách có chủ đích với đường viền đen dày sắc nét, bóng đổ cứng không làm mờ (0px blur), màu tương phản cao và cảm giác bấm lún cơ học.",
      whenToUse: "Sản phẩm indie/creator (kiểu Gumroad, Figma Config), công cụ sáng tạo, landing page cá tính mạnh hoặc chiến dịch viral.",
      avoid: "Sản phẩm y tế, ngân hàng truyền thống hoặc giao diện cần sự êm dịu, thư giãn.",
      demoHint: "Bấm nút hồng để thấy hiệu ứng dịch chuyển đè bóng cứng",
      designer: {
        figma: "Stroke đen #09090B dày 2px–3px, Drop Shadow X:4–6px Y:4–6px Blur:0 Spread:0, bảng màu nguyên bản rực rỡ (vàng chanh, hồng neon, xanh cobalt).",
        tokens: ["border: 3px solid #09090b", "shadow: 6px 6px 0 #09090b", "radius: 4px"],
        tip: "Khi nút ở trạng thái :active, dịch chuyển nút đúng bằng khoảng cách bóng (ví dụ translate(3px, 3px)) và thu nhỏ bóng lại để giả lập nút bấm thật."
      },
      dev: {
        stack: "CSS border + hard offset box-shadow + active translate",
        perf: "Cực nhẹ trên mọi trình duyệt vì không dùng blur hay filter phức tạp.",
        code: `.brutal-btn {\n  border: 3px solid #09090b;\n  box-shadow: 4px 4px 0 #09090b;\n  transition: transform 0.1s ease, box-shadow 0.1s ease;\n}\n.brutal-btn:active {\n  transform: translate(3px, 3px);\n  box-shadow: 1px 1px 0 #09090b;\n}`
      },
      prompt: "Style a high-contrast Neobrutalism card and CTA button using 3px solid #09090b borders, hard 0px-blur offset shadows (6px 6px 0 #09090b), vibrant yellow/pink accents, and a mechanical press-down active state."
    },
    {
      id: "mesh-gradient",
      num: 6,
      category: "visual-styles",
      term: "Mesh Gradient",
      tagline: "Blended colors",
      summaryVi: "Dải chuyển sắc đa điểm hòa trộn mượt mà nhiều vùng màu khác nhau theo dạng lưới hữu cơ, giàu chiều sâu hơn nhiều so với linear-gradient 2 điểm.",
      whenToUse: "Nền Hero Section, thẻ thành viên cao cấp (pricing/card), ảnh bìa blog công nghệ hoặc nền giao diện AI.",
      avoid: "Làm nền trực tiếp dưới đoạn văn bản dài dày đặc chữ nhỏ vì màu biến thiên liên tục làm giảm độ dễ đọc.",
      demoHint: "Bấm Randomize Palette hoặc Pause chuyển động trôi",
      designer: {
        figma: "Dùng plugin Mesh Gradient hoặc chồng 4–5 hình ellipse blur(100px–160px) ở các góc đối diện với 3–4 màu liền kề trên vòng tròn màu.",
        tokens: ["4 radial-gradient stops", "filter: blur(40px) (layer)", "palette: 3-4 analogous hues"],
        tip: "Chọn các màu có độ sáng (Luminance) gần nhau hoặc chuyển qua gam trung gian để tránh tạo ra dải xám đục ở giữa."
      },
      dev: {
        stack: "Layered CSS radial-gradient() · WebGL/Canvas shader",
        perf: "Chồng nhiều radial-gradient CSS thuần nhẹ hơn video nền hoặc ảnh 4K; tránh animate background-position quá lớn nếu không dùng transform trên layer riêng.",
        code: `.mesh-bg {\n  background-color: #1e1b4b;\n  background-image:\n    radial-gradient(at 18% 22%, #8b5cf6 0px, transparent 55%),\n    radial-gradient(at 85% 18%, #ec4899 0px, transparent 52%),\n    radial-gradient(at 52% 88%, #06b6d4 0px, transparent 55%);\n}`
      },
      prompt: "Generate an organic multi-point Mesh Gradient hero background by layering 4 radial-gradient stops (violet, magenta, cyan, indigo) with smooth alpha falloff and an optional slow ambient drift toggle."
    },
    {
      id: "aurora-gradient",
      num: 7,
      category: "visual-styles",
      term: "Aurora Gradient",
      tagline: "Northern lights",
      summaryVi: "Biến thể chuyển động của dải màu trên nền tối lấy cảm hứng từ cực quang Bắc Cực: các dải sáng mềm uốn lượn nhẹ nhàng tạo bầu không khí huyền ảo.",
      whenToUse: "Hero Landing Page nền tối (Linear/Raycast style), màn hình chờ AI đang suy nghĩ, trang giới thiệu sản phẩm âm thanh/không gian.",
      avoid: "Nền sáng chói hoặc chuyển động quá nhanh gây mất tập trung khi người dùng đang đọc tài liệu kỹ thuật.",
      demoHint: "Đổi bộ màu cực quang & bấm Pause/Play",
      designer: {
        figma: "Nền #060812 kết hợp 2–3 dải hình thang/elip xoay nghiêng -18°, blur 80–120px, opacity 35%–55%, dùng màu Emerald, Cyan, Violet.",
        tokens: ["canvas: #070a14", "blur: 60px", "blend: screen"],
        tip: "Đặt độ mờ (opacity) của dải cực quang dưới 55% để tiêu đề trắng phía trên giữ được độ tương phản sắc nét."
      },
      dev: {
        stack: "CSS transforms + filter: blur() + mix-blend-mode: screen",
        perf: "Animate transform (translate/rotate) của các blob đã blur sẵn thay vì animate giá trị blur() mỗi frame.",
        code: `.aurora-ribbon {\n  filter: blur(48px);\n  mix-blend-mode: screen;\n  animation: auroraDrift 14s ease-in-out infinite alternate;\n}\n@keyframes auroraDrift {\n  to { transform: translate3d(12%, -8%, 0) rotate(12deg); }\n}`
      },
      prompt: "Build a dark-mode Aurora Gradient background with 3 blurred northern-lights ribbons (emerald, cyan, violet) using mix-blend-mode: screen, gentle transform drift animation, and prefers-reduced-motion support."
    },
    {
      id: "film-grain",
      num: 8,
      category: "visual-styles",
      term: "Film Grain",
      tagline: "Cinematic texture",
      summaryVi: "Phủ một lớp nhiễu hạt mịn giống phim nhựa analog lên bề mặt gradient hoặc ảnh để khử cảm giác 'nhựa/vector phẳng' và tạo độ sần điện ảnh.",
      whenToUse: "Phủ lên Mesh/Aurora Gradient để chống hiện tượng gãy dải màu (color banding), poster tạp chí, trang portfolio sáng tạo.",
      avoid: "Đặt opacity quá 15% trên vùng có chữ nhỏ khiến mắt người đọc bị mỏi hoặc file SVG noise kích thước quá lớn gây giật cuộn.",
      demoHint: "Kéo thanh Grain Opacity từ 0% đến 45% để thấy độ sần phim",
      designer: {
        figma: "Dùng plugin Noise/Grain tạo tile 256×256px, chế độ hòa trộn Overlay hoặc Soft Light, opacity chỉ từ 4%–10%.",
        tokens: ["opacity: 0.06 - 0.12", "blend: overlay", "svg feTurbulence"],
        tip: "Film Grain tinh tế là khi nhìn thoáng qua không thấy hạt, nhưng tắt đi sẽ thấy nền bỗng trở nên 'trơn tuột và thiếu chiều sâu'."
      },
      dev: {
        stack: "Inline SVG <feTurbulence> data-URI overlay (pointer-events: none)",
        perf: "Cache SVG feTurbulence thành data-URI tĩnh trên pseudo-element ::after thay vì render filter động mỗi frame.",
        code: `.grain-overlay::after {\n  content: "";\n  position: absolute; inset: 0;\n  pointer-events: none;\n  opacity: 0.12;\n  mix-blend-mode: overlay;\n  background-image: url("data:image/svg+xml,<svg ...><filter id='n'><feTurbulence baseFrequency='0.8' numOctaves='3'/></filter>...");\n}`
      },
      prompt: "Add a subtle cinematic Film Grain texture overlay using an inline SVG feTurbulence data-URI with mix-blend-mode: overlay, pointer-events: none, and low opacity (0.08) to eliminate gradient banding."
    },
    {
      id: "halftone",
      num: 9,
      category: "visual-styles",
      term: "Halftone",
      tagline: "Retro dots",
      summaryVi: "Họa tiết ma trận chấm tròn kích thước đều hoặc biến thiên theo sắc độ, tái hiện kỹ thuật in báo/truyện tranh retro và pop-art.",
      whenToUse: "Nhấn nền cho phong cách Neobrutalism, poster sự kiện, badge khuyến mãi, khung minh họa truyện tranh hoặc chuyển cảnh đồ họa.",
      avoid: "Phủ dày đặc sau văn bản nội dung chính (body copy) vì lưới chấm gây nhiễu thị giác (moiré effect) khi cuộn.",
      demoHint: "Chỉnh kích thước chấm (Dot Size) & góc nghiêng (Angle)",
      designer: {
        figma: "Tạo grid chấm tròn xoay góc 15°–45°, khoảng cách tâm 8px–14px, hoặc dùng mask gradient để chấm mờ dần ở rìa.",
        tokens: ["radial-gradient(circle, ...)", "background-size: 10px 10px", "mask-image fade"],
        tip: "Kết hợp mask-image: radial-gradient(...) để dải chấm Halftone tan dần vào nền thay vì bị cắt cụt ở mép khung."
      },
      dev: {
        stack: "CSS repeating radial-gradient() + CSS mask-image",
        perf: "Hoàn toàn bằng CSS gradient thuần, dung lượng gần như 0 byte và sắc nét ở mọi độ phân giải Retina.",
        code: `.halftone-bg {\n  background-image: radial-gradient(circle, currentColor 1.5px, transparent 1.6px);\n  background-size: 10px 10px;\n  mask-image: linear-gradient(to bottom, #000 30%, transparent);\n}`
      },
      prompt: "Create a retro Halftone dot-matrix pattern using CSS radial-gradient dots with configurable spacing and a soft radial mask-image fade-out at the edges."
    },
    {
      id: "duotone",
      num: 10,
      category: "visual-styles",
      term: "Duotone",
      tagline: "Two-tone images",
      summaryVi: "Ánh xạ toàn bộ thang độ sáng-tối của ảnh hoặc đồ họa về đúng 2 tông màu (màu tối cho vùng bóng, màu sáng cho vùng nổi) để đồng bộ nhận diện thương hiệu.",
      whenToUse: "Ảnh bìa playlist (kiểu Spotify Wrapped), banner tin tức, chân dung tác giả đồng bộ màu brand dù ảnh gốc khác tông.",
      avoid: "Ảnh sản phẩm thương mại điện tử cần hiển thị đúng màu sắc thực tế (quần áo, mỹ phẩm, đồ ăn).",
      demoHint: "Chọn 1 trong 4 bảng màu Duotone để áp lên artwork",
      designer: {
        figma: "Đặt ảnh thành Black & White (Saturation -100%), phủ lớp màu tối chế độ Lighten và lớp màu sáng chế độ Multiply/Screen.",
        tokens: ["shadow-tone (dark)", "highlight-tone (bright)", "mix-blend-mode / feColorMatrix"],
        tip: "Độ chênh sáng (Lightness delta) giữa màu tối và màu sáng nên >= 55% để ảnh không bị bệt chi tiết."
      },
      dev: {
        stack: "CSS mix-blend-mode (darken/lighten) hoặc SVG <feColorMatrix>",
        perf: "SVG feColorMatrix cho kết quả chuẩn xác từng kênh màu hơn mix-blend-mode mà vẫn chạy mượt trên GPU.",
        code: `.duotone-wrap { background: #1e1b4b; position: relative; }\n.duotone-wrap img {\n  filter: grayscale(100%) contrast(1.15);\n  mix-blend-mode: screen;\n}`
      },
      prompt: "Apply a Spotify-style Duotone color treatment to hero artwork using an SVG feColorMatrix or CSS grayscale + mix-blend-mode layers with selectable shadow and highlight brand color presets."
    },
    {
      id: "glow-effect",
      num: 11,
      category: "lighting-texture",
      term: "Glow Effect",
      tagline: "Glowing edges",
      summaryVi: "Tạo quầng sáng phát ra từ viền hoặc phía sau phần tử UI bằng bóng đổ màu có độ nhòe lớn, thu hút ánh nhìn ngay lập tức vào điểm nhấn chính.",
      whenToUse: "Nút CTA chính trên nền tối, trạng thái AI đang hoạt động, đèn báo trạng thái online hoặc thẻ gói cước nổi bật (Pro plan).",
      avoid: "Cho mọi nút và thẻ cùng phát sáng trên một màn hình khiến mắt người dùng không biết đâu là trọng tâm.",
      demoHint: "Kéo thanh Glow Intensity để chỉnh cường độ quầng sáng",
      designer: {
        figma: "Dùng 2 lớp Drop Shadow cùng màu nhấn (ví dụ cyan/violet): 1 lớp gần (blur 12px, opacity 45%) + 1 lớp xa (blur 40px, opacity 22%).",
        tokens: ["inner-glow: 0 0 14px", "ambient-glow: 0 0 42px", "opacity: 0.25 - 0.55"],
        tip: "Trên nền sáng, Glow rất khó thấy và dễ trông bị lem bẩn; hãy ưu tiên Glow trên nền tối (Dark Studio)."
      },
      dev: {
        stack: "CSS box-shadow / filter: drop-shadow() / blurred ::before",
        perf: "Muốn animate độ sáng (pulse glow), hãy tạo quầng sáng ở lớp ::before rồi animate opacity của ::before thay vì animate box-shadow.",
        code: `.glow-cta {\n  box-shadow:\n    0 0 16px rgba(56, 189, 248, 0.45),\n    0 0 44px rgba(139, 92, 246, 0.3);\n}`
      },
      prompt: "Add a restrained dark-mode Glow Effect to the primary CTA button using dual-layer colored box-shadows (tight 16px core glow + wide 44px ambient halo) that intensifies smoothly on hover."
    },
    {
      id: "inner-shadow",
      num: 12,
      category: "lighting-texture",
      term: "Inner Shadow",
      tagline: "Recessed depth",
      summaryVi: "Bóng đổ hắt vào bên trong khung chứa, tạo ảo giác bề mặt bị khoét lõm xuống (ô nhập liệu, rãnh trượt, nút đang bị ấn xuống).",
      whenToUse: "Ô tìm kiếm, thanh tiến độ (progress track), công tắc gạt (toggle track) và viền sáng nhẹ bên trong nút bóng (glossy inset rim).",
      avoid: "Thẻ nội dung nổi bật (cards) vốn cần cảm giác nhô lên về phía người dùng.",
      demoHint: "Chuyển độ sâu hốc (Subtle / Deep) & bấm thử các phím lõm",
      designer: {
        figma: "Inner Shadow Y: 2px, Blur: 6px, màu đen 12%–25% ở cạnh trên để mô phỏng nguồn sáng từ trên chiếu xuống tạo bóng hốc.",
        tokens: ["inset 0 2px 6px rgba(0,0,0,.22)", "inset 0 1px 0 rgba(255,255,255,.15)"],
        tip: "Kết hợp 1px inner highlight sáng ở cạnh trên nút bấm và inner shadow tối ở cạnh dưới sẽ tạo hiệu ứng nút nổi cực kỳ sắc sảo."
      },
      dev: {
        stack: "CSS box-shadow: inset ...",
        perf: "Hoàn toàn tối ưu và không gây reflow.",
        code: `.recessed-input {\n  box-shadow:\n    inset 0 2px 6px rgba(0, 0, 0, 0.25),\n    inset 0 1px 2px rgba(0, 0, 0, 0.15);\n}`
      },
      prompt: "Style a recessed search input and tactile pressed keycaps with CSS inset box-shadow (Inner Shadow) to communicate physical depth below the surface plane."
    },
    {
      id: "layered-shadows",
      num: 13,
      category: "lighting-texture",
      term: "Layered Shadows",
      tagline: "Stacked shadows",
      summaryVi: "Kỹ thuật xếp chồng 4–6 lớp bóng đổ có khoảng cách Y và độ mờ tăng dần theo cấp số nhân để tái tạo bóng vật lý mềm mịn, không bị viền đen gắt.",
      whenToUse: "Card sản phẩm cao cấp, Popover/Dropdown, Modal nổi trên nền sáng hoặc trung tính.",
      avoid: "Lạm dụng 6 lớp bóng với độ lan quá rộng trong các danh sách dài khiến bóng đè chéo làm mờ ranh giới các thẻ.",
      demoHint: "Bật/tắt so sánh 1-Layer Flat vs 5-Layer Smooth Shadow",
      designer: {
        figma: "Xếp chồng 5 Drop Shadow: Y=1/2/4/8/16px, Blur=2/4/8/16/32px, mỗi lớp chỉ dùng opacity rất thấp (3%–6%).",
        tokens: ["5 stacked shadows", "opacity: 0.04 per layer", "exponential Y & blur"],
        tip: "Bóng đẹp ngoài đời thực vừa có phần bóng tiếp xúc (contact shadow) sát mép dưới, vừa có phần bóng tán xạ rộng và mờ."
      },
      dev: {
        stack: "Multi-stop CSS box-shadow token",
        perf: "Đóng gói thành CSS custom property (--shadow-elevated) để tái sử dụng nhất quán toàn hệ thống.",
        code: `.layered-card {\n  box-shadow:\n    0 1px 2px rgba(15, 23, 42, 0.05),\n    0 3px 6px rgba(15, 23, 42, 0.05),\n    0 8px 16px rgba(15, 23, 42, 0.06),\n    0 18px 32px rgba(15, 23, 42, 0.07);\n}`
      },
      prompt: "Replace harsh single-layer drop shadows with smooth 5-layer exponential Layered Shadows (increasing Y offset and blur radius at 4-6% opacity each) for realistic UI elevation."
    },
    {
      id: "ambient-shadow",
      num: 14,
      category: "lighting-texture",
      term: "Ambient Shadow",
      tagline: "Soft shadows",
      summaryVi: "Bóng tỏa rộng, độ mờ thấp và thường nhuốm sắc màu của chính vật thể (tinted shadow), mô phỏng ánh sáng môi trường phản xạ nhẹ nhàng.",
      whenToUse: "Mockup thiết bị/ứng dụng nổi trên Landing Page, thẻ ảnh nghệ thuật, nút CTA lớn hoặc sản phẩm E-commerce.",
      avoid: "Khi đặt lên nền tối gần như đen tuyệt đối (vì bóng tối không thể nhìn thấy trên nền đen — khi đó hãy dùng Glow hoặc Border).",
      demoHint: "Hover vào thẻ để thấy Ambient Shadow tách xa theo độ cao",
      designer: {
        figma: "Spread âm (-8px đến -16px), Y offset lớn (20px–36px), Blur rộng (40px–60px), lấy chính màu chủ đạo của card làm màu bóng ở opacity 20%–30%.",
        tokens: ["spread: -10px", "blur: 48px", "tinted color 24%"],
        tip: "Dùng Spread âm giúp bóng thu gọn vào dưới đáy thẻ, không bị tràn lem ra hai cạnh trái-phải."
      },
      dev: {
        stack: "CSS box-shadow (negative spread) hoặc ::after blurred duplicate",
        perf: "Nếu dùng màu động theo ảnh bìa, có thể đặt ảnh nhân bản làm lớp ::before với filter: blur(28px) opacity(0.45) transform: translateY(14px) scale(0.92).",
        code: `.ambient-card {\n  box-shadow: 0 28px 50px -12px rgba(6, 182, 212, 0.34);\n}`
      },
      prompt: "Give the hero showcase card a soft color-tinted Ambient Shadow using a large Y-offset, wide blur, and negative spread (0 28px 50px -12px rgba(accent, 0.34)) so it floats naturally."
    },
    {
      id: "backdrop-blur",
      num: 15,
      category: "lighting-texture",
      term: "Backdrop Blur",
      tagline: "Blurred background",
      summaryVi: "Thuộc tính làm nhòe toàn bộ pixel nằm phía sau phần tử (khác với filter: blur() làm nhòe chính phần tử đó), giữ chữ trên thanh nổi luôn rõ ràng.",
      whenToUse: "Sticky Header khi trang cuộn qua ảnh/chữ, Bottom Tab Bar iOS, Tooltip/Popover trong suốt và thanh tìm kiếm Command Palette.",
      avoid: "Đặt nền quá trong suốt (alpha < 0.5) mà độ blur thấp (< 8px), khiến chữ bên dưới xuyên qua gây rối mắt.",
      demoHint: "Cuộn danh sách bên dưới & chỉnh thanh Blur / Saturate",
      designer: {
        figma: "Effect -> Background Blur (12px–24px) đi kèm lớp Fill bán trong suốt 65%–82%.",
        tokens: ["backdrop-filter: blur(16px)", "saturate(180%)", "bg alpha: 0.72"],
        tip: "Thêm saturate(180%) cùng với blur giúp màu sắc phía sau kính trông tươi và trong trẻo chuẩn Apple thay vì bị xỉn xám."
      },
      dev: {
        stack: "CSS backdrop-filter: blur() saturate()",
        perf: "Dùng @supports (backdrop-filter: blur(1px)) để fallback sang nền đặc hơn trên các thiết bị yếu.",
        code: `.sticky-glass-bar {\n  background: rgba(15, 23, 42, 0.72);\n  backdrop-filter: blur(16px) saturate(180%);\n  -webkit-backdrop-filter: blur(16px) saturate(180%);\n}`
      },
      prompt: "Implement a Sticky Navigation header with Backdrop Blur using backdrop-filter: blur(16px) saturate(180%) and a 72% translucent background so scrolling content blurs smoothly beneath."
    },
    {
      id: "spotlight-effect",
      num: 16,
      category: "lighting-texture",
      term: "Spotlight Effect",
      tagline: "Cursor lighting",
      summaryVi: "Hiệu ứng đèn rọi bám theo tọa độ con trỏ chuột, chiếu sáng vùng bề mặt và đường viền của lưới thẻ xung quanh điểm đang trỏ (Linear/Vercel style).",
      whenToUse: "Bento Grid tính năng trên nền tối, bảng giá (Pricing Grid), thẻ kỹ thuật dành cho Developer.",
      avoid: "Thiết bị chỉ dùng cảm ứng (nên ẩn hoặc đặt ánh sáng mặc định tĩnh khi pointer: coarse).",
      demoHint: "Di chuyển chuột qua lưới 4 thẻ để rọi đèn",
      designer: {
        figma: "Vẽ Radial Gradient tròn bán kính 220px–320px màu nhấn opacity 15%–25% phủ lớp nền và lớp viền sáng hơn (35%).",
        tokens: ["radial-gradient(240px circle at var(--mx) var(--my))", "dark surface", "border highlight"],
        tip: "Cho ánh sáng chiếu lên cả viền thẻ (border mask) lẫn nền thẻ sẽ tạo cảm giác đèn pin quét qua gờ kim loại rất chân thực."
      },
      dev: {
        stack: "CSS Custom Properties (--mx, --my) + pointermove + radial-gradient",
        perf: "Cập nhật biến CSS trên container bằng requestAnimationFrame để gộp nhiều sự kiện pointermove vào đúng 1 frame.",
        code: `card.style.setProperty('--mx', (e.clientX - rect.left) + 'px');\ncard.style.setProperty('--my', (e.clientY - rect.top) + 'px');\n/* CSS: background: radial-gradient(220px circle at var(--mx) var(--my), rgba(56,189,248,.22), transparent 65%); */`
      },
      prompt: "Build a dark-mode 2x2 Bento Grid with a cursor-tracking Spotlight Effect: update --mx and --my CSS variables on pointermove to illuminate card surfaces and borders via radial-gradient."
    },
    {
      id: "gradient-border",
      num: 17,
      category: "lighting-texture",
      term: "Gradient Border",
      tagline: "Gradient edges",
      summaryVi: "Đường viền chuyển sắc (linear hoặc conic xoay vòng) ôm quanh thẻ có bo góc tròn — điều mà CSS border-image truyền thống không làm được với border-radius.",
      whenToUse: "Thẻ gói Pro/Recommended, khung kết quả AI vừa sinh, nút nâng cấp tài khoản hoặc thẻ thành tích.",
      avoid: "Dùng viền cầu vồng xoay liên tục cho nhiều thẻ cùng lúc gây phân tâm và rối thị giác.",
      demoHint: "Bấm Pause/Play để bật/tắt vòng quay ánh sáng viền",
      designer: {
        figma: "Stroke Linear Gradient 135° từ màu nhấn sáng → trong suốt 10% (viền tinh tế) hoặc Conic Gradient 3 màu cho trạng thái nổi bật.",
        tokens: ["padding: 1.5px wrapper", "conic-gradient(from var(--angle))", "@property --angle"],
        tip: "Viền chuyển sắc từ sáng ở góc trên-trái sang tối dần ở góc dưới-phải tạo cảm giác ánh sáng tự nhiên cực kỳ sang trọng."
      },
      dev: {
        stack: "CSS @property + conic-gradient + padding-wrapper (hoặc mask-composite)",
        perf: "Khai báo @property --angle giúp trình duyệt nội suy trực tiếp góc xoay của conic-gradient mượt mà bằng CSS thuần.",
        code: `@property --angle { syntax: "<angle>"; initial-value: 0deg; inherits: false; }\n.grad-border {\n  padding: 2px; border-radius: 16px;\n  background: conic-gradient(from var(--angle), #38bdf8, #8b5cf6, #ec4899, #38bdf8);\n  animation: spin 4s linear infinite;\n}`
      },
      prompt: "Create a rounded card with an animated Gradient Border using CSS @property --spin-angle and a conic-gradient wrapper with 2px padding, plus a Pause/Play accessibility toggle."
    },
    {
      id: "specular-highlight",
      num: 18,
      category: "lighting-texture",
      term: "Specular Highlight",
      tagline: "Surface reflections",
      summaryVi: "Vệt phản chiếu ánh sáng sắc nét (gloss/sheen) quét qua bề mặt vật liệu kim loại, thủy tinh hoặc thẻ nhựa khi góc nhìn hay con trỏ thay đổi.",
      whenToUse: "Thẻ thành viên VIP, huy hiệu thành tựu (badge), nút CTA cao cấp hoặc viền trên của thanh công cụ kính mờ.",
      avoid: "Vệt sáng quá chói (trắng 100%) che mất chữ hoặc tự động lóe sáng liên tục gây mất tập trung.",
      demoHint: "Di chuột ngang thẻ kim loại để quét tia phản chiếu",
      designer: {
        figma: "Dải Linear Gradient nghiêng 115° với stop: transparent 35% → rgba(255,255,255,0.45) 50% → transparent 65%.",
        tokens: ["1px top specular rim", "115deg sheen sweep", "mix-blend-mode: overlay"],
        tip: "Chỉ 1 đường viền sáng 1px ở cạnh trên (box-shadow: inset 0 1px 0 rgba(255,255,255,0.3)) đã đủ mang lại cảm giác Specular Highlight tinh tế."
      },
      dev: {
        stack: "CSS ::after linear-gradient sweep + transform / pointer tracking",
        perf: "Dịch chuyển pseudo-element sheen bằng transform: translateX() để giữ 60fps trên compositor.",
        code: `.specular-card::after {\n  background: linear-gradient(115deg, transparent 30%, rgba(255,255,255,0.42) 50%, transparent 70%);\n  transform: translateX(var(--sheen-x, -120%));\n  mix-blend-mode: overlay;\n}`
      },
      prompt: "Add a realistic Specular Highlight to a metallic membership badge: include a 1px top inset rim light and a diagonal 115deg sheen reflection that sweeps smoothly across the surface as the pointer moves."
    },
    {
      id: "chromatic-aberration",
      num: 19,
      category: "lighting-texture",
      term: "Chromatic Aberration",
      tagline: "Color separation",
      summaryVi: "Hiện tượng quang sai tách nhẹ 3 kênh màu Đỏ – Lục – Lam (hoặc Cyan/Magenta) lệch khỏi nhau vài pixel ở rìa vật thể, gợi cảm giác ống kính hoặc CRT.",
      whenToUse: "Tiêu đề game/âm nhạc điện tử, hiệu ứng hover glitch nhẹ, ảnh nghệ thuật cyberpunk hoặc trang sự kiện sáng tạo.",
      avoid: "Áp dụng lên văn bản nội dung dài hoặc số liệu tài chính vì viền tách màu làm nhòe chữ và gây mỏi mắt.",
      demoHint: "Hover vào chữ hoặc kéo thanh RGB Offset",
      designer: {
        figma: "Nhân bản layer chữ/icon thành 2 lớp Cyan (#00F0FF) và Magenta (#FF0055), đặt Blend Mode Screen và dịch trái/phải 2px–4px.",
        tokens: ["text-shadow: -2px 0 #06b6d4, 2px 0 #ec4899", "offset: 1px - 4px"],
        tip: "Giữ độ lệch dưới 3px ở trạng thái tĩnh; chỉ tách rộng hơn trong tích tắc khi hover hoặc click."
      },
      dev: {
        stack: "CSS text-shadow / drop-shadow() hoặc SVG feOffset + feColorMatrix",
        perf: "Với chữ, text-shadow 2 lớp cực nhẹ; với hình ảnh/SVG phức tạp dùng SVG filter tách kênh R/G/B.",
        code: `.chroma-text {\n  text-shadow:\n    calc(var(--offset, 2px) * -1) 0 0 rgba(6, 182, 212, 0.85),\n    var(--offset, 2px) 0 0 rgba(236, 72, 153, 0.85);\n}`
      },
      prompt: "Create a controlled Chromatic Aberration display typography treatment that separates Cyan and Magenta channels using crisp text-shadow offsets (2px default, expanding cleanly on hover)."
    },
    {
      id: "liquid-glass",
      num: 20,
      category: "lighting-texture",
      term: "Liquid Glass",
      tagline: "Refractive glass",
      summaryVi: "Thế hệ kính nâng cao (Apple WWDC 2025 style): không chỉ làm mờ mà còn bẻ cong ánh sáng (khúc xạ) ở rìa cong và có quầng phản chiếu viền như giọt thủy tinh lỏng.",
      whenToUse: "Thanh công cụ nổi, nút điều khiển media, kính lúp tương tác hoặc điểm nhấn Hero cao cấp.",
      avoid: "Áp dụng đại trà lên quá nhiều thẻ nội dung nhỏ vì chi phí SVG displacement/WebGL cao và khó đọc nếu nền quá phức tạp.",
      demoHint: "Kéo thấu kính thủy tinh qua các dòng chữ để thấy khúc xạ",
      designer: {
        figma: "Kết hợp Background Blur nhẹ (6–12px), viền ngoài sáng sắc ở 2 góc đối xứng (top-left & bottom-right) và bóng khúc xạ bên trong.",
        tokens: ["feTurbulence + feDisplacementMap", "specular rim", "backdrop-filter: blur(8px)"],
        tip: "Khác với Glassmorphism mờ đục, Liquid Glass giữ vùng giữa trong hơn nhưng tập trung độ méo khúc xạ và ánh sáng ở phần rìa (edge refraction)."
      },
      dev: {
        stack: "SVG <feDisplacementMap> backdrop filter / WebGL shader + CSS rim shadow",
        perf: "Filter SVG trên backdrop-filter hiện hỗ trợ tốt nhất trên Chromium; luôn cung cấp fallback backdrop-filter: blur(14px) saturate(180%) cho Firefox/Safari.",
        code: `/* Chromium refractive filter + universal frosted fallback */\n.liquid-lens {\n  backdrop-filter: url(#liquid-refract) blur(6px) saturate(150%);\n  box-shadow:\n    inset 1px 1px 1px rgba(255,255,255,0.65),\n    inset -1px -1px 2px rgba(56,189,248,0.4),\n    0 16px 36px rgba(0,0,0,0.4);\n}`
      },
      prompt: "Build a draggable Liquid Glass lens component featuring edge specular highlights, subtle internal refraction via SVG feDisplacementMap (with clean frosted backdrop-filter fallback), and smooth pointer dragging."
    }
  );
})();
