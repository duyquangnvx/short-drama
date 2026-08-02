# Cấu trúc arc cho tiểu thuyết mạng dài kỳ

Truyện 100–200 chương không sống được bằng một đường cong nhịp điệu duy nhất — người đọc bỏ truyện ở giữa, nơi đường cong "phẳng" nhất. Giải pháp: chia truyện thành các **arc 15–25 chương**, mỗi arc là một câu chuyện nhỏ trọn vẹn có mở–thắt–nổ, ghép lại thành đại cục.

## Giải phẫu một arc

Mỗi arc trong arc-map phải trả lời đủ:

| Thành phần | Câu hỏi |
|---|---|
| Câu hỏi trung tâm | Arc này người đọc bám theo để biết điều gì? |
| Phản diện hoạt động | Ai gây áp lực trực tiếp trong arc? (theo hệ 4 tầng: arc đầu = tầng 1, dần lộ tầng cao hơn) |
| Stake | Nhân vật chính mất gì nếu thua ở arc này — phải LỚN hơn arc trước |
| Điểm nổ | Cảnh cao trào arc: đối đầu trực diện, lật bài, hoặc trả giá |
| Di sản | Sau arc, hiện trạng thay đổi gì KHÔNG thể đảo ngược? |

Quy tắc di sản là quan trọng nhất: arc kết thúc mà mọi thứ trở về như cũ là arc bỏ đi. Mỗi arc phải đẩy quan hệ, thân phận, hoặc thế cục sang trạng thái mới.

## Đường cong 4 giai đoạn áp TRONG arc

Tỷ lệ Khởi động 15% → Leo thang 30% → Bão tố 35% → Quyết chiến 20% (xem `references/rhythm-curve.md`) áp lên số chương của arc, không phải cả truyện.

Ví dụ arc 20 chương:

| Giai đoạn | Chương | Nhiệm vụ |
|---|---|---|
| Khởi động | 1–3 | Dư chấn arc trước + gieo xung đột mới, nhập cuộc nhanh |
| Leo thang | 4–9 | Va chạm tăng dần với phản diện arc, mở 2-3 thread |
| Bão tố | 10–16 | Khủng hoảng chồng khủng hoảng, điểm trả phí đặt tại đây |
| Quyết chiến | 17–20 | Điểm nổ + dư âm ngắn, cầu nối sang arc sau |

Điểm trả phí (paywall) đặt ở giai đoạn bão tố của arc — nơi cảm xúc bị treo cao nhất; xem `references/paywall-design.md`.

## Liên kết giữa các arc

- **Thread xuyên arc:** phản diện tầng 3–4 và bí mật lớn của truyện là các thread dài chạy xuyên nhiều arc, được "chạm" đều đặn (không quá 2 arc bỏ bẵng — validator sẽ cảnh báo thread stale).
- **Cầu nối cuối arc:** chương cuối arc vừa đóng câu hỏi trung tâm của arc, vừa mở câu hỏi của arc sau trong 1-2 đoạn cuối — hook cấp arc, mạnh hơn hook chương thường.
- **Không reset cảm xúc:** arc mới không bắt đầu từ "một ngày bình thường"; bắt đầu từ hệ quả trực tiếp của điểm nổ arc trước.

## Vai trò arc theo vị trí trong truyện

- **Arc mở (arc 1):** thiết lập + móc câu premise; phản diện tầng 1; kết arc bằng thắng lợi nhỏ nhưng lộ ra kẻ thù lớn hơn.
- **Các arc giữa:** leo thang theo tầng phản diện; MỖI ARC PHẢI ĐỔI LOẠI XUNG ĐỘT (tình cảm → thương trường → gia tộc → thân phận...), lặp công thức arc trước là tự sát chậm.
- **Arc áp chót:** thất bại lớn nhất của nhân vật chính — đáy cảm xúc toàn truyện; phản diện tầng 4 lộ diện tại đây hoặc đầu arc cuối.
- **Arc cuối:** quyết chiến tối thượng + thu hồi mọi thread còn mở + đoàn viên theo kiểu kết đã chọn.

## Sai lầm thường gặp

1. **Điểm nổ xì hơi** — cao trào arc giải quyết bằng trùng hợp hoặc người ngoài cứu; điểm nổ phải do lựa chọn của nhân vật chính.
2. **Mở thread không đóng** — mỗi arc mở tối đa 3-4 thread mới và phải đóng hoặc tiến triển số tương đương; bible theo dõi được, đừng để nợ dồn.
3. **Phản diện nhảy tầng** — tầng 3 lộ khi tầng 2 chưa bị đánh bại làm loãng cả hai; theo đúng nhịp vạch trần trong `references/villain-design.md`.
4. **Arc dài quá 25 chương** — câu hỏi trung tâm không đủ sức treo lâu hơn thế; nếu cần hơn, đó là hai arc.
