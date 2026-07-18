// Nguồn: references/hook-design.md — sửa phương pháp luận thì sửa cả hai nơi.
import type { HookType } from '../schemas/beat-sheet.js'

export interface HookTypeInfo {
  id: HookType
  name: string
  definition: string
  mechanism: string
  caution: string
}

export const HOOK_TYPES: readonly HookTypeInfo[] = [
  {
    id: 'cliffhanger',
    name: 'Hook nút thắt',
    definition: 'Ném ra một nghi vấn then chốt, đáp án để dành đến chương sau',
    mechanism: 'Dựng kỳ vọng → tiến gần đáp án → cắt ngang ngay trước khi hé lộ',
    caution: 'Nghi vấn phải thuộc tuyến chính; chương sau bắt buộc hồi đáp và đưa thông tin mới'
  },
  {
    id: 'reversal',
    name: 'Hook cú lật',
    definition: 'Khoảnh khắc cuối cùng ném ra thông tin lật đổ kỳ vọng của người đọc',
    mechanism: 'Người đọc tưởng là A → giây cuối hé lộ thật ra là B → cắt ngang',
    caution: 'Phải có dẫn dắt phía trước làm bệ đỡ; cả truyện không quá 5-7 lần kẻo nhờn'
  },
  {
    id: 'emotional',
    name: 'Hook cảm xúc',
    definition: 'Đẩy cảm xúc lên đỉnh điểm rồi cắt ngang, để người đọc "còn chưa đã thèm"',
    mechanism: 'Dẫn dắt cảm xúc → nóng dần → sắp chạm đỉnh → cắt ngang',
    caution: 'Cần ít nhất nửa chương tích luỹ cảm xúc; đầu chương sau phải nối tiếp cảm xúc này'
  },
  {
    id: 'information',
    name: 'Hook thông tin',
    definition: 'Tiết lộ một thông tin then chốt thay đổi toàn cục, nhưng chỉ nói một nửa',
    mechanism: 'Phát hiện thông tin → bắt đầu giải mã → chỉ giải được một phần → cắt ngang',
    caution: 'Thông tin phải gắn chặt tuyến chính; "chỉ nói một nửa" là mấu chốt'
  },
  {
    id: 'danger',
    name: 'Hook nguy cơ',
    definition: 'Nguy cơ hoặc đe doạ lớn ập đến bất ngờ, nhân vật chính không kịp phản ứng',
    mechanism: 'Ảo tưởng bình yên → nguy cơ ập đến → hiểm nguy áp sát → cắt ngang',
    caution: 'Nguy cơ phải đủ nghiêm trọng và bất ngờ; không dùng liên tiếp cùng một loại nguy cơ'
  }
]

export const HOOK_GUIDE = `Chiến lược hook theo giai đoạn (mỗi chương kết thúc bắt buộc có hook, trừ chương cuối cùng — chương cuối cần khép lại viên mãn):
- Khởi động (15% đầu): chủ đạo cliffhanger + information, cường độ trung bình, dựng tò mò.
- Leo thang (15-45%): thêm emotional + reversal, chương paywall dùng hook mạnh nhất.
- Bão tố (45-80%): chủ đạo reversal + danger + information, cường độ mạnh, có thể xếp chồng 2 loại.
- Quyết chiến (20% cuối): danger + reversal + cliffhanger, cường độ mạnh nhất.

Quy tắc xếp chồng: cliffhanger+emotional, reversal+danger, information+cliffhanger, danger+emotional là các cặp hiệu quả. KHÔNG chồng reversal+reversal, information+information, hoặc từ 3 loại trở lên.

Tự kiểm hook: có câu hỏi chưa trả lời; cảm xúc đang ở mức cao lúc kết; cắt đúng khoảnh khắc then chốt; liên quan tuyến chính; 3 chương liên tiếp không dùng cùng loại hook. Cấm: nút thắt giả (chương sau giải chớp nhoáng), hook không liên quan cốt truyện, hook lộ quá nhiều khiến người đọc đoán ra đáp án.`
