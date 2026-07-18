# Storywright

Engine điều phối sáng tác truyện chữ (novel) dài tập theo phương pháp luận phim ngắn ăn khách. Đóng gói thành package TypeScript; consumer cung cấp model và storage.

## Language

**Engine (Storywright)**:
Bộ điều phối quy trình sáng tác — từ định vị đề tài đến chương truyện hoàn chỉnh. Không sở hữu model, không sở hữu storage.
_Avoid_: framework, service

**Consumer**:
Tool generate novel bên ngoài nhúng engine, cung cấp model + storage và nhận artifact.
_Avoid_: client, user (user là người dùng cuối của consumer)

**Novel**:
Sản phẩm đầu ra duy nhất của engine — truyện văn xuôi dài tập. Kịch bản phim (screenplay) không còn là sản phẩm.
_Avoid_: kịch bản, screenplay, script

**Step**:
Một năng lực sáng tác của engine, expose dưới dạng hàm: artifact vào → artifact ra. Consumer tự gọi tuần tự và tự sở hữu vòng hội thoại với người dùng cuối; engine chỉ điều phối bên trong một step.
_Avoid_: command, lệnh, phase

**StoryState**:
Túi gom toàn bộ artifact hiện có của một dự án truyện, do consumer nắm giữ và truyền vào step. Step tự cắt lát phần nó cần; engine không bao giờ đọc/ghi storage.
_Avoid_: session, project state, database

**Knowledge (tri thức nghề)**:
Phương pháp luận phim ngắn nướng trong package: phần máy dùng được là typed data/constants (catalog thể loại, loại hook, tầng phản diện, ngưỡng tỷ lệ), phần văn hướng dẫn là prompt fragment nội bộ theo step. Không override được trong v1.
_Avoid_: references, template

**Guidance**:
Lời dặn tự do per-call (một field string) để người dùng cuối lái một step qua consumer — "văn phong lạnh hơn", "thêm yếu tố ẩm thực". Không phải cơ chế thay tri thức nghề.
_Avoid_: custom prompt, override

**Hook (onEvent)**:
Kênh quan sát một chiều duy nhất của engine: factory nhận `onEvent`, engine phát sự kiện tiến độ có kiểu (step start/finish, delta kèm attempt, retry, validation failed). Chỉ để quan sát — không phải điểm can thiệp điều khiển; giá trị trả về của step mới là kết quả.
_Avoid_: middleware, interceptor, callback điều khiển

**Artifact**:
Sản phẩm có cấu trúc (structured object, có schema) do một step sinh ra: CreativePlan, CharacterRoster, ChapterOutline, BeatSheet, Chapter, ReviewReport. Văn xuôi nằm trong các field string của artifact; markdown chỉ là dạng render phía consumer.
_Avoid_: file, document, output

**StoryConfig**:
Cấu hình đầu vào của một dự án truyện: tổ hợp thể loại, khán giả, tông, kiểu kết, số chương, ngôn ngữ/thị trường. Do consumer thu thập từ người dùng cuối; thay thế `/start` và `/overseas`.
_Avoid_: settings, options

**CreativePlan**:
Artifact khung xương câu chuyện: bối cảnh, tuyến truyện, cấu trúc ba hồi, quy hoạch nhịp điệu, điểm chốt trả phí, ma trận điểm sướng, thiết kế cái kết.
_Avoid_: phương án sáng tác, story bible

**CharacterRoster**:
Artifact hệ thống nhân vật: hồ sơ, quan hệ, cung nhân vật, hệ phản diện 4 tầng.
_Avoid_: hồ sơ nhân vật, cast

**ChapterOutline**:
Artifact mục lục phân chương toàn truyện: mỗi chương một dòng xung đột/điểm sướng kèm nhãn chương then chốt (🔥) và chương trả phí (💰).
_Avoid_: episode directory, mục lục phân tập

**ReviewReport**:
Artifact kết quả tự kiểm chất lượng một chương theo các chiều nhịp điệu, điểm sướng, lời thoại, tính liền mạch.
_Avoid_: báo cáo tự kiểm

**Chapter (Chương)**:
Đơn vị sáng tác duy nhất của novel. Toàn bộ phương pháp luận phim ngắn (hook cuối tập, điểm chốt trả phí, rhythm curve) áp trực tiếp lên chương, mapping 1:1.
_Avoid_: tập, episode

**Foreshadow (phục bút)**:
Mối gieo–gặt xuyên chương, ghi thành dữ liệu trong Beat Sheet: mỗi beat khai báo nó gieo hay gặt mối nào (theo id). Cho phép máy kiểm được mối nào gieo mà chưa gặt, thay vì trông vào trí nhớ của model.
_Avoid_: setup/payoff (dùng lẫn), easter egg

**Beat Sheet**:
Artifact trung gian có cấu trúc (structured object) cho từng chương: các beat/cảnh, thoại chính, hook kết. Thay thế vai trò của kịch bản phân tập cũ; giữ phương pháp luận hook/paywall/rhythm, bỏ định dạng trình chiếu (△, ♪, INT./EXT.).
_Avoid_: episode script, kịch bản phân tập
