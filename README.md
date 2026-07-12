# Short Drama Screenplay Skill

> Bộ kỹ năng AI chuyên nghiệp cho sáng tác kịch bản phim ngắn, công cụ biên kịch phim ngắn trọn gói dành cho các loại trợ lý lập trình AI.

Từ chọn đề tài lập dự án đến viết phân tập, tự kiểm chất lượng, kiểm duyệt tuân thủ, vươn ra thị trường nước ngoài, bao phủ toàn bộ quy trình sản xuất kịch bản phim ngắn.

---

## Mục lục

- [Tổng quan tính năng](#tổng-quan-tính-năng)
- [Cách cài đặt](#cách-cài-đặt)
- [Bắt đầu nhanh](#bắt-đầu-nhanh)
- [Cẩm nang lệnh](#cẩm-nang-lệnh)
- [Cấu trúc thư mục làm việc](#cấu-trúc-thư-mục-làm-việc)
- [Kho tri thức tham khảo](#kho-tri-thức-tham-khảo)
- [Hệ thống chấm điểm chất lượng](#hệ-thống-chấm-điểm-chất-lượng)
- [Ví dụ đầu ra](#ví-dụ-đầu-ra)
- [Chi tiết kỹ thuật](#chi-tiết-kỹ-thuật)
- [Lời cảm ơn](#lời-cảm-ơn)
- [Giấy phép](#giấy-phép)

---

## Tổng quan tính năng

| Năng lực | Mô tả |
|------|------|
| 13 mẫu thể loại | Tổng tài bá đạo, Ngọt sủng, phục thù, xuyên không, trọng sinh, huyền nghi, cung đấu, đô thị, huyền huyễn, tận thế, học đường, công sở, ngôn tình cổ trang |
| Hệ thống phản diện bốn lớp | Phản diện nhỏ → phản diện trung → phản diện lớn → phản diện ẩn, thiết kế đối đầu tăng tiến theo tầng |
| Năm loại hook | Hook nút thắt, hook cú lật, hook cảm xúc, hook thông tin, hook nguy cơ; mỗi tập kết thúc phải giữ chân khán giả |
| Hệ thống đường cong nhịp điệu | Giai đoạn Khởi động (15%) → Giai đoạn Leo thang (30%) → Giai đoạn Bão tố (35%) → Giai đoạn Quyết chiến (20%) |
| Thiết kế điểm chốt trả phí | Bố trí tường phí một cách khoa học, 10-15% số tập được đặt làm điểm chốt trả phí |
| Ma trận cảm giác sướng | Phối tỷ lệ 8 loại yếu tố gây sướng, khớp với kỳ vọng khán giả của từng thể loại |
| Hỗ trợ song ngữ | Định dạng kiểu Trung (△ cỡ cảnh + ♪ nhạc nền) và định dạng nước ngoài (INT./EXT. + WIDE SHOT) |
| Kiểm duyệt tuân thủ | Phát hiện lằn ranh đỏ, quét nội dung rủi ro cao, kiểm tra giá trị quan năng lượng tích cực |

---

## Cách cài đặt

### Cài đặt toàn cục (khuyến nghị)

Clone kho này vào thư mục kỹ năng của trợ lý lập trình AI:

```bash
# macOS / Linux
git clone https://github.com/0xsline/short-drama.git ~/.claude/skills/short-drama

# Windows (Git Bash)
git clone https://github.com/0xsline/short-drama.git "$USERPROFILE/.claude/skills/short-drama"
```

Sau khi cài đặt xong, khởi động trợ lý lập trình AI của bạn ở bất kỳ thư mục nào là có thể dùng.

### Cài đặt cấp dự án

Nếu bạn chỉ muốn dùng trong một dự án cụ thể:

```bash
cd your-project
git clone https://github.com/0xsline/short-drama.git .claude/skills/short-drama
```

### Kiểm tra cài đặt

Sau khi khởi động trợ lý lập trình AI, nhập `/start`; nếu xuất hiện giao diện hướng dẫn chọn đề tài thì cài đặt đã thành công.

---

## Bắt đầu nhanh

Một quy trình sáng tác phim ngắn điển hình:

```
/start          → Chọn thể loại, đối tượng khán giả, tông điệu, số tập
/plan      → Tạo bộ khung câu chuyện hoàn chỉnh
/characters      → Thiết kế hồ sơ nhân vật và sơ đồ quan hệ
/outline          → Tạo mục lục phân tập (kèm hook và ký hiệu)
/episode 1        → Viết kịch bản Tập 1
/review 1        → Kiểm tra chất lượng Tập 1
/episode 2-5      → Viết hàng loạt Tập 2-5
/review all      → Kiểm tra chất lượng toàn bộ tập
/compliance          → Kiểm duyệt tuân thủ
/export          → Xuất kịch bản hoàn chỉnh
/novelize all    → Chuyển kịch bản sang truyện chữ (tùy chọn)
```

### Chế độ nước ngoài

Nếu thị trường mục tiêu ở nước ngoài:

```
/overseas          → Chuyển sang tiếng Anh + định dạng Hollywood
/episode 1        → Viết theo định dạng INT./EXT.
```

---

## Cẩm nang lệnh

### `/start` — Chọn đề tài lập dự án

Khởi động quy trình sáng tác cho dự án mới, cấu hình các tham số cơ bản.

**Nội dung tương tác:**

| Mục cấu hình | Giá trị tùy chọn | Mô tả |
|--------|--------|------|
| Thể loại | 13 loại (kết hợp tối đa 2 loại) | Tổng tài bá đạo, Ngọt sủng, phục thù, xuyên không, trọng sinh, huyền nghi, cung đấu, đô thị, huyền huyễn, tận thế, học đường, công sở, ngôn tình cổ trang |
| Đối tượng khán giả | hướng nữ / hướng nam / mọi lứa tuổi | Định vị khán giả mục tiêu |
| Tông điệu | ngọt / ngược / ngọt ngược / sướng / máu lửa / hài hước | Tông chủ đạo tổng thể |
| Cái kết | HE (kết đẹp) / BE (kết buồn) / OE (kết mở) | Hướng đi câu chuyện |
| Số tập | 40 / 60 / 80 / 100 / tùy chỉnh | Tổng số tập |
| Ngôn ngữ | vi-VN / en-US | Ngôn ngữ sáng tác |
| Chế độ | domestic / overseas | Định dạng kiểu Trung hoặc định dạng nước ngoài |

**Theo dõi trạng thái:** Sau khi cấu hình xong sẽ tạo tệp `.drama-state.json`, các lệnh sau tự động đọc.

---

### `/plan` — Phương án sáng tác

Tạo bộ khung câu chuyện hoàn chỉnh, gồm 8 khối cốt lõi.

**Điều kiện tiên quyết:** Đã thực thi `/start`

**Tệp đầu ra:** `creative-plan.md`

**Các khối bao gồm:**

1. **Danh sách nhân vật** — Tên và thân phận của nhân vật chính, phản diện, vai phụ
2. **Bối cảnh câu chuyện** — Thời đại, địa điểm, môi trường xã hội
3. **Tuyến truyện** — Tuyến chính + tuyến phụ A/B, tóm tắt trong một câu
4. **Cấu trúc ba hồi** — Nhập cuộc/vướng mắc/quyết chiến và đoàn viên, sự kiện cốt lõi của từng hồi
5. **Đường cong nhịp điệu** — Tỷ lệ phân bổ số tập của Giai đoạn Khởi động/Leo thang/Bão tố/Quyết chiến
6. **Điểm chốt trả phí** — Quy hoạch vị trí tường phí (chiếm 10-15%)
7. **Ma trận cảm giác sướng** — Phối tỷ lệ 8 loại yếu tố gây sướng (tát mặt/nghịch tập/ngọt sủng/ngược tâm/huyền nghi/máu lửa/hài hước/cảm động)
8. **Thiết kế cái kết** — Loại kết thúc và phân cảnh then chốt

---

### `/characters` — Thiết kế nhân vật

Tạo hệ thống hồ sơ nhân vật hoàn chỉnh.

**Điều kiện tiên quyết:** Đã thực thi `/plan`

**Tệp đầu ra:** `characters.md`

**Nội dung bao gồm:**

- **Hồ sơ nhân vật** — Tuổi, thân phận, từ khóa tính cách, động lực cốt lõi, cung nhân vật, đặc điểm nhận diện, câu cửa miệng, câu chuyện quá khứ
- **Sơ đồ quan hệ nhân vật** — Mạng lưới quan hệ định dạng Mermaid
- **Thiết kế cung nhân vật** — Quỹ đạo trưởng thành của nhân vật
- **Tuyến tình cảm** — Các nút phát triển tình cảm của nam nữ chính
- **Phân cảnh trọng điểm** — Khoảnh khắc tỏa sáng của nhân vật
- **Hệ thống phản diện bốn lớp** — Thân phận, động cơ, mô thức hành vi, quá trình đánh bại/vạch trần của từng lớp phản diện

**Giải thích hệ thống phản diện bốn lớp:**

| Tầng | Định vị | Thời đoạn hoạt động | Ví dụ |
|------|------|----------|------|
| Tầng 1 | Phản diện nhỏ · đối đầu thường nhật | 1/4 đầu | Cô em họ/đồng nghiệp gây khó dễ cho nữ chính |
| Tầng 2 | Phản diện trung · đe dọa từng giai đoạn | 2/3 đầu | Đối thủ thương trường, tình địch |
| Tầng 3 | Phản diện lớn · đối đầu cốt lõi | Trung-hậu kỳ | Kẻ giật dây phía sau, kẻ thù gia tộc |
| Tầng 4 | Phản diện ẩn · cú lật tối thượng | Vạch trần ở 1/3 cuối | Người thân tín nhất bên cạnh |

---

### `/outline` — Mục lục phân tập

Tạo bảng mục lục phân tập hoàn chỉnh.

**Điều kiện tiên quyết:** Đã thực thi `/characters`

**Tệp đầu ra:** `episode-directory.md`

**Nội dung bao gồm:**

- Danh sách số tập được nhóm theo hồi/giai đoạn
- Mỗi tập: số tập, tiêu đề, tóm tắt một câu, loại hook, ký hiệu
- Giải thích ký hiệu: 🔥 tập trọng điểm (25-35%), 💰 điểm chốt trả phí (10-15%)
- Thông tin thống kê: phân bố loại hook, phân bố giai đoạn nhịp điệu, tỷ lệ ký hiệu

**Yêu cầu bao phủ:**

| Loại hook | Tỷ lệ tham khảo |
|----------|----------|
| Hook cảm xúc | 30-40% (hook chủ đạo của thể loại ngọt sủng) |
| Hook nút thắt | 20-30% |
| Hook nguy cơ | 10-20% |
| Hook thông tin | 10-20% |
| Hook cú lật | 5-15% |

---

### `/episode {N}` — Viết phân tập

Viết kịch bản của tập cụ thể.

**Điều kiện tiên quyết:** Đã thực thi `/outline`

**Tệp đầu ra:** `episodes/ep{NNN}.md`

**Định dạng tham số:**

```
/episode 1          → Viết Tập 1
/episode 3-5        → Viết hàng loạt Tập 3, 4, 5
/episode next       → Viết tập tiếp theo (tự động phát hiện tiến độ)
```

**Định dạng kịch bản (chế độ kiểu Trung, domestic):**

```
## Cảnh một: Địa điểm · Nội/Ngoại · Ngày/Đêm

♪ Mô tả nhạc nền

△ Toàn cảnh/Trung cảnh/Cận cảnh/Đặc tả: Mô tả khung hình

**Tên nhân vật**: (động tác/biểu cảm) Nội dung lời thoại
```

**Giải thích loại cỡ cảnh:**

| Ký hiệu | Ý nghĩa | Công dụng |
|------|------|------|
| △ toàn cảnh | Trình bày môi trường tổng thể | Đầu cảnh để thiết lập cảm giác không gian |
| △ trung cảnh | Trình bày nửa thân trên và một phần môi trường của nhân vật | Đối thoại, tương tác |
| △ cận cảnh | Trình bày khuôn mặt và thân trên của nhân vật | Biểu đạt cảm xúc |
| △ đặc tả | Trình bày chi tiết cục bộ | Đạo cụ, biểu cảm, động tác then chốt |

**Cấu trúc mỗi tập:**

- Thông tin meta phần đầu: giai đoạn thuộc về, loại hook, ký hiệu, thời lượng tham khảo, đường cong cảm xúc
- 2-5 phân cảnh (tùy thời lượng)
- Hook kết thúc (🎣 hook của tập)
- Giới thiệu tập sau (📺 giới thiệu tập sau)

---

### `/review {N}` — Kiểm tra chất lượng

Chấm điểm chất lượng năm chiều cho các tập đã viết.

**Điều kiện tiên quyết:** Tập tương ứng đã được viết

**Tệp đầu ra:** `reviews/ep{NNN}-review.md`

**Định dạng tham số:**

```
/review 1          → Kiểm tra Tập 1
/review 3-5        → Kiểm tra hàng loạt Tập 3-5
/review all        → Kiểm tra tất cả các tập đã viết
```

**Các chiều chấm điểm:** Xem [Hệ thống chấm điểm chất lượng](#hệ-thống-chấm-điểm-chất-lượng) bên dưới.

---

### `/export` — Xuất kịch bản

Tích hợp toàn bộ nội dung sáng tác thành kịch bản hoàn chỉnh được dàn trang chuyên nghiệp.

**Điều kiện tiên quyết:** Đã viết ít nhất một phần các tập

**Thư mục đầu ra:** `export/`

**Nội dung xuất:**

- Kịch bản hoàn chỉnh (sắp xếp theo tập)
- Bảng nhân vật
- Danh sách phân cảnh
- Bảng gợi ý nhạc nền

---

### `/novelize {N}` — Chuyển thành truyện chữ

Chuyển kịch bản phân tập đã viết thành truyện chữ (văn xuôi) theo văn phong truyện mạng — để đăng nền tảng đọc truyện hoặc làm nguyên liệu audiobook.

**Điều kiện tiên quyết:** Tập tương ứng đã được viết

**Tệp đầu ra:** `novel/ch{NNN}.md`

**Định dạng tham số:**

```
/novelize 1          → Chuyển Tập 1
/novelize 3-5        → Chuyển hàng loạt Tập 3-5
/novelize all        → Chuyển toàn bộ tập đã viết
/novelize next       → Chuyển chương tiếp theo chưa có bản truyện
```

**Đặc điểm chuyển thể:**

- Ngôi thứ ba bám sát góc nhìn nhân vật chính, bổ sung nội tâm hợp lý
- Bỏ toàn bộ ký hiệu kịch bản (`△` cỡ cảnh, `♪` nhạc, tiêu đề cảnh, nhãn tên, meta, hook)
- Thoại chuyển sang ngoặc kép kèm lời dẫn/động tác; chuyển cảnh bằng `* * *`
- Giữ tên riêng Hán-Việt & bối cảnh Trung Quốc; trung thành cốt truyện, không bịa tình tiết mới
- Độ dài tự nhiên ~2.500–3.200 chữ/chương (≈ 1 chương truyện mạng cỡ vừa)

**Ước tính:** mỗi tập kịch bản ≈ 1 chương ~3.000 chữ ≈ ~18–20 phút audiobook (`phút ≈ số chữ ÷ 160`).

---

### `/overseas` — Chế độ nước ngoài

Chuyển sáng tác sang tiếng Anh + định dạng chuẩn Hollywood.

**Thay đổi định dạng:**

| Yếu tố | Định dạng kiểu Trung | Định dạng nước ngoài |
|------|----------|----------|
| Dòng đầu cảnh | `## Cảnh một: Phòng khách · Nội · Ngày` | `## Scene 1: INT. LIVING ROOM - DAY` |
| Cỡ cảnh | `△ Toàn cảnh:` | `WIDE SHOT:` |
| Nhạc nền | `♪ Piano tươi tắn` | `♪ Upbeat piano melody` |
| Đối thoại | `**Tô Niệm**: (mỉm cười) Xin chào` | `**SU NIAN**: (smiling) Hello` |

**Thích ứng văn hóa:**

- Tên nhân vật chuyển sang phiên âm/tên tiếng Anh
- Mô tả phân cảnh thích ứng với nhận thức của khán giả phương Tây
- Nhịp điệu cốt truyện thích ứng với thói quen xem của khán giả nước ngoài
- Nội dung nhạy cảm về pháp lý/văn hóa được tự động điều chỉnh

---

### `/compliance` — Kiểm duyệt tuân thủ

Kiểm duyệt tuân thủ toàn bộ phim, phát hiện rủi ro tiềm ẩn.

**Điều kiện tiên quyết:** Đã có phương án sáng tác hoặc nội dung phân tập

**Tệp đầu ra:** `compliance-report.md`

**Các chiều kiểm tra:**

| Chiều | Nội dung kiểm tra |
|------|----------|
| Phát hiện lằn ranh đỏ | Nhạy cảm chính trị, tô vẽ tội phạm phạm pháp, sắc tình bạo lực, kỳ thị lăng mạ |
| Nội dung rủi ro cao | Liên quan trẻ vị thành niên, tôn giáo dân tộc, sự kiện lịch sử, y tế pháp luật |
| Kiểm tra năng lượng tích cực | Định hướng giá trị quan, tác động xã hội, ý nghĩa giáo dục |
| Quảng cáo cài cắm | Tính tuân thủ của quảng cáo cài cắm, cách thức lộ thương hiệu |

---

## Cấu trúc thư mục làm việc

Sau khi thực thi quy trình sáng tác, thư mục làm việc sẽ sinh ra các tệp sau:

```
your-project/
├── .drama-state.json        # Tệp theo dõi trạng thái (tự động tạo)
├── creative-plan.md          # Phương án sáng tác
├── characters.md             # Thiết kế nhân vật
├── episode-directory.md      # Mục lục phân tập
├── episodes/                 # Thư mục kịch bản phân tập
│   ├── ep001.md
│   ├── ep002.md
│   └── ...
├── novel/                    # Bản truyện chữ (nếu chạy /novelize)
│   ├── ch001.md
│   ├── ch002.md
│   └── ...
├── reviews/                  # Thư mục báo cáo kiểm tra
│   ├── ep001-review.md
│   └── ...
├── compliance-report.md      # Báo cáo tuân thủ
└── export/                   # Thư mục xuất
    └── ...
```

**Ví dụ tệp trạng thái `.drama-state.json`:**

```json
{
  "currentStep": "episodes",
  "genre": ["Tổng tài bá đạo", "Ngọt sủng"],
  "audience": "hướng nữ",
  "tone": "ngọt ngược",
  "totalEpisodes": 60,
  "completedEpisodes": [1, 2],
  "language": "vi-VN",
  "mode": "domestic",
  "dramaTitle": "Cưng Chiều Em Tận Xương Tuỷ"
}
```

---

## Kho tri thức tham khảo

Kỹ năng tích hợp sẵn 8 tài liệu tham khảo chuyên nghiệp, bao phủ tri thức cốt lõi của sáng tác phim ngắn:

| Tệp | Số dòng | Nội dung |
|------|------|------|
| `genre-guide.md` | 195 | Yếu tố cốt lõi, phân đoạn kinh điển, mẫu nhịp điệu, phong cách lời thoại của 13 thể loại |
| `opening-rules.md` | 205 | Quy tắc 30 giây vàng mở đầu, 5 mô thức mở màn, công thức cấu trúc 3 tập đầu |
| `rhythm-curve.md` | 263 | Đường cong nhịp điệu bốn giai đoạn, công thức phân bổ số tập, thiết kế sóng cảm xúc |
| `hook-design.md` | 310 | Phương pháp thiết kế 5 loại hook, chiến lược kết hợp, tần suất sử dụng tham khảo |
| `paywall-design.md` | 220 | Chiến lược chọn điểm chốt trả phí, thiết kế ngưỡng cảm xúc, phân tích tỷ lệ chuyển đổi ở các vị trí khác nhau |
| `satisfaction-matrix.md` | 319 | Định nghĩa 8 loại yếu tố gây sướng, gợi ý phối tỷ lệ theo thể loại, tính mật độ cảm giác sướng |
| `villain-design.md` | 319 | Hệ thống phản diện tăng tiến bốn lớp, kỹ thuật thiết kế phục bút, kiểm soát nhịp vạch trần |
| `compliance-checklist.md` | 295 | Danh sách lằn ranh đỏ, nhận diện nội dung rủi ro cao, gợi ý chỉnh sửa tuân thủ |

---

## Hệ thống chấm điểm chất lượng

Lệnh `/review` sử dụng chấm điểm năm chiều, mỗi chiều 1-10 điểm, tổng điểm 50 điểm.

### Các chiều chấm điểm

| Chiều | Trọng số | Tiêu chí đánh giá |
|------|------|----------|
| Nhịp điệu | 10 điểm | Nhịp chuyển cảnh, mật độ thông tin, nhập cảnh trong 30 giây đầu, hook kết thúc |
| Điểm sướng | 10 điểm | Mật độ yếu tố gây sướng, thiết kế cao trào cảm xúc, cảm giác thỏa mãn của khán giả |
| Lời thoại | 10 điểm | Cá tính hóa ngôn ngữ nhân vật, thiết kế câu vàng, sử dụng lời ngoài hình |
| Định dạng | 10 điểm | Chuẩn ngôn ngữ cỡ cảnh, gợi ý nhạc nền, ghi chú dòng đầu cảnh, ghi chú nhân vật |
| Tính liền mạch | 10 điểm | Nhất quán với hồ sơ nhân vật, ăn khớp với tập trước tập sau, thu hồi phục bút |

### Tiêu chí xếp hạng

| Tổng điểm | Xếp hạng | Mô tả |
|------|------|------|
| 45-50 | Xuất sắc | Có thể đưa vào quay ngay |
| 38-44 | Tốt | Có thể dùng sau khi chỉnh nhẹ |
| 30-37 | Đạt | Cần sửa các vấn đề cụ thể |
| 25-29 | Cần cải thiện | Tồn tại vấn đề mang tính cấu trúc |
| <25 | Cần viết lại | Không đạt chuẩn, khuyến nghị sáng tác lại |

### Nội dung báo cáo kiểm tra

- Bảng chấm điểm năm chiều (kèm nhận xét chi tiết từng mục)
- Danh sách điểm sáng (3-5 thiết kế đáng giữ lại)
- Danh sách vấn đề (phân cấp: ⛔ chặn / ⚠️ đề xuất / ℹ️ chỉnh nhẹ)
- Phân tích độ thích ứng nhịp điệu toàn phim (biểu đồ sóng cảm xúc ASCII)
- Sắp xếp thứ tự ưu tiên các đề xuất chỉnh sửa

---

## Ví dụ đầu ra

Dưới đây là các đoạn ví dụ được sáng tác bằng kỹ năng này (trích từ dự án thử nghiệm 《Cưng Chiều Em Tận Xương Tuỷ》):

### Đoạn kịch bản phân tập

```markdown
## Cảnh một: Tiệm Bánh Ngọt Niệm Niệm · Nội · Ngày

♪ Nhạc nền piano tươi tắn, phảng phất chút uể oải kiểu tiểu khúc Pháp

△ Toàn cảnh: Một tiệm bánh ngọt khu dân cư không lớn nhưng bài trí ấm cúng, ánh đèn vàng ấm,
tường dán đầy giấy nhớ lời nhắn của khách, trong tủ kính bày đủ loại bánh ngọt tinh tế.

△ Trung cảnh: **Tô Niệm** (26 tuổi, tóc đuôi ngựa, tạp dề dính bột) đang cúi người
xếp một khay bánh tart chanh vừa ra lò vào tủ, động tác nhẹ nhàng.

**Tô Niệm**: (tự lẩm bẩm, hài lòng ngắm khay bánh tart chanh)
Mẻ hôm nay độ chua vừa đúng, lão Trần đầu bạc chắc chắn lại mua ba cái cho xem.
```

### Đoạn kiểm tra chất lượng

```
| Chiều    | Điểm  | Đánh giá |
|---------|-------|------|
| Nhịp điệu | 8/10  | Bốn màn phân bổ nhịp hợp lý |
| Điểm sướng | 7/10  | Định vị tập dẫn dắt chính xác |
| Lời thoại | 9/10  | Lời thoại bám sát tính cách nhân vật |
| Định dạng | 9/10  | Ngôn ngữ cỡ cảnh chuẩn và đầy đủ |
| Tính liền mạch | 9/10  | Nhất quán cao với hồ sơ nhân vật |

Tổng điểm: 42/50 ⭐⭐⭐⭐ Tốt
```

---

## Chi tiết kỹ thuật

### Kiến trúc kỹ năng

```
short-drama/
├── SKILL.md              # Tệp đầu vào của kỹ năng (572 dòng)
└── references/           # Kho tri thức tham khảo (8 tệp)
    ├── compliance-checklist.md
    ├── genre-guide.md
    ├── hook-design.md
    ├── opening-rules.md
    ├── paywall-design.md
    ├── rhythm-curve.md
    ├── satisfaction-matrix.md
    └── villain-design.md
```

- **Tổng cộng:** 9 tệp, 2698 dòng, khoảng 150KB
- **Không phụ thuộc:** Tệp quy tắc Markdown thuần túy, không cần cài đặt gói bổ sung
- **Tải theo nhu cầu:** Tài liệu tham khảo được tải động theo điều kiện kích hoạt của lệnh, không nạp toàn bộ vào ngữ cảnh

### Cơ chế tải tài liệu tham khảo

| Lệnh | Tài liệu tham khảo được tải |
|------|----------------|
| `/start` | genre-guide.md |
| `/plan` | genre-guide.md, rhythm-curve.md, paywall-design.md, satisfaction-matrix.md |
| `/characters` | villain-design.md |
| `/outline` | rhythm-curve.md, hook-design.md, paywall-design.md |
| `/episode {N}` | opening-rules.md (khi ở Tập 1-3), hook-design.md |
| `/review {N}` | rhythm-curve.md, hook-design.md, satisfaction-matrix.md |
| `/compliance` | compliance-checklist.md |
| `/overseas` | — |
| `/export` | — |
| `/novelize {N}` | — |

### Tính tương thích

- Tương thích với mọi trợ lý lập trình AI hỗ trợ cấu trúc thư mục Skills (Claude Code, Codex CLI, Gemini CLI, v.v.)

---

## Lời cảm ơn

Phương pháp luận sáng tác và tri thức ngành của kỹ năng này tham khảo các thực hành chuyên nghiệp trong lĩnh vực biên kịch phim ngắn, bao gồm:

- Lý thuyết thiết kế hook của ngành phim ngắn
- Công thức đường cong nhịp điệu của văn học mạng
- Hệ thống phản diện tăng tiến bốn lớp của biên kịch điện ảnh - truyền hình
- Các quy phạm liên quan đến kiểm duyệt nội dung của Tổng cục Phát thanh Truyền hình Trung Quốc

Cảm ơn [binghe](https://x.com/binghe) vì những khám phá và chia sẻ theo hướng biên kịch có sự hỗ trợ của AI, đã mang lại nguồn cảm hứng cho dự án này.

---

## Giấy phép

Dự án này áp dụng giấy phép mã nguồn mở [MIT License](LICENSE).

Bạn có thể tự do sử dụng, chỉnh sửa và phân phối bộ kỹ năng này, nhưng vui lòng giữ lại tuyên bố giấy phép gốc.
