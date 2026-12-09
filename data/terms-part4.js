(function () {
  window.VibeDeck = window.VibeDeck || {};
  window.VibeDeck.TERMS = window.VibeDeck.TERMS || [];

  window.VibeDeck.TERMS.push(
    {
      id: "masonry-layout",
      num: 63,
      category: "layout",
      term: "Masonry Layout",
      tagline: "Pinterest-style grid",
      summaryVi: "Lưới xếp gạch thông minh nơi các thẻ có chiều cao khác nhau tự động lấp đầy khoảng trống theo chiều dọc mà không tạo ra khe trắng thừa như grid hàng ngang.",
      whenToUse: "Thư viện ảnh/moodboard, bảng cảm hứng thiết kế, tường đánh giá khách hàng (testimonials) độ dài khác nhau.",
      avoid: "Nội dung cần sắp xếp theo thứ tự thời gian/thứ hạng nghiêm ngặt từ trái sang phải (vì CSS columns xếp từ trên xuống dưới theo cột).",
      demoHint: "Đổi số cột (2 / 3 / 4) hoặc bấm + Add Card để thêm thẻ chiều cao ngẫu nhiên",
      designer: {
        figma: "Tạo 2–4 cột Auto Layout dọc song song (gap 12–16px), cho phép chiều cao mỗi thẻ co giãn tự do (Hug Contents).",
        tokens: ["column-count: 3", "break-inside: avoid", "gap: 12px"],
        tip: "Khi dùng CSS column-count, nhớ đặt break-inside: avoid trên từng thẻ để thẻ không bị xẻ đôi giữa hai cột."
      },
      dev: {
        stack: "CSS Multi-column (column-count) · Flex column buckets (giữ thứ tự ngang)",
        perf: "Nếu cần thứ tự từ trái sang phải (1-2-3 ở hàng đầu), hãy chia thẻ vào N cột flex bằng JS thay vì CSS columns.",
        code: `.masonry {\n  column-count: 3;\n  column-gap: 12px;\n}\n.masonry-item {\n  break-inside: avoid;\n  margin-bottom: 12px;\n}`
      },
      prompt: "Build a Pinterest-style Masonry Layout with responsive 2/3/4 column density controls, break-inside: avoid on every card, consistent 12px gutters, and dynamic card insertion."
    },
    {
      id: "split-screen",
      num: 64,
      category: "layout",
      term: "Split Screen",
      tagline: "Divided views",
      summaryVi: "Chia không gian thành 2 khung song song (thường 50/50 hoặc 40/60): một bên giữ bối cảnh cố định (ảnh/preview/đăng nhập), một bên tương tác hoặc chỉnh sửa.",
      whenToUse: "Màn hình Login/Signup, trình soạn thảo Code/Markdown Live Preview, so sánh Trước/Sau hoặc trang giới thiệu 2 lựa chọn.",
      avoid: "Màn hình điện thoại hẹp (bắt buộc xếp chồng dọc trên breakpoint < 768px).",
      demoHint: "Kéo thanh chia giữa sang trái/phải để thay đổi tỷ lệ 2 khung",
      designer: {
        figma: "Khung trái thường là thương hiệu/visual hoặc điều hướng, khung phải là form/chi tiết; gộp về 1 cột dọc trên Mobile.",
        tokens: ["grid-template-columns: var(--split) auto 1fr", "min-width clamp", "stack on <768px"],
        tip: "Đặt min-width cho cả 2 cột (ví dụ clamp(25%, x, 75%)) để người dùng kéo thanh chia không làm bẹp mất nội dung."
      },
      dev: {
        stack: "CSS Grid 2-column / Resizable split pane + Pointer Capture",
        perf: "Dùng setPointerCapture() trên thanh chia để kéo mượt mà kể cả khi chuột di chuyển ra ngoài đường biên 4px.",
        code: `splitter.addEventListener('pointermove', (e) => {\n  const pct = Math.min(78, Math.max(22, ((e.clientX - rect.left) / rect.width) * 100));\n  container.style.setProperty('--split', pct + '%');\n});`
      },
      prompt: "Implement a resizable Split Screen layout with a keyboard-accessible and pointer-captured center divider handle clamping left/right panels between 22% and 78%, collapsing cleanly to a single column on mobile."
    },
    {
      id: "asymmetric-layout",
      num: 65,
      category: "layout",
      term: "Asymmetric Layout",
      tagline: "Intentional imbalance",
      summaryVi: "Phá vỡ sự đối xứng 50/50 đều tăm tắp bằng tỷ lệ lệch có chủ đích (như 7:5, đẩy lệch trục dọc hoặc chồng mép nhẹ), tạo lực căng thị giác hiện đại.",
      whenToUse: "Trang Editorial, Portfolio thiết kế, Lookbook thời trang, Case Study sản phẩm sáng tạo.",
      avoid: "Bảng điều khiển Admin hoặc form nhập liệu kế toán nơi sự thẳng hàng giúp nhập liệu nhanh và ít sai sót.",
      demoHint: "Chuyển đổi Symmetric 50/50 vs Asymmetric 7:5 + Overlap để thấy độ khác biệt",
      designer: {
        figma: "Dùng lưới 12 cột làm xương sống: cột chữ chiếm 5 cột lệch trên, khối ảnh chiếm 7 cột lệch xuống dưới 32px để tạo cân bằng động (Dynamic Balance).",
        tokens: ["7:5 column ratio", "intentional vertical offset", "whitespace anchor"],
        tip: "Bất đối xứng KHÔNG phải là lộn xộn: mọi phần tử vẫn bám chặt vào đường gióng của lưới 12 cột."
      },
      dev: {
        stack: "CSS Grid asymmetric tracks (7fr 5fr) + negative margin / grid overlap",
        perf: "Trả về align-items: start; margin-top: 0; trên mobile để không tạo khoảng trống kỳ lạ khi xếp dọc.",
        code: `.asym-grid {\n  display: grid;\n  grid-template-columns: 7fr 5fr;\n  gap: 24px;\n}\n.asym-aside { margin-top: 36px; }`
      },
      prompt: "Design an editorial Asymmetric Layout anchored on a 12-column grid (7:5 visual-to-copy ratio with deliberate vertical offset and clean overlap badge), collapsing symmetrically on small screens."
    },
    {
      id: "hero-section",
      num: 66,
      category: "layout",
      term: "Hero Section",
      tagline: "Main visual",
      summaryVi: "Khu vực đầu tiên ngay khi mở trang (Above the Fold): truyền đạt trọn vẹn Giá trị cốt lõi (H1), mô tả ngắn, nút hành động CTA và hình ảnh minh họa trong 3 giây đầu.",
      whenToUse: "Trang chủ mọi sản phẩm SaaS, Landing Page ra mắt tính năng, Portfolio cá nhân.",
      avoid: "Nhồi nhét slider 5 banner tự chạy hoặc đặt tiêu đề mơ hồ thiếu nút CTA rõ ràng.",
      demoHint: "Thử 3 bố cục Hero chuẩn: Centered / Split Visual / Editorial Left",
      designer: {
        figma: "Công thức 4 món: Badge ngữ cảnh nhỏ + H1 (44–64px, <= 10 từ) + Subheading (<= 2 dòng) + Cặp CTA (1 Primary + 1 Secondary).",
        tokens: ["1 Primary CTA + 1 Ghost", "above-the-fold focus", "clear H1 hierarchy"],
        tip: "Đừng để H1 và ảnh minh họa tranh chấp sự chú ý: nếu ảnh rất sặc sỡ, hãy làm tiêu đề ngắn, đậm và đứng trên vùng thoáng."
      },
      dev: {
        stack: "Semantic <section> + CSS Grid + fetchpriority='high' cho ảnh Hero",
        perf: "Ảnh Hero là ứng viên LCP (Largest Contentful Paint): KHÔNG gắn loading='lazy' lên ảnh Hero và ưu tiên fetchpriority='high'.",
        code: `<section class="hero">\n  <h1>Ship better UI faster</h1>\n  <p>Clear vocabulary for designers and engineers.</p>\n  <div class="cta-row"><button>Get Started</button></div>\n</section>`
      },
      prompt: "Build a high-converting Hero Section supporting Centered, Split Visual, and Editorial Left variants with crisp H1 typography, eyebrow badge, primary/secondary CTA hierarchy, and zero LCP lazy-loading penalties."
    },
    {
      id: "sticky-navigation",
      num: 67,
      category: "layout",
      term: "Sticky Navigation",
      tagline: "Fixed navigation",
      summaryVi: "Thanh điều hướng bám theo mép trên khi người dùng cuộn trang, thường thu gọn chiều cao và bật lớp kính mờ + viền mảnh ngay khi rời khỏi đỉnh trang.",
      whenToUse: "Website tài liệu, trang thương mại điện tử, Landing Page dài cần chuyển mục nhanh ở mọi điểm cuộn.",
      avoid: "Thanh điều hướng cao quá 72px che mất nhiều diện tích đọc trên màn hình laptop 13 inch.",
      demoHint: "Cuộn trang mini bên dưới để thấy Navbar co gọn và bật nền kính mờ",
      designer: {
        figma: "Trạng thái Top: cao 68px, nền trong suốt; trạng thái Scrolled: cao 52px, nền kính mờ + hairline border dưới.",
        tokens: ["position: sticky; top: 0", "scrolled compact height", "backdrop-blur"],
        tip: "Kết hợp thanh Scroll Progress mảnh 2px nằm ngay cạnh dưới của Sticky Navigation để tiết kiệm không gian."
      },
      dev: {
        stack: "CSS position: sticky + IntersectionObserver sentinel (không cần scroll listener)",
        perf: "Đặt 1 div sentinel 1px ở đỉnh trang và dùng IntersectionObserver bật class .is-scrolled sẽ nhẹ hơn nhiều so với lắng nghe window.onscroll.",
        code: `const io = new IntersectionObserver(([e]) => {\n  nav.classList.toggle('is-scrolled', !e.isIntersecting);\n});\nio.observe(topSentinel);`
      },
      prompt: "Implement a Sticky Navigation bar that detects scroll departure via a 1px top sentinel IntersectionObserver and transitions smoothly into a compact frosted-glass header with hairline bottom border."
    },
    {
      id: "responsive-grid",
      num: 68,
      category: "layout",
      term: "Responsive Grid",
      tagline: "Adaptive columns",
      summaryVi: "Hệ thống lưới tự động tính toán và co giãn số cột (1 → 2 → 3 → 4 cột) dựa theo chiều rộng khả dụng của khung chứa mà không cần viết hàng chục media query.",
      whenToUse: "Danh sách sản phẩm, lưới thẻ blog, thư viện icon/template, bảng thẻ dashboard.",
      avoid: "Dùng minmax(320px, 1fr) không bọc min(100%, 320px) — sẽ gây tràn ngang (horizontal overflow) trên màn hình điện thoại nhỏ 320px!",
      demoHint: "Kéo thanh Container Width để thấy lưới tự chia 1 ↔ 2 ↔ 3 ↔ 4 cột",
      designer: {
        figma: "Thiết lập Breakpoint tối thiểu (Mobile 4 cột, Tablet 8 cột, Desktop 12 cột) và xác định rõ kích thước tối thiểu của 1 thẻ (ví dụ 240px).",
        tokens: ["repeat(auto-fit, minmax(min(100%, 180px), 1fr))", "container queries", "fluid gutters"],
        tip: "Kết hợp CSS Container Queries (@container) cho các thẻ bên trong để thẻ tự chuyển từ dọc sang ngang khi được đặt vào ô rộng."
      },
      dev: {
        stack: "CSS Grid repeat(auto-fit, minmax(min(100%, 220px), 1fr))",
        perf: "Công thức min(100%, 220px) bảo vệ layout 100% không bao giờ bị tràn ngang dù khung cha hẹp dưới 220px.",
        code: `.responsive-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(min(100%, 180px), 1fr));\n  gap: 12px;\n}`
      },
      prompt: "Build an intrinsically Responsive Grid using CSS grid-template-columns: repeat(auto-fit, minmax(min(100%, 180px), 1fr)) that adapts from 1 to 4 columns smoothly without breakpoint media queries or horizontal overflow."
    },
    {
      id: "floating-action-button",
      num: 69,
      category: "layout",
      term: "Floating Action Button",
      tagline: "Floating primary action",
      summaryVi: "Nút tròn hoặc viên thuốc nổi cố định ở góc dưới-phải (vùng ngón tay cái), đại diện cho hành động tạo mới/chính yếu nhất của màn hình (kiểu dấu + hoặc Chat AI).",
      whenToUse: "Ứng dụng ghi chú (+ Tạo mới), hộp thư (+ Soạn thư), trợ lý AI nổi, nút quay lại đầu trang.",
      avoid: "Đặt 3–4 nút FAB xếp chồng ở các góc khác nhau che mất nội dung danh sách hoặc che nút Submit cuối form.",
      demoHint: "Bấm nút + màu nổi ở góc dưới-phải để bung menu hành động nhanh",
      designer: {
        figma: "Kích thước chuẩn 56×56px (bo 16px hoặc tròn 999px), khoảng cách lề 16–24px (safe-area-inset-bottom), đổ bóng tầng cao nhất.",
        tokens: ["size: 56px", "bottom-right thumb zone", "speed-dial stagger"],
        tip: "Chỉ nên có tối đa 1 FAB chính trên mỗi màn hình; nếu có nhiều hành động con, dùng Speed Dial bung lên theo chiều dọc."
      },
      dev: {
        stack: "Fixed/anchored button + aria-expanded Speed Dial menu",
        perf: "Luôn cập nhật aria-expanded và hỗ trợ phím Esc để đóng menu Speed Dial khi đang mở.",
        code: `<button class="fab" aria-expanded="false" aria-controls="fab-menu">+</button>\n<!-- Stagger speed-dial items upward via translateY & opacity -->`
      },
      prompt: "Create an accessible Floating Action Button (FAB) with an expandable Speed Dial menu (3 staggered actions), clear focus-visible ring, aria-expanded state, and Escape key dismissal."
    },
    {
      id: "bottom-sheet",
      num: 70,
      category: "layout",
      term: "Bottom Sheet",
      tagline: "Bottom panel",
      summaryVi: "Bảng trượt từ cạnh đáy màn hình lên với tay nắm (drag handle) ở đỉnh, cực kỳ thuận tiện cho ngón tay cái trên điện thoại để lọc dữ liệu, chia sẻ hoặc chọn tùy chọn.",
      whenToUse: "Bộ lọc tìm kiếm mobile, menu chia sẻ, giỏ hàng nhanh, chi tiết địa điểm trên bản đồ.",
      avoid: "Dùng Bottom Sheet trên màn hình Desktop rộng lớn (trên Desktop hãy chuyển đổi linh hoạt thành Modal giữa màn hình hoặc Popover cạnh nút bấm).",
      demoHint: "Mở Bottom Sheet và thử chuyển độ cao Peek / Full hoặc Dismiss",
      designer: {
        figma: "Bo tròn 2 góc trên 20–24px, thanh grabber pill ở giữa trên (36×4px), chừa ít nhất 15% khoảng tối phía trên để người dùng nhận ra có thể kéo xuống đóng.",
        tokens: ["top-radius: 22px", "drag handle pill 36x4", "snap points: peek / full"],
        tip: "Hỗ trợ bấm ra vùng tối phía trên (light dismiss) và vuốt xuống để đóng giúp trải nghiệm chuẩn native iOS/Android."
      },
      dev: {
        stack: "Native <dialog> anchored bottom + @starting-style slide-up + overscroll-behavior: contain",
        perf: "Đặt overscroll-behavior: contain để khi vuốt cuộn danh sách bên trong Bottom Sheet không kéo trôi cả trang web nền phía sau.",
        code: `.bottom-sheet {\n  border-radius: 20px 20px 0 0;\n  overscroll-behavior: contain;\n  transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1);\n}`
      },
      prompt: "Implement a responsive Bottom Sheet panel with a top grabber handle, Peek and Full snap heights, backdrop light-dismiss, overscroll-behavior: contain, and smooth slide-up transition."
    },
    {
      id: "drawer",
      num: 71,
      category: "layout",
      term: "Drawer",
      tagline: "Side panel",
      summaryVi: "Ngăn kéo trượt mượt từ cạnh trái hoặc cạnh phải màn hình để chứa menu điều hướng, giỏ hàng hoặc bảng bộ lọc chi tiết mà không chuyển trang.",
      whenToUse: "Menu điều hướng trên mobile (Hamburger Drawer), Giỏ hàng trượt bên phải (Cart Drawer), Thanh Inspector chi tiết bản ghi.",
      avoid: "Nhét các quy trình tạo/xóa nhiều bước quá phức tạp vào ngăn kéo quá hẹp (< 320px).",
      demoHint: "Bấm nút Menu để trượt Drawer từ cạnh trái hoặc phải + đóng bằng Backdrop",
      designer: {
        figma: "Chiều rộng 280px–380px (tối đa 85vw trên mobile), có nút Close (✕) rõ ràng ở góc trên và phủ backdrop tối 45% phía sau.",
        tokens: ["width: min(360px, 85vw)", "translateX(-100% -> 0)", "Esc & backdrop dismiss"],
        tip: "Menu điều hướng thường trượt từ Trái; Giỏ hàng, Thông báo hoặc Bảng chi tiết (Inspector) thường trượt từ Phải."
      },
      dev: {
        stack: "Native <dialog> / Popover slide-in + @starting-style + inert background",
        perf: "Dùng native <dialog>.showModal() để tự động khóa trang nền (inert), quản lý focus và đóng bằng phím Esc mà không phải tự viết focus trap.",
        code: `dialog.drawer { margin: 0 0 0 auto; height: 100dvh; max-height: 100dvh; }\ndialog.drawer[open] { transform: translateX(0); @starting-style { transform: translateX(100%); } }`
      },
      prompt: "Create a slide-over side Drawer supporting Left/Right placement, backdrop light-dismiss, Escape key close, overscroll-behavior: contain, and GPU-accelerated translateX animation."
    },
    {
      id: "lightbox",
      num: 72,
      category: "layout",
      term: "Lightbox",
      tagline: "Enlarged media",
      summaryVi: "Chế độ xem phóng lớn hình ảnh/video lên toàn bộ tâm điểm màn hình trên nền tối dịu, kèm điều hướng Trước/Sau, chú thích và đóng nhanh bằng Esc.",
      whenToUse: "Thư viện ảnh sản phẩm, ảnh chụp màn hình tài liệu kỹ thuật, Portfolio nhiếp ảnh/thiết kế.",
      avoid: "Tự động mở Lightbox khi người dùng chỉ lướt qua hoặc thiếu nút đóng rõ ràng ở góc trên-phải.",
      demoHint: "Bấm vào ảnh thu nhỏ bất kỳ để mở Lightbox và dùng Prev / Next / Esc",
      designer: {
        figma: "Nền phủ tối 88%–94% (giúp mắt tập trung hoàn toàn vào màu sắc ảnh), ảnh giữ object-fit: contain trong 90vw × 85vh, kèm nút Prev/Next & chỉ số 1/4.",
        tokens: ["backdrop: rgba(0,0,0,.9)", "object-fit: contain", "keyboard ←/→/Esc"],
        tip: "Luôn trả tiêu điểm (focus) về đúng bức ảnh thumbnail đã mở Lightbox ngay sau khi người dùng bấm Esc đóng lại."
      },
      dev: {
        stack: "Native <dialog>.showModal() + closedby='any' + keyboard ArrowLeft/ArrowRight",
        perf: "Dùng <dialog> giúp trình duyệt tự động đưa ảnh lên Top Layer (bất chấp mọi z-index) và tự động trả focus về nút invoker khi đóng.",
        code: `lightbox.showModal();\n// Native dialog handles Esc, focus containment, and focus return on close!`
      },
      prompt: "Build an accessible media Lightbox gallery using native <dialog> top-layer semantics, Prev/Next image cycling, keyboard ArrowLeft/ArrowRight/Escape navigation, and dark backdrop framing."
    },
    {
      id: "command-palette",
      num: 73,
      category: "ux-patterns",
      term: "Command Palette",
      tagline: "Global commands",
      summaryVi: "Hộp thoại lệnh toàn cục bật lên bằng phím tắt ⌘K / Ctrl+K (kiểu Spotlight, Raycast, Linear), cho phép tìm kiếm và thực thi mọi thao tác mà không rời tay khỏi bàn phím.",
      whenToUse: "Ứng dụng SaaS chuyên sâu, Dashboard quản trị, IDE/tài liệu kỹ thuật lớn (chính deck này cũng có ⌘K!).",
      avoid: "Đóng vai trò thay thế hoàn toàn menu điều hướng chính cho người dùng phổ thông không quen dùng phím tắt.",
      demoHint: "Gõ lệnh hoặc dùng mũi tên ↑/↓ + Enter ngay trong khung (hoặc bấm ⌘K để mở Palette thật của deck!)",
      designer: {
        figma: "Hộp thoại nổi ở 1/3 trên màn hình (rộng 560–640px), ô input không viền kích thước lớn + danh sách kết quả nhóm theo mục kèm badge phím tắt bên phải.",
        tokens: ["shortcut: Cmd/Ctrl + K", "arrow ↑/↓ + Enter", "native <dialog>"],
        tip: "Hiển thị gợi ý phím tắt (ví dụ 'Press ⌘K to search') một cách tinh tế ở thanh tìm kiếm trên Header để người dùng tự khám phá ra."
      },
      dev: {
        stack: "Native <dialog> + Combobox listbox keyboard navigation (ArrowUp/Down/Enter/Esc)",
        perf: "Dùng textContent khi render kết quả tìm kiếm (tránh innerHTML XSS) và đặt scrollIntoView({ block: 'nearest' }) cho mục đang chọn bằng bàn phím.",
        code: `window.addEventListener('keydown', (e) => {\n  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {\n    e.preventDefault(); cmdDialog.showModal();\n  }\n});`
      },
      prompt: "Implement a keyboard-first Command Palette triggered by Cmd/Ctrl+K using native <dialog>, live fuzzy filtering, ArrowUp/ArrowDown active row selection, Enter execution, and Escape dismissal."
    },
    {
      id: "drag-and-drop",
      num: 74,
      category: "ux-patterns",
      term: "Drag and Drop",
      tagline: "Direct manipulation",
      summaryVi: "Cho phép cầm nắm và kéo trực tiếp thẻ, file hoặc dòng công việc để sắp xếp lại thứ tự hay thả vào thư mục đích, kèm vạch báo vị trí sẽ thả.",
      whenToUse: "Bảng Kanban (Trello/Linear), sắp xếp playlist/danh sách ưu tiên, vùng kéo thả upload file.",
      avoid: "Chỉ hỗ trợ kéo chuột mà quên cung cấp nút mũi tên Lên/Xuống cho người dùng bàn phím hoặc người gặp khó khăn vận động.",
      demoHint: "Kéo thả các thẻ bằng tay cầm ⋮⋮ hoặc bấm nút ↑/↓ để đổi thứ tự",
      designer: {
        figma: "Thiết kế đủ 4 trạng thái: Tay cầm (drag handle ⋮⋮), Thẻ đang nhấc lên (nổi bóng + xoay nhẹ 1°), Vùng đích highlight nét đứt, và Khoảng trống chèn (drop placeholder).",
        tokens: ["4 visual states", "drag handle affordance", "keyboard ↑/↓ fallback"],
        tip: "Thêm đường viền sáng hoặc bóng mờ tại vị trí sắp thả (drop indicator) để người dùng biết chắc thẻ sẽ rơi vào đâu trước khi nhả chuột."
      },
      dev: {
        stack: "Pointer Events reorder · HTML5 Drag & Drop API + Accessible Up/Down buttons",
        perf: "Kết hợp kỹ thuật FLIP sau khi thả hoặc hoán đổi DOM để các thẻ nhường chỗ mượt mà thay vì nhảy giật.",
        code: `// Always pair pointer drag with keyboard reorder buttons (Move Up / Move Down)\nitem.addEventListener('dragover', (e) => { e.preventDefault(); /* insert placeholder */ });`
      },
      prompt: "Build an accessible Drag and Drop reorderable list with clear drag handles, active drop-target highlighting, smooth reordering, and keyboard Up/Down action buttons for full accessibility."
    },
    {
      id: "autocomplete",
      num: 75,
      category: "ux-patterns",
      term: "Autocomplete",
      tagline: "Input suggestions",
      summaryVi: "Đoán trước và gợi ý ngay danh sách kết quả khớp theo từng chữ cái người dùng đang gõ, giảm tối đa công sức gõ phím và lỗi chính tả.",
      whenToUse: "Ô tìm kiếm sản phẩm/thuật ngữ, chọn địa chỉ, gán nhãn (tag picker), đề cập người dùng (@mention).",
      avoid: "Tự động chọn đè lên chữ người dùng đang gõ mà không đợi nhấn Enter/Tab hoặc che mất ô nhập liệu trên mobile.",
      demoHint: "Gõ thử 'glass', 'scroll', 'blur'... rồi chọn bằng chuột hoặc ↑/↓ + Enter",
      designer: {
        figma: "Tô đậm phần từ khóa vừa khớp (highlight match) trong danh sách gợi ý để mắt quét tức thì, giới hạn 5–7 gợi ý rõ ràng nhất.",
        tokens: ["highlighted match substring", "max 6 suggestions", "ARIA combobox"],
        tip: "Hiển thị trạng thái 'Không tìm thấy kết quả' thân thiện kèm gợi ý từ khóa gần đúng thay vì đóng sập danh sách im lặng."
      },
      dev: {
        stack: "ARIA Combobox (role='combobox', aria-expanded, aria-activedescendant) + safe text highlight",
        perf: "Khi highlight đoạn chữ khớp, tách chuỗi và tạo thẻ <mark> bằng DOM API (document.createElement) thay vì nối chuỗi innerHTML để an toàn trước XSS.",
        code: `const idx = text.toLowerCase().indexOf(q.toLowerCase());\n// Split into before + <mark>match</mark> + after using safe Text nodes`
      },
      prompt: "Create an accessible Autocomplete combobox that filters suggestions live as you type, safely highlights matching substrings using DOM Text nodes + <mark>, and supports ArrowUp/ArrowDown/Enter selection."
    },
    {
      id: "debounce",
      num: 76,
      category: "ux-patterns",
      term: "Debounce",
      tagline: "Delayed execution",
      summaryVi: "Trì hoãn việc thực thi hàm (như gọi API tìm kiếm) cho đến khi người dùng ngừng gõ được một khoảng ngắn (300–400ms), tránh gửi thừa hàng chục request rác.",
      whenToUse: "Tìm kiếm gọi API máy chủ, tự động lưu nháp (autosave), kiểm tra tên đăng nhập trùng lặp, tính toán khi resize cửa sổ.",
      avoid: "Nhầm lẫn với Throttle khi xử lý kéo chuột/cuộn (Debounce đợi ngừng hẳn mới chạy; Throttle chạy đều đặn mỗi N ms).",
      demoHint: "Gõ liên tục vào ô dưới để so sánh Raw Keystrokes vs Debounced API Calls",
      designer: {
        figma: "Trong lúc đợi Debounce (300ms) và đang fetch kết quả, hiện biểu tượng spinner nhỏ gọn bên phải ô input để báo hiệu hệ thống đang lắng nghe.",
        tokens: ["delay: 300-400ms", "clearTimeout on input", "AbortController"],
        tip: "Thời gian vàng cho tìm kiếm văn bản là 250–350ms: đủ để gộp một nhịp gõ nhanh mà vẫn tạo cảm giác phản hồi tức thì."
      },
      dev: {
        stack: "clearTimeout/setTimeout wrapper + AbortController hủy request cũ",
        perf: "Luôn clearTimeout khi component unmount và hủy fetch request trước đó bằng AbortController để tránh race condition (kết quả cũ về sau đè kết quả mới).",
        code: `function debounce(fn, ms = 350) {\n  let t;\n  return (...args) => { clearTimeout(t); t = setTimeout(() => fn(...args), ms); };\n}`
      },
      prompt: "Build a live Debounce visualizer comparing raw keystroke events against debounced API invocations (configurable 150-800ms delay) with timer reset and clean cleanup."
    },
    {
      id: "inline-editing",
      num: 77,
      category: "ux-patterns",
      term: "Inline Editing",
      tagline: "In-place editing",
      summaryVi: "Bấm trực tiếp vào tiêu đề, ô bảng hay thẻ ghi chú để sửa ngay tại chỗ thay vì phải mở một cửa sổ Modal form rườm rà tách rời ngữ cảnh.",
      whenToUse: "Đổi tên tài liệu/thư mục (kiểu Notion/Figma), sửa nhanh ô bảng tính, cập nhật tiêu đề thẻ Kanban.",
      avoid: "Dùng cho biểu mẫu có 5–6 trường phức tạp hoặc đòi hỏi xác thực nhiều bước trước khi lưu.",
      demoHint: "Bấm vào tiêu đề hoặc mô tả để sửa trực tiếp (Enter để lưu, Esc để hủy)",
      designer: {
        figma: "Ở trạng thái bình thường trông như chữ tĩnh (chỉ hiện viền đứt/icon bút mờ khi hover); khi click vào thì hóa thành ô input cùng font-size để không nhảy layout.",
        tokens: ["hover affordance", "Enter=save / Esc=cancel", "zero layout shift"],
        tip: "Đặt padding và kích thước chữ của ô input lúc sửa khớp y hệt chữ tĩnh lúc xem để màn hình không bị giật rung khi chuyển chế độ."
      },
      dev: {
        stack: "Click-to-input swap (giữ nguyên font metrics) + Enter/Escape/Blur handlers",
        perf: "Dùng input/textarea thực sự thay vì contenteditable khi chỉ sửa text đơn giản để tránh lỗi chèn HTML rác khi người dùng copy-paste.",
        code: `input.addEventListener('keydown', (e) => {\n  if (e.key === 'Enter') commitEdit();\n  if (e.key === 'Escape') cancelEdit();\n});`
      },
      prompt: "Implement seamless Inline Editing on card titles and subtitles: clicking swaps text to a font-matched input with zero layout shift, Enter or blur commits, Escape reverts, and a subtle Saved indicator confirms."
    },
    {
      id: "progressive-disclosure",
      num: 78,
      category: "ux-patterns",
      term: "Progressive Disclosure",
      tagline: "Gradual complexity",
      summaryVi: "Chỉ hiển thị những tùy chọn thiết yếu nhất ở màn hình chính, cất gọn các thiết lập nâng cao ít dùng đằng sau nút mở rộng để giao diện luôn sạch sẽ và ít choáng ngợp.",
      whenToUse: "Bảng cài đặt ứng dụng, bộ lọc nâng cao, form tạo cấu hình kỹ thuật (cơ bản vs nâng cao).",
      avoid: "Giấu các nút hành động tối quan trọng (như nút Lưu hoặc Xóa tài khoản cần tìm nhanh) quá sâu qua 3–4 tầng menu.",
      demoHint: "Bật/tắt 'Advanced Options' để xem giao diện mở rộng có kiểm soát",
      designer: {
        figma: "Tách rõ tầng 1 (80% người dùng cần) và tầng 2 (20% người dùng nâng cao cần) bằng nút toggle 'Cấu hình nâng cao ▾'.",
        tokens: ["<details>/<summary>", "80/20 essential split", "clear toggle cue"],
        tip: "Hiển thị tóm tắt trạng thái hiện tại ngay trên dòng đóng (ví dụ 'Nâng cao: 2 quy tắc đang bật') để người dùng không cần mở ra vẫn biết đang cấu hình gì."
      },
      dev: {
        stack: "Native <details>/<summary> hoặc aria-expanded accordion + CSS grid-template-rows 0fr->1fr",
        perf: "Dùng native <details> giúp hoạt động không cần JavaScript và chuẩn hóa bàn phím/screen-reader ngay lập tức.",
        code: `<details class="adv-panel">\n  <summary>Advanced Options (2 active)</summary>\n  <div class="adv-body">...</div>\n</details>`
      },
      prompt: "Apply Progressive Disclosure to a settings card: surface the 2 essential controls upfront and tuck expert parameters inside a clean <details>/<summary> or aria-expanded panel with an active count badge."
    },
    {
      id: "undo-pattern",
      num: 79,
      category: "ux-patterns",
      term: "Undo Pattern",
      tagline: "Reverse actions",
      summaryVi: "Thay vì hỏi 'Bạn có chắc muốn xóa không?' làm gián đoạn dòng chảy công việc, hãy thực thi ngay và hiện một thanh Toast chứa nút Hoàn tác (Undo) trong 5 giây.",
      whenToUse: "Xóa email/ghi chú, lưu trữ tin nhắn, bỏ theo dõi, hoàn tác thao tác chỉnh sửa hàng loạt.",
      avoid: "Thao tác không thể đảo ngược hoặc gây hậu quả nghiêm trọng ngay lập tức (như xóa vĩnh viễn database production, chuyển tiền ngân hàng).",
      demoHint: "Bấm Xóa trên 1 dòng để thấy mục biến mất ngay & Toast Undo đếm ngược 5 giây",
      designer: {
        figma: "Thanh Toast góc dưới hiển thị tên hành động ('Đã xóa 1 mục') + nút Undo tương phản cao + thanh đếm ngược nhỏ.",
        tokens: ["no blocking confirm", "5s grace window", "instant Undo button"],
        tip: "Chỉ thực sự gửi lệnh xóa cứng (hard delete) lên server sau khi hết 5 giây hoặc khi Toast đóng — hoặc dùng cơ chế soft-delete để hoàn tác tức thì."
      },
      dev: {
        stack: "Optimistic removal + delayed commit timer (5000ms) + ARIA status toast",
        perf: "Lưu bản sao phần tử và vị trí index gốc vào biến cục bộ để khi bấm Undo, item quay trở lại đúng hàng cũ chứ không bị đẩy xuống cuối.",
        code: `const timer = setTimeout(() => commitDelete(item.id), 5000);\nonUndo(() => { clearTimeout(timer); restoreItemAt(item, index); });`
      },
      prompt: "Replace blocking confirmation modals with an Undo Pattern: remove list items immediately on Delete and display a 5-second non-blocking aria-live Toast with a working Undo button that restores the item to its original index."
    },
    {
      id: "long-press",
      num: 80,
      category: "ux-patterns",
      term: "Long Press",
      tagline: "Hold interaction",
      summaryVi: "Yêu cầu giữ chuột/ngón tay liên tục trong 600–900ms kèm vòng tiến độ trực quan để xác nhận các hành động phá hủy quan trọng hoặc mở menu ngữ cảnh.",
      whenToUse: "Xác nhận Xóa tài khoản/Reset hệ thống, ghi âm giọng nói, mở menu phụ trên màn hình cảm ứng.",
      avoid: "Gắn lên hành động dùng thường xuyên hàng ngày (vì giữ lâu 800ms lặp lại gây ức chế) hoặc không có thanh tiến độ phản hồi trong lúc giữ.",
      demoHint: "Nhấn GIỮ nút đỏ trong 800ms để vòng tròn lấp đầy (thả sớm sẽ tự hủy)",
      designer: {
        figma: "Vòng tròn SVG hoặc thanh nền tô dần từ 0% -> 100% trong 800ms ngay khi bắt đầu nhấn giữ; nhả tay sớm phải thu hồi mượt về 0%.",
        tokens: ["hold: 800ms", "SVG stroke-dashoffset ring", "early release cancel"],
        tip: "Đổi nhãn nút sang 'Đang giữ...' trong lúc nhấn để người dùng biết hệ thống đã nhận thao tác và cần giữ thêm một chút."
      },
      dev: {
        stack: "pointerdown / pointerup / pointerleave / pointercancel + rAF progress ring",
        perf: "BẮT BUỘC xử lý pointercancel và pointerleave (hoặc keyboard Space/Enter hold) để không bị kẹt trạng thái đang giữ.",
        code: `// Animate SVG circle stroke-dashoffset from circumference to 0 over 800ms\n// Cancel rAF immediately on pointerup / pointerleave / pointercancel`
      },
      prompt: "Implement a destructive Long Press confirmation button with an 800ms SVG circular progress ring (stroke-dashoffset), immediate cancellation on early pointerup/pointerleave, and clear completion feedback."
    },
    {
      id: "swipe-actions",
      num: 81,
      category: "ux-patterns",
      term: "Swipe Actions",
      tagline: "Gesture shortcuts",
      summaryVi: "Vuốt ngang một dòng danh sách sang trái hoặc phải để lộ nhanh hành động Archive (Lưu trữ) hay Delete (Xóa) ngay trên hàng đó (kiểu Apple Mail / Gmail).",
      whenToUse: "Hộp thư đến, danh sách việc cần làm (To-do), danh sách thông báo trên thiết bị di động/trackpad.",
      avoid: "Giấu hành động chỉ tồn tại qua cử chỉ vuốt mà KHÔNG có nút thay thế trên Desktop (chuột/bàn phím rất khó vuốt ngang dòng).",
      demoHint: "Kéo ngang dòng tin nhắn sang Trái (Xóa) / Phải (Lưu trữ) hoặc bấm nút",
      designer: {
        figma: "Vuốt sang phải = hành động tích cực/lưu trữ (xanh lá/lam); Vuốt sang trái = hành động xóa/cảnh báo (đỏ); ngưỡng kích hoạt 35%–40% chiều rộng hàng.",
        tokens: ["threshold: 90px / 35%", "archive left / delete right", "button fallback"],
        tip: "Đổi kích thước icon hành động nảy nhẹ (overshoot scale) ngay khi ngón tay vuốt vượt qua ngưỡng kích hoạt để báo hiệu 'thả tay là chạy'."
      },
      dev: {
        stack: "Pointer Events (horizontal deltaX locking) + CSS transform: translateX()",
        perf: "Đặt touch-action: pan-y lên dòng vuốt để trình duyệt vẫn cho phép cuộn dọc bình thường trong khi bạn bắt cử chỉ vuốt ngang.",
        code: `row.style.touchAction = 'pan-y';\n// Clamp dx, translate foreground row via translate3d(dx, 0, 0)\n// Trigger action if Math.abs(dx) > threshold, else spring back to 0`
      },
      prompt: "Build a Swipe Actions list row (touch-action: pan-y) that drags horizontally to reveal green Archive (right swipe) and red Delete (left swipe) backgrounds with a snap threshold and visible fallback action buttons."
    },
    {
      id: "rubber-banding",
      num: 82,
      category: "ux-patterns",
      term: "Rubber Banding",
      tagline: "Elastic scrolling",
      summaryVi: "Khi kéo hoặc cuộn vượt quá giới hạn biên của nội dung, phần tử không dừng cứng ngắc mà dãn theo lực cản giảm dần (như dây chun) rồi bật nảy về mép khi thả tay.",
      whenToUse: "Kéo để làm mới (Pull-to-Refresh), giới hạn biên danh sách iOS, kéo thẻ/ảnh vượt biên trong Lightbox.",
      avoid: "Đặt lực cản quá lỏng khiến cả trang web trôi tuột mất kiểm soát hoặc giật lại quá gắt.",
      demoHint: "Kéo lên hoặc kéo xuống vượt quá giới hạn danh sách rồi thả tay",
      designer: {
        figma: "Dùng công thức giảm chấn logarit/căn bậc hai: càng kéo xa mép, quãng đường di chuyển thực tế càng ít lại (damping ~0.35×).",
        tokens: ["resistance curve: dy * 0.35 / (1 + |dy|/c)", "elastic spring snap-back"],
        tip: "Hiệu ứng dây chun truyền tải thông điệp tinh tế: 'Bạn đã chạm đáy/đỉnh danh sách rồi, không còn dữ liệu ẩn nữa'."
      },
      dev: {
        stack: "Resistance formula (d * c) / (d + c) + spring release transition",
        perf: "Áp dụng công thức tắt dần phi tuyến thay vì nhân hệ số cố định để cảm giác kéo càng xa càng nặng tay giống iOS UIScrollView.",
        code: `// Non-linear rubber-band damping (classic iOS resistance formula)\nconst damped = (dist * 0.55 * max) / (max + dist * 0.55);`
      },
      prompt: "Demonstrate iOS-style Rubber Banding physics on an interactive draggable list using a non-linear asymptotic resistance curve past scroll boundaries and a smooth elastic spring-back on pointer release."
    },
    {
      id: "coyote-time",
      num: 83,
      category: "ux-patterns",
      term: "Coyote Time",
      tagline: "Forgiving jump timing",
      summaryVi: "Khoảng thời gian ân hạn cực ngắn (~100–150ms) cho phép hành động vẫn hợp lệ ngay sau khi vừa rời khỏi vùng hợp lệ (như nhảy sau khi vừa bước hụt mép vực trong game, hay bấm nút vừa trôi qua).",
      whenToUse: "Game platformer trên web, tương tác Hover Menu chéo góc (safe triangle), nút hoàn tác/bấm nhanh đang trượt chuyển trạng thái.",
      avoid: "Đặt cửa sổ ân hạn quá dài (> 250ms) gây cảm giác thao tác bị sai lệch hoặc trễ nhịp phản hồi.",
      demoHint: "So sánh Strict (0ms) vs Coyote Time (140ms): chạy qua mép vách rồi bấm JUMP!",
      designer: {
        figma: "Áp dụng tinh thần 'Khoan dung cho sai số con người' vào UI: giữ menu con mở thêm 150ms khi chuột vô tình lướt chệch ra mép (hover intent tolerance).",
        tokens: ["grace window: 120-150ms", "forgiving input UX", "intent tolerance"],
        tip: "Trong UI menu đa cấp (mega-menu), 'Coyote Time' 150ms giúp chuột di chuyển chéo từ mục cha sang bảng con mà bảng con không bị đóng sập giữa đường."
      },
      dev: {
        stack: "Timestamp comparison (now - lastGroundedAt <= 140) / delayed hover-out timer",
        perf: "Cực kỳ đơn giản nhưng tạo ra sự khác biệt một trời một vực về cảm giác 'nhạy và thông minh' của sản phẩm.",
        code: `const canJump = isGrounded || (performance.now() - lastGroundedAt <= 140);\nif (canJump) triggerJump();`
      },
      prompt: "Create a fun interactive Coyote Time mini-playground contrasting Strict 0ms edge detection with a 140ms forgiving grace window so players can still jump briefly after stepping off the ledge."
    },
    {
      id: "optimistic-ui",
      num: 84,
      category: "ux-patterns",
      term: "Optimistic UI",
      tagline: "Instant UI updates",
      summaryVi: "Cập nhật giao diện thành công NGAY LẬP TỨC (0ms) khi người dùng bấm Like, Lưu hay Gửi bình luận trước khi server phản hồi, và chỉ lặng lẽ hoàn tác (rollback) nếu mạng lỗi.",
      whenToUse: "Nút Thả tim/Bookmark, đánh dấu hoàn thành To-do, gửi tin nhắn chat, đổi tên nhanh.",
      avoid: "Thanh toán tiền thật, đặt vé máy bay hoặc các thao tác xác thực có tỷ lệ thất bại cao (bắt buộc chờ server xác nhận thật).",
      demoHint: "Bấm Like để thấy cập nhật 0ms — thử bật 'Simulate Error' để xem cơ chế Rollback",
      designer: {
        figma: "Hiển thị trạng thái đích ngay lập tức; nếu đang đồng bộ ngầm lâu hơn 1s thì hiện chấm syncing tinh tế; nếu lỗi thì rollback + Toast báo lý do + nút Thử lại.",
        tokens: ["0ms local mutation", "background sync", "rollback + error toast"],
        tip: "Luôn thiết kế sẵn kịch bản Rollback UI rõ ràng: người dùng phải hiểu ngay vì sao trái tim vừa sáng lại tắt đi kèm nút Thử lại."
      },
      dev: {
        stack: "Snapshot previous state -> Mutate UI immediately -> Async fetch -> Catch rollback",
        perf: "React useOptimistic / TanStack Query onMutate + onError rollback là pattern chuẩn công nghiệp hiện nay.",
        code: `const prev = state;\nrenderState(optimisticNext); // 0ms instant\ntry { await fakeServerCall(); }\ncatch (err) { renderState(prev); showToast('Sync failed — rolled back'); }`
      },
      prompt: "Implement an Optimistic UI like/bookmark counter that updates instantaneously (0ms) on click, syncs asynchronously in the background, and cleanly rolls back with an error notification when a simulated server failure is toggled."
    },
    {
      id: "perceived-latency",
      num: 85,
      category: "ux-patterns",
      term: "Perceived Latency",
      tagline: "Making things feel faster",
      summaryVi: "Nghệ thuật tâm lý giúp người dùng CẢM THẤY ứng dụng nhanh hơn thực tế dù tốc độ mạng không đổi: dùng Skeleton Shimmer đúng bố cục, phản hồi tức thì và pre-fetching.",
      whenToUse: "Mọi tác vụ chờ tải dữ liệu từ 300ms đến 3 giây (tải trang chi tiết, bảng điều khiển, kết quả tìm kiếm).",
      avoid: "Để màn hình trắng tinh hoặc xoay vòng tròn Spinner vô định giữa màn hình trống (khiến thời gian chờ có cảm giác dài gấp đôi!).",
      demoHint: "Bấm Run 1.5s Load để tự cảm nhận sự khác biệt giữa Blank Spinner vs Skeleton",
      designer: {
        figma: "Dựng Skeleton khớp đúng hình dáng (avatar tròn, 2 dòng tiêu đề, khung thẻ) của dữ liệu thật sắp hiện ra để tránh giật nhảy layout (CLS = 0).",
        tokens: ["Skeleton layout match", "shimmer <= 1.4s", "zero layout shift (CLS=0)"],
        tip: "Nếu tải dưới 200ms thì đừng hiện Skeleton (vì chớp nháy còn gây cảm giác chậm hơn); chỉ hiện Skeleton nếu tác vụ kéo dài > 250ms."
      },
      dev: {
        stack: "Skeleton Shimmer CSS + Preload on hover + Optimistic transitions",
        perf: "Animate background-position hoặc transform: translateX() trên pseudo-element shimmer thay vì repaint từng phần tử con.",
        code: `.skeleton {\n  background: linear-gradient(90deg, #1e293b 25%, #334155 50%, #1e293b 75%);\n  background-size: 200% 100%;\n  animation: shimmer 1.3s infinite linear;\n}`
      },
      prompt: "Build a side-by-side Perceived Latency comparison running a simulated 1.5s async fetch: contrast a blank loading spinner against a layout-matched Skeleton shimmer card with zero layout shift."
    }
  );
})();
