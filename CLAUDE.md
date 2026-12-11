# TBS Trà Vinh Portal – quy ước dự án

## UI: Mantine
- **Mọi giao diện dựng từ Mantine** (`@mantine/core`, `@mantine/hooks`, bản 9). Không cài thêm Tailwind, shadcn hay bộ UI khác; không tự viết lại button, card, badge, empty state... bằng HTML thuần.
- Ưu tiên component có sẵn (`Container`, `Drawer`, `NavLink`, `Card`, `ThemeIcon`, `EmptyState`, `FloatingIndicator`, `RollingNumber`, `Spotlight`...) và style props (`p`, `c`, `fz`...). CSS riêng chỉ khi cần, viết bằng **CSS module** cạnh component (postcss-preset-mantine: `alpha()`, `$mantine-breakpoint-*`).
- Icon: `@tabler/icons-react`. Tìm nhanh: `@mantine/spotlight` (Ctrl/⌘ + K).
- Code gọn: không để file, component, dependency thừa. Sau thay đổi lớn, review bằng EGM (`egm:egm-synthesizer`).

## Brand TBS
- Màu chỉ lấy từ theme (`src/theme/theme.ts`): `tbsGreen` (bậc 9 = #013D27, màu chính) và `tbsLime` (bậc 6 = #8CC111, bậc 8 = #4B960D). Không hard-code mã màu trong component; khi cần đúng màu logo thì ghi bậc (`tbsGreen.9`, `tbsLime.6`).
- Nền, viền, chữ dùng xám trung tính của Mantine; xanh TBS là màu nhấn (nền thương hiệu, nút chính, mục đang chọn, ô icon).
- Logo: header dùng **logo đầy đủ** (`logo-tbs.webp`) + hai dòng "TBS TRÀ VINH" / "CỔNG THÔNG TIN NỘI BỘ" (`BrandLockup`). Biểu tượng không chữ chỉ dùng cho favicon/icon web (`favicon.png`, `icon-*.png`).
- Font: Inter (`@fontsource-variable/inter`). Nội dung giao diện bằng tiếng Việt.

## Nội dung
- Đây là **cổng thông tin nội bộ**, không phải cổng app: trang chủ ưu tiên thông tin (thông báo), ứng dụng chỉ là mục liên kết bên cạnh. Không đặt nút kiểu "Mở ứng dụng" ở hero.
- Bố cục website cổng thông tin (không phải khung dashboard/app shell): header trắng có menu ngang, hero nền xanh TBS ở trang chủ (lời chào, ngày giờ, ô tìm kiếm, robot 3D), trang con có dải tiêu đề `PageBanner`, nội dung trong `Container`, chân trang `SiteFooter`. Không breadcrumb, không sidebar, không thanh điều hướng dưới.
- Chuyển động có mục đích, tôn trọng `prefers-reduced-motion`: khối hiện dần (`Reveal`), gạch chân lime trượt theo mục menu, thẻ app nhấc lên khi rê chuột, đồng hồ số lăn. Không rải hiệu ứng trang trí (lưới chấm, bóng màu, bóng loáng).
- Bỏ câu mô tả thừa hoặc hiển nhiên (vd "mở trong tab mới", "2 ứng dụng", câu chào mừng, phụ đề lặp lại tiêu đề).

## 3D
- `three.js` trong `src/three/` (lazy-load, tôn trọng `prefers-reduced-motion`, dừng khi khuất màn hình, giải phóng GPU khi rời trang). Màu lấy từ theme Mantine. Hiện có ở Trang chủ (`WavingRobot` – robot vẫy tay chào) và trang 404 (`SadCat` – mèo cam tiếc nuối).

## Mobile-first
- `SiteLayout` (`src/layout/`): `SiteHeader` dính trên cùng – menu ngang từ md, dưới md là nút tìm + `Burger` mở `Drawer`; tôn trọng safe-area.

## Ứng dụng
- Danh sách app ở `src/data/apps.ts`. Bấm vào app luôn mở **link gốc** trong tab mới (không nhúng iframe).

## Build & deploy
- `npm run dev`, `npm run build` (kết quả ở `dist/`).
- Nhánh chính: `main`.
- Deploy: Vercel CLI – `vercel --prod` (lần đầu `vercel login` rồi `vercel` để liên kết project). Domain: https://portal.tbstravinh.io.vn (Cloudflare CNAME `portal` → Vercel, chế độ DNS only).
- `BrowserRouter` (URL sạch: `/apps`, `/notifications`, `/utilities`); `vercel.json` rewrite mọi đường dẫn về `index.html`. Hosting khác cũng phải cấu hình rewrite tương tự.
