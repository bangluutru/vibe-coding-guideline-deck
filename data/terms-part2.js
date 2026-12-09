(function () {
  window.VibeDeck = window.VibeDeck || {};
  window.VibeDeck.TERMS = window.VibeDeck.TERMS || [];

  window.VibeDeck.TERMS.push(
    {
      id: "staggered-animation",
      num: 21,
      category: "animation",
      term: "Staggered Animation",
      tagline: "Sequential motion",
      summaryVi: "Cho các phần tử trong cùng một danh sách hoặc lưới lần lượt xuất hiện nối đuôi nhau theo độ trễ nhỏ (40–80ms), tạo nhịp điệu dẫn mắt tự nhiên thay vì bật lên cùng lúc.",
      whenToUse: "Danh sách thẻ vừa tải xong, menu thả xuống nhiều mục, lưới Bento Grid khi vào trang.",
      avoid: "Danh sách quá dài (> 12 mục) với delay lớn khiến người dùng phải chờ quá 600ms mới thấy phần tử cuối.",
      demoHint: "Chỉnh Stagger Delay (ms) và bấm Replay để xem nhịp nối đuôi",
      designer: {
        figma: "Đặt độ trễ tăng dần index * 50ms, giới hạn tổng thời gian cả chuỗi không vượt quá 500ms; kết hợp Fade + TranslateY(12px).",
        tokens: ["delay: calc(var(--i) * 55ms)", "duration: 320ms", "ease-out"],
        tip: "Khi danh sách có 20+ item, hãy kẹp max delay (min(index, 8) * 50ms) để các item cuối không bị trễ quá lâu."
      },
      dev: {
        stack: "CSS animation-delay: calc(var(--i) * 50ms) · Web Animations API",
        perf: "Chỉ animate opacity và transform; dùng animation-fill-mode: both để phần tử không chớp hiện trước khi đến lượt.",
        code: `.stagger-item {\n  animation: riseIn 0.35s cubic-bezier(0.22, 1, 0.36, 1) both;\n  animation-delay: calc(var(--i, 0) * 55ms);\n}\n@keyframes riseIn {\n  from { opacity: 0; transform: translateY(12px); }\n  to { opacity: 1; transform: translateY(0); }\n}`
      },
      prompt: "Animate the card grid entrance with a Staggered Animation: 55ms incremental delay per item using CSS --i index, sliding 12px up with opacity fade over 320ms, capped at 8 items and gated by prefers-reduced-motion."
    },
    {
      id: "spring-animation",
      num: 22,
      category: "animation",
      term: "Spring Animation",
      tagline: "Elastic motion",
      summaryVi: "Chuyển động mô phỏng vật lý lò xo thật (độ cứng stiffness, lực cản damping, khối lượng mass), phản ứng mượt mà theo vận tốc thao tác và không có thời lượng cứng nhắc.",
      whenToUse: "Kéo thả thẻ, đóng mở Bottom Sheet/Drawer, nút bấm nảy đàn hồi và chuyển động theo cử chỉ tay.",
      avoid: "Văn bản thông báo lỗi hoặc chuyển trang đọc tài liệu nghiêm túc (dùng damping quá thấp gây rung lắc mất tập trung).",
      demoHint: "Chỉnh Stiffness / Damping & bấm vào vùng sân khấu để bắn bóng lò xo",
      designer: {
        figma: "Smart Animate -> Spring: Mass 1, Stiffness 300–450, Damping 22–32 (damping cao = ít nảy; damping thấp = nảy nhiều).",
        tokens: ["stiffness: 360", "damping: 22", "mass: 1"],
        tip: "Đừng cố định nghĩa Spring bằng miligiây; hãy chỉnh tỉ lệ Stiffness/Damping theo trọng lượng của vật thể (nút nhỏ nảy nhanh, sheet lớn đầm hơn)."
      },
      dev: {
        stack: "CSS linear() spring approximation · Motion/Framer Spring · rAF Hooke's Law",
        perf: "Có thể xuất đường cong spring thành CSS linear(...) để chạy hoàn toàn trên compositor thread mà không cần JS loop.",
        code: `// Hooke's Law spring step\nconst force = -stiffness * (pos - target);\nconst damper = -damping * vel;\nvel += (force + damper) * dt;\npos += vel * dt;`
      },
      prompt: "Implement a physics-based Spring Animation using stiffness (360) and damping (22) parameters so UI elements settle organically with subtle elastic bounce and interruptible velocity."
    },
    {
      id: "easing",
      num: 23,
      category: "animation",
      term: "Easing",
      tagline: "Natural acceleration",
      summaryVi: "Đường cong gia tốc điều khiển tốc độ thay đổi theo thời gian: vật đi vào nên hãm dần (ease-out), vật rời đi nên tăng tốc dần (ease-in), tuyệt đối tránh linear cho UI.",
      whenToUse: "Mọi transition/animation giao diện; chỉ giữ linear cho vòng quay spinner vô hạn hoặc progress bar chạy đều.",
      avoid: "Dùng linear cho modal/drawer hoặc dùng ease-in cho phần tử xuất hiện (gây cảm giác đâm sầm đột ngột).",
      demoHint: "Bấm Start Race để so sánh 4 đường cong gia tốc cùng chạy 900ms",
      designer: {
        figma: "Chuẩn vàng cho UI vào màn hình: Custom Cubic-Bezier (0.22, 1, 0.36, 1) — nhanh ở đầu để phản hồi tức thì, êm ái ở cuối.",
        tokens: ["ease-out-expo: (0.22, 1, 0.36, 1)", "ease-in-out: (0.4, 0, 0.2, 1)", "duration: 200-350ms"],
        tip: "Quy tắc nhớ nhanh: Xuất hiện = Ease-Out (phanh lại cho user nhìn); Biến mất = Ease-In (vút đi nhanh); Đổi chỗ trong khung = Ease-In-Out."
      },
      dev: {
        stack: "CSS cubic-bezier() · CSS linear() easing",
        perf: "Định nghĩa sẵn các token --ease-out-quint, --ease-spring trong :root để cả team dùng chung 1 ngôn ngữ nhịp điệu.",
        code: `:root {\n  --ease-enter: cubic-bezier(0.22, 1, 0.36, 1);\n  --ease-move: cubic-bezier(0.65, 0, 0.35, 1);\n}\n.panel { transition: transform 0.32s var(--ease-enter); }`
      },
      prompt: "Standardize UI Easing curves: use cubic-bezier(0.22, 1, 0.36, 1) for entrances, cubic-bezier(0.4, 0, 1, 1) for exits, and reserve linear strictly for continuous rotation."
    },
    {
      id: "fade-in",
      num: 24,
      category: "animation",
      term: "Fade In",
      tagline: "Gradual appearance",
      summaryVi: "Chuyển độ mờ (opacity) từ 0 lên 1 giúp nội dung xuất hiện êm ái, giảm sốc thị giác khi tải ảnh, đổi tab hoặc hiện tooltip.",
      whenToUse: "Ảnh tải xong, tooltip, đổi nội dung tab tại chỗ, backdrop của hộp thoại.",
      avoid: "Fade-in quá chậm (> 500ms) cho nút thao tác chính khiến người dùng tưởng giao diện bị đơ.",
      demoHint: "So sánh Pure Fade vs Fade + Subtle Lift & bấm Replay",
      designer: {
        figma: "Opacity 0% -> 100%, 180ms–260ms, thường kết hợp dịch nhẹ Y: 6px (micro-fade) để có hướng xuất hiện rõ hơn.",
        tokens: ["opacity: 0 -> 1", "duration: 200ms", "micro-lift: 6px"],
        tip: "Với Fade In khi chuyển trạng thái (như tab content), 150ms–200ms là điểm ngọt để vừa mượt vừa không bị cảm giác chậm."
      },
      dev: {
        stack: "CSS opacity transition + @starting-style",
        perf: "opacity là thuộc tính rẻ nhất trên GPU compositor, không bao giờ gây layout reflow.",
        code: `.fade-card {\n  opacity: 1;\n  transition: opacity 0.22s ease-out, transform 0.22s ease-out;\n  @starting-style { opacity: 0; transform: translateY(6px); }\n}`
      },
      prompt: "Add a crisp 200ms Fade In entrance using opacity and a subtle 6px translateY micro-lift with CSS @starting-style so newly mounted panels never pop in abruptly."
    },
    {
      id: "slide-in",
      num: 25,
      category: "animation",
      term: "Slide In",
      tagline: "Sliding entrance",
      summaryVi: "Trượt phần tử từ ngoài khung nhìn vào vị trí (trên/phải/dưới/trái) để báo hiệu rõ ràng nguồn gốc và hướng không gian của lớp giao diện.",
      whenToUse: "Navigation Drawer từ cạnh trái/phải, Toast thông báo từ góc dưới, Bottom Sheet từ cạnh đáy mobile.",
      avoid: "Trượt quá xa (như 100vw) cho các thẻ nhỏ ở giữa màn hình hoặc slide ngược hướng với nút bấm kích hoạt.",
      demoHint: "Chọn hướng trượt (Top / Right / Bottom / Left) và bấm Replay",
      designer: {
        figma: "Di chuyển từ cạnh gần nhất vào trong; Drawer trượt từ mép màn hình, còn card nhỏ chỉ cần trượt 16px–24px kèm opacity.",
        tokens: ["translate3d(x, y, 0)", "duration: 260ms", "ease-out"],
        tip: "Hướng trượt nên phản ánh đúng cấu trúc không gian: trang kế tiếp trượt từ phải vào, trang quay lại trượt từ trái sang."
      },
      dev: {
        stack: "CSS transform: translate3d() (không dùng top/left/margin)",
        perf: "Luôn dùng transform: translate() thay vì animate thuộc tính left/right/top/bottom để tránh kích hoạt Layout recalculation.",
        code: `.slide-drawer {\n  transform: translateX(0);\n  transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1);\n}\n.slide-drawer.is-closed { transform: translateX(100%); }`
      },
      prompt: "Animate the notification toast and side drawer with a directional Slide In using GPU-composited transform: translate3d() over 260ms ease-out, respecting prefers-reduced-motion."
    },
    {
      id: "scale-animation",
      num: 26,
      category: "animation",
      term: "Scale Animation",
      tagline: "Size changes",
      summaryVi: "Thu phóng kích thước nhẹ nhàng (ví dụ 0.92 → 1.0) giúp đối tượng trông như đang nảy ra từ điểm kích hoạt hoặc lún nhẹ khi nhấn.",
      whenToUse: "Mở Popover/Menu từ nút bấm, phóng to ảnh Lightbox, phản hồi :active khi bấm nút (scale(0.96)).",
      avoid: "Thu phóng từ scale(0) với các khung chứa chữ lớn vì sẽ khiến chữ bị méo nhòe và giật mắt.",
      demoHint: "Chọn Transform Origin (Center / Top-Left / Bottom) & Replay",
      designer: {
        figma: "Menu/Modal nên scale từ 0.92–0.95 lên 1.0 (không từ 0) kết hợp opacity 0 -> 1 và đặt Anchor/Transform Origin đúng phía nút mở.",
        tokens: ["scale(0.93) -> scale(1)", "transform-origin: top left", "duration: 180ms"],
        tip: "Đặt transform-origin ngay vị trí nút bấm mở menu sẽ tạo cảm giác popover 'mọc ra' trực tiếp từ đầu ngón tay."
      },
      dev: {
        stack: "CSS transform: scale() + transform-origin",
        perf: "Scale bằng transform không làm thay đổi kích thước layout xung quanh (không gây CLS).",
        code: `.popover-menu {\n  transform-origin: top left;\n  transition: transform 0.18s ease-out, opacity 0.18s ease-out;\n  @starting-style { opacity: 0; transform: scale(0.92); }\n}`
      },
      prompt: "Animate popover menus with a crisp Scale Animation from scale(0.92) to scale(1) anchored via transform-origin near the trigger button over 180ms ease-out."
    },
    {
      id: "morphing",
      num: 27,
      category: "animation",
      term: "Morphing",
      tagline: "Shape transformation",
      summaryVi: "Biến đổi hình dạng liên tục từ hình khối này sang hình khối khác (nút tròn thành thanh tìm kiếm, blob hữu cơ, biểu tượng Play thành Pause).",
      whenToUse: "Icon chuyển đổi trạng thái (Play↔Pause, Menu↔Close), nút Submit co lại thành vòng loading, blob trang trí hữu cơ.",
      avoid: "Morph các đường SVG có số lượng điểm neo (path points) khác nhau bằng CSS thuần (sẽ bị giật gãy).",
      demoHint: "Chọn hình dạng mục tiêu (Blob / Pill / Squircle) hoặc Auto Play",
      designer: {
        figma: "Đảm bảo hình A và hình B trong SVG có cùng số lượng vector nodes và thứ tự điểm neo, hoặc morph bằng border-radius + width/height.",
        tokens: ["border-radius morph", "SVG path d interpolation", "duration: 450ms"],
        tip: "Biến hình nút bấm thành vòng xoay tải (Button -> Pill -> Circle) là cách giữ ngữ cảnh cực tốt trong form thanh toán."
      },
      dev: {
        stack: "CSS border-radius / clip-path transition · SVG d attribute (matched points)",
        perf: "Trong CSS hiện đại, @keyframes có thể nội suy trực tiếp d: path('...') trên Chromium nếu số lượng lệnh path khớp nhau.",
        code: `.morph-shape {\n  border-radius: 62% 38% 46% 54% / 60% 63% 37% 40%;\n  transition: border-radius 0.55s cubic-bezier(0.22, 1, 0.36, 1), transform 0.4s;\n}`
      },
      prompt: "Build a smooth Morphing UI element that transitions seamlessly between a squircle card, pill badge, and organic blob by interpolating border-radius and matched SVG path geometry."
    },
    {
      id: "shared-element-transition",
      num: 28,
      category: "animation",
      term: "Shared Element Transition",
      tagline: "Connected views",
      summaryVi: "Nối liền một phần tử chung (như ảnh thu nhỏ) từ màn hình danh sách sang màn hình chi tiết, tự động phóng to và di chuyển mượt mà qua ranh giới hai view.",
      whenToUse: "Click ảnh sản phẩm -> trang chi tiết, mở bài nhạc mini-player thành màn hình full, mở thẻ thư viện ảnh.",
      avoid: "Gán cùng 1 view-transition-name cho 2 phần tử đang cùng hiển thị (trình duyệt sẽ hủy toàn bộ hiệu ứng).",
      demoHint: "Bấm vào thẻ bất kỳ để kích hoạt document.startViewTransition()",
      designer: {
        figma: "Đặt tên layer giống hệt nhau ở 2 Artboard (ví dụ hero-cover) rồi bật Smart Animate để biến hình vị trí + kích thước.",
        tokens: ["document.startViewTransition()", "view-transition-name: hero", "unique name invariant"],
        tip: "Giữ tỷ lệ khung hình (aspect-ratio) tương đồng giữa ảnh nhỏ và ảnh lớn để tránh hiệu ứng kéo dãn bị méo."
      },
      dev: {
        stack: "Native View Transitions API (document.startViewTransition)",
        perf: "Luôn feature-detect document.startViewTransition, gán view-transition-name tạm thời rồi xóa trong transition.finished.finally(), và route focus vào heading mới.",
        code: `const t = document.startViewTransition(() => toggleDetailView(card));\nt.finished.finally(() => {\n  card.style.viewTransitionName = '';\n  detailTitle.focus();\n});`
      },
      prompt: "Connect list thumbnails to the detail view using a native Shared Element Transition via document.startViewTransition(), assigning a unique temporary view-transition-name and cleaning it up in transition.finished.finally()."
    },
    {
      id: "flip-animation",
      num: 29,
      category: "animation",
      term: "FLIP Animation",
      tagline: "Smooth layout changes",
      summaryVi: "Kỹ thuật 4 bước (First, Last, Invert, Play) biến mọi thay đổi bố cục (sắp xếp lại danh sách, lọc lưới, đổi cột) thành hiệu ứng transform 60fps siêu mượt.",
      whenToUse: "Sắp xếp/xáo trộn danh sách, lọc thẻ theo tag, chuyển đổi giữa Grid view và List view.",
      avoid: "Áp dụng đồng thời trên hơn 200 phần tử DOM cùng lúc trên thiết bị yếu vì đo getBoundingClientRect() hàng loạt có thể tốn frame.",
      demoHint: "Bấm Shuffle hoặc Reverse Order để thấy FLIP tính lại tọa độ",
      designer: {
        figma: "Khi lọc thẻ hoặc đổi thứ tự, các thẻ giữ lại không nên biến mất rồi hiện lại mà phải trượt mượt về vị trí mới.",
        tokens: ["1. First rect", "2. Mutate DOM -> Last rect", "3. Invert transform -> 4. Play"],
        tip: "Đặt duration khoảng 320–420ms để mắt kịp theo dõi thẻ quen thuộc đã nhảy sang vị trí nào sau khi sắp xếp."
      },
      dev: {
        stack: "Vanilla JS getBoundingClientRect() + WAAPI · Framer Motion layoutId",
        perf: "Đọc toàn bộ First rects trước khi sửa DOM, rồi đọc toàn bộ Last rects một lượt để tránh Layout Thrashing.",
        code: `const dx = first.left - last.left, dy = first.top - last.top;\nel.animate([\n  { transform: \`translate(\${dx}px, \${dy}px)\` },\n  { transform: 'translate(0, 0)' }\n], { duration: 360, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' });`
      },
      prompt: "Animate grid reordering and filtering with the FLIP Animation technique: capture First bounding rects, update DOM, measure Last rects, Invert with translate offsets, and Play via element.animate()."
    },
    {
      id: "overshoot",
      num: 30,
      category: "animation",
      term: "Overshoot",
      tagline: "Motion beyond target",
      summaryVi: "Phần tử chạy lố nhẹ qua vạch đích (khoảng 103%–108%) rồi giật nhẹ quay lại đúng vị trí cuối, tạo cảm giác giàu năng lượng và sinh động.",
      whenToUse: "Huy hiệu thông báo bật lên, thẻ thưởng vừa đạt, reaction emoji hoặc nút thả tim.",
      avoid: "Cửa sổ modal nghiêm túc, thanh cuộn hoặc các thao tác đòi hỏi độ chính xác vị trí cao (như snap điểm vẽ).",
      demoHint: "Bấm Replay để so sánh đường đi Overshoot vs Clamped Ease-out",
      designer: {
        figma: "Cubic-Bezier có điểm điều khiển Y2 > 1.0, ví dụ Back-Out (0.34, 1.56, 0.64, 1).",
        tokens: ["cubic-bezier(0.34, 1.56, 0.64, 1)", "overshoot: ~6-8%", "duration: 380ms"],
        tip: "Đừng để độ vọt lố vượt quá 10% nếu không hiệu ứng sẽ trông giống lỗi giật lag thay vì có chủ đích."
      },
      dev: {
        stack: "CSS cubic-bezier(0.34, 1.56, 0.64, 1)",
        perf: "Không bao giờ dùng overshoot cho opacity (opacity > 1 bị kẹp ở 1); chỉ dùng cho transform (scale/translate/rotate).",
        code: `.overshoot-badge {\n  transition: transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);\n}\n.overshoot-badge.is-in { transform: scale(1); }`
      },
      prompt: "Add playful Overshoot motion to achievement badges and reaction popups using cubic-bezier(0.34, 1.56, 0.64, 1) on transform scale so they briefly exceed 100% before settling."
    },
    {
      id: "hitstop",
      num: 31,
      category: "animation",
      term: "Hitstop",
      tagline: "Impact pause",
      summaryVi: "Kỹ thuật mượn từ game đối kháng và hoạt hình: dừng hình cực ngắn (40–90ms) ngay khoảnh khắc va chạm để bộ não cảm nhận rõ 'lực' của cú đánh/cú bấm.",
      whenToUse: "Game hóa (gamification), nút hoàn thành nhiệm vụ quan trọng, tương tác va chạm vật lý hoặc kéo thả gắn khớp nam châm.",
      avoid: "Các thao tác gõ phím, tìm kiếm hoặc mở menu công việc lặp đi lặp lại (sẽ gây cảm giác giật lag khó chịu).",
      demoHint: "Bật/tắt Hitstop 75ms rồi bấm STRIKE để cảm nhận độ nặng cú va chạm",
      designer: {
        figma: "Chèn 1 keyframe giữ nguyên trạng thái va chạm (freeze 60ms) trước khi kích hoạt khung hình bật nảy (recoil).",
        tokens: ["freeze: 50ms - 80ms", "impact scale compress", "recoil spring"],
        tip: "Chỉ 60–75ms là đủ tạo cảm giác 'nặng ký'; quá 120ms người dùng sẽ tưởng ứng dụng bị treo."
      },
      dev: {
        stack: "setTimeout / rAF timestamp pause gate + WAAPI knockback",
        perf: "Chỉ áp dụng cho hiệu ứng phản hồi thị giác không chặn luồng dữ liệu chính.",
        code: `target.classList.add('is-compressed');\nsetTimeout(() => {\n  target.classList.remove('is-compressed');\n  target.classList.add('is-knockback');\n}, 75); // 75ms hitstop freeze`
      },
      prompt: "Implement a tactile Hitstop effect on a gamified strike button: freeze the impact frame for 75ms on trigger before releasing the spring knockback animation, with a toggle to compare."
    },
    {
      id: "impact-frame",
      num: 32,
      category: "animation",
      term: "Impact Frame",
      tagline: "Visual impact",
      summaryVi: "Khoảnh khắc đảo cực tương phản cao (đen-trắng hoặc tia cắt sắc nét) kéo dài 1–2 khung hình ngay lúc bùng nổ năng lượng, tạo điểm nhấn kịch tính tức thì.",
      whenToUse: "Chốt đơn thành công đặc biệt, mở khóa cấp độ (Level Up), hiệu ứng game hoặc intro thương hiệu cá tính mạnh.",
      avoid: "Tuyệt đối KHÔNG nhấp nháy tự động > 3 lần/giây (vi phạm WCAG 2.3.1 gây nguy hiểm cho người nhạy cảm ánh sáng).",
      demoHint: "Bấm nút Trigger Burst để kích hoạt đúng 1 khung hình Impact Frame",
      designer: {
        figma: "1 frame tương phản cực đại (nền trắng/đen đảo ngược + tia radial tốc độ) tồn tại chỉ ~50–90ms rồi chuyển ngay sang màu kết quả.",
        tokens: ["single-frame burst (< 90ms)", "high contrast invert", "WCAG <= 3 flashes/s"],
        tip: "Luôn gắn Impact Frame vào hành động bấm chủ động của người dùng và tôn trọng prefers-reduced-motion."
      },
      dev: {
        stack: "Click-triggered CSS filter: invert(1) contrast(2) / SVG burst (<= 1 flash per click)",
        perf: "Bắt buộc kiểm soát tần suất theo chuẩn an toàn WCAG 2.3.1 và bỏ qua hiệu ứng đảo chói khi prefers-reduced-motion: reduce.",
        code: `// Safe single-click impact frame (1 flash, ~80ms)\nstage.classList.add('is-impact');\nsetTimeout(() => stage.classList.remove('is-impact'), 80);`
      },
      prompt: "Add an anime-inspired Impact Frame burst strictly on explicit user click (single 80ms high-contrast flash + radial burst lines, compliant with WCAG 2.3.1 flash limits and disabled under prefers-reduced-motion)."
    },
    {
      id: "magnetic-button",
      num: 33,
      category: "mouse-interactions",
      term: "Magnetic Button",
      tagline: "Cursor attraction",
      summaryVi: "Khi con trỏ chuột tiến vào vùng lân cận, nút bấm hơi bị 'hút' dịch nhẹ về phía con trỏ như có từ tính và đàn hồi về tâm khi chuột rời đi.",
      whenToUse: "Nút CTA chính trên Hero trang sáng tạo, nút phát video, nút mạng xã hội trong Footer.",
      avoid: "Áp dụng cho hàng loạt nút nhỏ sát nhau (khiến nút chạy lung tung khó bấm) hoặc trên thiết bị cảm ứng.",
      demoHint: "Rê chuột quanh nút để thấy lực hút từ tính & độ đàn hồi",
      designer: {
        figma: "Giới hạn khoảng dịch tối đa (max pull) chỉ 8px–14px cho nút và 4px–6px cho chữ bên trong để tạo hiệu ứng thị sai nhẹ.",
        tokens: ["max-pull: 12px", "lerp factor: 0.18", "spring return"],
        tip: "Cho phần nhãn chữ bên trong nút dịch chuyển theo cùng hướng với biên độ bằng một nửa phần vỏ nút sẽ cho cảm giác 3D rất 'đã'."
      },
      dev: {
        stack: "Pointer Events (pointermove/pointerleave) + transform: translate3d()",
        perf: "Bọc kiểm tra @media (hover: hover) and (pointer: fine) và không chạy khi prefers-reduced-motion: reduce.",
        code: `btn.addEventListener('pointermove', (e) => {\n  const r = btn.getBoundingClientRect();\n  const x = (e.clientX - r.left - r.width / 2) * 0.28;\n  const y = (e.clientY - r.top - r.height / 2) * 0.28;\n  btn.style.transform = \`translate3d(\${x}px, \${y}px, 0)\`;\n});`
      },
      prompt: "Create a Magnetic Button CTA that gently pulls toward the cursor (capped at 12px offset via translate3d) on pointermove within fine-pointer devices and springs back smoothly on pointerleave."
    },
    {
      id: "3d-tilt",
      num: 34,
      category: "mouse-interactions",
      term: "3D Tilt",
      tagline: "Interactive perspective",
      summaryVi: "Xoay nghiêng thẻ theo trục X và Y dựa trên vị trí con trỏ chuột trong không gian 3D (perspective), thường đi kèm vệt lóe ánh sáng phản chiếu.",
      whenToUse: "Thẻ thành viên VIP, thẻ sản phẩm công nghệ, thẻ game/NFT, khung xem trước tác phẩm.",
      avoid: "Thẻ chứa form nhập liệu hoặc nút bấm nhỏ nằm sát góc (vì thẻ nghiêng gây khó căn chuột khi click).",
      demoHint: "Di chuột khắp mặt thẻ holographic để nghiêng 3D và đổi góc sáng",
      designer: {
        figma: "Góc nghiêng tối đa chỉ nên từ 8°–14°; kết hợp radial glare bám theo tọa độ ngược lại với hướng nghiêng.",
        tokens: ["perspective(900px)", "max-tilt: 12deg", "transform-style: preserve-3d"],
        tip: "Đẩy tiêu đề/huy hiệu bên trong thẻ ra trước trục Z (translateZ(24px)) để tạo hiệu ứng nổi 3D nhiều lớp."
      },
      dev: {
        stack: "CSS perspective + rotateX/rotateY + glare radial-gradient",
        perf: "Cache getBoundingClientRect() ở pointerenter để không ép trình duyệt tính layout ở mỗi pointermove.",
        code: `const rx = ((y / rect.height) - 0.5) * -18;\nconst ry = ((x / rect.width) - 0.5) * 18;\ncard.style.transform = \`perspective(800px) rotateX(\${rx}deg) rotateY(\${ry}deg)\`;`
      },
      prompt: "Build an interactive 3D Tilt holographic card using CSS perspective(800px), rotateX/rotateY capped at +-12deg based on pointer position, translateZ depth layers, and a subtle specular glare."
    },
    {
      id: "hover-reveal",
      num: 35,
      category: "mouse-interactions",
      term: "Hover Reveal",
      tagline: "Hidden content",
      summaryVi: "Ẩn bớt thông tin phụ hoặc nút hành động nhanh lúc bình thường, chỉ trượt/mở lộ ra gọn gàng khi người dùng rê chuột hoặc focus bàn phím vào thẻ.",
      whenToUse: "Thẻ thư viện ảnh (hiện nút Download/Like khi hover), thẻ sản phẩm (hiện nút Quick Add), danh sách email.",
      avoid: "Giấu thông tin thiết yếu như Giá tiền hoặc Tiêu đề chính vào Hover Reveal (người dùng mobile không hover được!).",
      demoHint: "Hover hoặc Tab-focus vào từng thẻ để mở lớp nội dung ẩn",
      designer: {
        figma: "Lớp phủ ẩn đặt opacity 0 + translateY(10px) hoặc clip-path: inset(100% 0 0 0); giữ thông tin cốt lõi luôn hiển thị.",
        tokens: ["opacity + translateY", ":hover, :focus-within", "touch fallback visible"],
        tip: "Bắt buộc dùng selector cả :hover lẫn :focus-within và hiện mặc định trên màn hình cảm ứng (hover: none)."
      },
      dev: {
        stack: "CSS :hover, :focus-within + @media (hover: none) fallback",
        perf: "Không dùng display: none để ẩn nội dung nếu vẫn muốn animate mượt và hỗ trợ điều hướng bàn phím.",
        code: `.reveal-overlay { opacity: 0; transform: translateY(10px); transition: 0.22s ease; }\n.card:hover .reveal-overlay,\n.card:focus-within .reveal-overlay { opacity: 1; transform: translateY(0); }\n@media (hover: none) { .reveal-overlay { opacity: 1; transform: none; } }`
      },
      prompt: "Implement accessible Hover Reveal cards that smoothly unveil secondary quick-action buttons on :hover and :focus-within, while remaining visible by default on touch devices (@media (hover: none))."
    },
    {
      id: "hover-lift",
      num: 36,
      category: "mouse-interactions",
      term: "Hover Lift",
      tagline: "Raised elements",
      summaryVi: "Nâng nhẹ thẻ lên trục Y (-4px đến -8px) kèm mở rộng bóng đổ khi di chuột vào, xác nhận ngay cho người dùng biết phần tử này có thể bấm được.",
      whenToUse: "Thẻ bài viết blog, thẻ tính năng bấm được, gói giá hoặc danh sách dự án.",
      avoid: "Gắn Hover Lift lên thẻ tĩnh KHÔNG bấm được (sẽ lừa người dùng rằng đây là một liên kết).",
      demoHint: "So sánh thẻ tĩnh vs thẻ có Hover Lift + shadow expansion",
      designer: {
        figma: "Dịch lên Y: -4px đến -6px, tăng độ rộng bóng đổ + viền sáng lên 1 bậc trong 180–220ms.",
        tokens: ["translateY(-6px)", "duration: 200ms", "clickable affordance"],
        tip: "Chỉ nâng tối đa 6px; nâng quá cao làm thẻ bị lệch hàng với các thẻ lân cận và dễ trượt khỏi vùng hover ở mép dưới."
      },
      dev: {
        stack: "CSS transform: translateY() + border-color / opacity shadow layer",
        perf: "Để đạt 60fps tuyệt đối trên lưới nhiều thẻ, đặt bóng lớn ở ::after opacity: 0 rồi transition opacity lên 1 khi hover.",
        code: `.lift-card {\n  transition: transform 0.2s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.2s;\n}\n.lift-card:hover { transform: translateY(-6px); }`
      },
      prompt: "Add tactile Hover Lift feedback to clickable cards with a -6px translateY elevation, subtle border brightening, and expanded shadow opacity over 200ms ease-out."
    },
    {
      id: "cursor-trail",
      num: 37,
      category: "mouse-interactions",
      term: "Cursor Trail",
      tagline: "Pointer trail",
      summaryVi: "Chuỗi điểm ảnh, hình học hoặc chữ nối đuôi nhau mờ dần theo quỹ đạo con trỏ chuột, tạo dấu ấn nghệ thuật trên các trang portfolio sáng tạo.",
      whenToUse: "Landing page triển lãm sáng tạo, studio thiết kế, sự kiện âm nhạc/nghệ thuật.",
      avoid: "Ứng dụng làm việc hàng ngày (SaaS, Dashboard, đọc tin tức) vì vệt đuôi che chữ và gây rối mắt.",
      demoHint: "Di chuyển chuột nhanh trong khung để vẽ vệt đuôi mượt",
      designer: {
        figma: "Giới hạn chiều dài đuôi 8–14 điểm, giảm dần kích thước & opacity về 0 trong ~350ms, luôn đặt pointer-events: none.",
        tokens: ["trail length: 12", "decay: 350ms", "pointer-events: none"],
        tip: "Tắt ngay trên thiết bị cảm ứng (pointer: coarse) và khi prefers-reduced-motion: reduce bật."
      },
      dev: {
        stack: "HTML5 <canvas> 2D rAF loop hoặc pooled DOM nodes",
        perf: "Dùng <canvas> hoặc pool cố định 12 node tái sử dụng thay vì liên tục document.createElement() mỗi mousemove.",
        code: `// Ring buffer of 12 cursor points rendered in requestAnimationFrame\npoints.push({ x, y, life: 1 });\nif (points.length > 14) points.shift();`
      },
      prompt: "Build a lightweight canvas Cursor Trail limited to 14 decaying geometric points with pointer-events: none, automatically disabled on coarse pointers and prefers-reduced-motion."
    },
    {
      id: "custom-cursor",
      num: 38,
      category: "mouse-interactions",
      term: "Custom Cursor",
      tagline: "Unique pointer",
      summaryVi: "Con trỏ vòng tròn/nhãn tùy biến chạy mượt theo chuột với độ trễ nhẹ (lerp) và biến hình (mở rộng, hiện chữ VIEW/PLAY) khi lướt qua từng loại nội dung.",
      whenToUse: "Portfolio thiết kế, showcase video/ảnh nghệ thuật cần tăng tính tương tác theo ngữ cảnh.",
      avoid: "Thay thế hoàn toàn con trỏ gốc bằng hình quá to/lòe loẹt làm mất điểm chính xác (hot-spot) khi bấm nút nhỏ hoặc chọn chữ.",
      demoHint: "Rê chuột vào 3 vùng VIEW / PLAY / DRAG để xem con trỏ biến hình",
      designer: {
        figma: "Vòng tròn mảnh 28px–36px kết hợp 1 chấm tâm 5px sắc nét; khi hover card ảnh thì mở rộng thành badge 64px có chữ 'VIEW'.",
        tokens: ["lerp: 0.16", "context labels: VIEW/PLAY", "pointer-events: none"],
        tip: "Luôn giữ chấm tâm chính xác (hoặc giữ cursor hệ thống trên ô input/text) để người dùng không bị mất phương hướng khi click."
      },
      dev: {
        stack: "Scoped pointer tracking + requestAnimationFrame lerp + data-cursor attribute",
        perf: "Luôn dùng transform: translate3d(x, y, 0) thay vì style.left/top trong vòng lặp rAF.",
        code: `cx += (tx - cx) * 0.18;\ncy += (ty - cy) * 0.18;\ncursor.style.transform = \`translate3d(\${cx}px, \${cy}px, 0)\`;`
      },
      prompt: "Create a context-aware Custom Cursor inside the preview stage using requestAnimationFrame lerp smoothing that morphs its label (VIEW / PLAY / DRAG) via data-cursor attributes, with pointer-events: none."
    },
    {
      id: "image-magnifier",
      num: 39,
      category: "mouse-interactions",
      term: "Image Magnifier",
      tagline: "Local zoom",
      summaryVi: "Thấu kính phóng đại cục bộ đi theo con trỏ chuột (hoặc ngón tay giữ) giúp soi chi tiết ảnh sản phẩm độ phân giải cao mà không cần rời trang.",
      whenToUse: "Trang chi tiết sản phẩm thời trang, đồng hồ, bản vẽ kỹ thuật, bản đồ chi tiết hoặc ảnh UI độ phân giải cao.",
      avoid: "Ảnh gốc độ phân giải thấp (phóng to chỉ thấy vỡ hạt pixel).",
      demoHint: "Rê chuột lên bản vẽ kỹ thuật để soi qua kính lúp 2.2×",
      designer: {
        figma: "Khung kính tròn 120px–160px có viền trắng/kính mảnh và bóng đổ nhẹ; độ phóng đại 2×–2.5× là dễ kiểm soát nhất.",
        tokens: ["zoom: 2.2x", "loupe size: 110px", "background-position sync"],
        tip: "Đặt độ phóng đại vừa phải (2×–2.5×) để người dùng vẫn thấy bối cảnh xung quanh điểm đang soi."
      },
      dev: {
        stack: "CSS background-size + background-position% hoặc scaled SVG/img inside circular clip",
        perf: "Tính tỉ lệ phần trăm (x / width * 100%) để đồng bộ chính xác tâm kính lúp với vị trí ảnh phóng đại.",
        code: `const px = (x / rect.width) * 100;\nconst py = (y / rect.height) * 100;\nloupe.style.backgroundPosition = \`\${px}% \${py}%\`;`
      },
      prompt: "Build an Image Magnifier loupe (2.2x zoom) that follows the pointer smoothly over high-detail artwork using synchronized percentage coordinates and crisp circular framing."
    },
    {
      id: "ripple-effect",
      num: 40,
      category: "mouse-interactions",
      term: "Ripple Effect",
      tagline: "Click ripples",
      summaryVi: "Sóng mực lan tỏa hình tròn từ đúng tọa độ điểm chạm/click ra toàn bộ bề mặt nút hoặc thẻ (đặc trưng Material Design), xác nhận tức thì điểm vừa nhấn.",
      whenToUse: "Nút bấm, dòng danh sách chọn được, thẻ hành động trên cả desktop và mobile.",
      avoid: "Sóng lan quá chậm (> 700ms) hoặc màu sóng quá gắt che mất chữ trên nút.",
      demoHint: "Click vào bất kỳ điểm nào trên bề mặt nút để tạo gợn sóng từ đúng vị trí đó",
      designer: {
        figma: "Hình tròn màu trắng/accent opacity 25% phóng to từ scale(0) đến phủ kín góc xa nhất trong 450–550ms rồi tan thành opacity 0.",
        tokens: ["origin: click (x, y)", "scale(0 -> 2.5)", "opacity: 0.3 -> 0"],
        tip: "Đặt overflow: hidden trên nút bấm để gợn sóng cắt gọn gàng theo đúng góc bo của nút."
      },
      dev: {
        stack: "Pointer click coordinates + dynamic span + Web Animations API / CSS keyframe",
        perf: "Xóa phần tử span ripple ngay trong sự kiện animationend để DOM luôn sạch sẽ.",
        code: `const d = Math.max(rect.width, rect.height);\nripple.style.left = (e.clientX - rect.left - d / 2) + 'px';\nripple.style.top = (e.clientY - rect.top - d / 2) + 'px';\nripple.addEventListener('animationend', () => ripple.remove());`
      },
      prompt: "Implement a Material-style Ripple Effect on interactive surfaces that spawns a radial ink wave centered at exact pointerdown coordinates and removes the span on animationend."
    },
    {
      id: "particle-trail",
      num: 41,
      category: "mouse-interactions",
      term: "Particle Trail",
      tagline: "Moving particles",
      summaryVi: "Phát ra các hạt nhỏ mang vận tốc, trọng lực và độ mờ dần khi di chuyển chuột hoặc bấm nút thành công, tạo cảm giác phép thuật hoặc ăn mừng.",
      whenToUse: "Hiệu ứng chúc mừng hoàn thành mục tiêu (confetti), tương tác AI tạo phép màu, trang sự kiện game.",
      avoid: "Phát hạt liên tục không giới hạn số lượng trên mỗi frame gây tụt FPS và nóng pin trên laptop/mobile.",
      demoHint: "Rê chuột hoặc Click trong khung để bắn tia hạt vật lý",
      designer: {
        figma: "Dùng 2–3 màu thương hiệu, kích thước hạt 3px–7px ngẫu nhiên, tuổi thọ ngắn 400–800ms.",
        tokens: ["max particles: 80", "velocity + gravity", "canvas 2D rAF"],
        tip: "Chỉ phát burst hạt khi hoàn thành hành động quan trọng hoặc rê nhẹ trong khung hero, đừng bật ở mọi màn hình."
      },
      dev: {
        stack: "HTML5 <canvas> 2D Particle Pool (hoặc canvas-confetti)",
        perf: "Giới hạn trần số hạt (ví dụ max 80 hạt) và tự động dừng vòng lặp requestAnimationFrame khi mảng hạt rỗng.",
        code: `particles.forEach(p => {\n  p.x += p.vx; p.y += p.vy; p.vy += 0.08;\n  p.alpha -= 0.025;\n});\nparticles = particles.filter(p => p.alpha > 0);`
      },
      prompt: "Build a high-FPS canvas Particle Trail emitter that spawns capped color-matched sparks on pointer move/click with velocity, gravity, alpha decay, and auto-pausing rAF loop when idle."
    },
    {
      id: "cursor-following-gradient",
      num: 42,
      category: "mouse-interactions",
      term: "Cursor-following Gradient",
      tagline: "Dynamic lighting",
      summaryVi: "Quầng màu gradient mềm mại cỡ lớn ở tầng nền di chuyển uyển chuyển theo vị trí con trỏ, mang lại chiều sâu sống động cho Hero hoặc Canvas tối.",
      whenToUse: "Hero section SaaS nền tối, màn hình đăng nhập cao cấp, không gian AI Canvas.",
      avoid: "Tương phản quá mạnh làm chữ trắng chuyển thành khó đọc khi quầng sáng màu sáng trôi qua ngay dưới dòng chữ.",
      demoHint: "Di chuyển chuột trong khung tối để dẫn luồng ánh sáng gradient",
      designer: {
        figma: "Radial Gradient 450px màu nhấn opacity 25%–35% đặt ở z-index dưới chữ, làm mờ mềm 100% ở rìa.",
        tokens: ["radial-gradient(380px circle)", "rAF lerp smoothing", "low alpha 0.28"],
        tip: "Thêm độ trễ nội suy (lerp ~0.1) để ánh sáng trôi theo chuột mượt như chất lỏng thay vì giật cục theo pixel."
      },
      dev: {
        stack: "CSS radial-gradient with --gx/--gy variables + rAF lerp",
        perf: "Dùng GPU composited transform trên 1 div gradient cố định (translate3d) nhanh hơn vẽ lại background gradient mỗi frame.",
        code: `gx += (tx - gx) * 0.1; gy += (ty - gy) * 0.1;\nglowBlob.style.transform = \`translate3d(\${gx}px, \${gy}px, 0)\`;`
      },
      prompt: "Create a Cursor-following Gradient background on a dark hero panel by translating a pre-blurred radial glow layer via requestAnimationFrame lerp (0.1) so lighting glides organically behind typography."
    }
  );
})();
