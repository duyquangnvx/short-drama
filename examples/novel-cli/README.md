# novel-cli

Demo consumer của `@duyquangnvx/storywright`: chạy trọn pipeline plan → castCharacters → outline → draftBeatSheet → writeChapter → reviewChapter với provider openai-compatible. Phần lưu trữ do consumer tự lo — state ghi ra `out/state.json`, chương ghi ra `out/chapters/chuong-XX.md`; chạy lại sẽ tiếp tục từ chỗ dừng.

StoryConfig được đọc từ `.drama-state.json` ở root repo — cùng đề bài với demo run của skill gốc, để so sánh output của storywright (`out/`) với bản gốc (`creative-plan.md`, `characters.md`, `episode-directory.md`, `novel/`).

## Chạy

```bash
# từ root workspace
pnpm install
pnpm -F @duyquangnvx/storywright build

# biến môi trường — tạo examples/novel-cli/.env
cat > examples/novel-cli/.env <<'EOF'
STORYWRIGHT_API_KEY="sk-..."
STORYWRIGHT_MODEL="model-id"
# STORYWRIGHT_BASE_URL tùy chọn — bỏ trống sẽ trỏ về proxy local http://localhost:20128/v1
STORYWRIGHT_BASE_URL="https://api.example.com/v1"
EOF
# start dùng --env-file-if-exists nên .env là tùy chọn: có thể export ra shell thay cho file

# Model được lấy qua createProxyModelProvider: mọi request structured-output
# đi kèm jsonTextMiddleware, vá các model proxy không honor responseFormat.

pnpm -F novel-cli start              # viết 1 chương tiếp theo
pnpm -F novel-cli start -- --chapters 3   # viết 3 chương
```

Lần chạy đầu sẽ tạo plan, roster, outline trước khi viết chương. Chương bị review chấm `rewrite` được viết lại một lần dựa trên báo cáo review.

## Trace

Mỗi lượt gọi model được ghi lại ở hai tầng trong `out/trace/`:

- `NNN-<step>-<name>-lanK.md` — trace tầng engine: system prompt, prompt lắp ráp của step, output thô và usage của từng lượt gọi (kể cả các lần retry).
- `wire.jsonl` — trace tầng dây: params và reply đúng như những gì đi qua proxy, sau khi `jsonTextMiddleware` đã chèn JSON instruction (mỗi dòng một call, đọc bằng `jq`).
