# TBS Trà Vinh Portal – quy ước dự án

## UI: luôn dùng shadcn/ui
- **Mọi giao diện phải dựng từ component shadcn/ui** (`src/components/ui/`). Không tự viết lại button, card, input, badge, dialog... bằng HTML/Tailwind thuần.
- Cần component mới → thêm bằng `npx shadcn@latest add <tên>` (cấu hình trong `components.json`, style new-york, Tailwind v4, radix-ui). Nếu không tải được registry, chép đúng mã nguồn gốc của component shadcn vào `src/components/ui/`.
- Tuỳ biến bằng `className`/`variant` trên component shadcn, hoặc tạo component ghép (composition) ở `src/components/` từ các component shadcn.
- Icon: `lucide-react`.

## Brand TBS
- Dùng token màu trong `src/index.css`: `brand-green` (#013D27), `brand-green-2`, `brand-lime` (#8CC111), `brand-leaf` (#4B960D) và các token shadcn (`primary`, `secondary`, `accent`...). Không hard-code mã màu trong component.
- Màu: nền, viền, chữ dùng xám trung tính (không ám xanh); xanh TBS là màu nhấn (hero, nút chính, mục đang chọn, ô icon).
- Logo: header và sidebar dùng **logo đầy đủ** (`BrandLogo`, `logo-tbs.webp`). Logo không chữ (`BrandMark`, `logo-mark.webp`) chỉ dùng cho favicon / icon web.
- Header/sidebar: logo đầy đủ + hai dòng "TBS TRÀ VINH" / "CỔNG THÔNG TIN NỘI BỘ" (`BrandLockup` trong `app-shell.tsx`). Layout: shadcn `Sidebar` variant `inset` (desktop) + bottom nav (mobile).
- Font: Inter (`@fontsource-variable/inter`). Nội dung giao diện bằng tiếng Việt.

## Nội dung
- Gọn chữ nhưng không đơn điệu; đẹp nhờ **cấu trúc chuẩn shadcn** (Sidebar inset, Breadcrumb, Card header/action, Item, Empty), không nhờ hiệu ứng. Giữ **nền thương hiệu** cho khối lời chào và đầu trang con (xanh TBS chuyển màu + logo chìm + vệt lime + 3D ở trang chủ); phần còn lại sạch, không rải hiệu ứng khắp nơi (lưới chấm, bóng màu, bóng loáng).
- Ngắn gọn: bỏ câu mô tả thừa hoặc hiển nhiên (vd "mở trong tab mới", "2 ứng dụng", câu chào mừng, phụ đề lặp lại tiêu đề).

## 3D
- Dùng `three.js` qua `src/components/three/` (lazy-load, tôn trọng `prefers-reduced-motion`, dừng khi khuất màn hình). Hiện có ở Trang chủ và trang 404.

## Mobile-first
- Thiết kế cho điện thoại trước: thanh điều hướng dưới (mobile), sidebar (desktop ≥ md), tôn trọng safe-area (`pt-safe`, `pb-safe`).

## Ứng dụng
- Danh sách app ở `src/lib/apps.ts`. Bấm vào app luôn mở **link gốc** trong tab mới (không nhúng iframe).

## Build & deploy
- `npm run dev`, `npm run build` (kết quả ở `dist/`).
- Nhánh chính: `main`.
- Deploy: Vercel CLI – `vercel --prod` (lần đầu `vercel login` rồi `vercel` để liên kết project). Dùng `BrowserRouter` (URL sạch: `/apps`, `/notifications`, `/utilities`); `vercel.json` rewrite mọi đường dẫn về `index.html`. Hosting khác cũng phải cấu hình rewrite tương tự.
