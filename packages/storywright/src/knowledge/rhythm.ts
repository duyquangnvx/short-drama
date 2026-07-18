// Nguồn: references/rhythm-curve.md — sửa phương pháp luận thì sửa cả hai nơi.
export type RhythmPhaseId = 'setup' | 'escalation' | 'storm' | 'showdown'

export interface RhythmPhase {
  id: RhythmPhaseId
  name: string
  fromPct: number
  toPct: number
  intensity: string
  tasks: string
}

const SHOWDOWN_PHASE: RhythmPhase = {
  id: 'showdown',
  name: 'Giai đoạn Quyết chiến',
  fromPct: 0.8,
  toPct: 1,
  intensity: '★★★★★ — cao trào lớn nhất toàn truyện, căng trước thu sau',
  tasks:
    'Trận quyết đấu chiếm 2-3 chương; hé lộ phản diện ẩn (nếu có) khi người đọc tưởng "xong rồi"; thu hồi MỌI nút thắt và phục bút; kết thúc lớn tuyến tình cảm; thu về tuyến phụ; chương cuối là dư âm cảm xúc, kết thúc không lê thê quá 3 chương.'
}

export const RHYTHM_PHASES: readonly RhythmPhase[] = [
  {
    id: 'setup',
    name: 'Giai đoạn Khởi động',
    fromPct: 0,
    toPct: 0.15,
    intensity: '★★☆☆☆ — cứ 2-3 chương một cao trào nhỏ, nhịp hơi nhanh',
    tasks:
      'Thiết lập nhân vật và quan hệ cốt lõi (không quá 5 nhân vật chính); trưng khốn cảnh nhân vật chính; tạo ít nhất 3 nút thắt chưa giải; cho nếm trước cảm giác sướng quy mô nhỏ; dồn nén cho điểm chốt trả phí đầu tiên. Cấm: hé lộ bí mật lớn nhất, quá tải nhân vật, nhịp chậm kiểu "đến chương 5 vẫn dẫn dắt".'
  },
  {
    id: 'escalation',
    name: 'Giai đoạn Leo thang',
    fromPct: 0.15,
    toPct: 0.45,
    intensity: '★★★☆☆ — cứ 5-7 chương một cao trào vừa, mật độ paywall cao nhất',
    tasks:
      'Xung đột tuyến chính mở toàn diện; tuyến tình cảm tiến triển; phản diện nhỏ bị đánh bại, phản diện trung lộ nanh vuốt; nhân vật chính trưởng thành bước đầu. Kỹ thuật "tiến hai bước lùi một bước"; tuyến tình cảm và tuyến chính lên cao trào luân phiên, không cùng lúc; chương nghỉ lấy hơi vẫn phải có thông tin mới.'
  },
  {
    id: 'storm',
    name: 'Giai đoạn Bão tố',
    fromPct: 0.45,
    toPct: 0.8,
    intensity: '★★★★☆ — cứ 3-5 chương một cao trào lớn, nhịp nhanh nhất',
    tasks:
      'Bí mật cốt lõi hé lộ dần (không lộ hết một lần); phản diện trung bị đánh bại, phản diện lớn xuất hiện; tuyến tình cảm gặp thử thách lớn nhất; nhân vật chính rơi đáy vực (chỉ 2-3 chương, không kéo dài) rồi bật dậy; cài phục bút cuối cho Quyết chiến. Mật độ cú lật cao nhất nhưng mỗi cú lật phải có dẫn dắt.'
  },
  SHOWDOWN_PHASE
]

export function phaseForChapter(chapter: number, totalChapters: number): RhythmPhase {
  const pct = chapter / totalChapters
  return RHYTHM_PHASES.find((p) => pct <= p.toPct) ?? SHOWDOWN_PHASE
}

export const CHAPTER_MICROSTRUCTURE = `Vi cấu trúc một chương (vở kịch ba hồi thu nhỏ):
1. Mở chương: nối tiếp và hồi đáp hook chương trước (trừ chương 1), rồi lập tức tạo căng thẳng mới. Cấm mở màn nhạt — chương nào cũng phải viết như thể là chương 1.
2. Thân chương: 3-5 beat dồn tiến từng lớp — mở xung đột → leo thang áp lực → bước ngoặt/thông tin mới. Giữa các beat phải có quan hệ dồn tiến, không dàn hàng song song, không "khoảng trống thông tin".
3. Kết chương, chọn một trong hai:
   - Phương án A (chương thường): giải toả điểm sướng một phần → tung nút thắt mới.
   - Phương án B (chương paywall 💰): đẩy cảm xúc lên đỉnh → cắt phựt ngay khoảnh khắc then chốt nhất.

Tự kiểm mỗi 5 chương: đường cong cảm xúc có lên xuống; mỗi chương có ít nhất 1 thông tin mới; không có khoảng trống thông tin 2 chương liền; khoảng cách cao trào không quá 5 chương; cao trào lớn nhất phải nằm ở giai đoạn cuối.`
