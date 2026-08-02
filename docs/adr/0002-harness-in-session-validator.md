# Harness: điều phối in-session bằng Claude Code + validator script

Đội agent chạy bằng subagent Claude Code, Claude phiên chính điều phối; tính quyết định luận chỉ đặt ở validator CLI (cấu trúc, đếm được) và state machine file (`.novel-state.json`), không build orchestrator SDK độc lập.

Orchestration cứng là tài sản mất giá khi model mạnh lên; validator và artifact chuẩn hóa là tài sản bền. Nhờ artifact + validator đã chuẩn hóa, nâng cấp lên headless sau này rẻ. Validator không chứa heuristic văn học — chất lượng văn chương thuộc về Editor agent.
