# Thiết kế: Agent team & harness tự động hóa viết tiểu thuyết mạng

**Ngày:** 2026-08-02 · **Trạng thái:** chờ duyệt

## Mục tiêu

Tự động hóa việc sáng tác tiểu thuyết mạng dài kỳ (100–200 chương) bằng một đội agent chuyên hóa chạy trong Claude Code, với Claude (phiên chính) làm điều phối nhận yêu cầu từ người dùng. Pipeline mượn cấu trúc bước sạch của skill short-drama hiện có nhưng **novel-first** — viết thẳng truyện chữ, không chuyển thể từ kịch bản.

## Các quyết định đã chốt

| # | Quyết định | Lựa chọn |
|---|---|---|
| 1 | Hình dạng pipeline | Novel-first; tái dùng kho tri thức short-drama (hook, nhịp điệu, điểm sướng, phản diện 4 tầng) |
| 2 | Nền harness | Claude Code (subagent + skill) + lớp validation bằng script Node; state machine trong file |
| 3 | Cổng phê duyệt | Gate ở tầng cấu trúc (plan, characters, đề cương từng arc) + 3 chương đầu; chương chạy tự động |
| 4 | Đội hình | 5 vai lõi (Architect, Outliner, Writer, Editor, Continuity) + Compliance chạy theo mốc |
| 5 | Chuẩn sản phẩm | Kế thừa short-drama: bối cảnh Trung, tên Hán-Việt, tiếng Việt, 13 thể loại, chương 2.500–3.200 chữ; cấu trúc **arc** thay cho một đường cong toàn truyện |

Chi tiết lý do: xem `docs/adr/0001`–`0003`.

## Kiến trúc ba tầng

1. **Tầng skill/command** — các lệnh người dùng gọi, tiền tố `novel`:
   `/novel-start → /novel-plan → /novel-characters → /novel-outline <arc> → /chapter <N|next|auto> → /novel-review <arc> → /novel-compliance <arc> → /novel-export`
2. **Tầng agent** — 6 vai định nghĩa trong `.claude/agents/`. Claude phiên chính thuần điều phối: nhận lệnh, gom context pack, spawn đúng vai, chạy validator, quyết vòng sửa, tổng hợp digest.
3. **Tầng harness** — `scripts/novel-validate.mjs` (Node thuần, không dependency) validate artifact theo type; `.novel-state.json` là state machine, chỉ tiến bước khi validator pass.

## Bố cục repo (phần thêm mới)

```
short-drama/
├── novel/
│   ├── SKILL.md              # định nghĩa các lệnh /novel-*
│   ├── references/           # tri thức riêng truyện mạng (arc-structure.md, chapter-craft.md)
│   └── templates/            # template artifact có YAML front-matter
│       ├── novel-plan.md, characters.md, arc-map.md
│       ├── chapter-outline.md, chapter.md, style-guide.md
│       └── story-bible.json, threads.json, recap.json
├── .claude/agents/
│   ├── novel-architect.md, novel-outliner.md, novel-writer.md
│   ├── novel-editor.md, novel-continuity.md, novel-compliance.md
├── scripts/novel-validate.mjs
└── novels/<slug>/            # mỗi truyện một thư mục dự án
    ├── .novel-state.json
    ├── novel-plan.md, characters.md, arc-map.md, style-guide.md
    ├── outlines/arc01.md ...
    ├── chapters/ch001.md ...
    ├── bible/story-bible.json, threads.json, recaps/ch001.json ...
    ├── reviews/ch001-review.md, arc01-review.md ...
    └── digests/arc01.md ...
```

Skill short-drama hiện có không bị đụng tới. Kho `references/` gốc được các vai nạp theo bước (mapping như short-drama); 50 chương `demo/novel/` làm mẫu văn phong few-shot cho Writer trước khi style guide được khóa.

## Cấu trúc arc

