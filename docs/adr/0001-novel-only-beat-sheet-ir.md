# Novel-only: kịch bản phim chết, phương pháp luận sống trong Beat Sheet

Repo này sinh ra là skill viết kịch bản phim ngắn, nhưng consumer của package `storywright` là các tool generate truyện chữ — nên engine chỉ có một sản phẩm: **novel**. Tầng kịch bản không bị vứt mà được chưng cất thành **Beat Sheet** — artifact trung gian có cấu trúc (beat/cảnh, thoại chính, hook kết, sổ phục bút) giữ trọn phương pháp luận hook/paywall/rhythm; toàn bộ định dạng trình chiếu (`△` cỡ cảnh, `♪` nhạc, INT./EXT.) bị cắt bỏ vì chỉ phục vụ đạo diễn, vô dụng với novel.

## Consequences

- Đơn vị sáng tác duy nhất là **Chapter** (1:1 với "tập" cũ); các quy tắc nhịp điệu/💰/🔥 áp thẳng lên chương — khớp tự nhiên với mô hình chương VIP của truyện mạng.
- `/export`, `/compliance`, `/overseas` không thành step (export là việc của consumer; compliance hoãn v2 vì checklist hiện tại đặc thù kiểm duyệt phim; overseas thu về `StoryConfig.language`).
- Nếu tương lai cần sản phẩm kịch bản trở lại, Beat Sheet đủ dữ liệu để render ra định dạng kịch bản — cửa không đóng.
