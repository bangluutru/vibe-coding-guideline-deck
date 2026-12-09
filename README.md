# 85 Vibe Coding Terms — Designer & Programmer Guideline Deck

**Live Demo (Cloudflare Workers):** https://vibe-coding-guideline-deck.bangluutru.workers.dev

Bộ slide hướng dẫn tương tác gồm **96 slides** (**85 thuật ngữ UI/UX/Motion cốt lõi** + Cover, Index, 8 Chapter Dividers và Closing Prompt Playbook), chạy hoàn toàn offline không cần build step.

## Cách mở Slide Deck

- **Online:** Truy cập trực tiếp https://vibe-coding-guideline-deck.bangluutru.workers.dev
- **Mở trực tiếp (`file://`):** Mở file `index.html` bằng trình duyệt Chrome, Safari, Edge hoặc Firefox.
- **Hoặc chạy local server (tùy chọn):**
  ```bash
  python3 -m http.server 8785
  ```
  Sau đó truy cập `http://localhost:8785`.

## Deploy lên Cloudflare Workers (`cf` CLI)

```bash
cf deploy . --dry-run
cf deploy .
```

## Phím tắt điều hướng

| Phím | Chức năng |
| --- | --- |
| `←` / `→` hoặc `Space` | Chuyển slide trước / sau |
| `Cmd/Ctrl + K` hoặc `/` | Mở **Command Palette** tìm nhanh 85 thuật ngữ & 96 slides |
| `G` | Mở **Slide Grid Overview** xem toàn bộ 8 chương |
| `T` | Đổi giao diện **Dark Studio / Light Editorial** |
| `F` | Bật/tắt chế độ toàn màn hình (Fullscreen) |
| `Home` / `End` | Nhảy về Slide 01 (Cover) / Slide 96 (Playbook) |

## Xuất PDF

Bấm biểu tượng **Print / PDF** trên thanh công cụ trên cùng (hoặc `Cmd/Ctrl + P`). Deck tự động tạo bản in khổ ngang (`Landscape`) đầy đủ 96 slides với thông số Designer, Code Programmer và AI Prompt.