- Truyện chia thành các **arc 15–25 chương**, mỗi arc có mở–thắt–nổ riêng; đường cong nhịp điệu 4 giai đoạn của short-drama áp **bên trong từng arc**. Số arc = tổng chương ÷ cỡ arc (vd 150 chương ≈ 7–9 arc).
- `/novel-plan` tạo **arc map** toàn truyện (mỗi arc: premise, xung đột chính, phản diện hoạt động, điểm nổ).
- `/novel-outline <arc>` chạy **just-in-time từng arc** — arc sau outline dựa trên những gì đã thực sự xảy ra (đọc recaps), không khóa cứng từ đầu. Mỗi đề cương arc là một gate người dùng duyệt.

## Đội hình agent & lát cắt context

| Vai | Nhiệm vụ | Context nhận được |
|---|---|---|
| **Architect** | Khung truyện, hồ sơ nhân vật + phản diện 4 tầng, arc map | Config + references (nhịp điệu, phản diện, điểm sướng, thể loại) |
| **Outliner** | Đề cương từng chương của một arc: beat, POV, mục tiêu cảm xúc, hook cuối chương | Arc map + recaps arc trước + threads đang mở + references (hook) |
| **Writer** | Viết chương từ beat sheet | Context pack (bảng dưới) |
| **Editor** | Chấm 5 chiều, trả note sửa theo dòng | Chương + đề cương chương + style guide |
| **Continuity** | Giữ story bible; ghi recap; phát hiện mâu thuẫn | Chương đã đạt + toàn bộ bible |
| **Compliance** | Quét lằn ranh đỏ theo `compliance-checklist.md` | Recaps + chương của arc |

**Context pack của Writer** (chốt chống gãy truyện dài — Writer chương 47 không đọc 46 chương trước):

| Thành phần | Nguồn |
|---|---|
| Đề cương chương N | `outlines/arcXX.md` |
| Style guide đã khóa | `style-guide.md` |
| Toàn văn chương N−1 + recap 3–5 chương gần nhất | `chapters/`, `bible/recaps/` |
| Lát cắt bible: nhân vật xuất hiện trong chương + thread liên quan | Continuity trích từ `story-bible.json`, `threads.json` |

## Vòng lặp chương

```
Điều phối gom context pack cho chương N
        │
        ▼
Writer viết ──► validate chapter ──fail──► Writer sửa (kèm JSON report, tối đa 2 lần)
        │ pass                                    │ vẫn fail → 🚩 flag
        ▼
Editor chấm 5 chiều ──< 38/50──► Writer sửa theo note (tối đa 2 vòng)
        │ ≥ 38/50                        │ vẫn dưới ngưỡng → 🚩 flag
        ▼
Continuity cập nhật bible ──mâu thuẫn──► 🚩 flag, dừng batch
        │ sạch
        ▼
Chương được canonize; state tiến; /chapter auto → chương N+1
```

**Bộ chấm 5 chiều của Editor** (novel hóa từ hệ review short-drama, mỗi chiều 10 điểm): Nhịp trong chương · Điểm sướng · Văn phong & thoại · Nội tâm & cảm xúc · Liền mạch. Ngưỡng đạt **38/50**; bắt buộc note sửa cụ thể theo dòng.

**Quy tắc canonize:** chương chỉ được đánh dấu `canonized` sau khi Continuity cập nhật bible xong — bible và chương không bao giờ lệch nhau; recap là transaction log của truyện.

## Tương tác người dùng

- **Gate cấu trúc:** duyệt `novel-plan`, `characters`, đề cương từng arc.
- **Gate 3 chương đầu:** chương 1–3 luôn dừng chờ đọc; feedback được chưng cất vào `style-guide.md`; sau chương 3 style guide **khóa**, các chương sau chạy tự động theo gu đã khóa.
- **Cuối mỗi arc:** Editor review cấp arc (recaps + chương chọn mẫu, bắt trôi nhịp), Compliance quét, người dùng nhận **digest** (tiến độ, điểm trung bình, thread đang mở, chương bị flag) kèm đề cương arc kế để duyệt.
- **Flag (dừng tự động, chờ người quyết):** chương fail Editor sau 2 vòng · mâu thuẫn continuity không tự xử được · Writer muốn lệch đề cương đã duyệt · hết arc.

