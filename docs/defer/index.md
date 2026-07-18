# Defer

Công việc hoãn lại (deferred work) — tách biệt với issue tracker trên GitHub.
Mỗi mục một file trong thư mục này; index này nắm status:
mở = một hàng bên dưới, đóng = xoá hàng (file vẫn giữ lại làm bản ghi).

- Ghi nhận: tạo `<slug>.md` cạnh index này, thêm một hàng vào bảng
  `| [tiêu đề](<slug>.md) | <điều kiện> |`. Trigger phải là một điều kiện
  quan sát được ("khi services/tts hoàn thành"); dùng `—` cho việc chờ được
  chọn thủ công.
- Khi một trigger bên dưới vừa trở thành đúng, đọc file của nó và nêu ra với
  người dùng.
- Đóng: xoá hàng, giữ file. Một quyết định bền vững đã chốt có thể đáng được
  nâng thành ADR nơi dự án lưu chúng (`docs/adr/`).

| Mục | Trigger |
| --- | --- |
