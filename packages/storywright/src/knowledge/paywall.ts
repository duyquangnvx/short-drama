// Nguồn: references/paywall-design.md — sửa phương pháp luận thì sửa cả hai nơi.
export function recommendedPaywallCount(totalChapters: number): { min: number; max: number } {
  if (totalChapters <= 60) return { min: 5, max: 7 }
  if (totalChapters <= 80) return { min: 7, max: 10 }
  return { min: 10, max: 13 }
}

export const PAYWALL_GUIDE = `Ba nguyên tắc điểm chốt trả phí: (1) đặt vào đỉnh cảm xúc, không phải chỗ nhạt; (2) khi chốt phải có một câu hỏi chưa trả lời mãnh liệt treo lơ lửng; (3) tận dụng chi phí chìm — người đọc đã đầu tư cảm xúc, không nỡ bỏ.

Vị trí vàng: điểm chốt đầu tiên ở chương 8-12 (nút thắt mạnh nhất, cửa sổ chuyển đổi then chốt); điểm thứ hai 18-25 (lộ thân phận/cú lật); điểm thứ ba 35-45 (cao trào tuyến tình cảm); điểm tối hậu 3-5 chương cuối (trước trận đối đầu cuối).

Mật độ: các điểm chốt cách nhau tối thiểu 5 chương; 10 chương đầu nhiều nhất 2 điểm; đoạn giữa mật độ cao nhất; 30% cuối chỉ cần 1-2 điểm.

5 chiêu thức chốt: (1) Sắp lộ thân phận — cắt một giây trước khi lộ; (2) Ranh giới sinh tử — cắt ở khoảnh khắc sống hay chết; (3) Ngắt giữa cảm xúc bùng nổ — cắt một khoảnh khắc TRƯỚC khi ngọt; (4) Âm mưu phản diện đắc thủ — cắt lúc nhân vật chính rơi đáy vực; (5) Sự thật sắp phơi bày — treo đáp án ngay trước mắt mà không cho xem.

Cấm kỵ: cắt cứng không nút thắt; nút thắt giả (chương sau 10 giây giải xong); rò rỉ đáp án sớm; nhiều chương liên tiếp chốt trên cùng một nút thắt; chốt ở chuyện vặt không thuộc tuyến chính. Chương trả phí đầu tiên phải lập tức tất toán nút thắt đã tích luỹ, vừa tất toán cũ vừa tạo mới.`