## Validator CLI

`node scripts/novel-validate.mjs <type> <file> --project novels/<slug>` — xuất JSON report (danh sách vi phạm, mức `error|warning`) + exit code.

| Type | Check chính |
|---|---|
| `plan` | Đủ 8 khối bắt buộc; arc map có cỡ arc 15–25 chương, tổng chương khớp config |
| `characters` | Đủ hồ sơ cho mọi tên trong plan; phản diện đủ 4 tầng; front-matter hợp lệ |
| `outline` | Mỗi chương có beat + POV + hook cuối chương; số chương khớp arc map; phân bố loại hook trong tỷ lệ tham khảo |
| `chapter` | Word count 2.500–3.200; front-matter đủ (POV, nhân vật xuất hiện, thread chạm tới, loại hook); không sót ký hiệu kịch bản (`△`, `♪`, `**Tên**:`); tên nhân vật ∈ registry bible (tên lạ → warning) |
| `bible` / `recap` | JSON đúng schema (bible dùng JSON để validator không cần dependency parse YAML; front-matter markdown vẫn là YAML phẳng do template kiểm soát); recap tham chiếu thread-id tồn tại; thread mở quá 2 arc không đụng tới → warning |

Validator chỉ bắt **cấu trúc và tính nhất quán đếm được** — chất lượng văn chương thuộc về Editor, không nhét heuristic văn học vào script.

## State machine

`.novel-state.json`:

```json
{
  "currentStep": "start|plan|characters|outline|chapter|export",
  "currentArc": 3,
  "completedChapters": 46,
  "chapterStatus": { "47": "drafted|validated|reviewed|canonized" },
  "flags": [{ "chapter": 41, "reason": "...", "resolved": false }],
  "styleGuideLocked": true,
  "config": {
    "title": "", "genre": [], "audience": "", "tone": "", "ending": "",
    "totalChapters": 150, "chapterWords": [2500, 3200], "arcChapters": [15, 25],
    "setting": "china", "language": "vi-VN"
  }
}
```

Vòng đời chương: `drafted → validated → reviewed → canonized`. Mặc định config theo chuẩn short-drama; từng dự án ghi đè được.

## Xử lý lỗi & phục hồi

- Artifact hỏng cấu trúc → validator fail → retry kèm nguyên văn JSON report, tối đa 2 lần → flag (không lặp vô hạn).
- Session đứt giữa chừng → mọi trạng thái trên đĩa; `/chapter next` đọc state là tiếp đúng chỗ. Chương `drafted` chưa `canonized` khi crash → viết lại từ đề cương (bible chưa bị chạm nên an toàn).
- Mâu thuẫn phát hiện muộn (đã canonize vài chương): Continuity đề xuất (a) sửa ngược chương cũ hoặc (b) hợp thức hóa bằng tình tiết chương tới — người dùng quyết (quyết định sáng tác, không phải kỹ thuật).

## Testing

- **Unit:** validator test bằng bộ fixture pass/fail cho từng type (`node --test`).
- **Integration:** fixture văn bản thật lấy từ `demo/novel/` (chép một chương + bổ sung front-matter) để check word count và quét ký hiệu kịch bản trên văn thật.
- **E2E smoke:** một dự án mini 1 arc × 3 chương chạy trọn vòng lặp (plan → characters → outline → 3 chương → review arc) để nghiệm thu harness trước khi viết truyện thật.

## Ngoài phạm vi v1

- Beta-reader panel, market-research agent (nâng cấp sau khi biết nút thắt chất lượng).
- Orchestrator SDK độc lập chạy headless (artifact + validator đã chuẩn hóa nên nâng cấp sau rẻ).
- Sửa đổi skill short-drama hiện có.
- Định dạng xuất theo nền tảng cụ thể (v1 xuất Markdown gộp + mục lục).
