/** Lời chào theo buổi + 5 câu chúc mỗi buổi; câu chúc đổi theo ngày (cùng ngày luôn cùng câu) */
const PERIODS = [
  {
    until: 11,
    title: "Chào buổi sáng",
    wishes: [
      "Chúc bạn ngày mới vui vẻ.",
      "Một ngày làm việc hiệu quả đang chờ bạn.",
      "Khởi đầu suôn sẻ, mọi việc thuận lợi nhé.",
      "Nạp đầy năng lượng cho ngày mới nào!",
      "An toàn là trên hết – chúc ca làm việc thuận lợi.",
    ],
  },
  {
    until: 13,
    title: "Chào buổi trưa",
    wishes: [
      "Nghỉ ngơi một chút để buổi chiều thêm sung sức.",
      "Chúc bạn bữa trưa ngon miệng.",
      "Đã đến lúc nạp năng lượng rồi.",
      "Thư giãn đôi chút, công việc sẽ trôi chảy hơn.",
      "Uống đủ nước và nghỉ ngơi hợp lý nhé.",
    ],
  },
  {
    until: 18,
    title: "Chào buổi chiều",
    wishes: [
      "Cố lên, chỉ còn một chút nữa thôi!",
      "Chúc buổi chiều làm việc hiệu quả.",
      "Giữ vững phong độ đến cuối ngày nhé.",
      "Mỗi việc nhỏ hoàn thành là một bước tiến.",
      "Chúc bạn một buổi chiều nhẹ nhàng.",
    ],
  },
  {
    until: 24,
    title: "Chào buổi tối",
    wishes: [
      "Cảm ơn bạn vì một ngày làm việc chăm chỉ.",
      "Chúc bạn buổi tối thư giãn bên gia đình.",
      "Nghỉ ngơi thật tốt cho ngày mai nhé.",
      "Ca tối an toàn, mọi việc suôn sẻ.",
      "Hẹn gặp lại bạn ngày mai.",
    ],
  },
]

export function greetingFor(date: Date) {
  const period = PERIODS.find(({ until }) => date.getHours() < until) ?? PERIODS[PERIODS.length - 1]
  // Số ngày kể từ mốc epoch theo giờ địa phương: cùng ngày → cùng câu, sang ngày → đổi câu
  const day = Math.floor((date.getTime() - date.getTimezoneOffset() * 60_000) / 86_400_000)
  return { title: period.title, wish: period.wishes[day % period.wishes.length] }
}
