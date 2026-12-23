import {
  Alarm, Archive, Bell, Book, Books, Box, Boxes3, Briefcase, Bulb, Calculator, Calendar, Camera, Car, ChartColumn, ChartLine, ChartMixed, ChartPie,
  CircleCheck, CircleDollar, Clock, Cloud, Code, Comments, Cpu, CreditCard, Cube, Cup, Database, Display, Droplet, Envelope, Eye, Factory, FaceRobot,
  File, FileCheck, Fingerprint, Flag, Flame, Flask, Folder, Gear, Gift, Globe, GraduationCap, Hammer, Handset, Headphones, Heart, HeartPulse, Hierarchy,
  House, Key, Layers, LifeRing, Link, ListCheck, Lock, Magnet, MapPin, Medal, Megaphone, Microscope, OfficeBadge, Palette, Percent, Person, PersonWorker,
  Persons, Pill, Pipeline, Plane, Power, Printer, Pulse, Puzzle, QrCode, Receipt, Rocket, Route, ScalesBalanced, Scissors, SealCheck, Server, ShieldCheck,
  ShoppingBag, ShoppingCart, Smartphone, Snowflake, Sparkles, Speedometer, Star, Stopwatch, Suitcase, Sun, TShirt, Tag, Target, Thunderbolt, TrafficLight,
  Tray, TriangleExclamation, Video, Wrench,
} from "@gravity-ui/icons"

import type { ColorKey, IconKey } from "@shared/model"

import type { Icon } from "./nav"

/** Hình cho từng khóa icon app */
export const APP_ICONS: Record<IconKey, Icon> = {
  wrench: Wrench, "traffic-light": TrafficLight, factory: Factory, gear: Gear, worker: PersonWorker, hammer: Hammer, speedometer: Speedometer,
  stopwatch: Stopwatch, cube: Cube, box: Box, boxes: Boxes3, pipeline: Pipeline, scissors: Scissors, shirt: TShirt, palette: Palette, flask: Flask,
  microscope: Microscope, magnet: Magnet, bolt: Thunderbolt, power: Power, flame: Flame, droplet: Droplet, snowflake: Snowflake, sun: Sun,
  "chart-column": ChartColumn, "chart-line": ChartLine, "chart-pie": ChartPie, "chart-mixed": ChartMixed, pulse: Pulse, target: Target,
  calculator: Calculator, database: Database, server: Server, cloud: Cloud, cpu: Cpu, display: Display, smartphone: Smartphone, printer: Printer,
  "qr-code": QrCode, code: Code, globe: Globe, link: Link, puzzle: Puzzle, robot: FaceRobot, person: Person, persons: Persons, badge: OfficeBadge,
  graduation: GraduationCap, briefcase: Briefcase, suitcase: Suitcase, calendar: Calendar, clock: Clock, alarm: Alarm, "check-list": ListCheck,
  check: CircleCheck, seal: SealCheck, file: File, "file-check": FileCheck, folder: Folder, archive: Archive, tray: Tray, book: Book, books: Books,
  receipt: Receipt, money: CircleDollar, card: CreditCard, percent: Percent, cart: ShoppingCart, bag: ShoppingBag, tag: Tag, gift: Gift, medal: Medal,
  envelope: Envelope, comments: Comments, megaphone: Megaphone, bell: Bell, phone: Handset, headphones: Headphones, camera: Camera, video: Video,
  "map-pin": MapPin, route: Route, car: Car, plane: Plane, house: House, cup: Cup, heart: Heart, health: HeartPulse, pill: Pill, "life-ring": LifeRing,
  shield: ShieldCheck, lock: Lock, key: Key, fingerprint: Fingerprint, eye: Eye, warning: TriangleExclamation, bulb: Bulb, rocket: Rocket, star: Star,
  sparkles: Sparkles, flag: Flag, layers: Layers, hierarchy: Hierarchy, scales: ScalesBalanced,
}

