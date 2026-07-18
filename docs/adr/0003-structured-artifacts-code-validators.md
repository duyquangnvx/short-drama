# Artifact có cấu trúc; phương pháp luận enforce bằng code validator

Skill gốc sinh markdown tự do và dặn model các quy tắc định lượng bằng lời ("10 chương đầu ≥ 3 🔥 và 2 💰", "tỷ lệ 🔥 25-35%", "phủ đủ tổng số chương"...). Storywright chuyển **mọi artifact thành structured object có Zod schema export** (văn xuôi nằm trong field string), để các quy tắc đó thành **validator chạy bằng code**: engine kiểm bằng máy, sai thì regenerate kèm lỗi cụ thể — nguyên tắc "enforce in software what software can enforce". Markdown chỉ còn là dạng render phía consumer.

## Consequences

- Context assembly cắt lát chính xác theo field (đúng hồ sơ nhân vật xuất hiện, đúng dòng outline chương n) thay vì đoán trên markdown.
- Tính liền mạch dài hơi thành dữ liệu: `Chapter.summary` là field bắt buộc (nguyên liệu lắp context các chương sau); Beat Sheet mang sổ phục bút gieo/gặt theo id — mối gieo chưa gặt là thứ máy kiểm được, không trông vào trí nhớ model.
- Người sau đừng "tiện tay" thêm artifact markdown — đó là phá vỡ quyết định có chủ đích, không phải thiếu sót.
