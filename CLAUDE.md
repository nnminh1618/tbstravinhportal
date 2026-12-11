# TBS Trà Vinh Portal – quy ước dự án

## UI: luôn dùng shadcn/ui
- **Mọi giao diện phải dựng từ component shadcn/ui** (`src/components/ui/`). Không tự viết lại button, card, input, badge, dialog... bằng HTML/Tailwind thuần.
- Cần component mới → thêm bằng `npx shadcn@latest add <tên>` (cấu hình trong `components.json`, style new-york, Tailwind v4, radix-ui). Nếu không tải được registry, chép đúng mã nguồn gốc của component shadcn vào `src/components/ui/`.
- Tuỳ biến bằng `className`/`variant` trên component shadcn, hoặc tạo component ghép (composition) ở `src/components/` từ các component shadcn.
- Icon: `lucide-react`.

## Brand TBS
- Dùng token màu trong `src/index.css`: `brand-green` (#013D27), `brand-green-2`, `brand-lime` (#8CC111), `brand-leaf` (#4B960D) và các token shadcn (`primary`, `secondary`, `accent`...). Không hard-code mã màu trong component.
- Font: Inter (`@fontsource-variable/inter`). Nội dung giao diện bằng tiếng Việt.

## Mobile-first
- Thiết kế cho điện thoại trước: thanh điều hướng dưới (mobile), sidebar (desktop ≥ md), tôn trọng safe-area (`pt-safe`, `pb-safe`).

## Ứng dụng
- Danh sách app ở `src/lib/apps.ts`. Bấm vào app luôn mở **link gốc** trong tab mới (không nhúng iframe).

## Build & deploy
- `npm run dev`, `npm run build` (kết quả ở `dist/`).
- Nhánh chính: `main`.
- Deploy: Vercel CLI – `vercel --prod` (lần đầu `vercel login` rồi `vercel` để liên kết project). Dùng `BrowserRouter` (URL sạch như `/app`); `vercel.json` rewrite mọi đường dẫn về `index.html`. Hosting khác cũng phải cấu hình rewrite tương tự.
