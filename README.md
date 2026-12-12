# TBS Trà Vinh Portal

Cổng thông tin nội bộ TBS Trà Vinh – React + Vite + **HeroUI v3** (Tailwind CSS v4) + three.js, tối ưu cho điện thoại.

Bản chạy thật: https://portal.tbstravinh.io.vn

## Chạy thử

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

Kết quả nằm trong `dist/` – là web tĩnh. Dùng `BrowserRouter` (URL sạch như `/apps`), nên máy chủ phải rewrite mọi đường dẫn không phải file về `index.html` (Vercel: đã có `vercel.json`).

## Cấu trúc

| Đường dẫn | Nội dung |
| --- | --- |
| `src/data/apps.ts` | **Danh sách ứng dụng** – thêm app mới ở đây |
| `src/data/nav.ts` | Menu điều hướng |
| `src/data/greetings.ts` | Lời chào theo buổi + câu chúc (5 câu mỗi buổi, đổi theo ngày) |
| `src/styles.css` | Tailwind + HeroUI, màu TBS (`tbs-green`, `tbs-green-bright`, `tbs-lime`, `tbs-lime-light`), theme HeroUI |
| `src/layout/` | `AppShell` (sidebar máy tính, bottom bar điện thoại), `MainNav` (HeroUI Tabs) |
| `src/components/` | `Brand`, `Hero`, `useNow`, `PageTitle`, `AppGrid` (lưới icon app), `Notice`/`NoNotices` (EmptyState) |
| `src/three/` | Cảnh 3D (three.js, tải lười): robot vẫy tay, mèo cam 404 |
| `src/pages/` | Trang chủ, Thông báo, Apps, Tiện ích, 404 |

## Thêm ứng dụng

Thêm một mục vào `APPS` trong `src/data/apps.ts`. Bấm vào ứng dụng sẽ mở link gốc trong tab mới.

## Deploy

Deploy lên **Vercel** bằng Vercel CLI (Framework: Vite, Output: `dist`):

```bash
npm i -g vercel
vercel login
vercel --prod
```
