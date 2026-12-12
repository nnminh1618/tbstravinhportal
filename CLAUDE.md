# TBS Trà Vinh Portal – quy ước dự án

## UI: HeroUI v3
- **Mọi giao diện dựng từ HeroUI** (`@heroui/react` + `@heroui/styles`, bản 3 mới nhất) trên **Tailwind CSS v4** (`@tailwindcss/vite`). Không cài thêm bộ UI khác (Mantine, shadcn...).
- Dùng component HeroUI có sẵn (`Card`, `Button`, `Link`, `Typography`, `EmptyState`, `Chip`, `Tooltip`...) với API compound (`Card.Header`, `Card.Title`...). Phần còn lại dùng class Tailwind; CSS riêng chỉ đặt trong `src/styles.css`.
- Điều hướng: `RouterProvider` của HeroUI nối với react-router (`App.tsx`) để `Link` có `href` chuyển trang không tải lại. Link cần trông như nút: `Link` + `buttonVariants()` (từ `@heroui/styles`); tiêu đề cần thẻ khác kiểu chữ: thẻ HTML + `typographyVariants()`.
- Icon: `@gravity-ui/icons` (bộ icon HeroUI dùng).
- Tra API HeroUI từ tài liệu bản đang cài (https://heroui.com/react/llms.txt hoặc `node_modules/@heroui`), không đoán theo HeroUI v2.
- Code gọn: không để file, component, dependency thừa. Sau thay đổi lớn, review bằng EGM (`egm:egm-synthesizer`).

## Brand TBS
- Màu khai báo một chỗ trong `src/styles.css` (`@theme static`): `tbs-green` (#013D27, màu chữ logo), `tbs-green-light`, `tbs-lime` (#8CC111, lá logo), `tbs-lime-light`. Dùng qua class Tailwind (`bg-tbs-green`, `text-tbs-lime`); không hard-code mã màu trong component.
- Theme HeroUI: `--accent` = xanh TBS. Nền, viền, chữ dùng token trung tính của HeroUI (`bg-background`, `bg-surface`, `text-muted`, `border-separator`); xanh TBS là màu nhấn.
- Logo: **logo đầy đủ** (`logo-tbs.webp`) + hai dòng "TBS TRÀ VINH" / "CỔNG THÔNG TIN NỘI BỘ" (`BrandLockup`). Biểu tượng không chữ chỉ cho favicon/icon web.
- Font: Inter (`@fontsource-variable/inter`). Nội dung giao diện bằng tiếng Việt.

## Bố cục
- **Máy tính (≥ md): sidebar** cố định bên trái (`Sidebar`). **Điện thoại: header logo + bottom bar** (`BottomNav`, viên nền trượt theo mục chọn). Tôn trọng safe-area.
- Cổng thông tin nội bộ: trang chủ có hero xanh TBS (ngày giờ, lời chào, robot 3D), thông báo là khối chính, ứng dụng là danh sách bên cạnh. Không đặt nút kiểu "Mở ứng dụng" ở hero.
- Trang con: `PageHeader` (ô icon + tiêu đề), không breadcrumb.
- Chuyển động có mục đích, tôn trọng `prefers-reduced-motion` (`motion-reduce:`): khối hiện dần (`Reveal`), thẻ app nhấc lên khi rê chuột, viên chọn trượt ở bottom bar. Không rải hiệu ứng trang trí (lưới chấm, bóng màu, bóng loáng).
- Bỏ câu mô tả thừa hoặc hiển nhiên (vd "mở trong tab mới", "2 ứng dụng", câu chào mừng, phụ đề lặp lại tiêu đề).

## 3D
- `three.js` trong `src/three/` (lazy-load qua `Scene3D`, bỏ qua khi không có WebGL, tôn trọng `prefers-reduced-motion`, dừng khi khuất màn hình, giải phóng GPU khi rời trang). Màu thương hiệu đọc từ biến CSS (`brandColor`). Trang chủ: `WavingRobot` (robot vẫy tay chào); 404: `SadCat` (mèo cam tiếc nuối).

## Ứng dụng
- Danh sách app ở `src/data/apps.ts`. Bấm vào app luôn mở **link gốc** trong tab mới (không nhúng iframe).

## Build & deploy
- `npm run dev`, `npm run build` (kết quả ở `dist/`).
- Nhánh chính: `main`.
- Deploy: Vercel CLI – `vercel --prod` (lần đầu `vercel login` rồi `vercel` để liên kết project). Domain: https://portal.tbstravinh.io.vn (Cloudflare CNAME `portal` → Vercel, chế độ DNS only).
- `BrowserRouter` (URL sạch: `/apps`, `/notifications`, `/utilities`); `vercel.json` rewrite mọi đường dẫn về `index.html`. Hosting khác cũng phải cấu hình rewrite tương tự.
