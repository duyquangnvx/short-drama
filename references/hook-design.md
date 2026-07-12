# Cẩm nang thiết kế hook

## Triết lý cốt lõi: Mỗi đoạn kết tập là một cánh cửa

Xem xong một tập, ngón tay khán giả treo lơ lửng trên màn hình — lướt đi hay xem tiếp? Quyết định này được đưa ra trong 10 giây cuối cùng. Vai trò của hook chính là làm cho ngón tay đó "lướt không nổi".

**Công thức hook:** Tạo ra một câu hỏi mà khán giả "buộc phải biết đáp án", rồi — không đưa đáp án.

---

## 5 loại hook

### Loại một: Hook nút thắt

**Định nghĩa một câu:** Ném ra một nghi vấn then chốt, đáp án để dành đến tập sau

**Tình huống áp dụng:** Dùng chung cho mọi thể loại, là loại hook cơ bản nhất và cũng hiệu quả nhất

**Cơ chế:** Dựng kỳ vọng → tiến gần đáp án → cắt ngang ngay trước khi hé lộ

**Các dạng con:**

| Dạng con | Mô tả | Ví dụ |
|--------|------|------|
| Nút thắt danh tính | Thân phận thật của một người sắp được hé lộ | Anh ta từ từ tháo mặt nạ xuống—— |
| Nút thắt kết quả | Kết quả của một sự việc còn treo lửng chưa ngã ngũ | Vạch thứ hai trên que thử thai…… |
| Nút thắt lựa chọn | Nhân vật chính đối mặt một quyết định nghiệt ngã | Bên trái là anh ấy, bên phải là cô ấy, cô nhìn hai người—— |
| Nút thắt kẻ đến | Có người tới nhưng không biết là ai | Chuông cửa reo. Giờ này, sẽ là ai? |
| Nút thắt phát hiện | Phát hiện ra thứ gì đó nhưng khán giả chưa thấy | Cô mở ngăn kéo, đồng tử co rút đột ngột—— |

**Ví dụ kịch bản:**
> △ （đặc tả）Cô run rẩy mở chiếc hộp bưu kiện đó.
>
> △ Bên trong không phải món cô đặt. Là một tấm ảnh.
>
> △ （đặc tả）Người trong ảnh—— cô nhận ra rồi.
>
> **Nữ chính**（lời ngoài hình, run rẩy）: "Không thể nào…… anh chẳng phải đã……"
>
> 【Hết tập】

**Điểm mấu chốt khi thiết kế:**
- Nghi vấn phải liên quan đến cốt truyện chính (đừng dùng nút thắt vặt vãnh không liên quan để lừa khán giả)
- Tập sau bắt buộc phải hồi đáp nút thắt này (không được giả vờ như chưa từng xảy ra)
- Sau khi hồi đáp có thể chưa giải hết, nhưng bắt buộc phải đưa ra thông tin mới

---

### Loại hai: Hook cú lật (twist)

**Định nghĩa một câu:** Vào khoảnh khắc cuối cùng ném ra thông tin lật đổ kỳ vọng của khán giả

**Tình huống áp dụng:** Trinh thám huyền nghi, Trọng sinh xuyên không, Cổ trang cung đình, Tình cảm đô thị

**Cơ chế:** Khán giả tưởng là A → giây cuối cùng hé lộ thật ra là B → cắt ngang

**Các dạng con:**

| Dạng con | Mô tả | Ví dụ |
|--------|------|------|
| Lật danh tính | Tưởng là người tốt hoá ra kẻ xấu (hoặc ngược lại) | Sau lưng cô vang lên giọng anh—— nhưng nói bằng một thứ tiếng khác |
| Lật cục diện | Tưởng đã thắng hoá ra đã thua (hoặc ngược lại) | Hợp đồng đã ký xong. Nhưng trang cuối cùng…… |
| Lật quan hệ | Tưởng là quan hệ A hoá ra là quan hệ B | Trên bản báo cáo ADN ghi—— quan hệ huyết thống: cha con |
| Lật thời gian | Tưởng là hiện tại hoá ra là quá khứ/tương lai | Cô trong gương, tóc đã bạc trắng |
| Lật động cơ | Tưởng là vì lý do này hoá ra có uẩn khúc khác | "Anh chưa từng hận em. Người anh hận là chính bản thân anh." |

**Ví dụ kịch bản:**
> △ （toàn cảnh）Hiện trường hôn lễ. Quan khách vỗ tay như sấm.
>
> **Người dẫn chương trình**: "Chú rể có thể hôn cô dâu."
>
> △ Chú rể vén khăn voan lên.
>
> △ （đặc tả）Bàn tay chú rể—— cứng đờ.
>
> △ Người dưới lớp khăn voan—— không phải cô ấy.
>
> 【Hết tập】

