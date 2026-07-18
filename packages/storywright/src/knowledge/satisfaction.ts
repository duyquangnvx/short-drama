// Nguồn: references/satisfaction-matrix.md — sửa phương pháp luận thì sửa cả hai nơi.
export interface SatisfactionTypeInfo {
  id: string
  name: string
  formula: string
  audience: string
}

export const SATISFACTION_TYPES: readonly SatisfactionTypeInfo[] = [
  {
    id: 'ap-dao-than-phan',
    name: 'Áp đảo bằng thân phận',
    formula: 'Khinh thường/sỉ nhục → dồn nén → hé lộ thân phận → áp đảo → cầu xin tha thứ',
    audience: 'Chủ yếu hướng nam; hướng nữ dùng được với tổng tài, bé cưng'
  },
  {
    id: 'tat-mat-phuc-thu',
    name: 'Tát mặt phục thù',
    formula: 'Bị bắt nạt/hãm hại → nhẫn nhịn → phản công → kẻ ác bẽ mặt/bị trừng phạt',
    audience: 'Nam nữ đều mê, nhất là thị trường bình dân'
  },
  {
    id: 'nghich-tap-lat-keo',
    name: 'Nghịch tập lật kèo',
    formula: 'Rơi đáy vực → tuyệt vọng → bước ngoặt → từng bước lật kèo → đứng lên đỉnh cao',
    audience: 'Nam nữ đều mê; cốt lõi của thể loại truyền cảm hứng'
  },
  {
    id: 'bung-no-cam-xuc',
    name: 'Bùng nổ cảm xúc',
    formula: 'Hiểu lầm/dồn nén → tích tụ cực hạn → bùng nổ/tỏ tình/hoà giải → thổn thức',
    audience: 'Chủ yếu hướng nữ; mọi thể loại thiên tình cảm'
  },
  {
    id: 'ven-man-bi-an',
    name: 'Vén màn bí ẩn',
    formula: 'Dựng câu đố → tích tụ manh mối → sự thật cận kề → vén màn → chấn động/vỡ lẽ',
    audience: 'Nam nữ đều mê; cốt lõi của thể loại huyền nghi'
  }
]

export const SATISFACTION_GUIDE = `Bản chất điểm sướng: dồn nén → giải toả. Không có dồn nén thì "sướng" rẻ tiền.

Mật độ và cường độ theo giai đoạn:
- Khởi động: 2-3 chương một điểm nhỏ (nếm thử — áp đảo quy mô nhỏ, ngọt nhỏ).
- Leo thang: 3-5 chương một điểm vừa (tát mặt, lật kèo, áp đảo thân phận).
- Bão tố: 2-4 chương một điểm lớn, mọi loại luân phiên.
- Quyết chiến: gần như chương nào cũng có, cực sướng (áp đảo tối thượng + tát mặt tối thượng + bùng nổ cảm xúc lớn).

Nguyên tắc phối hợp: cùng loại không xuất hiện liên tục; điểm sướng cảm xúc và sức mạnh luân phiên; trước điểm lớn có điểm nhỏ dẫn; toàn truyện dùng ít nhất 3 loại; cường độ phải tăng dần về cuối.

Khi viết cảnh điểm sướng: phải có dồn nén trước đó, phản ứng người ngoài cuộc khuếch đại cảm giác sướng (bắt buộc viết), kết cục kẻ gây hại phải được giao đãi rõ, nhân vật chính càng điềm tĩnh càng sướng.`
