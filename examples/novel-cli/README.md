# novel-cli

Demo consumer của `@duyquangnvx/storywright`: chạy trọn pipeline plan → castCharacters → outline → draftBeatSheet → writeChapter → reviewChapter với provider openai-compatible. Phần lưu trữ do consumer tự lo — state ghi ra `out/state.json`, chương ghi ra `out/chapters/chuong-XX.md`; chạy lại sẽ tiếp tục từ chỗ dừng.

StoryConfig được đọc từ `.drama-state.json` ở root repo — cùng đề bài với demo run của skill gốc, để so sánh output của storywright (`out/`) với bản gốc (`creative-plan.md`, `characters.md`, `episode-directory.md`, `novel/`).

## Chạy

```bash
# từ root workspace
pnpm install
pnpm -F @duyquangnvx/storywright build

# biến môi trường bắt buộc
export STORYWRIGHT_BASE_URL="https://api.example.com/v1"
export STORYWRIGHT_API_KEY="sk-..."
export STORYWRIGHT_MODEL="model-id"

pnpm -F novel-cli start              # viết 1 chương tiếp theo
pnpm -F novel-cli start -- --chapters 3   # viết 3 chương
```

Lần chạy đầu sẽ tạo plan, roster, outline trước khi viết chương. Chương bị review chấm `rewrite` được viết lại một lần dựa trên báo cáo review.