**Điểm mấu chốt khi thiết kế:**
- Cú lật phải có phần dẫn dắt phía trước làm bệ đỡ (không được nhảy ra từ hư không)
- Sức công phá của cú lật tuỳ thuộc vào cái "tưởng rằng" được dựng trước đó vững chắc đến mức nào
- Một hook cú lật hay khiến khán giả muốn quay lại xem lại những tình tiết trước đó

**Tần suất sử dụng:** Cả bộ phim không quá 5-7 lần, dùng nhiều khán giả sẽ nhờn

---

### Loại ba: Hook cảm xúc

**Định nghĩa một câu:** Đẩy cảm xúc lên đỉnh điểm rồi cắt ngang, để khán giả "còn chưa đã thèm"

**Tình huống áp dụng:** Ngọt sủng, Tổng tài bá đạo, Tình cảm đô thị, Luân lý gia đình

**Cơ chế:** Dẫn dắt cảm xúc → cảm xúc nóng dần → sắp chạm đỉnh → cắt ngang

**Các dạng con:**

| Dạng con | Mô tả | Ví dụ |
|--------|------|------|
| Ngắt ngang ngọt ngào | Sắp hôn nhau/tỏ tình thì bị cắt ngang | Anh ghé sát, hơi thở đan quyện—— điện thoại reo |
| Ngắt ngang tan vỡ | Cắt ngang ngay đỉnh điểm sụp đổ cảm xúc | Cô quay người đi, nước mắt cuối cùng cũng rơi xuống—— |
| Hiểu lầm bùng nổ | Đúng khoảnh khắc hiểu lầm vừa nảy sinh | Cô vừa vặn thấy anh nắm tay một người phụ nữ khác |
| Ngắt ngang dứt khoát | Khoảnh khắc đưa ra quyết định đau đớn | "Chúng ta…… chia tay đi." Anh sững người—— |
| Ngắt ngang trùng phùng | Xa cách lâu ngày gặp lại nhưng chưa nhận ra nhau | Giữa đám đông, cô dừng bước. Bóng lưng ấy…… |

**Ví dụ kịch bản:**
> △ （cận cảnh）Sân thượng. Gió lùa qua mái tóc hai người.
>
> **Nam chính**（nghiêm túc nhìn cô）: "Anh đã suy nghĩ rất lâu, có một câu mãi chưa nói ra."
>
> **Nữ chính**（tim đập dồn dập）: "Câu gì?"
>
> △ Anh hít một hơi thật sâu, hai tay ôm lấy khuôn mặt cô.
>
> **Nam chính**: "Từ ngày gặp em, anh——"
>
> △ Dưới lầu bỗng vang lên tiếng thét. Hai người cùng quay đầu lại.
>
> △ Dưới lầu—— khói đen cuồn cuộn.
>
> 【Hết tập】

**Điểm mấu chốt khi thiết kế:**
- Phần dẫn dắt cảm xúc phải đủ dài (ít nhất là nửa tập tích luỹ cảm xúc trở lên)
- Cách cắt ngang phải tự nhiên hợp lý (không được quá gượng ép)
- Đầu tập sau phải nối tiếp cảm xúc này (không được nhảy qua coi như chưa xảy ra)
- Hook cảm xúc của phim ngọt sủng là vũ khí giữ chân khán giả, nhưng không được tập nào cũng dùng cùng một kiểu

---

### Loại bốn: Hook thông tin

**Định nghĩa một câu:** Tiết lộ một thông tin then chốt thay đổi toàn cục, nhưng chỉ nói một nửa

**Tình huống áp dụng:** Trinh thám huyền nghi, Trọng sinh xuyên không, Cổ trang cung đình, Chiến thần trở về

**Cơ chế:** Phát hiện thông tin then chốt → bắt đầu giải mã → chỉ giải mã được một phần → cắt ngang

**Các dạng con:**

| Dạng con | Mô tả | Ví dụ |
|--------|------|------|
| Phơi bày bằng chứng | Phát hiện bằng chứng then chốt | Bóng người trong đoạn ghi hình giám sát—— mặc bộ đồ y hệt anh ta |
| Rò rỉ bí mật | Vô tình nghe được/thấy được bí mật | Cô nấp sau cánh cửa, nghe được cuộc trò chuyện không nên nghe |
| Hồi tưởng ký ức | Bỗng nhớ ra ký ức đã bị lãng quên | Trong đầu cô loé lên một hình ảnh—— hôm đó, anh không có mặt |
| Phát hiện tài liệu | Phát hiện tài liệu làm xoay chuyển cục diện | Trong két sắt, một bản di chúc chưa từng thấy |
| Nối kết manh mối | Những manh mối rời rạc bỗng nối lại với nhau | Ba tấm ảnh xếp cạnh nhau, cô bỗng hiểu ra—— |