/** Tên icon cho trình đọc màn hình và gõ để tìm */
export const APP_ICON_LABELS: Record<IconKey, string> = {
  wrench: "Cờ lê", "traffic-light": "Đèn giao thông", factory: "Nhà máy", gear: "Bánh răng", worker: "Công nhân", hammer: "Búa",
  speedometer: "Đồng hồ tốc độ", stopwatch: "Đồng hồ bấm giờ", cube: "Khối hộp", box: "Thùng hàng", boxes: "Nhiều thùng hàng", pipeline: "Đường ống",
  scissors: "Kéo", shirt: "Áo", palette: "Bảng màu", flask: "Bình thí nghiệm", microscope: "Kính hiển vi", magnet: "Nam châm",
  bolt: "Tia sét", power: "Nút nguồn", flame: "Ngọn lửa", droplet: "Giọt nước", snowflake: "Bông tuyết", sun: "Mặt trời",
  "chart-column": "Biểu đồ cột", "chart-line": "Biểu đồ đường", "chart-pie": "Biểu đồ tròn", "chart-mixed": "Biểu đồ kết hợp", pulse: "Nhịp hoạt động", target: "Mục tiêu",
  calculator: "Máy tính bỏ túi", database: "Cơ sở dữ liệu", server: "Máy chủ", cloud: "Đám mây", cpu: "Vi xử lý", display: "Màn hình",
  smartphone: "Điện thoại thông minh", printer: "Máy in", "qr-code": "Mã QR", code: "Lập trình", globe: "Quả địa cầu", link: "Liên kết",
  puzzle: "Mảnh ghép", robot: "Robot", person: "Người", persons: "Nhóm người", badge: "Thẻ nhân viên", graduation: "Đào tạo",
  briefcase: "Cặp công việc", suitcase: "Vali", calendar: "Lịch", clock: "Đồng hồ", alarm: "Báo thức", "check-list": "Danh sách việc",
  check: "Hoàn thành", seal: "Con dấu", file: "Tài liệu", "file-check": "Tài liệu đã duyệt", folder: "Thư mục", archive: "Lưu trữ",
  tray: "Khay hồ sơ", book: "Sách", books: "Nhiều sách", receipt: "Hóa đơn", money: "Tiền", card: "Thẻ thanh toán",
  percent: "Phần trăm", cart: "Giỏ hàng", bag: "Túi mua sắm", tag: "Nhãn giá", gift: "Quà", medal: "Huy chương",
  envelope: "Thư", comments: "Trò chuyện", megaphone: "Loa thông báo", bell: "Chuông", phone: "Gọi điện", headphones: "Tai nghe",
  camera: "Máy ảnh", video: "Video", "map-pin": "Vị trí", route: "Lộ trình", car: "Xe hơi", plane: "Máy bay",
  house: "Ngôi nhà", cup: "Cốc nước", heart: "Trái tim", health: "Sức khỏe", pill: "Thuốc", "life-ring": "Phao cứu hộ",
  shield: "Khiên bảo vệ", lock: "Ổ khóa", key: "Chìa khóa", fingerprint: "Vân tay", eye: "Con mắt", warning: "Cảnh báo",
  bulb: "Bóng đèn", rocket: "Tên lửa", star: "Ngôi sao", sparkles: "Lấp lánh", flag: "Lá cờ", layers: "Các lớp",
  hierarchy: "Sơ đồ tổ chức", scales: "Cán cân",
}

/** Nền ô icon: gradient dọc kiểu icon iOS */
export const APP_COLORS: Record<ColorKey, { label: string; tile: string }> = {
  sky: { label: "Xanh da trời", tile: "from-sky-400 to-blue-600" },
  blue: { label: "Xanh dương", tile: "from-blue-500 to-blue-700" },
  indigo: { label: "Chàm", tile: "from-indigo-400 to-indigo-600" },
  violet: { label: "Tím", tile: "from-violet-400 to-purple-600" },
  pink: { label: "Hồng", tile: "from-pink-400 to-rose-600" },
  red: { label: "Đỏ", tile: "from-red-400 to-red-600" },
  orange: { label: "Cam", tile: "from-amber-400 to-orange-600" },
  amber: { label: "Vàng", tile: "from-yellow-400 to-amber-600" },
  green: { label: "Xanh lá", tile: "from-green-400 to-emerald-600" },
  teal: { label: "Xanh ngọc", tile: "from-teal-400 to-teal-600" },
  cyan: { label: "Xanh lơ", tile: "from-cyan-400 to-cyan-600" },
  slate: { label: "Xám", tile: "from-slate-400 to-slate-600" },
}
