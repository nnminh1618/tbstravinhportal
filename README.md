# TBS Trà Vinh Portal

Cổng thông tin nội bộ TBS Trà Vinh – React + Vite + **HeroUI v3** (Tailwind CSS v4) + three.js, tối ưu cho điện thoại.

Bản chạy thật: https://portal.tbstravinh.io.vn

## Chạy thử

Tạo file `.env.development.local` (không đưa lên git) để có tài khoản quản trị trên máy:

```
ADMIN_USERNAME=...
ADMIN_PASSWORD=...
```

```bash
npm install
npm run dev
```

- Cổng thông tin: http://localhost:5173
- Quản trị: http://localhost:5173/admin

Không cần cài database: bản dev dùng PGlite, dữ liệu nằm trong `.data/` (xóa thư mục này để làm lại từ đầu).

## Kiểm tra và build

```bash
npm test
npm run build
```

## Cấu trúc

| Đường dẫn | Nội dung |
| --- | --- |
| `src/` | Cổng thông tin: `pages/`, `components/`, `layout/`, `three/` (cảnh 3D), `styles.css` (màu TBS, theme HeroUI) |
| `src/admin/` | Trang quản trị, tách riêng khỏi cổng thông tin |
| `src/data/` | Menu, lời chào, hình icon app, dữ liệu cổng thông tin (`portal.tsx`) |
| `shared/model.ts` | Kiểu dữ liệu, cấp, đối tượng được xem, danh sách icon và màu |
| `server/` | API: `app.ts` (đường dẫn, quyền xem), `auth.ts` (đăng nhập), `schema.ts` (bảng dữ liệu), `input.ts` (kiểm tra dữ liệu nhập) |
| `api/index.ts` | Điểm vào của Vercel Function |

## Nội dung

App, tài liệu, danh mục, tin tức, thông báo, người dùng và nhóm đều quản lý trong trang quản trị. Mỗi app, tài liệu hoặc bài viết chọn được ai xem: mọi người (mặc định), người đã đăng nhập, hoặc các nhóm cụ thể.

Portal chỉ lưu link, không lưu file:

| Nội dung | Link |
| --- | --- |
| Logo app, ảnh trong bài | Ảnh trong kho GitHub công khai. Dán link file trên GitHub, form tự đổi sang jsDelivr. Khi thay ảnh nên đặt tên file mới vì jsDelivr giữ bản cũ một thời gian |
| Video | YouTube hoặc Google Drive (xem ngay trong bài), link khác thì mở tab mới |
| Tài liệu | Google Docs, Sheets, Slides, Forms, Drive. Portal chỉ ẩn/hiện link; ai mở được file là do cài đặt chia sẻ trong Google |

## Deploy

Deploy lên **Vercel** bằng Vercel CLI. Lần đầu cần:

1. Tạo database Postgres (Neon trong Vercel Marketplace, vùng Singapore) và gắn vào project để có `DATABASE_URL`.
2. Thêm `ADMIN_USERNAME`, `ADMIN_PASSWORD` cho môi trường Production.
3. Sau lần đăng nhập đầu tiên, đổi mật khẩu trong trang quản trị rồi xóa `ADMIN_PASSWORD` trên Vercel.

```bash
vercel --prod
```