**Ví dụ kịch bản:**
> △ （cận cảnh）Phòng sách đêm khuya. Cô lật cuốn sổ tay cũ của cha.
>
> △ Phần lớn các trang đều là ghi chép công việc bình thường.
>
> △ Cho đến trang cuối cùng.
>
> △ （đặc tả）Trang cuối cuốn sổ, chỉ có một dòng chữ:
>
> "Nếu một ngày con đọc được những lời này, đừng tin bất kỳ ai. Kể cả——"
>
> △ Phần chữ phía sau bị xé mất.
>
> 【Hết tập】

**Điểm mấu chốt khi thiết kế:**
- Thông tin bắt buộc phải liên quan chặt chẽ với cốt truyện tuyến chính
- "Chỉ nói một nửa" là mấu chốt—— đưa đủ gợi ý nhưng không đưa đáp án
- Không được để khán giả cảm thấy thông tin bị biên kịch nhét vào một cách cứng nhắc
- Hook thông tin thích hợp để đẩy cốt truyện bước sang giai đoạn mới

---

### Loại năm: Hook nguy cơ

**Định nghĩa một câu:** Bỗng xuất hiện nguy cơ hoặc mối đe doạ lớn, nhân vật chính không kịp phản ứng

**Tình huống áp dụng:** Tận thế trọng sinh, Cổ trang cung đình, Trinh thám huyền nghi, Chiến thần trở về

**Cơ chế:** Ảo tưởng bình yên/chiến thắng → nguy cơ ập đến bất ngờ → hiểm nguy áp sát → cắt ngang

**Các dạng con:**

| Dạng con | Mô tả | Ví dụ |
|--------|------|------|
| Tập kích | Kẻ địch bỗng xuất hiện hoặc phát động tấn công | Họ vừa lơi lỏng cảnh giác, cánh cửa bị đạp tung |
| Đâm sau lưng | Người mình tin tưởng bỗng trở mặt | Cô nhận ly nước anh đưa, uống một ngụm—— anh cười |
| Bại lộ | Bí mật/kế hoạch của nhân vật chính bị phát hiện | "Cô tưởng tôi không biết cô đang làm gì sao?" Sau lưng vang lên tiếng cười lạnh |
| Đếm ngược | Thời hạn sắp hết mà vẫn chưa hoàn thành | Con số trên quả bom: 00:00:47. Mà chìa khoá vẫn còn ở trên lầu |
| Đường cùng | Bị dồn đến bước không còn đường lui | Trước mặt là vách núi, sau lưng là truy binh. Cô cúi đầu nhìn xuống một cái—— |

**Ví dụ kịch bản:**
> △ （toàn cảnh）Tiệc mừng công. Mọi người nâng ly chúc mừng.
>
> △ Nữ chính cười chạm ly với đồng nghiệp.
>
> △ Điện thoại rung. Cô cúi đầu nhìn một cái.
>
> △ （đặc tả）Nội dung tin nhắn: "Chồng cô đang thuê phòng ở tầng ba. Chụp được rồi. Ảnh đã gửi vào email của cô."
>
> △ （cận cảnh）Nụ cười đông cứng trên mặt cô.
>
> △ Người chồng từ phía đối diện đi tới: "Vợ à, anh kính em một ly."
>
> △ Cô nhìn anh ta, ly rượu trong tay khẽ run rẩy.
>
> 【Hết tập】

**Điểm mấu chốt khi thiết kế:**
- Nguy cơ phải đến bất ngờ và ngoài dự liệu
- Mức độ nghiêm trọng của nguy cơ phải đủ lớn (không được là chuyện nhỏ nhặt)
- Nhân vật chính bắt buộc bị cắt ngang khi chưa kịp phản ứng (phản ứng để dành cho tập sau)
- Không được nhiều tập liên tiếp cùng dùng một loại nguy cơ

---

## Chiến lược sử dụng hook

### Phân bổ hook theo giai đoạn

```
Giai đoạn Khởi động（15% số tập đầu）:
├── Hook chủ đạo: hook nút thắt, hook thông tin
├── Cường độ hook: trung bình
├── Mục đích: dựng sự tò mò, khiến khán giả muốn xem tiếp
└── Tần suất: cuối tập nào cũng phải có

Giai đoạn Leo thang（15%-45% số tập）:
├── Hook chủ đạo: hook nút thắt, hook cảm xúc, hook cú lật
├── Cường độ hook: trung bình khá mạnh
├── Mục đích: duy trì độ dính, tạo động lực trả phí
└── Tần suất: cuối tập nào cũng phải có, tập chốt trả phí dùng hook mạnh nhất

Giai đoạn Bão tố（45%-80% số tập）:
├── Hook chủ đạo: hook cú lật, hook nguy cơ, hook thông tin
├── Cường độ hook: mạnh
├── Mục đích: kích thích mật độ cao, khiến khán giả dừng không nổi
└── Tần suất: cuối tập nào cũng phải có, một số tập có thể xếp chồng hai loại hook

Giai đoạn Quyết chiến（20% số tập cuối）:
├── Hook chủ đạo: hook nguy cơ, hook cú lật, hook nút thắt
├── Cường độ hook: mạnh nhất
├── Mục đích: đẩy tới cao trào tối thượng
└── Tần suất: trừ tập cuối cùng, tập nào cũng phải có
└── Tập cuối cùng: không cần hook, cần khép lại viên mãn
```

