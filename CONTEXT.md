# Short Drama / Novel Pipeline

Bộ skill sáng tác nội dung dài kỳ: kịch bản phim ngắn (skill gốc) và pipeline tiểu thuyết mạng tự động hóa bằng agent team (đang xây).

## Language

### Cấu trúc truyện

**Arc**:
Khối truyện 15–25 chương có mở–thắt–nổ riêng; đơn vị của outline, review, compliance và gate.
_Avoid_: hồi, phần, quyển

**Arc map**:
Bản đồ toàn truyện liệt kê các arc (premise, xung đột, phản diện hoạt động, điểm nổ), do Architect tạo ở `/novel-plan`.

**Thread**:
Sợi tình tiết/phục bút có id, vòng đời mở → tiến → đóng, theo dõi trong `bible/threads.json`.
_Avoid_: foreshadowing, phục bút (khi nói về bản ghi có id)

### Vận hành pipeline

**Điều phối**:
Agent phiên chính quản lý state machine, gom context pack, giao việc cho các vai, chạy validator và thực thi gate; không tự làm thay artifact thuộc quyền sở hữu của vai.
_Avoid_: Claude phiên chính, Codex phiên chính (khi nói về vai trò runtime-agnostic)

**Vai**:
Một subagent chuyên trách trong đội Architect, Outliner, Writer, Editor, Continuity hoặc Compliance; hành vi được xác định bởi prompt vai dùng chung giữa các runtime.
_Avoid_: agent type (khi không nói về cơ chế đăng ký riêng của runtime)

**Context pack**:
Lát cắt context tối thiểu điều phối gom cho một vai trước khi spawn (đề cương + style guide + lát cắt bible + recaps).

**Story bible**:
Nguồn sự thật về trạng thái truyện (nhân vật, thread, timeline) trong `bible/`; chỉ Continuity được ghi.

**Recap**:
Tóm tắt có cấu trúc (JSON) của một chương đã canonize; transaction log của truyện, nuôi ngược context pack các chương sau.

**Canonize**:
Chốt chương vào chính sử — chỉ xảy ra sau khi Continuity cập nhật bible xong; bible và chương không bao giờ lệch nhau.
_Avoid_: hoàn thành, done

**Gate**:
Điểm dừng chờ người dùng duyệt (plan, characters, đề cương từng arc, chương 1–3).

**Flag**:
Sự kiện dừng chạy tự động cần người quyết (fail review sau 2 vòng, mâu thuẫn continuity, lệch đề cương).

**Style guide lock**:
Thời điểm sau chương 3: gu văn phong chưng cất từ feedback người dùng được khóa vào `style-guide.md`, các chương sau chạy tự động theo gu này.

**Digest**:
Báo cáo cuối arc gửi người dùng: tiến độ, điểm trung bình, thread đang mở, chương bị flag.
