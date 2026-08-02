---
type: arc-review
arc: 1
chapters: [1, 2, 3]
verdict: PASS
chapterScores: [45, 45, 45]
average: 45.0
---

# Review cấp arc — Arc 1: "Di vật của người còn sống"

| Chương | Điểm | Vòng chấm |
| --- | --- | --- |
| 001 — Ô người quá cố | 45/50 | 2 vòng (39 → 45) |
| 002 — Bốn trăm tấm thẻ ngà | 45/50 | 1 vòng |
| 003 — Ai có quyền vứt nó đi | 45/50 | 1 vòng |
| **Trung bình** | **45.0/50** | |

**Kết luận arc: ĐẠT.** Arc nổ đúng chỗ đã hứa, sáu thread đóng/mở không lệch một
dòng, bậc điểm sướng leo thật chứ không leo trên giấy, và ba hook không trùng loại
nào. Chất lượng phẳng đều ở mức 45 qua cả ba chương — không có chương yếu.

Vấn đề xuyên chương thật sự chỉ có **hai**, và cả hai đều là vấn đề "thiếu" chứ
không phải "sai": phản diện tầng 2 bị hạ trước khi người đọc kịp ghét, và một thiết
kế thời gian rất đẹp bị bỏ không ai nhặt. Ngoài ra là một danh sách nợ tài liệu.

---

## 1. Sáu thread — khớp tuyệt đối

| ID | Bảng khai báo (`arc01.md`) | Thực giao | |
| --- | --- | --- | --- |
| T01 | Mở ch.1 → đóng ch.3 (bản án rút, thân phận khôi phục) | mở ch.1, đóng ch.3 | ✅ |
| T02 | Mở ch.1 → đóng ch.3 (cô biết vì sao anh tìm sáu năm) | mở ch.1, đóng ch.3 | ✅ |
| T03 | Mở ch.1 → đóng ch.3 (thành vật chứng trên bàn thờ) | mở ch.1, đóng ch.3 | ✅ |
| T04 | Mở ch.2 → **để mở**, chỉ hé ba giây ở vĩ thanh | mở ch.2, hé ch.3, **không đóng** | ✅ |
| T05 | Mở ch.1 → đóng ch.3 (chữ ký ô người thân xác nhận) | mở ch.1, đóng ch.3 | ✅ |
| T06 | Mở ch.1 → đóng ch.3 (tiệm đóng, mở lại dưới tên hai người) | mở ch.1, đóng ch.3 | ✅ |

`bible/threads.json` khớp hoàn toàn với ba tệp recap và với văn bản ba chương. T04
ghi `status: open` kèm nguyên do cố ý để mở — đúng thứ một bible cần lưu để người
đọc lại sau này không tưởng là sót. Vệ sinh bible sạch, không có drift.