### Trọng tâm hook của các thể loại khác nhau

| Thể loại | Hook chính | Hook phụ | Hook cần thận trọng |
|------|--------|--------|----------|
| Chiến thần trở về | Hook nút thắt, hook nguy cơ | Hook thông tin | Hook cảm xúc (không nên chiếm tỷ trọng quá cao) |
| Tổng tài bá đạo | Hook cảm xúc | Hook nút thắt | Hook nguy cơ |
| Ngọt sủng | Hook cảm xúc | Hook nút thắt | Hook nguy cơ (thận trọng, phá hỏng cảm giác ngọt) |
| Trọng sinh xuyên không | Hook thông tin, hook cú lật | Hook nút thắt | — |
| Luân lý gia đình | Hook cảm xúc, hook nguy cơ | Hook thông tin | — |
| Cổ trang cung đình | Hook cú lật, hook nguy cơ | Hook nút thắt | — |
| Trinh thám huyền nghi | Hook thông tin, hook nút thắt | Hook cú lật | Hook cảm xúc (không nên chiếm tỷ trọng quá cao) |
| Tận thế trọng sinh | Hook nguy cơ | Hook nút thắt | Hook cảm xúc |

### Quy tắc xếp chồng hook

```
Tổ hợp có thể xếp chồng（hiệu quả nhân đôi）:
├── Hook nút thắt + hook cảm xúc: nghi vấn + rung động cùng tồn tại
├── Hook cú lật + hook nguy cơ: nguy cơ do cú lật mang lại
├── Hook thông tin + hook nút thắt: thông tin dẫn ra nghi vấn lớn hơn
└── Hook nguy cơ + hook cảm xúc: lựa chọn tình cảm giữa hiểm nguy

Không nên xếp chồng:
├── Hook cú lật + hook cú lật: hai cú lật làm loãng lẫn nhau
├── Hook thông tin + hook thông tin: quá tải thông tin
└── Xếp chồng từ ba loại hook trở lên: khán giả xử lý không xuể
```

---

## Mối quan hệ giữa hook và điểm chốt trả phí

```
Điểm chốt trả phí = hook mạnh nhất + cảm xúc cao nhất + khoảnh khắc then chốt nhất

Hook của tập thường:
├── Khiến khán giả muốn xem tập sau (xem tiếp miễn phí)
└── Cường độ: trung bình

Hook của tập chốt trả phí:
├── Khiến khán giả buộc phải trả phí để xem tập sau
├── Cường độ: mạnh nhất
└── Bắt buộc kết hợp chiến lược điểm chốt trả phí (tham khảo paywall-design.md)
```

---

## Tự kiểm tra chất lượng hook

| Hạng mục kiểm tra | Tiêu chuẩn | Xử lý khi không đạt |
|--------|------|-----------|
| Có câu hỏi chưa được trả lời không? | Ít nhất 1 đáp án mà khán giả nôn nóng muốn biết | Bổ sung yếu tố nút thắt |
| Cảm xúc đã đạt chưa? | Cảm xúc khán giả ở mức cao vào lúc kết tập | Tăng cường phần dẫn dắt cảm xúc |
| Thời điểm cắt ngang đúng không? | Ngưng bặt ngay ở khoảnh khắc then chốt nhất | Điều chỉnh vị trí cắt ngang |
| Có ăn khớp với tập sau không? | Đầu tập sau nối tiếp được một cách tự nhiên | Kiểm tra logic ăn khớp |
| Hook có liên quan tuyến chính không? | Không phải chuyện nhỏ nhặt vô can | Thay bằng hook thuộc cốt truyện chính |
| Có bị lặp lại không? | 3 tập liên tiếp không dùng cùng loại hook | Đổi loại hook |

**Các vấn đề chí mạng của hook:**
- ❌ Không hook, kết tập cứng nhắc → khán giả không có lý do xem tiếp
- ❌ Nút thắt của hook giải ngay chớp nhoáng ở tập sau → khán giả thấy bị lừa (nút thắt giả)
- ❌ Dùng liên tiếp cùng một loại hook → khán giả sinh nhờn
- ❌ Hook không liên quan cốt truyện → khán giả thấy là chắp vá cho đủ
- ❌ Hook đưa quá nhiều thông tin → khán giả đã đoán ra đáp án, không cần xem tập sau
