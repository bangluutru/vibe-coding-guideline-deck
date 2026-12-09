(function () {
  window.VibeDeck = window.VibeDeck || {};
  window.VibeDeck.TERMS = window.VibeDeck.TERMS || [];

  window.VibeDeck.CATEGORIES = [
    {
      id: "visual-styles",
      num: "01",
      icon: "assets/icons/ch-01.png",
      title: "Visual Styles",
      viTitle: "Phong cách Thị giác & Bề mặt",
      accent: "#8b5cf6",
      count: 10,
      slideRange: "Slides 03–13",
      summaryVi: "Nhóm từ khóa định hình 'linh hồn thẩm mỹ' tổng thể: cấu trúc thẻ Bento, vật liệu kính mờ, đất sét, khối nổi, hay bề mặt nhiễu phim và chấm halftone.",
      designerFocus: "Chọn tối đa 1 phong cách chủ đạo (Hero Aesthetic) + 1 chất liệu phụ (như Film Grain 5%) để giữ nhận diện nhất quán, tránh pha trộn Glassmorphism với Neobrutalism.",
      devFocus: "Ưu tiên CSS Grid, box-shadow đa tầng, gradient thuần CSS và SVG filters (feTurbulence/feColorMatrix) thay vì ảnh bitmap nặng."
    },
    {
      id: "lighting-texture",
      num: "02",
      icon: "assets/icons/ch-02.png",
      title: "Lighting & Texture",
      viTitle: "Ánh sáng, Độ sâu & Chất liệu",
      accent: "#06b6d4",
      count: 10,
      slideRange: "Slides 14–24",
      summaryVi: "Kiểm soát nguồn sáng giả lập, phản xạ bề mặt và chiều sâu lớp (Z-depth): từ bóng đổ đa tầng tự nhiên đến viền gradient phát sáng và khúc xạ Liquid Glass.",
      designerFocus: "Thiết lập 1 hướng sáng thống nhất (thường từ trên-trái 135°). Dùng màu nền tối hoặc trung tính để hiệu ứng Glow và Specular nổi bật mà không gắt.",
      devFocus: "Tận dụng CSS custom properties (--x, --y), @property cho conic-gradient, và giới hạn số lượng backdrop-filter đồng thời trên GPU."
    },
    {
      id: "animation",
      num: "03",
      icon: "assets/icons/ch-03.png",
      title: "Animation",
      viTitle: "Chuyển động & Vật lý UI",
      accent: "#f59e0b",
      count: 12,
      slideRange: "Slides 25–37",
      summaryVi: "Ngôn ngữ chuyển động có chủ đích: nhịp Stagger, đàn hồi Spring, kỹ thuật FLIP/Shared Element nối mạch ngữ cảnh, và các đòn nhấn Hitstop/Impact Frame.",
      designerFocus: "Chuyển động phải phục vụ định hướng thị giác (Spatial Continuity) hoặc phản hồi lực (Tactile Feedback), không trang trí thừa làm chậm thao tác lặp.",
      devFocus: "Chỉ animate compositor properties (transform, opacity, clip-path); luôn bọc trong @media (prefers-reduced-motion) và dọn sạch view-transition-name."
    },
    {
      id: "mouse-interactions",
      num: "04",
      icon: "assets/icons/ch-04.png",
      title: "Mouse Interactions",
      viTitle: "Tương tác Con trỏ & Vi phản hồi",
      accent: "#ec4899",
      count: 10,
      slideRange: "Slides 38–48",
      summaryVi: "Biến chuyển động chuột thành trải nghiệm xúc giác số: nút hút nam châm, nghiêng 3D theo góc nhìn, gợn sóng khi bấm, kính lúp và ánh sáng đuổi theo con trỏ.",
      designerFocus: "Luôn thiết kế kèm trạng thái :focus-visible và :active rõ ràng cho người dùng bàn phím & cảm ứng (vì mobile không có hover).",
      devFocus: "Dùng Pointer Events + requestAnimationFrame lerp (nội suy mượt), tránh đọc getBoundingClientRect() liên tục trong mỗi mousemove frame."
    },
    {
      id: "scrolling",
      num: "05",
      icon: "assets/icons/ch-05.png",
      title: "Scrolling",
      viTitle: "Nhịp cuộn & Kể chuyện theo Cuộn",
      accent: "#10b981",
      count: 10,
      slideRange: "Slides 49–59",
      summaryVi: "Biến thanh cuộn thành trục thời gian tương tác: Parallax đa tầng, Scroll Snap tự căn lề, Sticky ghim nội dung, Scrollytelling và Scroll-driven CSS thuần.",
      designerFocus: "Không bao giờ chiếm quyền cuộn tự nhiên (tránh scroll-jacking cứng). Đảm bảo mỗi bước cuộn đều có điểm neo trực quan rõ ràng.",
      devFocus: "Ưu tiên CSS animation-timeline: scroll() / view() và IntersectionObserver; tránh gắn logic nặng vào window scroll event đồng bộ."
    },
    {
      id: "typography",
      num: "06",
      icon: "assets/icons/ch-06.png",
      title: "Typography",
      viTitle: "Kiểu chữ Động & Hiệu ứng Chữ",
      accent: "#6366f1",
      count: 10,
      slideRange: "Slides 60–70",
      summaryVi: "Khi chữ viết không chỉ để đọc mà còn dẫn dắt nhịp điệu: chữ chạy marquee, giải mã text scramble, biến thiên trục variable font, nét viền stroke và số đếm count-up.",
      designerFocus: "Giữ độ tương phản WCAG >= 4.5:1 cho body text; chỉ dùng Glitch, Stroke hoặc Gradient mạnh cho Display Heading (từ 28px trở lên).",
      devFocus: "Chữ chạy liên tục (Marquee) bắt buộc có nút Pause/Play (WCAG 2.2.2) và số đếm Count-up dùng font-variant-numeric: tabular-nums để chống rung layout."
    },
    {
      id: "layout",
      num: "07",
      icon: "assets/icons/ch-07.png",
      title: "Layout",
      viTitle: "Kiến trúc Bố cục & Khung chứa",
      accent: "#3b82f6",
      count: 10,
      slideRange: "Slides 71–81",
      summaryVi: "Bộ khung tổ chức không gian hiển thị thích ứng đa thiết bị: lưới Masonry, chia đôi màn hình, bất đối xứng chủ đích, Bottom Sheet, Drawer và Lightbox.",
      designerFocus: "Thiết kế Mobile-first cho các thành phần overlay (Bottom Sheet cho ngón tay cái trên mobile, Modal/Drawer cho desktop).",
      devFocus: "Dùng CSS Grid auto-fit/minmax(), native <dialog> + Popover API cho Top Layer, và overscroll-behavior: contain để khóa cuộn nền."
    },
    {
      id: "ux-patterns",
      num: "08",
      icon: "assets/icons/ch-08.png",
      title: "UX Patterns",
      viTitle: "Mẫu Tương tác & Tâm lý học Trải nghiệm",
      accent: "#f97316",
      count: 13,
      slideRange: "Slides 82–95",
      summaryVi: "Những 'bí mật' giúp sản phẩm chạy mượt và thông minh như ứng dụng native: Command Palette, Debounce, Undo thay vì confirm dialog, Optimistic UI và Coyote Time.",
      designerFocus: "Giảm ma sát nhận thức: thay modal hỏi 'Bạn có chắc không?' bằng hành động tức thì + Toast Undo; dùng Skeleton thay màn hình trắng.",
      devFocus: "Quản lý trạng thái bất đồng bộ chặt chẽ (rollback khi Optimistic UI lỗi, hủy timer debounce khi unmount, hỗ trợ phím tắt chuẩn OS)."
    }
  ];

  window.VibeDeck.CLOSING_DATA = {
    formulaParts: [
      { label: "1. Layout & Style", example: "Bento Grid + Glassmorphism" },
      { label: "2. Lighting & Texture", example: "Spotlight Effect + 1px Gradient Border" },
      { label: "3. Motion & Interaction", example: "Staggered Animation (60ms) + 3D Tilt" },
      { label: "4. UX & Constraints", example: "Optimistic UI + prefers-reduced-motion" }
    ],
    beforeAfter: [
      {
        before: "❌ \"Làm trang dashboard này đẹp hơn, hiện đại hơn giúp tôi\"",
        after: "✅ \"Design a SaaS analytics dashboard using a 3-column Bento Grid with subtle Glassmorphism cards (backdrop-filter: blur(16px)), layered ambient shadows, and a 50ms Staggered Animation on mount.\""
      },
      {
        before: "❌ \"Thêm hiệu ứng cuộn và nút bấm cho xịn\"",
        after: "✅ \"Add a CSS Scroll Progress bar at the top using animation-timeline: scroll(), Sticky Navigation that shrinks on scroll, and a Magnetic Button CTA with spring overshoot on hover.\""
      },
      {
        before: "❌ \"Sửa trải nghiệm xóa dữ liệu cho đỡ khó chịu\"",
        after: "✅ \"Implement Optimistic UI with an Undo Pattern toast (5s timeout) instead of a blocking confirmation modal, plus Skeleton shimmer for Perceived Latency.\""
      }
    ],
    checklist: [
      "Chốt 1 Phong cách chủ đạo (Ch.1) + 1 Hệ ánh sáng (Ch.2) trước khi vẽ hoặc code.",
      "Mọi hiệu ứng Motion (Ch.3–6) đều có ngưỡng thời gian (ms), easing curve và phương án prefers-reduced-motion.",
      "Overlay (Bottom Sheet, Drawer, Lightbox, Command Palette) dùng native <dialog> / Top Layer và hỗ trợ phím Esc.",
      "Tương tác chuột (Ch.4) luôn có fallback rõ ràng cho Keyboard (:focus-visible) và Touch."
    ],
    designManifesto: "Toàn bộ website này áp dụng nguyên tắc Style #20 (Liquid Glass): nền quang học khúc xạ ánh sáng, viền Specular 2 trục (trên-trái sáng sắc, dưới-phải nhuốm sắc chương), thanh capsule nổi lơ lửng và lớp sáng phản chiếu bám con trỏ không cản trở khả năng đọc hay điều hướng bàn phím."
  };
})();
