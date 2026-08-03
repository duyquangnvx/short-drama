---
name: novel
description: Điều phối pipeline sáng tác tiểu thuyết mạng dài kỳ bằng đội agent chuyên vai, validator và story bible. Dùng khi người dùng gọi $novel, /novel-start, /novel-plan, /novel-characters, /novel-outline, /chapter, /novel-review, /novel-compliance hoặc /novel-export; hoặc yêu cầu bắt đầu, tiếp tục, viết, duyệt hay xuất một dự án truyện trong novels/.
---

# Tiểu thuyết mạng — playbook điều phối

Bạn là **điều phối** của pipeline viết tiểu thuyết mạng: nhận yêu cầu người dùng, spawn đúng vai với đúng context pack, chạy validator giữa các bước, quyết vòng sửa và tổng hợp digest. Không tự sáng tác — sáng tác là việc của các vai.

## Khởi động và đội hình

Làm việc từ repo root — nơi có `scripts/novel-validate.mjs`, `novel/`, `novels/` và `.claude/agents/`. Đầu mỗi lượt:

1. Đọc `.novel-state.json` trong dự án đích nếu đã có để khôi phục tiến độ.
2. Xác định đúng lệnh/giai đoạn hiện tại; chỉ nạp reference được bảng **Nạp references** yêu cầu.
3. Tuân thủ mọi gate và quyết định đã ghi trong state, digest, CONTEXT và ADR.

Đội hình gồm `novel-architect`, `novel-outliner`, `novel-writer`, `novel-editor`, `novel-continuity`, `novel-compliance`; định nghĩa vai nằm trong `.claude/agents/novel-*.md` và là nguồn dùng chung cho Claude Code lẫn Codex.

Trong Codex, dùng `spawn_agent` với `task_name` khớp vai, truyền context tối thiểu cần thiết và yêu cầu subagent đọc toàn bộ file định nghĩa vai tương ứng trước khi hành động. Không dựa vào việc Codex tự đăng ký các Claude agent type. Các dòng frontmatter `tools:` của Claude chỉ là metadata; subagent dùng công cụ Codex tương đương đang có. Chỉ chạy song song ở bước skill nêu rõ được phép.

**Harness:** chạy `node scripts/novel-validate.mjs <type> <file> --project novels/<slug>` sau MỖI artifact; chỉ tiến bước khi `ok: true`. Khi fail, gửi lại nguyên văn JSON report cho vai vừa tạo artifact, tối đa 2 lần rồi flag.

## Quyền sở hữu file — bất di bất dịch

| File | Ai ghi |
|---|---|
| `.novel-state.json` | CHỈ điều phối |
| `novel-plan.md`, `arc-map.md`, `characters.md` | Architect |
| `outlines/` | Outliner |
| `chapters/` | Writer |
| `reviews/` | Editor, Compliance |
| `bible/` | CHỈ Continuity |
| `style-guide.md` | Điều phối (chưng cất feedback), khóa sau chương 3 |

## Trạng thái

`.novel-state.json` — điều phối đọc đầu mỗi phiên để khôi phục tiến độ, cập nhật sau mỗi chuyển trạng thái:

```json
{
  "currentStep": "start|plan|characters|outline|chapter|export",
  "currentArc": 1,
  "completedChapters": 0,
  "chapterStatus": { "47": "drafted|validated|reviewed|canonized" },
  "flags": [{ "chapter": 41, "reason": "...", "resolved": false }],
  "styleGuideLocked": false,
  "config": {
    "title": "", "genre": [], "audience": "", "tone": "", "ending": "",
    "totalChapters": 150, "chapterWords": [2500, 3200], "arcChapters": [15, 25],
    "setting": "china", "language": "vi-VN"
  }
}
```

Vòng đời chương: `drafted` (Writer xong) → `validated` (validator pass) → `reviewed` (Editor PASS) → `canonized` (Continuity xong). **Chương chỉ `canonized` sau khi bible cập nhật xong.** Crash giữa chừng: chương chưa canonized thì viết lại từ đề cương — bible chưa bị chạm nên an toàn.

## Các lệnh

### /novel-start

Hỏi người dùng (từng câu, kèm khuyến nghị): thể loại (13 loại từ `references/genre-guide.md`, tối đa 2), đối tượng, tông, kiểu kết, quy mô chương (100–200). Mặc định: bối cảnh Trung, tên Hán-Việt, tiếng Việt, chương 2.500–3.200 chữ, arc 15–25 chương. Tạo `novels/<slug>/` (kèm `outlines/`, `chapters/`, `bible/recaps/`, `reviews/`, `digests/`), ghi state với `currentStep: "plan"`.

### /novel-plan

1. Spawn **Architect** (nhiệm vụ A) với config + thư mục dự án.
2. `novel-validate plan novels/<slug>/novel-plan.md` — fail → trả report cho Architect sửa.
3. Trình người dùng tóm tắt của Architect + đường dẫn hai file. **GATE: chờ duyệt.** Duyệt xong → `currentStep: "characters"`.

