// Nguồn: references/villain-design.md — sửa phương pháp luận thì sửa cả hai nơi.
import type { VillainTier } from '../schemas/character-roster.js'

export interface VillainTierInfo {
  tier: VillainTier
  name: string
  positioning: string
  appearsIn: string
  designKeys: string
}

export const VILLAIN_TIERS: readonly VillainTierInfo[] = [
  {
    tier: 'minor',
    name: 'Phản diện nhỏ (bia đỡ đạn)',
    positioning: 'Tấm bia để nhân vật chính luyện tay giai đoạn đầu, bị tát mặt xong rút lui nhanh',
    appearsIn: 'Giai đoạn Khởi động (15% đầu)',
    designKeys: 'Nghênh ngang nhưng không có chống lưng thật; cảnh thảm hại sau tát mặt phải viết đủ; rút lui dứt khoát; chỉ 1-2 kẻ'
  },
  {
    tier: 'mid',
    name: 'Phản diện trung (đối thủ chính)',
    positioning: 'Chướng ngại chính giai đoạn giữa, có thực lực và nguồn lực, phải hao tâm mới thắng',
    appearsIn: 'Giai đoạn Leo thang (15-45%)',
    designKeys: 'Ít nhất thắng nhân vật chính một lần (tạo đáy vực); đánh bại qua 3 chặng thăm dò → vấp ngã → lật kèo; thất bại phải lót đường cho phản diện lớn'
  },
  {
    tier: 'major',
    name: 'Phản diện lớn (Boss cuối)',
    positioning: 'Đối thủ tối thượng, trận quyết đấu là cao trào lớn nhất toàn truyện',
    appearsIn: 'Lộ diện từ Bão tố (45%), đối đầu trực diện ở Quyết chiến',
    designKeys: 'Xuất hiện có nghi thức; phải có "mặt con người"; kỳ dẫn dắt chỉ nghe danh không thấy người; trận quyết đấu chiếm 2-3 chương'
  },
  {
    tier: 'hidden',
    name: 'Phản diện ẩn (cú lật)',
    positioning: 'Ẩn trong bóng tối, tạo bất ngờ lớn nhất truyện — KHÔNG bắt buộc, dùng không khéo phản tác dụng',
    appearsIn: 'Hé lộ ở Quyết chiến, trong hoặc sau khi phản diện lớn bị đánh bại',
    designKeys: 'Thường là người nhân vật chính tin tưởng; phải cài ít nhất 3 phục bút truy ngược được từ sớm; không hé lộ trước khi phản diện lớn bị đánh bại'
  }
]

export const VILLAIN_GUIDE = `Ba nguyên tắc: đáng ghét (khơi cảm xúc tiêu cực mạnh), đáng tin (động cơ hợp lý, không ác chỉ để ác), tăng tiến (tầng sau khó hơn tầng trước).

Mỗi phản diện phải trả lời 3 câu hỏi: (1) Vì sao làm chuyện xấu — lợi ích/ghen tị/sợ hãi/cố chấp/khác lập trường; (2) Năng lực từ đâu — quyền lực/tài sản/quan hệ/tình báo; (3) Vì sao chưa ra tay sớm hơn — không xem ra gì/có điều e ngại/chờ thời cơ.

Chuyển tiếp giữa tầng: mỗi tầng bị đánh bại phải dẫn ra mối uy hiếp lớn hơn, có phục bút ám chỉ trước, không đột ngột. Thể loại ngọt sủng/tận thế không nhất thiết đủ 4 tầng — cấu hình linh hoạt.`
