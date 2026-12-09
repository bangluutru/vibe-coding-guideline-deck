(function () {
  window.VibeDeck = window.VibeDeck || {};
  window.VibeDeck.TERMS = window.VibeDeck.TERMS || [];

  window.VibeDeck.TERMS.push(
    {
      id: "parallax-scrolling",
      num: 43,
      category: "scrolling",
      term: "Parallax Scrolling",
      tagline: "Layered movement",
      summaryVi: "Các lớp tiền cảnh, trung cảnh và hậu cảnh cuộn với tốc độ khác nhau (xa chậm, gần nhanh), tạo ảo giác chiều sâu 3D tự nhiên dọc theo thanh cuộn.",
      whenToUse: "Trang giới thiệu sản phẩm kể chuyện, banner phong cảnh, Hero Section có nhiều lớp minh họa tách biệt.",
      avoid: "Lạm dụng lệch tốc độ quá mạnh trên các khối chứa chữ đọc chính khiến người dùng bị say chuyển động (motion sickness).",
      demoHint: "Cuộn khung cảnh mini bên dưới để thấy 3 tầng tốc độ khác nhau",
      designer: {
        figma: "Tách minh họa thành 3 lớp: Nền xa (tốc độ 0.2×), Lớp giữa (0.5×), Tiền cảnh chữ/thẻ (1.0×).",
        tokens: ["bg speed: 0.2x", "mid speed: 0.5x", "fg speed: 1.0x"],
        tip: "Luôn tắt Parallax (trả về tốc độ 1×) khi người dùng bật cài đặt prefers-reduced-motion."
      },
      dev: {
        stack: "CSS animation-timeline: scroll() / view() · translate3d on scroll",
        perf: "Chỉ dịch chuyển các lớp bằng transform: translateY() và tuyệt đối không thay đổi background-position trên phần tử lớn.",
        code: `@media (prefers-reduced-motion: no-preference) {\n  .layer-far { transform: translateY(calc(var(--scroll) * 0.25px)); }\n  .layer-mid { transform: translateY(calc(var(--scroll) * 0.55px)); }\n}`
      },
      prompt: "Create a 3-layer Parallax Scrolling showcase (sky 0.2x, mid-mountain 0.5x, foreground 1.0x) using GPU translateY transforms and disabling depth parallax under prefers-reduced-motion."
    },
    {
      id: "scroll-reveal",
      num: 44,
      category: "scrolling",
      term: "Scroll Reveal",
      tagline: "Scroll-triggered entrance",
      summaryVi: "Các khối nội dung tự động trượt nhẹ và hiện rõ (Fade + Rise) ngay khoảnh khắc người dùng cuộn đến vùng hiển thị của chúng.",
      whenToUse: "Landing Page dài, bảng tính năng, cột mốc thời gian (Timeline), trang Case Study.",
      avoid: "Ẩn luôn phần tử ở opacity: 0 nếu JavaScript bị lỗi hoặc nếu người dùng đã bật Reduced Motion (nội dung sẽ biến mất vĩnh viễn!).",
      demoHint: "Cuộn xuống để kích hoạt IntersectionObserver (bấm Reset để thử lại)",
      designer: {
        figma: "Ngưỡng kích hoạt (threshold) khi phần tử lộ 15%–20% vào màn hình; chỉ chạy 1 lần (once: true) để không bị nhấp nháy khi cuộn ngược lên.",
        tokens: ["threshold: 0.18", "once: true", "translateY(18px -> 0)"],
        tip: "Những phần tử nằm ngay màn hình đầu tiên (above the fold) phải hiện ngay lập tức, không đợi Scroll Reveal."
      },
      dev: {
        stack: "IntersectionObserver API · CSS view() animation-timeline",
        perf: "Dùng IntersectionObserver với observer.unobserve(entry.target) ngay sau khi đã hiện để giải phóng tài nguyên.",
        code: `const io = new IntersectionObserver((entries) => {\n  entries.forEach((e) => {\n    if (e.isIntersecting) { e.target.classList.add('is-shown'); io.unobserve(e.target); }\n  });\n}, { threshold: 0.18 });`
      },
      prompt: "Implement Scroll Reveal animations using IntersectionObserver (threshold: 0.18, unobserve after reveal) so cards fade and rise 18px into view once, staying immediately visible when prefers-reduced-motion is set."
    },
    {
      id: "scroll-snap",
      num: 45,
      category: "scrolling",
      term: "Scroll Snap",
      tagline: "Automatic alignment",
      summaryVi: "Thanh cuộn tự động hít chặt và căn thẳng hàng vào đúng tâm hoặc mép của từng thẻ/trang ngay khi người dùng thả tay, không cần thư viện carousel nặng nề.",
      whenToUse: "Carousel ảnh sản phẩm trên mobile, danh sách Story/Reels dọc, slide deck ngang hoặc bộ chọn ngày/giờ.",
      avoid: "Gắn scroll-snap-type: mandatory lên toàn bộ trang bài viết dài vì sẽ giật màn hình rất khó chịu khi đọc.",
      demoHint: "Cuộn ngang hoặc bấm các nút thẻ để xem thanh cuộn tự hít tâm",
      designer: {
        figma: "Thiết lập padding 2 bên vừa đủ để lộ 1 phần mép thẻ kế tiếp (peek affordance), giúp người dùng biết có thể kéo ngang tiếp.",
        tokens: ["scroll-snap-type: x mandatory", "scroll-snap-align: center", "scroll-padding-inline"],
        tip: "Đừng quên nút mũi tên Prev/Next bên cạnh Scroll Snap cho người dùng chuột bàn phím trên Desktop."
      },
      dev: {
        stack: "CSS Scroll Snap (scroll-snap-type, scroll-snap-align)",
        perf: "Hoàn toàn native do trình duyệt xử lý quán tính vật lý mượt mà trên cả iOS/Android.",
        code: `.snap-track {\n  display: flex; gap: 12px; overflow-x: auto;\n  scroll-snap-type: x mandatory;\n  scroll-behavior: smooth;\n}\n.snap-card { flex: 0 0 78%; scroll-snap-align: center; }`
      },
      prompt: "Build a native CSS Scroll Snap horizontal card carousel using scroll-snap-type: x mandatory, scroll-snap-align: center, edge-peek padding, and synced dot/button navigation controls."
    },
    {
      id: "scroll-driven-animation",
      num: 46,
      category: "scrolling",
      term: "Scroll-driven Animation",
      tagline: "Scroll-linked motion",
      summaryVi: "Gắn trực tiếp tiến trình của @keyframes CSS vào vị trí cuộn qua animation-timeline: scroll() hoặc view(), chạy trên luồng Compositor 100% không cần JS.",
      whenToUse: "Thanh tiến độ đọc, huy hiệu xoay theo cuộn, header thu gọn dần khi cuộn, hiệu ứng phóng to ảnh khi đi vào giữa viewport.",
      avoid: "Các trình duyệt quá cũ chưa hỗ trợ nếu không bọc trong @supports (animation-timeline: scroll()) và cung cấp fallback.",
      demoHint: "Cuộn hộp bên dưới để thấy vòng xoay & tỉ lệ chạy theo từng pixel cuộn",
      designer: {
        figma: "Ánh xạ trực tiếp 0% -> 100% của keyframe với khoảng cuộn (Scroll Range: entry -> exit hoặc contain).",
        tokens: ["animation-timeline: scroll()", "@supports fallback", "0ms JS main-thread"],
        tip: "Luôn giữ hiệu ứng scroll-driven mang tính tăng cường thẩm mỹ (Progressive Enhancement), nội dung vẫn đọc được nếu tắt hiệu ứng."
      },
      dev: {
        stack: "CSS Scroll-Driven Animations (animation-timeline: scroll() / view())",
        perf: "BẮT BUỘC khai báo animation-timeline SAU shorthand animation, bọc trong @supports và @media (prefers-reduced-motion: no-preference).",
        code: `@media (prefers-reduced-motion: no-preference) {\n  @supports (animation-timeline: scroll()) {\n    .badge { animation: spinIn auto linear; animation-timeline: scroll(nearest); }\n  }\n}`
      },
      prompt: "Implement a CSS Scroll-driven Animation wrapped in @media (prefers-reduced-motion: no-preference) and @supports (animation-timeline: scroll()), declaring animation-timeline after animation shorthand plus a JS scroll fallback."
    },
    {
      id: "sticky-scroll",
      num: 47,
      category: "scrolling",
      term: "Sticky Scroll",
      tagline: "Pinned elements",
      summaryVi: "Ghim cố định một khối (mục lục, ảnh minh họa, tiêu đề nhóm) ở vị trí đẹp trong khung nhìn khi người dùng cuộn qua vùng nội dung dài liên quan đến nó.",
      whenToUse: "Bảng giá có tiêu đề cột ghim trên đầu, trang tài liệu có mục lục bên phải, phần giới thiệu tính năng 2 cột.",
      avoid: "Đặt overflow: hidden lên thẻ cha (sẽ làm position: sticky bị vô hiệu hoàn toàn — hãy dùng overflow: clip nếu cần cắt!).",
      demoHint: "Cuộn cột chữ bên phải để thấy thẻ minh họa bên trái ghim cố định",
      designer: {
        figma: "Đặt khoảng trống top offset rõ ràng (ví dụ top: 16px hoặc dưới header 72px) để khối ghim không đâm vào thanh điều hướng.",
        tokens: ["position: sticky", "top: 16px", "no overflow:hidden ancestor"],
        tip: "Chiều cao của khối sticky phải nhỏ hơn chiều cao khung nhìn (viewport), nếu không phần đáy của nó sẽ không bao giờ xem tới được."
      },
      dev: {
        stack: "CSS position: sticky",
        perf: "Lưu ý kinh điển: mọi phần tử cha có overflow: hidden/auto đều phá vỡ sticky; hãy dùng overflow-x: clip thay thế.",
        code: `.sticky-aside {\n  position: sticky;\n  top: 16px;\n  align-self: start;\n}`
      },
      prompt: "Create a two-column Sticky Scroll section where the visual card remains pinned via position: sticky (top: 16px, align-self: start) while steps scroll beside it, ensuring no ancestor sets overflow: hidden."
    },
    {
      id: "horizontal-scroll",
      num: 48,
      category: "scrolling",
      term: "Horizontal Scroll",
      tagline: "Sideways scrolling",
      summaryVi: "Bố cục cuộn theo chiều ngang cho phép lướt qua dãy thẻ, dòng thời gian hoặc bộ sưu tập rộng mà không làm kéo dài chiều cao trang quá mức.",
      whenToUse: "Thư viện ảnh phim/nhạc (Netflix row), dòng thời gian lịch sử, dải thẻ danh mục trên mobile.",
      avoid: "Ép toàn bộ trang web desktop cuộn ngang bằng cách chặn cuộn dọc mà không có nút mũi tên hoặc thanh cuộn rõ ràng.",
      demoHint: "Cuộn ngang hoặc bấm nút ← / → để trượt qua bộ sưu tập",
      designer: {
        figma: "Luôn để thẻ cuối nhô một phần vào khung nhìn và đặt nút mũi tên Trái/Phải rõ ràng cho người dùng chuột máy tính.",
        tokens: ["overflow-x: auto", "overscroll-behavior-x: contain", "prev/next controls"],
        tip: "Đặt overscroll-behavior-x: contain để khi vuốt chạm mép, trình duyệt không vô tình kích hoạt thao tác Back trang."
      },
      dev: {
        stack: "CSS overflow-x: auto + flex/grid-auto-flow: column + arrow buttons",
        perf: "Bổ sung nút bấm scrollBy({ left: 260, behavior: 'smooth' }) để hỗ trợ chuột desktop không có trackpad ngang.",
        code: `.h-strip {\n  display: grid; grid-auto-flow: column; grid-auto-columns: 200px;\n  gap: 12px; overflow-x: auto; overscroll-behavior-x: contain;\n}`
      },
      prompt: "Build an accessible Horizontal Scroll gallery strip with grid-auto-flow: column, overscroll-behavior-x: contain, scroll-snap items, and keyboard-focusable Prev/Next scroll buttons."
    },
    {
      id: "scroll-progress",
      num: 49,
      category: "scrolling",
      term: "Scroll Progress",
      tagline: "Progress indicator",
      summaryVi: "Thanh hoặc vòng tròn mảnh ở mép trên màn hình báo chính xác người dùng đã đọc được bao nhiêu phần trăm nội dung (0% → 100%).",
      whenToUse: "Bài viết blog dài, tài liệu hướng dẫn, biểu mẫu nhiều bước (multi-step), slide deck.",
      avoid: "Đặt thanh progress quá dày (> 6px) gây chướng mắt hoặc quên gắn aria-hidden='true' nếu chỉ là chỉ báo trang trí.",
      demoHint: "Cuộn khung bài viết để xem thanh Scroll Progress + % cập nhật trực tiếp",
      designer: {
        figma: "Thanh mảnh 3px–4px ghim sát cạnh trên cùng hoặc ngay dưới Sticky Header, đổi màu gradient thương hiệu.",
        tokens: ["height: 4px", "transform-origin: 0 50%", "scaleX(0 -> 1)"],
        tip: "Animate thuộc tính scaleX thay vì width để thanh tiến độ trượt mượt mà từng sub-pixel ở 60fps."
      },
      dev: {
        stack: "CSS scroll-timeline: --tl + scaleX() (per scroll-progress-indicator guide) + JS fallback",
        perf: "Dùng transform: scaleX() với transform-origin: 0 50% và fallback bằng scroll listener khi !CSS.supports('animation-timeline', 'scroll()').",
        code: `@media (prefers-reduced-motion: no-preference) {\n  @supports (animation-timeline: scroll()) {\n    .scroller { scroll-timeline: --read-tl block; }\n    .bar { transform-origin: 0 50%; animation: grow auto linear; animation-timeline: --read-tl; }\n  }\n}`
      },
      prompt: "Build a Scroll Progress bar using native CSS scroll-timeline and transform: scaleX() inside @supports (animation-timeline: scroll()), with a lightweight JS scroll listener fallback and aria-hidden='true'."
    },
    {
      id: "scroll-scrubbing",
      num: 50,
      category: "scrolling",
      term: "Scroll Scrubbing",
      tagline: "Scroll-controlled playback",
      summaryVi: "Biến thanh cuộn thành con chạy thời gian (scrubber) điều khiển tiến/lùi từng khung hình của SVG, 3D model hoặc video: cuộn xuống chạy tới, cuộn lên tua ngược.",
      whenToUse: "Trang ra mắt phần cứng (Apple AirPods/MacBook explode view), hướng dẫn lắp ráp từng bước, biểu đồ biến thiên theo thời gian.",
      avoid: "Tua video MP4 độ phân giải cao chưa nén keyframe (mỗi frame là I-frame mới tua mượt, nếu không sẽ giật khựng).",
      demoHint: "Cuộn lên xuống để tua tiến/lùi quỹ đạo SVG & bộ đếm Frame 000–100",
      designer: {
        figma: "Thiết kế chuỗi chuyển động khép kín theo tỷ lệ 0.0 -> 1.0 (ví dụ tách lớp thiết bị, xoay góc 0° -> 360°).",
        tokens: ["scrollRatio: 0..1", "SVG path / frame index", "reversible timeline"],
        tip: "Luôn đảm bảo trạng thái ở 0% và 100% đều trông cân đối hoàn chỉnh để người dùng dừng ở đầu hay cuối đều đẹp."
      },
      dev: {
        stack: "Scroll ratio (scrollTop / maxScroll) driving SVG/Canvas/WAAPI currentTime",
        perf: "Khi scrub SVG hoặc WAAPI, gán animation.currentTime = ratio * duration để không phải tính toán lại DOM.",
        code: `const ratio = box.scrollTop / (box.scrollHeight - box.clientHeight);\nrocket.style.transform = \`translate(\${ratio * 180}px, \${Math.sin(ratio * Math.PI) * -42}px) rotate(\${ratio * 45}deg)\`;`
      },
      prompt: "Implement a bidirectional Scroll Scrubbing demo where vertical scroll ratio (0 to 1) scrubs an SVG orbital scene and frame counter cleanly in both forward and reverse directions."
    },
    {
      id: "scrollytelling",
      num: 51,
      category: "scrolling",
      term: "Scrollytelling",
      tagline: "Interactive storytelling",
      summaryVi: "Kết hợp văn bản tường thuật cuộn qua từng đoạn (steps) với một khung hình/biểu đồ ghim cố định tự động biến đổi dữ liệu minh họa khớp theo từng đoạn đang đọc.",
      whenToUse: "Báo chí dữ liệu (New York Times / Pudding style), báo cáo năm (Year in Review), bài giải thích kiến trúc hệ thống.",
      avoid: "Nhịp chuyển cảnh rối rắm hoặc khoảng cách giữa các bước quá ngắn khiến màn hình ghim nhấp nháy liên tục.",
      demoHint: "Cuộn qua 3 chương bên phải để thấy biểu đồ ghim tự động chuyển trạng thái",
      designer: {
        figma: "Chia 2 vùng: 1 khung hình Sticky cố định (55%) và 1 cột thẻ tường thuật (45%) có khoảng đệm dọc thoáng để từng bước vào vùng trung tâm.",
        tokens: ["Sticky stage + Step cards", "IntersectionObserver rootMargin", "state sync"],
        tip: "Đặt rootMargin: '-40% 0px -40% 0px' trong IntersectionObserver để bước nào chạm vào dải giữa màn hình mới kích hoạt chuyển cảnh."
      },
      dev: {
        stack: "CSS position: sticky + IntersectionObserver step triggers",
        perf: "Dùng CSS transition mượt mà giữa các trạng thái trên khung ghim để người dùng có thể cuộn ngược lại xem lại bước trước bất kỳ lúc nào.",
        code: `const io = new IntersectionObserver((entries) => {\n  entries.forEach((e) => { if (e.isIntersecting) setStageStep(e.target.dataset.step); });\n}, { root: container, threshold: 0.6 });`
      },
      prompt: "Build a split-pane Scrollytelling module with a sticky visual chart stage and scrollable narrative steps monitored by IntersectionObserver so the pinned graphic transitions smoothly per active beat."
    },
    {
      id: "infinite-scroll",
      num: 52,
      category: "scrolling",
      term: "Infinite Scroll",
      tagline: "Continuous loading",
      summaryVi: "Tự động nạp thêm dữ liệu mới ngay khi người dùng cuộn gần chạm đáy danh sách mà không cần bấm chuyển trang 1, 2, 3.",
      whenToUse: "Bảng tin mạng xã hội, thư viện cảm hứng hình ảnh (Pinterest, Dribbble), nhật ký log liên tục.",
      avoid: "Trang thương mại điện tử có Footer quan trọng (khách không bao giờ cuộn tới Footer được!) hoặc bảng cần chia sẻ link trang cụ thể.",
      demoHint: "Cuộn chạm đáy danh sách để tự động tải thêm 4 mục mới",
      designer: {
        figma: "Hiển thị 2–3 dòng Skeleton Shimmer ở đáy trong lúc đang tải và luôn có thông báo rõ ràng khi đã hết dữ liệu ('Đã hiển thị tất cả').",
        tokens: ["sentinel element", "IntersectionObserver", "loading skeleton + end state"],
        tip: "Nên cung cấp thêm nút 'Tải thêm' (Load More) ở cuối trang thay vì tự cuộn vô tận nếu trang web có Footer chứa thông tin hỗ trợ."
      },
      dev: {
        stack: "IntersectionObserver trên phần tử sentinel cuối danh sách",
        perf: "Chặn gọi trùng lặp bằng cờ isLoading và giới hạn tổng số DOM nodes (hoặc kết hợp Virtualization) khi danh sách vượt 500 mục.",
        code: `const io = new IntersectionObserver((entries) => {\n  if (entries[0].isIntersecting && !loading) loadNextBatch();\n}, { root: listBox, rootMargin: '80px' });\nio.observe(sentinel);`
      },
      prompt: "Implement Infinite Scroll using a bottom sentinel element observed by IntersectionObserver (with isLoading guard, skeleton loading state, and clear end-of-feed message)."
    },
    {
      id: "kinetic-typography",
      num: 53,
      category: "typography",
      term: "Kinetic Typography",
      tagline: "Moving text",
      summaryVi: "Biến chính con chữ thành nhân vật chuyển động: các từ/chữ cái co giãn, lượn sóng, xoay nhịp nhàng theo tiết tấu để truyền tải cảm xúc mạnh mẽ.",
      whenToUse: "Intro video/showreel thương hiệu, màn hình Hero sáng tạo, poster sự kiện âm nhạc hoặc thông điệp nhấn mạnh.",
      avoid: "Đoạn văn bản thông tin dài hoặc giao diện làm việc cần độ tĩnh và tập trung cao.",
      demoHint: "Bấm Pause/Play để điều khiển nhịp chuyển động từng chữ cái",
      designer: {
        figma: "Dùng font Display đậm (700–900), tách từng từ hoặc từng ký tự để tạo độ trễ nhịp sóng 45ms; luôn kèm nút Pause.",
        tokens: ["display font 700+", "per-char stagger wave", "WCAG Pause control"],
        tip: "Giữ ngữ nghĩa cho trình đọc màn hình bằng cách đặt aria-label đầy đủ lên thẻ cha và aria-hidden='true' cho các span chữ cái tách rời."
      },
      dev: {
        stack: "Split span characters + CSS @keyframes wave + Pause/Play button",
        perf: "Không tạo hiệu ứng chạy quá 5 giây mà thiếu nút Pause (tuân thủ WCAG 2.2.2 Pause, Stop, Hide).",
        code: `.kinetic-char {\n  display: inline-block;\n  animation: waveChar 1.6s ease-in-out infinite;\n  animation-delay: calc(var(--i) * 70ms);\n}`
      },
      prompt: "Create an accessible Kinetic Typography headline where each character animates in a smooth harmonic wave (transform translateY) with aria-label preserved on the heading and a visible Pause/Play toggle."
    },
    {
      id: "typewriter-effect",
      num: 54,
      category: "typography",
      term: "Typewriter Effect",
      tagline: "Character-by-character text",
      summaryVi: "Chữ xuất hiện và xóa từng ký tự một kèm con trỏ nhấp nháy như đang gõ trực tiếp trên máy đánh chữ hoặc giao diện dòng lệnh AI.",
      whenToUse: "Ô câu trả lời AI đang stream, Hero phụ đề liệt kê các vai trò ('For Designers / Programmers / Creators'), terminal demo.",
      avoid: "Dùng cho đoạn văn bản dài 50+ từ bắt người dùng phải ngồi chờ đọc từng chữ quá lâu.",
      demoHint: "Xem vòng lặp gõ 3 cụm từ & bấm Replay / Pause",
      designer: {
        figma: "Đặt chiều cao tối thiểu (min-height) cố định cho khung chứa dòng chữ đang gõ để khi xuống dòng không làm giật nhảy toàn bộ bố cục bên dưới.",
        tokens: ["font-family: monospace / display", "fixed min-height", "blinking caret"],
        tip: "Tốc độ gõ nên nhanh hơn tốc độ xóa (gõ ~55ms/ký tự, xóa ~30ms/ký tự, dừng đọc ~1.4s ở cuối câu)."
      },
      dev: {
        stack: "JS character stepper (setTimeout) · CSS steps() for single line",
        perf: "Dùng aria-live='off' trên chữ đang gõ liên tục và đặt text tĩnh đầy đủ trong aria-label hoặc tắt vòng lặp khi prefers-reduced-motion: reduce.",
        code: `// Type fast (55ms), pause at full word (1300ms), delete faster (28ms)\nel.textContent = currentWord.slice(0, charIndex);`
      },
      prompt: "Build a Typewriter Effect hero headline cycling through 3 phrases with realistic typing (55ms) and faster deletion (28ms), blinking caret, fixed min-height to prevent CLS, and Pause/Replay controls."
    },
    {
      id: "text-scramble",
      num: 55,
      category: "typography",
      term: "Text Scramble",
      tagline: "Randomized letters",
      summaryVi: "Chuỗi ký tự ngẫu nhiên (!@#$%^&*A-Z) xoay đảo liên tục rồi lần lượt khóa đúng vào từng chữ cái mục tiêu, tạo cảm giác giải mã công nghệ cao.",
      whenToUse: "Menu điều hướng phong cách sci-fi/cyber, tiêu đề công cụ bảo mật/developer, hiệu ứng hover lên link chuyên mục.",
      avoid: "Hover nhiều lần gây nhảy độ rộng chữ (hãy dùng font Monospace hoặc đặt min-width cố định cho nhãn).",
      demoHint: "Hover vào chữ hoặc bấm Scramble Now để giải mã lại cụm từ",
      designer: {
        figma: "Ưu tiên Font Monospace (JetBrains Mono / Space Mono) để chiều rộng từng ký tự bằng nhau tuyệt đối, không làm rung nút bấm.",
        tokens: ["font-family: monospace", "duration: 450ms", "cipher glyph set"],
        tip: "Thời gian giải mã lý tưởng chỉ từ 350–550ms để tạo cảm giác sắc bén, không làm người dùng phải đoán chữ quá lâu."
      },
      dev: {
        stack: "rAF character matrix resolver + tabular/monospace font",
        perf: "Dọn timer/rAF cũ ngay khi người dùng hover lại lần nữa để tránh hai vòng giải mã chạy đè lên nhau.",
        code: `const out = target.split('').map((ch, idx) =>\n  idx < revealed ? ch : CHARS[Math.floor(Math.random() * CHARS.length)]\n).join('');`
      },
      prompt: "Implement a Text Scramble decoder effect on hover and click using a monospace font, resolving random cipher characters sequentially into the target phrase over 450ms without layout jitter."
    },
    {
      id: "gradient-text",
      num: 56,
      category: "typography",
      term: "Gradient Text",
      tagline: "Colored gradients",
      summaryVi: "Đổ dải màu chuyển sắc trực tiếp vào nét chữ thông qua background-clip: text, biến tiêu đề chính thành điểm nhấn thị giác rực rỡ không cần ảnh PNG.",
      whenToUse: "Cụm từ khóa đắt giá nhất trong H1 Hero (chỉ nên tô gradient 2–4 từ khóa nổi bật thay vì cả đoạn văn).",
      avoid: "Áp dụng lên chữ nhỏ dưới 16px hoặc chọn dải màu có điểm giữa bị tối sẫm trên nền tối làm tụt độ tương phản.",
      demoHint: "Chọn 1 trong 3 bảng màu Gradient & bật/tắt luồng màu chạy",
      designer: {
        figma: "Fill Text bằng Linear Gradient 110°–135°, thường đặt một điểm sáng ở giữa để tạo cảm giác chữ bắt sáng.",
        tokens: ["background-clip: text", "color: transparent", "contrast check all stops"],
        tip: "Giữ màu chữ gốc (fallback color) rõ ràng và đặt background-clip: text lên đúng span chứa chữ."
      },
      dev: {
        stack: "CSS background-clip: text + -webkit-background-clip: text",
        perf: "Khi animate chuyển sắc, dùng background-size: 200% auto và dịch chuyển background-position chậm rãi.",
        code: `.grad-text {\n  background: linear-gradient(120deg, #8b5cf6, #ec4899, #06b6d4);\n  background-size: 200% auto;\n  -webkit-background-clip: text;\n  background-clip: text;\n  color: transparent;\n}`
      },
      prompt: "Style high-impact Gradient Text headlines using background-clip: text and color: transparent with curated multi-stop palettes, checking WCAG contrast across every color stop."
    },
    {
      id: "text-reveal",
      num: 57,
      category: "typography",
      term: "Text Reveal",
      tagline: "Masked appearance",
      summaryVi: "Mỗi dòng chữ được đặt trong một khung mặt nạ (overflow: hidden) và trồi mượt từ dưới mép cắt lên vị trí chuẩn, tạo phong thái biên tập tạp chí cao cấp.",
      whenToUse: "Tiêu đề mở màn trang Editorial, Portfolio kiến trúc/thời trang, slide giới thiệu chương.",
      avoid: "Độ cao dòng (line-height) quá chật khiến phần chân chữ (g, y, p, q) bị mặt nạ cắt cụt.",
      demoHint: "Bấm Replay Mask Reveal để xem 3 dòng trồi lên qua đường cắt ẩn",
      designer: {
        figma: "Bọc từng dòng trong Frame bật Clip Content, di chuyển chữ từ Y: +110% lên Y: 0% với delay giữa các dòng 70ms.",
        tokens: ["overflow: hidden wrapper", "translateY(105% -> 0)", "line-height >= 1.18"],
        tip: "Thêm padding-bottom: 0.1em cho khung mặt nạ để dấu tiếng Việt và nét đuôi chữ p/g/y không bao giờ bị cắt mất."
      },
      dev: {
        stack: "CSS overflow: hidden line mask + transform: translateY() stagger",
        perf: "Hỗ trợ tuyệt đối trên compositor GPU; kết hợp cubic-bezier(0.16, 1, 0.3, 1) cho cú phanh cuối siêu mượt.",
        code: `.reveal-line { overflow: hidden; padding-bottom: 0.08em; }\n.reveal-line > span {\n  display: block;\n  animation: lineUp 0.55s cubic-bezier(0.16, 1, 0.3, 1) both;\n}`
      },
      prompt: "Animate editorial display headlines with a masked Text Reveal: wrap each line in an overflow: hidden mask (with 0.1em bottom padding for descenders) and slide spans from translateY(105%) to 0 with 75ms stagger."
    },
    {
      id: "text-marquee",
      num: 58,
      category: "typography",
      term: "Text Marquee",
      tagline: "Looping text",
      summaryVi: "Dải chữ hoặc logo chạy vòng lặp vô tận theo chiều ngang không có điểm khựng, tạo nhịp năng lượng liên tục cho dải phân cách hoặc danh sách đối tác.",
      whenToUse: "Dải logo khách hàng tin dùng, ticker tin tức, dải slogan chạy ngang trang sự kiện.",
      avoid: "Chữ chạy quá nhanh khó đọc, thiếu nút Pause/Play (vi phạm WCAG 2.2.2) hoặc chạy trên thông báo lỗi quan trọng.",
      demoHint: "Hover để làm chậm hoặc bấm nút Pause/Play để dừng băng chuyền chữ",
      designer: {
        figma: "Nhân đôi nội dung thành 2 bản giống hệt nhau nối tiếp (A + A) và dịch chuyển từ 0% đến -50% để vòng lặp nối khít 100%.",
        tokens: ["duplicated track (0% -> -50%)", "mask-image edge fade", "Pause/Play button"],
        tip: "Phủ mask-image gradient mờ ở 2 cạnh trái-phải để chữ tan vào không gian thay vì bị cắt đột ngột ở viền khung."
      },
      dev: {
        stack: "CSS @keyframes translateX(-50%) + aria-hidden duplicate + Pause button",
        perf: "Gắn aria-hidden='true' cho bản sao thứ 2 để Screen Reader không đọc lặp lại câu chữ hai lần; không đặt aria-pressed lên nút đổi nhãn Pause/Play.",
        code: `.marquee-track { display: flex; width: max-content; animation: scrollX 14s linear infinite; }\n@keyframes scrollX { to { transform: translateX(-50%); } }`
      },
      prompt: "Build an infinite Text Marquee ticker by duplicating the track (second copy aria-hidden='true') and translating -50% smoothly with CSS linear animation, edge mask fade, and a visible WCAG-compliant Pause/Play button."
    },
    {
      id: "count-up-animation",
      num: 59,
      category: "typography",
      term: "Count-up Animation",
      tagline: "Animated numbers",
      summaryVi: "Con số thống kê tăng tốc nhanh từ 0 rồi chậm dần và dừng chính xác tại giá trị đích khi xuất hiện trong tầm mắt, làm nổi bật thành tựu định lượng.",
      whenToUse: "Số liệu trang chủ ('10,000+ Teams', '99.9% Uptime'), thẻ doanh thu Dashboard, đồng hồ đếm kết quả.",
      avoid: "Quên dùng tabular-nums (khiến cả dòng số rung giật trái-phải liên tục khi chữ số đổi từ 1 sang 8).",
      demoHint: "Bấm Replay Numbers để xem 3 chỉ số đếm lên mượt với tabular-nums",
      designer: {
        figma: "BẮT BUỘC bật tính năng OpenType Tabular Numbers để mọi chữ số 0–9 chiếm bề ngang bằng nhau tuyệt đối.",
        tokens: ["font-variant-numeric: tabular-nums", "ease-out cubic", "duration: 1.1s"],
        tip: "Đừng bắt đầu từ 0 nếu con số là 99.98%; hãy đếm từ 92.00% -> 99.98% để tiết kiệm thời gian mà vẫn có cảm giác chuyển động."
      },
      dev: {
        stack: "requestAnimationFrame + easeOutCubic + CSS tabular-nums",
        perf: "Đặt giá trị cuối cùng ngay lập tức nếu prefers-reduced-motion: reduce.",
        code: `// CSS: .kpi-num { font-variant-numeric: tabular-nums; }\nconst eased = 1 - Math.pow(1 - progress, 3);\nel.textContent = Math.round(target * eased).toLocaleString();`
      },
      prompt: "Animate KPI metrics with a Count-up Animation using requestAnimationFrame ease-out cubic interpolation, CSS font-variant-numeric: tabular-nums to eliminate horizontal jitter, and instant final values for reduced-motion."
    },
    {
      id: "variable-font-animation",
      num: 60,
      category: "typography",
      term: "Variable Font Animation",
      tagline: "Changing font properties",
      summaryVi: "Biến đổi mượt mà độ dày nét (wght 100–900), độ rộng (wdth) hoặc độ nghiêng (slnt) trên cùng 1 file font duy nhất, tạo biểu cảm chữ sống động theo hover hoặc sóng.",
      whenToUse: "Tiêu đề tương tác sáng tạo, nhấn mạnh từ khóa khi hover, giao diện biến thiên độ đậm theo trạng thái.",
      avoid: "Animate font-weight liên tục trên đoạn văn dài (sẽ tính toán lại layout chiều rộng dòng trên mỗi frame gây lag).",
      demoHint: "Kéo thanh Weight / Letter Spacing hoặc bật Wave Animation",
      designer: {
        figma: "Dùng Variable Font hỗ trợ trục wght liên tục (như Inter, Roboto Flex, Bricolage Grotesque) và đặt text-align: center để chữ nở cân xứng.",
        tokens: ["font-variation-settings: 'wght'", "range: 200..900", "center-aligned"],
        tip: "Dùng text-align: center hoặc cố định chiều rộng hộp chữ khi biến đổi Weight để các phần tử bên cạnh không bị đẩy xê dịch."
      },
      dev: {
        stack: "CSS font-variation-settings / font-weight transition",
        perf: "Dùng transition: font-weight 0.25s ease khi hover trên chữ ngắn sẽ cho cảm giác mượt mà không cần nhiều file font nặng.",
        code: `.var-title {\n  font-variation-settings: "wght" var(--wght, 500);\n  font-weight: var(--wght, 500);\n  transition: font-weight 0.25s ease, letter-spacing 0.25s ease;\n}`
      },
      prompt: "Create an interactive Variable Font Animation headline allowing smooth interpolation across weight (200-900) and letter-spacing axes, plus a wave toggle and reduced-motion pause guard."
    },
    {
      id: "text-stroke",
      num: 61,
      category: "typography",
      term: "Text Stroke",
      tagline: "Outlined text",
      summaryVi: "Chữ rỗng ruột chỉ giữ lại đường viền nét mảnh (outline), thường chuyển thành chữ đặc màu khi hover hoặc đặt đè lên ảnh để giữ độ thoáng.",
      whenToUse: "Số thứ tự chương lớn (01, 02), danh mục menu khổ lớn (kiểu Portfolio), chữ nền trang trí (watermark) cỡ lớn.",
      avoid: "Chữ cỡ nhỏ (< 24px) hoặc nét chữ quá mảnh vì viền stroke sẽ làm bít lòng chữ và cực kỳ khó đọc.",
      demoHint: "Hover hoặc bấm vào chữ để chuyển từ Viền Rỗng sang Đặc Màu",
      designer: {
        figma: "Đặt Fill = 0%, Stroke 1.5px–2px; kích thước chữ tối thiểu >= 40px, ưu tiên font sans-serif geometric nét dày.",
        tokens: ["-webkit-text-stroke: 2px", "color: transparent", "fill on :hover"],
        tip: "Đặt chữ lớn 64px+ viền mờ 15% làm nền chìm phía sau thẻ nổi sẽ tạo tầng không gian tạp chí rất bắt mắt."
      },
      dev: {
        stack: "CSS -webkit-text-stroke + color: transparent",
        perf: "Chuẩn rộng rãi trên mọi trình duyệt hiện đại; chuyển color từ transparent sang màu nhấn khi :hover.",
        code: `.stroke-heading {\n  color: transparent;\n  -webkit-text-stroke: 2px currentColor;\n  transition: color 0.25s ease;\n}\n.stroke-heading:hover { color: var(--accent); }`
      },
      prompt: "Design oversized editorial Text Stroke typography using color: transparent and -webkit-text-stroke: 2px, smoothly filling with the brand accent color on hover or active focus."
    },
    {
      id: "glitch-effect",
      num: 62,
      category: "typography",
      term: "Glitch Effect",
      tagline: "Digital distortion",
      summaryVi: "Hiệu ứng nhiễu tín hiệu kỹ thuật số: cắt lát ngang chữ bằng clip-path và dịch lệch các bản sao màu Cyan/Magenta trong tích tắc.",
      whenToUse: "Sự kiện game/eSports, chủ đề an ninh mạng, Easter egg hoặc chuyển cảnh hover cá tính mạnh.",
      avoid: "Chạy nhấp nháy liên tục không ngừng (> 3 lần/giây vi phạm WCAG 2.3.1 và làm người đọc cực kỳ mệt mỏi).",
      demoHint: "Hover hoặc bấm Trigger Glitch để kích hoạt 1 nhịp nhiễu an toàn",
      designer: {
        figma: "Tạo 2 lớp chữ ::before (Cyan) và ::after (Magenta) đè khít lên chữ gốc, cắt lát ngang bằng slice và dịch ±3px trong 250ms khi kích hoạt.",
        tokens: ["clip-path: inset()", "2 pseudo-elements", "trigger-only (<=3Hz)"],
        tip: "Chỉ kích hoạt Glitch trong 300ms lúc hover hoặc vừa vào trang, rồi trả chữ về trạng thái sắc nét hoàn toàn."
      },
      dev: {
        stack: "CSS ::before / ::after + clip-path: inset() + translateX",
        perf: "Dùng data-text attribute để ::before và ::after lấy content: attr(data-text) mà không làm nhân đôi chữ trong DOM cho Screen Reader.",
        code: `.glitch::before {\n  content: attr(data-text);\n  clip-path: inset(20% 0 55% 0);\n  transform: translateX(-3px);\n  color: #06b6d4;\n}`
      },
      prompt: "Implement a trigger-based Glitch Effect on display text using ::before/::after content: attr(data-text), clip-path horizontal slices, and Cyan/Magenta offsets that run only briefly on click/hover (WCAG 2.3.1 safe)."
    }
  );
})();