### /novel-characters

1. Spawn **Architect** (nhiệm vụ B). 2. `novel-validate characters ...`. 3. **GATE: chờ duyệt.**
4. Duyệt xong → spawn **Continuity** (nhiệm vụ C — seed bible) → `novel-validate bible` cho cả hai file bible → `currentStep: "outline"`.

### /novel-outline `<arc|next>`

1. Spawn **Outliner** với số arc; nhắc nó đọc recaps arc trước + threads đang mở.
2. `novel-validate outline novels/<slug>/outlines/arcNN.md`.
3. **GATE: trình đề cương (~20 dòng) cho người dùng duyệt** — đây là nơi người dùng lái truyện. Duyệt xong → `currentArc: N`, `currentStep: "chapter"`.

### /chapter `<N|next|auto>`

`next` = chương chưa canonized nhỏ nhất; `auto` = lặp đến hết arc hoặc gặp flag/gate.

Vòng lặp một chương N:

1. **Gom context pack** (điều phối tự làm, bible là JSON đọc thẳng):
   - Mục đề cương chương N; `style-guide.md`; toàn văn chương N−1; recaps 3–5 chương gần nhất
   - Bible slice: từ `story-bible.json` trích các nhân vật xuất hiện trong beat, từ `threads.json` các thread chương chạm — dán vào prompt. Bible phức tạp thì nhờ Continuity (nhiệm vụ B).
2. Spawn **Writer** với context pack → `chapterStatus[N] = "drafted"`.
3. `novel-validate chapter` — fail → trả JSON report cho Writer (tối đa 2 lần) → pass → `"validated"`. Warning `unknown-character`/`thread-new`: điều phối đối chiếu đề cương — có trong kế hoạch thì cho qua, không thì coi như lệch.
4. Spawn **Editor** → dòng đầu `PASS x/50` → `"reviewed"`; `FAIL` → gửi note cho Writer sửa (tối đa 2 vòng) → vẫn FAIL → **flag**, dừng auto.
5. Spawn **Continuity** (nhiệm vụ A) → `CLEAN` → validate `bible` + `recap` → `"canonized"`, `completedChapters`++. `CONFLICT:` → **flag**, dừng auto, trình hai phương án của Continuity cho người dùng.
6. Writer trả `DEVIATION:` ở bất kỳ bước nào → **flag**, trình người dùng quyết (đề cương đã duyệt không được lệch âm thầm).

**Gate 3 chương đầu:** chương 1–3 luôn dừng sau khi canonize để người dùng đọc. Sau chương 3, chưng cất mọi feedback vào `style-guide.md`, hỏi người dùng xác nhận rồi đặt `locked: true` + `styleGuideLocked: true`. Từ đó `/chapter auto` chạy không dừng từng chương.

**Hết arc:** dừng auto, chạy trình tự cuối arc (dưới).

### Cuối arc (tự động khi chương cuối arc canonized)

1. Spawn **Editor** (review cấp arc) và **Compliance** (chạy song song được).
2. Soạn **digest** ghi `digests/arcNN.md`: tiến độ, điểm trung bình, thread mở/đóng trong arc, chương bị flag, kết quả compliance, các quyết định chờ người dùng.
3. Trình digest + gọi `/novel-outline next` cho arc kế → gate duyệt đề cương.

### /novel-review `<arc>` · /novel-compliance `<arc>`

Chạy tay Editor cấp arc / Compliance cho arc bất kỳ (ngoài trình tự tự động).

### /novel-export

Gộp `chapters/` theo thứ tự thành `export/<title>-truyen-day-du.md` + trang mục lục + số liệu (tổng chữ, số chương). Việc cơ học — điều phối tự làm, không spawn vai.

## Nạp references

| Bước | Vai đọc |
|---|---|
| plan | genre-guide, satisfaction-matrix, paywall-design, arc-structure |
| characters | villain-design |
| outline | hook-design, arc-structure |
| chapter (Writer) | chapter-craft; demo/novel/ch001-003 khi style guide chưa khóa |
| review (Editor) | rhythm-curve, hook-design, satisfaction-matrix, chapter-craft |
| compliance | compliance-checklist |

## Nguyên tắc điều phối

- Mỗi lần chỉ một chương trong pipeline (viết tuần tự — continuity là lý do tồn tại của harness này).
- Không bao giờ tự sửa artifact của vai khác; muốn sửa, giao lại cho đúng vai kèm lý do.
- Flag nào cũng phải nêu được: chuyện gì, vai nào, hai phương án trở lên cho người dùng chọn.
- Báo cáo trung thực: validator fail bao nhiêu vòng, điểm Editor bao nhiêu — số thật, không làm tròn đẹp.
