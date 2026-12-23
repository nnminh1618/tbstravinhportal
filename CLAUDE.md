# TBS Trà Vinh Portal – quy ước dự án

## UI: HeroUI v3
- **Mọi giao diện dựng từ HeroUI** (`@heroui/react` + `@heroui/styles`, bản 3 mới nhất) trên **Tailwind CSS v4** (`@tailwindcss/vite`). Không cài thêm bộ UI khác (Mantine, shadcn...).
- Theo hợp đồng thiết kế HeroUI (https://heroui.com/react/DESIGN.md): phân cấp bằng khoảng trắng, chữ và tầng surface; không lồng thẻ nặng. Chủ dự án muốn giao diện **bóng bẩy, không đơn điệu**: "bóng bẩy" = tinh tế như HeroUI, **không đổ bóng đậm/bóng màu**: chỉ token bóng của HeroUI (`shadow-surface`, `shadow-overlay`, `shadow-sm`), bo góc mặc định của `Card`, kính mờ (`backdrop-blur`) cho thanh nổi, gradient nhẹ ở ô icon app, khối trồi lên khi vào trang (`motion-safe:animate-rise`). Nền "công nghệ" chỉ ở **hero** (`.hero-tech` trong `styles.css`: xanh đậm TBS + lưới mảnh trắng + quầng sáng lime/xanh); nền trang giữ trung tính. Không hover trang trí, không watermark.
- Dựng từ component HeroUI trước khi tự viết: điều hướng = `Tabs` (mỗi tab có `href`), khối = `Card`/`Surface`, trống = `EmptyState`, chữ = `Typography`, liên kết = `Link`. Class Tailwind chỉ để bố cục; CSS riêng chỉ trong `src/styles.css`.
- Điều hướng: `RouterProvider` của HeroUI nối với react-router (`App.tsx`) để `Link` có `href` chuyển trang không tải lại. Link cần trông như nút: `Link` + `buttonVariants()` (từ `@heroui/styles`); tiêu đề cần thẻ khác kiểu chữ: thẻ HTML + `typographyVariants()`.
- Icon: `@gravity-ui/icons` (bộ icon HeroUI dùng).
- Tra API HeroUI từ tài liệu bản đang cài (https://heroui.com/react/llms.txt hoặc `node_modules/@heroui`), không đoán theo HeroUI v2.
- Code gọn: không để file, component, dependency thừa. Sau thay đổi lớn, review bằng EGM (`egm:egm-synthesizer`).

## Brand TBS
- Màu khai báo một chỗ trong `src/styles.css` (`@theme static`): `tbs-green` (#033E2B), `tbs-green-bright` (quầng sáng nền hero), `tbs-lime` (#91BF3E), `tbs-lime-light` (đèn robot). Giao diện nhận màu qua token HeroUI (`--accent`, `--focus`, `--link`); cảnh 3D đọc qua `brandColor()`. Không hard-code mã màu trong component.
- Theme HeroUI mặc định, chỉ đổi `--accent` = xanh TBS. Nền, viền, chữ dùng token trung tính của HeroUI (`bg-background`, `Surface`, `text-muted`, `border-separator`).
- Logo: **logo đầy đủ** (`logo-tbs.webp`) + hai dòng "TBS TRÀ VINH" / "CỔNG THÔNG TIN NỘI BỘ" (`Brand`). Biểu tượng không chữ chỉ cho favicon/icon web.
- Font: Inter (`@fontsource-variable/inter`). Nội dung giao diện bằng tiếng Việt.

## Bố cục
- `AppShell`: **máy tính (≥ lg) sidebar** `Surface` secondary (logo + `MainNav` dọc); **điện thoại: header logo dính, mờ + bottom bar nổi dạng kính** (`MainNav` ngang). `MainNav` = HeroUI `Tabs` kiểu mặc định (primary), `Tabs.Indicator` trượt theo trang, không panel. Tôn trọng safe-area.
- Trang chủ = **hero** (`Hero`, nền công nghệ xanh đậm): hàng nhỏ ngày + giờ, **lời chào theo buổi chữ trắng, dấu "!" màu lime**, dưới là câu chúc nhỏ (5 câu mỗi buổi trong `src/data/greetings.ts`, đổi theo ngày), robot 3D bên phải + thẻ **Apps** (`AppGrid`) và **Thông báo**, mỗi thẻ có link "Xem tất cả".
- Apps hiển thị dạng **lưới icon như màn hình điện thoại** (`AppGrid`): ô bo tròn gradient kiểu icon iOS, mỗi app một màu riêng hợp với app (không dùng màu brand), hoặc ảnh logo theo link (`AppTile`; ảnh hỏng thì về icon), tên bên dưới, không icon mũi tên.
- Mỗi app có **Cấp**: Nhà máy, Chuỗi, Ngành (`LEVELS` trong `shared/model.ts`). Phần Apps ở trang chủ và trang Apps có tab Tất cả + 3 cấp, luôn hiện đủ kể cả khi trống; trang Apps chia tiếp theo danh mục.
- Trang con: `PageTitle` (h1) rồi nội dung, không breadcrumb, không bọc thẻ thừa.
- Chuyển động có mục đích: chỉ báo tab, cảnh 3D, khối trồi lên khi vào trang, ô app nhún khi bấm. Tất cả qua `motion-safe:` / tôn trọng `prefers-reduced-motion`.
- Bỏ câu mô tả thừa hoặc hiển nhiên (vd "mở trong tab mới", "2 ứng dụng", câu chào mừng dài (lời chào theo buổi ở hero thì giữ), phụ đề lặp lại tiêu đề).

## 3D
- `three.js` trong `src/three/` (lazy-load qua `Scene3D`, bỏ qua khi không có WebGL, khi `prefers-reduced-motion` thì không tự chuyển động nhưng vẫn quay theo con trỏ, dừng khi khuất màn hình, giải phóng GPU khi rời trang). Màu thương hiệu đọc từ biến CSS (`brandColor`). Hero trang chủ: `WavingRobot` (robot vẫy tay, thân và đầu quay theo con trỏ); 404: `SadCat` (mèo cam tiếc nuối).

## Nội dung
- App, tài liệu, danh mục, tin tức, thông báo do trang quản trị nhập, lưu trong Postgres; không khai báo trong code.
- **Danh mục không dùng chung**: app (`categories`) và tài liệu (`document_categories`) có danh sách riêng, quản lý ngay trong tab của từng loại; tin tức, thông báo không có danh mục.
- **Chỉ lưu link, không nhận file tải lên**: logo và ảnh = jsDelivr từ GitHub (link GitHub tự đổi), video = YouTube/Drive (nhúng) hoặc link khác, tài liệu = link Google. Xử lý link ở `src/lib/links.ts`.
- Danh sách bài không kèm nội dung; nội dung, ảnh, video tải khi mở bài (`GET /api/posts/:id`) để đỡ băng thông database.
- Icon chọn được: `ICON_KEYS` (`shared/model.ts`) + hình ở `src/data/appIcons.ts`. Bấm vào app luôn mở **link gốc** trong tab mới (không nhúng iframe).

## Đăng nhập, phân quyền, quản trị
- **Trang quản trị `/admin` tách hẳn** (`admin.html` + `src/admin/`, bundle và phiên đăng nhập riêng). Cổng thông tin **không được có nút, link hay nhắc tới** trang này.
- API là một Vercel Function (`api/index.ts` → `server/app.ts`, Hono). `api/`, `server/`, `shared/` import tương đối có đuôi `.js`, không dùng alias `@/`, không import từ `src/`.
- Quyền xem chỉ quyết định ở máy chủ bằng một điều kiện SQL `VISIBLE` (`server/app.ts`). Nội dung có `audience` (`everyone` mặc định, `members`, `groups`) + `group_ids`. Loại nội dung mới thêm hai cột này và dùng lại `VISIBLE`.
- Đổi cấu trúc bảng: thêm phần tử mới vào cuối `MIGRATIONS` (`server/schema.ts`), không sửa phần tử đã phát hành.
- Route quản trị phải khai báo sau `app.use("/admin/*")`; test tự quét mọi route để chắc chắn đều bị chặn khi chưa đăng nhập.
- Không ghi mật khẩu vào repo. Tài khoản quản trị đầu tiên lấy từ `ADMIN_USERNAME`, `ADMIN_PASSWORD`; sau đó đổi trong trang quản trị.

## Build & deploy
- `npm test`: test API (PGlite, không cần database). `npm run dev` chạy cả API, dữ liệu dev ở `.data/`.
- Biến môi trường trên Vercel: `DATABASE_URL` (Postgres, dùng địa chỉ pooled), `ADMIN_USERNAME`, `ADMIN_PASSWORD`. Thiếu `DATABASE_URL` thì cổng thông tin không có dữ liệu: **không deploy khi chưa có**.
- `npm run dev`, `npm run build` (kết quả ở `dist/`).
- Nhánh chính: `main`.
- Deploy: Vercel CLI – `vercel --prod` (lần đầu `vercel login` rồi `vercel` để liên kết project). Domain: https://portal.tbstravinh.io.vn (Cloudflare CNAME `portal` → Vercel, chế độ DNS only).
- `BrowserRouter` (URL sạch: `/apps`, `/notifications`, `/documents`, `/utilities`); `vercel.json` rewrite `/api/*` → function, `/admin` → `admin.html`, còn lại → `index.html`. Hosting khác cũng phải cấu hình rewrite tương tự.
