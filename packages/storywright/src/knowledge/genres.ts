// Nguồn: references/genre-guide.md — sửa phương pháp luận thì sửa cả hai nơi.
export interface Genre {
  id: string
  name: string
  description: string
  coreAudience: string
  typicalSatisfaction: string[]
  commonSettings: string[]
  keyRequirement: string
}

export const GENRES: readonly Genre[] = [
  {
    id: 'tinh-cam-do-thi',
    name: 'Tình cảm đô thị',
    description: 'Những vướng mắc yêu-hận và cuộc đấu trí tình cảm của nam nữ chốn đô thị',
    coreAudience: 'Hướng nữ, phụ nữ thành thị 20-35 tuổi',
    typicalSatisfaction: ['Ngọt sủng rải đường', 'Hiểu lầm hoá giải', 'Tỏ tình sâu đậm', 'Kẻ tồi bị bỏ'],
    commonSettings: ['Công ty', 'Quán cà phê', 'Căn hộ', 'Tụ tập hội bạn thân'],
    keyRequirement: 'Vướng mắc tình cảm ít nhất là quan hệ tam giác, chênh lệch thân phận tạo căng thẳng'
  },
  {
    id: 'tong-tai-ba-dao',
    name: 'Tổng tài bá đạo',
    description: 'Tổng tài lạnh lùng gặp phải cô nàng không chơi theo lẽ thường',
    coreAudience: 'Hướng nữ, phụ nữ 18-40 tuổi (diện khán giả rộng nhất)',
    typicalSatisfaction: ['Áp đảo bằng thân phận', 'Tương phản cưng chiều', 'Tát mặt nhà hào môn', 'Bá khí bảo vệ vợ'],
    commonSettings: ['Toà nhà tập đoàn', 'Biệt thự', 'Buổi đấu giá', 'Tiệc chiêu đãi'],
    keyRequirement: 'Nam chính bắt buộc có cung tương phản "lạnh lùng → sủng riêng một mình", nữ chính không nhún nhường cũng không kiêu ngạo'
  },
  {
    id: 'ngot-sung',
    name: 'Ngọt sủng',
    description: 'Chuyện tình ngọt lịm từ đầu tới cuối',
    coreAudience: 'Hướng nữ, phụ nữ trẻ 18-28 tuổi',
    typicalSatisfaction: ['Cảnh rải đường để đời', 'Nam chính hay ghen', 'Cảnh hôn ép tường', 'Cưng chiều đủ kiểu'],
    commonSettings: ['Học đường', 'Công sở', 'Sống chung', 'Tiệm đồ ngọt'],
    keyRequirement: 'Độ ngọt luôn duy trì, ngược không quá ba chương là phải rải đường'
  },
  {
    id: 'trong-sinh-xuyen-khong',
    name: 'Trọng sinh xuyên không',
    description: 'Mang ký ức kiếp trước hoặc tri thức tương lai để viết lại vận mệnh',
    coreAudience: 'Cả nam lẫn nữ đều mê, 20-35 tuổi',
    typicalSatisfaction: ['Áp đảo nhờ biết trước', 'Báo thù nghịch tập', 'Hiệu ứng cánh bướm', 'Cuộc đời thứ hai'],
    commonSettings: ['Quay về mốc thời gian then chốt', 'Xuyên không sang thế giới song song'],
    keyRequirement: '"Kim thủ chỉ" sau trọng sinh/xuyên không phải rõ ràng, tuyến viết lại vận mệnh phải có nhịp điệu'
  },
  {
    id: 'chien-than-tro-ve',
    name: 'Chiến thần trở về',
    description: 'Cường giả tuyệt thế giấu thân phận quay lại đô thị',
    coreAudience: 'Hướng nam, nam giới 25-45 tuổi',
    typicalSatisfaction: ['Lộ thân phận áp đảo toàn trường', 'Tát mặt kẻ khinh người', 'Bảo vệ vợ bảo vệ nhà'],
    commonSettings: ['Xuất ngũ/xuống núi/về nước', 'Doanh nghiệp gia tộc', 'Thế lực giang hồ'],
    keyRequirement: 'Giai đoạn đầu "chịu nhục" dồn nén càng lâu, lúc lộ diện cảm giác sướng càng mạnh'
  },
  {
    id: 'co-trang-cung-dinh',
    name: 'Cổ trang cung đình',
    description: 'Hậu cung tranh sủng, đấu trí quyền mưu, tâm thuật đế vương',
    coreAudience: 'Hướng nữ, phụ nữ 20-40 tuổi',
    typicalSatisfaction: ['Cung đấu phản sát', 'Mưu kế đắc thủ', 'Hạ bệ đối thủ', 'Đế vương sủng riêng'],
    commonSettings: ['Hoàng cung', 'Hậu cung', 'Triều đình', 'Lãnh cung'],
    keyRequirement: 'Trí tuệ luôn online, mỗi lần đấu trí phải có chiến lược làm nền, không thể chỉ dựa vào may mắn'
  },
  {
    id: 'nghich-tap-truyen-cam-hung',
    name: 'Nghịch tập truyền cảm hứng',
    description: 'Từ tầng đáy từng bước vươn tới đỉnh cao',
    coreAudience: 'Cả nam lẫn nữ đều mê, 20-35 tuổi',
    typicalSatisfaction: ['Lật kèo trong tuyệt cảnh', 'Áp đảo bằng thực lực', 'Được quý nhân giúp đỡ', 'Kẻ tiểu nhân thất bại'],
    commonSettings: ['Công sở', 'Cạnh tranh thương mại', 'Thi đấu kỹ năng'],
    keyRequirement: 'Lộ trình nghịch tập phải hợp lý, mỗi bước tiến đều phải có cái giá và sự trưởng thành'
  },
  {
    id: 'luan-ly-gia-dinh',
    name: 'Luân lý gia đình',
    description: 'Cuộc đấu nhân tính và thử thách tình thân giữa những chuyện vặt trong nhà',
    coreAudience: 'Hướng nữ, 30-50 tuổi (khán giả cốt lõi của thị trường bình dân)',
    typicalSatisfaction: ['Mẹ chồng ác bị trị', 'Kẻ vô ơn lộ mặt', 'Người tốt được báo đáp', 'Tranh đoạt gia sản sự thật phơi bày'],
    commonSettings: ['Bữa cơm gia đình', 'Mẹ chồng nàng dâu sống chung', 'Phân chia di sản', 'Quê nhà'],
    keyRequirement: 'Mâu thuẫn phải gần gũi đời thường, khán giả nhập tâm được, thiện ác rõ ràng'
  },
  {
    id: 'be-cung',
    name: 'Bé cưng',
    description: 'Nhóc tì thần đồng làm mai mối se duyên',
    coreAudience: 'Hướng nữ, phụ nữ đã kết hôn 25-40 tuổi',
    typicalSatisfaction: ['Bé cưng nói câu vàng tát mặt', 'Trẻ con nói thật lộ chân tướng', 'Cha con/mẹ con ấm áp', 'Bé cưng "trợ công" chuyện yêu đương'],
    commonSettings: ['Nhà trẻ', 'Khu vui chơi', 'Nhận nhau bất ngờ'],
    keyRequirement: 'Bé cưng bắt buộc thông minh lanh lợi và có điểm ghi nhớ, tuyến cha-con và tuyến tình cảm chạy song song'
  },
  {
    id: 'trinh-tham-huyen-nghi',
    name: 'Trinh thám huyền nghi',
    description: 'Truy tìm sự thật giữa lớp lớp màn sương',
    coreAudience: 'Cả nam lẫn nữ đều mê, 22-40 tuổi',
    typicalSatisfaction: ['Cú lật hé lộ bí mật', 'Hung thủ thật lộ diện', 'Áp đảo bằng suy luận', 'Thiện ác cuối cùng đều có báo'],
    commonSettings: ['Hiện trường vụ án', 'Phòng thẩm vấn', 'Điều tra tuyến ngầm'],
    keyRequirement: 'Mỗi chương bắt buộc có manh mối mới hoặc nghi phạm mới, nhịp nhanh không lê thê'
  },
  {
    id: 'khoa-hoc-vien-tuong-nhe',
    name: 'Khoa học viễn tưởng nhẹ',
    description: 'Chuyện tình cảm hoặc phiêu lưu dưới bối cảnh khoa học viễn tưởng nhẹ',
    coreAudience: 'Chủ yếu hướng nam, 20-35 tuổi',
    typicalSatisfaction: ['Áp đảo bằng siêu năng lực', 'Nghịch tập nhờ công nghệ', 'Tiên tri tương lai', 'Nâng cấp hệ thống'],
    commonSettings: ['Bảng hệ thống', 'Thức tỉnh dị năng', 'Vòng lặp thời gian'],
    keyRequirement: 'Khoa học viễn tưởng chỉ là lớp vỏ, cốt lõi vẫn là tình cảm và xung đột của nhân vật'
  },
  {
    id: 'tan-the-trong-sinh',
    name: 'Tận thế trọng sinh',
    description: 'Tận thế ập đến, mang kinh nghiệm kiếp trước để sinh tồn và nghịch tập',
    coreAudience: 'Hướng nam, 20-35 tuổi',
    typicalSatisfaction: ['Áp đảo nhờ tích trữ tài nguyên', 'Biết trước mọi việc', 'Hoá giải nguy cơ', 'Lập đội nhóm'],
    commonSettings: ['Thây ma', 'Thiên tai', 'Tranh đoạt tài nguyên'],
    keyRequirement: 'Áp lực sinh tồn luôn duy trì, vòng lặp cảm giác an toàn theo từng giai đoạn → nguy cơ mới'
  },
  {
    id: 'hai-kich',
    name: 'Hài kịch',
    description: 'Chuyện nhẹ nhàng với điểm cười dày đặc',
    coreAudience: 'Mọi lứa tuổi',
    typicalSatisfaction: ['Trò cười tương phản', 'Hài kịch hiểu lầm', 'Câu vàng "cà khịa"', 'Cú lật phi lý'],
    commonSettings: ['Đủ loại bối cảnh đời thường'],
    keyRequirement: 'Điểm cười dày đặc, nhịp nhẹ nhàng không lên lớp'
  }
]

export const GENRE_STACKING_GUIDE = `Quy tắc xếp chồng thể loại:
- Thể loại chính định tông chủ đạo, thể loại phụ thêm nét đặc sắc.
- Xếp chồng tối đa 3 thể loại; vượt quá sẽ khiến cốt truyện rời rạc.
- Tránh tổ hợp xung khắc (hài kịch + trinh thám hắc ám, ngọt sủng + tận thế) trừ khi cố ý tạo tương phản.
- Tổ hợp kinh điển: chiến thần + bé cưng (tương phản đáng yêu), tổng tài + trọng sinh (áp đảo thương chiến), ngọt sủng + xuyên không (cổ kim hoà quyện), luân lý gia đình + nghịch tập (tầng đáy lật mình), tổng tài + bé cưng (nhận con hào môn), trinh thám + trọng sinh (mang ký ức truy hung).`
