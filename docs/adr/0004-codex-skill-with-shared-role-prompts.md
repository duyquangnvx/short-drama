# Codex skill dùng chung prompt vai với Claude Code

ADR-0002 chọn harness điều phối trong phiên và mô tả runtime ban đầu là Claude Code. Pipeline nay được đăng ký thêm thành project skill chuẩn của Codex tại `.agents/skills/novel/`, nhưng không fork sáu prompt vai.

Codex điều phối bằng `spawn_agent`, đặt `task_name` theo vai và yêu cầu subagent đọc định nghĩa tương ứng trong `.claude/agents/novel-*.md`. Claude Code tiếp tục dùng chính các file đó như custom agent. Frontmatter công cụ của Claude chỉ là metadata đối với Codex; Codex dùng công cụ tương đương của runtime.

Một nguồn prompt tránh Architect, Outliner, Writer, Editor, Continuity và Compliance lệch hành vi giữa hai runtime. Đổi lại, skill Codex phụ thuộc vào đường dẫn mang tên `.claude`; đây là compatibility seam có chủ ý, nhẹ hơn duy trì hai bản prompt. Quyết định này chỉ thay phần runtime-specific của ADR-0002; validator CLI, state machine và điều phối in-session vẫn giữ nguyên.
