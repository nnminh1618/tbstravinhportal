# TBS Trà Vinh Portal

Cổng thông tin nội bộ TBS Trà Vinh – React + Vite + Tailwind CSS v4 + **shadcn/ui**, tối ưu cho mobile.

## Chạy thử

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

Kết quả nằm trong `dist/` – là web tĩnh, có thể đặt ở bất kỳ đâu (Vercel, IIS, Nginx, thư mục chia sẻ...). Dùng `BrowserRouter` (URL sạch như `/apps`), nên máy chủ phải rewrite mọi đường dẫn không phải file về `index.html` (Vercel: đã có `vercel.json`).

## Cấu trúc

| Đường dẫn | Nội dung |
| --- | --- |
| `src/pages/` | Trang Chủ, Thông báo, App, Tiện ích |
| `src/lib/apps.ts` | **Danh sách ứng dụng** – thêm app mới ở đây |
| `src/lib/nav.ts` | Menu điều hướng |
| `src/components/ui/` | Component shadcn/ui |
| `src/index.css` | Theme màu brand TBS (`--brand-green`, `--brand-lime`...) |

Thêm component shadcn: `npx shadcn@latest add <tên>`.

## Thêm ứng dụng

Thêm một mục vào `APPS` trong `src/lib/apps.ts`. Bấm vào ứng dụng sẽ mở link gốc trong tab mới.

## Deploy

Deploy lên **Vercel** bằng Vercel CLI (Framework: Vite, Output: `dist`):

```bash
npm i -g vercel
vercel login
vercel --prod
```
