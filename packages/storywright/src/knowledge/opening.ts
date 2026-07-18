// Nguồn: references/opening-rules.md — sửa phương pháp luận thì sửa cả hai nơi.
export interface OpeningTemplate {
  id: string
  name: string
  suitableGenres: string
  structure: string
  key: string
}

export const OPENING_TEMPLATES: readonly OpeningTemplate[] = [
  {
    id: 'tat-mat-truc-dien',
    name: 'Kiểu tát mặt trực diện',
    suitableGenres: 'Chiến thần trở về, Nghịch tập truyền cảm hứng, Luân lý gia đình',
    structure: 'Nhân vật chính bị làm nhục trước đám đông → kẻ gây nhục ngông cuồng tột độ → nhân vật chính nhẫn nhịn hoặc phản ứng tinh tế ám chỉ thân phận không đơn giản',
    key: 'Làm nhục càng cay nghiệt, màn tát mặt về sau càng sướng. Trước dồn nén, sau bùng nổ.'
  },
  {
    id: 'lat-nguoc-than-phan',
    name: 'Kiểu lật ngược thân phận',
    suitableGenres: 'Tổng tài bá đạo, Bé cưng, Tình cảm đô thị, Hài kịch',
    structure: 'Nhân vật A đánh giá thấp nhân vật B → lập tức hé lộ/ám chỉ thân phận thật của B vượt xa tưởng tượng → tương phản nhận thức khổng lồ',
    key: 'Tương phản càng lớn càng hiệu quả — khoảng cách giữa "coi thường" và "thân phận thật" là nguồn cơn cảm giác sướng.'
  },
  {
    id: 'tuyet-canh-cuc-doan',
    name: 'Kiểu tuyệt cảnh cực đoan',
    suitableGenres: 'Trọng sinh xuyên không, Tận thế trọng sinh, Trinh thám huyền nghi',
    structure: 'Nhân vật chính bên bờ cái chết/tuyệt cảnh → bước ngoặt không tưởng (trọng sinh/xuyên không/thức tỉnh) → nhận ra mình có cơ hội thứ hai',
    key: 'Kiếp trước càng thảm, động cơ càng mãnh liệt — người đọc mong chờ "lần này viết lại số phận thế nào".'
  },
  {
    id: 'hoi-tuong-gai-nut-that',
    name: 'Kiểu hồi tưởng gài nút thắt',
    suitableGenres: 'Trinh thám huyền nghi, Tình cảm đô thị, Cổ trang cung đình',
    structure: 'Cho thấy trước cảnh kết cục công phá lớn (án mạng/đám cưới/phiên toà) → "X năm trước" → quay về khởi đầu, người đọc mang theo nút thắt',
    key: 'Cảnh kết cục phải phản trực giác, buộc người đọc phải biết "vì sao thành ra như vậy".'
  },
  {
    id: 'hook-sieu-ngot',
    name: 'Kiểu hook siêu ngọt',
    suitableGenres: 'Ngọt sủng, Tổng tài bá đạo, Ngọt văn xuyên không',
    structure: 'Nam nữ chính tiếp xúc thân mật trong tình huống bất ngờ → phản ứng hoá học → một câu thoại khiến tim đập gia tốc',
    key: 'Cốt lõi là "khoảnh khắc rung động" — không cần đại cảnh, một ánh mắt một câu nói đủ khiến người đọc "đổ".'
  },
  {
    id: 'khoi-dau-trong-sinh',
    name: 'Kiểu khởi đầu trọng sinh',
    suitableGenres: 'Trọng sinh xuyên không, Tận thế trọng sinh, Chiến thần trở về',
    structure: 'Bắt đầu thẳng từ khoảnh khắc trọng sinh → xác nhận nhanh hiện trạng → lập tức phô "kim thủ chỉ" hoặc kế hoạch thay đổi',
    key: 'Phải NHANH — người đọc chỉ cần biết "người này biết trước tương lai và đã bắt đầu hành động".'
  }
]

export const OPENING_GUIDE = `Chương 1 quyết định sống chết. Đoạn mở đầu (tương đương 30 giây phim) bắt buộc: thiết lập xung đột cốt lõi hoặc nút thắt; cho thấy hoàn cảnh nhân vật chính (thế yếu/tuyệt cảnh/tương phản); tung hook đầu tiên. Cảnh đầu không quá 3 nhân vật.

Tuyệt đối cấm: dẫn chuyện dài dòng giới thiệu bối cảnh; tả cảnh chậm rãi không người; kể lể sinh hoạt thường ngày; kiểu "ngày xưa có một người tên là..."; quá tải nhân vật.`