⚪ **Nợ tài liệu:** bảng "Thread lớn" trong `arc-map.md` chỉ liệt kê T01–T05, thiếu
T06. Việc này đã được `arc01.md` ghi nhận và xử lý có ý thức ngay từ đầu (*"T06 là
id kế tiếp, dành cho tuyến phụ B... mà bảng thread lớn của arc-map không cấp id"*),
nên không phải lỗi phát sinh. Nhưng arc đã đóng, arc-map nên bổ sung T06 để bảng
thread cấp arc là bảng đầy đủ.

## 2. Điểm nổ — đúng như arc-map hứa, kể cả điều khoản khó nhất

`arc-map.md` mô tả điểm nổ bằng bảy yếu tố. Cả bảy đều có mặt:

lễ giỗ lần thứ sáu ✅ · họ hàng và phóng viên ✅ · thùng vô chủ đặt lên bàn thờ ✅ ·
mở sổ nghề Tô Mạn ✅ · ngày ký sớm hơn tai nạn mười một ngày ✅ · **do lựa chọn của
cô, không phải do ai cứu** ✅ · **trả giá bằng chính tiệm Vãn Đăng** ✅

Hai yếu tố in đậm là hai yếu tố dễ hỏng nhất và cả hai được giữ nghiêm:

**Không ai cứu cô.** Cố Trầm Chu ngồi hàng ghế cuối *"từ trước cả khi cô bước vào
cửa"* (ch3 dòng 222) và không làm gì cho tới khi cô hỏi câu thứ ba. Toàn bộ cuộc
công kích — đối chiếu số hợp đồng, rọc phong bì, đọc ngày ký, bẻ lời chối bằng dấu
giáp lai ba liên — do cô làm một mình trước một gian sảnh thù địch. Đây là chỗ mà
một bản nháp kém sẽ cho nam chính bước ra sớm hai mươi dòng và giết chết cả arc.

**Cô trả giá thật.** Tiệm đóng cửa, và thông báo dán cửa kính do chính cô viết, ghi
rõ lý do là chủ tiệm vi phạm điều khoản bảo mật do chính tiệm đặt ra (ch3 dòng 244).
Không có đường thoát nào được cấp cho cô. Di sản "không thể đảo ngược" mà arc-map
liệt kê cũng giao đủ: khôi phục pháp lý, Thẩm Tú Manh rời Cố Thị, biển mới mang tên
hai người.

## 3. Bậc điểm sướng ★★☆ → ★★★ → ★★★★★ — leo thật, đo được trên ba trục

Không phải chỉ leo bằng nhãn. Ba trục độc lập cùng tăng:

| | Ch.1 ★★☆ | Ch.2 ★★★ | Ch.3 ★★★★★ |
| --- | --- | --- | --- |
| **Người chứng kiến** | 2 người trong phòng | 2 khách + phản diện, trong tiệm chật | cả gian sảnh, hội đồng, phóng viên ngoài rào |
| **Phản diện mất gì** | (chưa có phản diện) | thể diện | quyền lực, chức vụ, cả phe |
| **Cô giành được gì** | một câu trả lời | giữ được mặt bằng (rồi tự trả lại) | trả lại một cái tên cho một con người |

Loại điểm sướng cũng luân phiên đúng nguyên tắc *"điểm sướng cùng loại không xuất
hiện liên tục"*: ch1 bùng nổ cảm xúc (ngọt nhỏ) → ch2 tát mặt phục thù → ch3 vén màn
âm mưu chồng áp đảo thân phận chồng bùng nổ cảm xúc.

Đáng khen nhất là **ch2 không bị thổi lên ★★★★**. Cố Vân Kiêu mất mặt nhưng giữ
nguyên chức; cú tát mặt gói gọn trong một gian tiệm với hai người chứng kiến. Giữ
đúng bậc ở chương giữa là thứ khó hơn viết to — thổi ch2 lên thì ch3 hết chỗ leo.

## 4. Ba hook — không nhàm, và craft đi lên đều

| Ch | Loại | Nội dung cắt | Có bị giải thích không |
| --- | --- | --- | --- |
| 1 | cảm xúc | ngày anh đọc trùng trang cuối sổ mẹ | ban đầu **có** — đã cắt ở vòng 2 |
| 2 | nút thắt | bốn trăm tấm thẻ, nét móc cô bỏ năm 21 tuổi | không |
| 3 | cú lật | chiếc nhẫn bạc, ba giây | không |

Ba loại khác nhau, đúng thứ tự `novel-plan.md` khai. Không vi phạm luật "3 chương
liên tiếp không dùng cùng loại hook".

**Craft hook đi lên đơn điệu qua arc** — đây là bằng chứng vòng chấm có tác dụng
thật: ch1 phải cắt bỏ đoạn nối hộ ở vòng 2; ch2 tự dựng hook bằng chuỗi suy luận ba
dữ kiện rời và không giải thích một chữ; ch3 giao hook bằng một hình ảnh trần, còn
lặp **nguyên văn** cụm tả nhẫn của ch1 (*"trơn, mỏng, không hoa văn"*) để thưởng
người đọc nhớ dai. Bài học của vòng chấm chương 1 được áp dụng ở đúng chỗ khó nhất.

Cường độ hiệu chỉnh đúng: hook mạnh nhất về mặt níu chân nằm ở ch2 (điểm trả phí),
còn hook ch3 cố tình **không** phải cliffhanger mà là một vệt lạnh đọng lại — đúng
điều `arc-map.md` dặn (*"một hình ảnh ba giây chứ không phải một câu hỏi bắt người
đọc phải chờ chương tiếp theo"*).

⚪ **Một quan sát cho arc sau:** cả ba hook cùng một *hình dạng* — một vật/dòng chữ
được nhận diện và nó lật lại nghĩa của mọi thứ phía trước (một ngày trùng một ngày,
một nét chữ hoá ra là của mình, một chiếc nhẫn khớp một dòng ghi chép). Với truyện
lấy "đồ vật giữ bằng chứng về người từng sống" làm premise thì đây là chữ ký chứ
không phải tật, và ba chương thì chưa kịp mỏi. Nhưng arc dài hơn sẽ cần xen một hook
khác dạng (nguy cơ, hoặc lựa chọn) để không thành công thức.

## 5. Trôi nhịp qua ba chương — đều, một chỗ hụt

Bốn giai đoạn của `arc-map.md` rơi đúng vị trí đã map: khởi động nửa đầu ch1, leo
thang nửa sau ch1, bão tố trọn ch2 với điểm trả phí ở cuối, quyết chiến ch3 mở bằng
tất toán nút thắt phòng khoá ngay 13% đầu chương.

Ba chương đồng đều về hình thể: mỗi chương 3 khối cảnh, độ dài 2.600–2.800 chữ, đều
nằm trong dải 2.500–3.200 của `chapter-craft.md`. Không chương nào phình hay hụt.

Chuyển giao giữa các chương là chỗ mạnh bất ngờ. Cả hai mối nối đều **nối bằng một
hành vi né**, không bằng tóm tắt:

- ch1 → ch2: *"Cô đóng cuốn sổ lại trước khi kịp đọc hết dòng thứ hai."*
- ch2 → ch3: *"Cô không quay đầu lại."*

Cả hai đều phản ứng trước và trả lời sau, đúng luật mở chương, và cả hai đều đặc
trưng nhân vật (người bốn năm không dám mở sổ của mẹ).

⚪ Mặt trái: **hai chương liên tiếp mở bằng cùng một động tác tâm lý.** Hai lần thì
là chân dung, ba lần sẽ là công thức. Nếu pipeline chạy arc tiếp, chương mở arc sau
nên vào bằng một cửa khác.

🔴 **Chỗ hụt duy nhất của cả arc nằm đúng ở trục xoay của nó** — ch3 dòng 96-104.
Cung nhân vật mà `characters.md` khoá là *"người thi hành quy tắc → người hiểu quy
tắc dùng để làm gì → người tự tay phá quy tắc và chịu giá"*, tức khoảnh khắc cô
quyết định phá lệ là đỉnh của cả arc về mặt nhân vật. Chương trình bày hai vế lý lẽ
cân bằng rồi cắt thẳng sang *"Ba giờ sáng, cô mở điện thoại..."*. Người đọc không có
mặt lúc cán cân đổ, và không một tell thân thể nào đánh dấu nó.

Đây là ghi chú 🔴 trong `ch003-review.md` chưa được xử trước khi canonize. Ở cấp arc
nó nặng hơn ở cấp chương: toàn bộ ba chương dồn về khoảnh khắc ấy, và khoảnh khắc ấy
là chỗ duy nhất trong arc kỹ thuật thân-thể-trước bị bỏ.

## 6. Lặp mô-típ & câu chữ giữa các chương

### Tật so sánh định nghĩa — KHÔNG tái phát

| | Ch.1 (bản sửa) | Ch.2 | Ch.3 | Trần |
| --- | --- | --- | --- | --- |
| So sánh định nghĩa | 5 | 3 | 4 | 4-5 |
| Khuôn "đến mức" | 2 | 1 | 2 | (theo dõi) |

Không chương nào vượt trần. Xu hướng phẳng, không bò lên. Điều cấm số 1 của style
guide được giữ suốt arc.

⚠️ **Nhưng có một dạng lặp mà bộ đếm không bắt được, và chỉ nhìn ở cấp arc mới
thấy:** *vế được so sánh tới* đang trùng nhau. Sáu trên bảy so sánh của ch2 và ch3
đều lấy **hành vi giấy tờ** làm vế so sánh — ghi vào đầu như ghi vào phiếu, đọc như
đọc văn bản, giọng như đọc bảng kê, đọc như đọc tờ khai người lạ, chữ vuông vức như
chữ điền giấy tờ, giấy nháp kẻ ô như phiếu nhận việc.

Về chủ đề thì đây chính là ẩn dụ trung tâm của truyện (đời người là những cái ô phải
điền) và đúng mệnh lệnh "con mắt nghề là chất liệu tả chủ đạo". Nhưng người đọc tới
ch3 đã nghe "như một thao tác giấy tờ" lần thứ sáu. Trần đếm số lần thì kiểm soát
được **tần suất**, không kiểm soát được **độ đa dạng của miền so sánh**.

**Đề xuất bổ sung vào style guide nếu chạy arc tiếp:** ngoài trần 4-5 lần/chương,
thêm một dòng — không quá 2 lần mỗi chương lấy cùng một miền làm vế so sánh; miền
giấy tờ đã dùng dày, arc sau nên mượn miền khác (chất liệu, thời tiết, cơ thể).

### Mô-típ tái xuất — quản tốt, tất cả đều tiến chứ không lặp

**Đôi găng cotton trắng** là mô-típ hay nhất arc và ba lần dùng ba nghĩa khác nhau:
ch1 đeo để nâng chiếc ca (nghi thức nghề) → ch2 đeo để chạm vào tiền của Cố Vân Kiêu
(vũ khí: xếp tiền hắn cùng hạng với di vật) → ch3 quên cởi, đeo trắng suốt đường về
phố Trường Nhạc (thất thần). Cùng một vật, ba chức năng, leo dần.

**Lỗi nghề nghiệp làm phương tiện trả cảm xúc lớn** — nguyên tắc được style guide
khoá và giữ trọn ba chương với ba biến thể không lặp chi tiết: viết hỏng nét móc →
xỏ ngược găng trái → quên cởi găng.

⚪ Lưu ý nhỏ: hai biến thể sau đều là găng. Chưa thành lặp vì hai hành động khác
nhau, nhưng nếu có chương thứ tư thì tell không được là găng nữa.

**Đọc người qua cơ học ngòi bút** đi lên đều và gánh việc nặng dần: nét chữ nghiêng
của mẹ (ch1) → nét bút run ở dòng ghi thừa, anh nhìn tay cô viết (ch2) → cái móc hất
lên cô bỏ năm 21 tuổi, hai tấm thẻ hai mẹ con trên cùng một nắp thùng, chữ vuông vức
anh dùng để tỏ tình (ch3). Đây là chữ ký thật của bộ này.

**"Cửa mở ra trước khi cô kịp bấm chuông"** lặp nguyên văn ch1/ch2 — cố ý, và là
phục bút T04 hạng nặng (hai lần Kỷ Hàm ở sẵn phía trong một cánh cửa). Giữ.

**Câu hỏi thứ ba dùng hai lần** (ch1 cho tấm thẻ, ch3 cho một con người) — không
phải lặp mà là cấu trúc: anh trả lời cùng một câu hỏi hai lần, lần sau bằng cách
đứng dậy. Lần một làm cho lần hai có sức.

⚪ **Số ba bão hoà.** ba ngày, ba câu hỏi, ba liên, ba cụm số, ba lần bấm máy, ba
giây, hai giây, ba bước. Phần lớn đọc ra là hoạ tiết chứ không phải tật, vì ba câu
hỏi là xương sống nên các bộ ba khác cộng hưởng theo. Chỉ ghi để theo dõi.

## 7. Vấn đề xuyên chương thật sự

### 🔴 A. Phản diện tầng 2 bị hạ trước khi người đọc kịp ghét

Đây là vấn đề xuyên chương lớn nhất của arc, và nó có một đường dẫn rõ ràng qua ba
tài liệu:

`arc-map.md` hoạch định Thẩm Tú Manh *"lộ mặt cuối chương 2 bằng một cuộc gọi lịch
sự"*. Đề cương chương 2 trong `arc01.md` **không có beat ấy**. Chương 2 bám đề cương
của nó — đúng quy trình, không trách được. Tôi nêu độ vênh này ở `ch002-review.md`
kèm hai đường xử; không đường nào được chọn. Tôi nêu lại ở `ch003-review.md` kèm
đường vá rẻ nhất (thêm cho bà một lượt thoại bằng câu cửa miệng có sẵn trong hồ sơ);
cũng không được xử.

Kết quả đo được trên trang: Thẩm Tú Manh lên trang ở ch3 dòng 132 và bắt đầu sụp ở
dòng 164. **32 dòng để dựng rồi hạ một phản diện tầng 2.** Cả hai đòn của bà ở
chương 2 đều vô danh theo đúng thiết kế, nên người đọc bước vào cảnh sụp đổ mà không
mang theo một chút căm nào.

Hệ quả: cảnh nổ ăn bằng **cú sốc** (ngày ký sớm mười một ngày) thay vì bằng **hả
hê**. Vẫn là cảnh mạnh — tràng hạt rơi, đám đông dạt ra, ba cuộc gọi không ai bắt
đều viết rất tốt — nhưng `satisfaction-matrix.md` xếp "hành vi ngông cuồng trước đó
của phản diện phải khiến khán giả nhớ sâu" vào loại bắt buộc cho bậc ★★★★★, và vế
ấy trống.

Đây là dạng lỗi mà **chỉ review cấp arc mới quy được trách nhiệm**: không chương nào
sai, chỗ sai nằm ở khe giữa arc-map và đề cương chương.

**Đường xử nếu còn sửa được:** thêm một lượt thoại cho bà ở ch3 dòng 138 bằng đúng
câu cửa miệng đã cấp trong `characters.md` — *"Con nhà làm nghề này thì nên biết chỗ
nào không nên bới."* Không đụng cấu trúc, không đụng chương 2, và cho người đọc đúng
cái đang thiếu: một câu để ghét trước khi tràng hạt rơi.

### 🔴 B. Một thiết kế thời gian rất đẹp không ai nhặt

Dựng lại mốc thời gian toàn arc từ ba chương:

```
ngày 1 (ch1)  — cô lên tầng 39 lần đầu
ngày 2 (ch2)  — chiếc áo len, cú hoá đơn, trả lại hợp đồng thuê
ngày 3 (ch2→ch3) — đóng thùng cuối, chìa khoá, phòng bốn trăm tấm thẻ
ngày 4 (ch3)  — 7 giờ sáng: lễ giỗ lần thứ sáu, tức 14 tháng 3
```

Nghĩa là **hợp đồng ba ngày được đếm ngược sao cho kết thúc vào đúng đêm trước lễ
giỗ của chính anh.** Anh thuê người dọn di vật của mình trong ba ngày cuối cùng
trước ngày cả gia tộc tưởng niệm cái chết của anh. Không có chỗ nào trong ba chương
mâu thuẫn với mốc này, nên đây là thiết kế có thật, và nó rất đẹp.

Nhưng **không nhân vật nào, không câu nào chạm vào nó.** Chỗ lẽ ra phải nhặt là ch3
dòng 50, đoạn cô rà lại mọi thứ và kết luận *"Không có chỗ nào là tình cờ, chưa từng
có chỗ nào là tình cờ."* Danh sách của cô có lời khen về đánh giá trên mạng, có ấm
trà lài, có cái hợp đồng hai ô một tên — **không có ngày tháng**. Người phụ nữ vừa
mới ba giờ sáng tra ra ngày lễ giỗ, và không nhận ra ba ngày công của mình được đếm
lùi từ đó.

Một mệnh đề thêm vào dòng 50, hoặc một câu ở dòng 104-106 lúc cô đọc tin lễ giỗ, là
đủ. Đây là món lãi nằm sẵn trên bàn mà arc quên thu.

## 8. Nợ tồn — danh sách hợp nhất

Ba việc đầu là ghi chú 🔴/⚪ từ review chương chưa được xử trước khi canonize; năm
việc sau là nợ tài liệu.

| # | Việc | Ở đâu | Loại |
| --- | --- | --- | --- |
| 1 | *"tay áo xắn tới khuỷu"* đá với đặc điểm khoá *"sơ mi cài kín cổ tay che vết sẹo bỏng cẳng tay trái"*, đồng thời thủng độ tin POV | `ch002.md:16` | 🔴 văn bản |
| 2 | Thiếu khoảnh khắc quyết định phá lệ | `ch003.md:96-104` | 🔴 văn bản |
| 3 | Thẩm Tú Manh thiếu một câu để người đọc ghét | `ch003.md:138` | 🔴 văn bản |
| 4 | Vết sẹo bỏng: đặc điểm nhận diện đi hết 3 chương không dùng lần nào, kể cả ở chương kể trọn vụ chìm tàu | `characters.md` | ⚪ dùng hoặc gạch |
| 5 | Xuất xứ tấm thẻ lồng khung: đề cương còn giữ bản cũ, chương 3 đã thay bằng phương án ba-tấm-tách-bạch đúng hơn | `arc01.md:65` | ⚪ cập nhật theo chương |
| 6 | Bảng "Thread lớn" thiếu T06 | `arc-map.md` | ⚪ bổ sung |
| 7 | Câu di sản *"trong nhà họ Cố từ nay có một người biết rằng chìa khoá thứ ba chưa bao giờ được thu hồi"* đọc mơ hồ — nếu "một người" là Kỷ Hàm thì đúng, nếu hiểu là có ai đó nghi ngờ thì trái với ràng buộc "không ai trong truyện nhận ra" | `arc-map.md:28` | ⚪ làm rõ chữ |
| 8 | Trần "1-2 câu vàng/chương" bị vượt ở ch2 (3) và ch3 (5) mà không gây hại lần nào | `style-guide.md:26` | ⚪ sửa luật cho khớp thực tế |

Về mục 8: khi một điều luật bị chương hay nhất vi phạm mà không ai thấy hại, thì lỗi
nằm ở con số chứ không ở chương. Đề xuất sửa thành **2 câu cho chương thường, 4 cho
chương kết arc**.

Về mục 5: đây là ca đáng ghi nhận theo hướng tốt — chương 3 phát hiện đề cương tự
mâu thuẫn (một tấm thẻ không thể vừa nằm trên thùng trong kho tiệm suốt sáu năm, vừa
treo khung ở tầng 39, vừa ở bên anh trong mười một tháng nằm viện) và tự giải bằng
cách tách ba tấm ba đường đi. Chương đúng, tài liệu sai; cập nhật tài liệu.

## 9. Ba thứ arc này làm được mà nên đóng gói lại thành luật

1. **Ngọt trả bằng động tác nghề, không bằng lời đường mật.** Anh cất bảng giá của
   cô vào thùng thứ tư *"giữa những món đã trả lời được cả ba câu hỏi"* (ch2); anh
   tỏ tình bằng một dòng ghi chú ngoài mẫu viết bằng giọng biểu mẫu (ch3). Toàn arc
   đúng một cái ôm, không một nụ hôn trên trang — ràng buộc trong `characters.md`
   được giữ tuyệt đối, và chính sự kiệm ấy làm dòng ghi chú ngoài mẫu nổ được.

2. **Quy tắc của người đã khuất vừa là động cơ vừa là giá phải trả.** Lệ "giấy tờ
   của người ta thì đọc trước mặt người ta" ép cảnh mở bom phải diễn ra công khai;
   điều khoản bảo mật mà cô dùng làm vũ khí ở ch2 chính là điều khoản cô phá ở ch3
   và trả giá bằng tên tiệm. Một bộ quy tắc gánh cả ba việc: dựng nhân vật, dựng vũ
   khí, dựng bi kịch. Đây là thứ đáng chép lại làm khuôn cho truyện sau.

3. **Phục bút twist chỉ được là quan sát trung tính có lối chối tội tự nhiên.** Kỷ
   Hàm đi trọn ba chương, ba phục bút bắt buộc đều giao, không một lần nào POV cắm
   cờ nghi ngờ, không một câu thoại nào đổi giọng, và không nhân vật nào trong truyện
   nhận ra — kể cả sau khi dòng ghi về chiếc nhẫn được đọc to giữa sảnh. Ngân sách
   nhắc chiếc nhẫn được quản chặt tới mức đếm được: ch1 một lần, ch2 một lần, ch3
   đúng hai lần (bằng chứng + vĩ thanh). Đây là mẫu chuẩn cho mọi nhân vật twist về
   sau.
