# Storywright v1 — engine sáng tác novel dài tập

## Metadata (bắt buộc)

| | |
|---|---|
| **Tác giả** | duyquangnvx (grill session cùng Claude) |
| **Trạng thái** | Đã duyệt |
| **Người duyệt (approver)** | duyquangnvx |
| **Ngày tạo** | 2026-07-18 |
| **Cập nhật lần cuối** | 2026-07-18 |

---

## 1. Vấn đề & Mục tiêu (bắt buộc)

Skill `short-drama` chứa một phương pháp luận sáng tác đã chứng minh được giá trị (hook cuối tập, điểm chốt trả phí, rhythm curve, ma trận điểm sướng, phản diện 4 tầng) nhưng bị khóa trong hình thức skill cho AI coding assistant: chỉ chạy được trong một phiên chat, quy tắc định lượng chỉ là lời dặn trong prompt, artifact là markdown tự do không máy nào kiểm được. Các tool generate novel bên ngoài không có cách nào tái sử dụng phương pháp luận này.

**Mục tiêu (Goals):**

- Đóng gói phương pháp luận thành package TypeScript `@duyquangnvx/storywright` mà tool bên ngoài nhúng được: consumer cung cấp model (ai-sdk v7) và tự lo lưu trữ.
- Các quy tắc định lượng của phương pháp luận được enforce bằng code (validator + regenerate), không còn là hy vọng vào model.
- Artifact có schema, đủ dữ liệu cho tính liền mạch 50–100 chương (summary, sổ phục bút).
- Một demo consumer (CLI) chạy trọn pipeline bằng provider thật để chứng minh API dùng được từ bên ngoài.

**Không phải mục tiêu (Non-goals):**

- Không có sản phẩm kịch bản phim — novel-only (xem [ADR-0001](../adr/0001-novel-only-beat-sheet-ir.md)).
- Không có runner tự trị, không StoragePort, không UI — consumer sở hữu vòng hội thoại và persistence ([ADR-0002](../adr/0002-pure-step-engine.md)).
- Không hỗ trợ đầu ra ngoài `vi-VN` trong v1 (schema chừa chỗ, tri thức chưa bản địa hóa).
- Không có step compliance trong v1 (checklist hiện tại đặc thù kiểm duyệt phim, cần viết lại cho nền tảng truyện chữ).
- Không có streaming API riêng — tiến độ đi qua kênh `onEvent`.
- Engine không tự loop review–sửa để tiêu tiền của consumer.

---

## 2. Bối cảnh (tùy chọn)

Thuật ngữ dùng trong doc này đã chốt tại [CONTEXT.md](../../CONTEXT.md) (Step, Artifact, StoryState, Beat Sheet, Foreshadow, Knowledge, Guidance, Hook/onEvent...). Nguồn tri thức gốc: `SKILL.md` + 8 file `references/` ở root repo — giữ nguyên làm di sản tham chiếu khi dịch sang TS. Căn cứ chọn bộ version ai-sdk: [docs/research/ai-sdk-openai-compatible-compat.md](../research/ai-sdk-openai-compatible-compat.md).

---

## 3. Thiết kế (bắt buộc)

Greenfield, sống trong repo này dưới dạng pnpm workspace:

```
pnpm-workspace.yaml
packages/storywright/        # engine
  src/
    index.ts                 # public exports: createStorywright, schemas, GENRES, types
    factory.ts
    steps/                   # plan, castCharacters, outline, draftBeatSheet, writeChapter, reviewChapter
    schemas/                 # Zod schema từng artifact (export public)
    knowledge/               # tri thức nghề: typed data + prompt fragments (nội bộ)
    context/                 # cắt lát StoryState → prompt context cho từng step
    validate/                # validator định lượng + vòng regenerate
    events.ts                # StorywrightEvent union
    errors.ts                # StorywrightError + codes
examples/novel-cli/          # demo consumer, provider thật
```

### 3.1 Public API

```ts
import { createStorywright, GENRES } from '@duyquangnvx/storywright'
import type { LanguageModel } from 'ai'

const sw = createStorywright({
  model,                                   // LanguageModel (ai-sdk v7) — bắt buộc
  onEvent: (e) => { ... },                 // tùy chọn, kênh quan sát duy nhất
})

// Mọi step: nhận StoryState + tham số per-call, trả StepResult. Instance stateless.
const r1 = await sw.plan({ state, guidance? , model? })
const r2 = await sw.castCharacters({ state, guidance?, model? })
const r3 = await sw.outline({ state, guidance?, model? })
const r4 = await sw.draftBeatSheet({ state, chapter: 12, guidance?, model? })
const r5 = await sw.writeChapter({ state, chapter: 12, revision?: { report }, guidance?, model? })
const r6 = await sw.reviewChapter({ state, chapter: 12, model? })
```

- **`StoryState`** — túi artifact do consumer nắm: `{ config, plan?, roster?, outline?, beatSheets: Record<number, BeatSheet>, chapters: Record<number, Chapter> }`. Step tự cắt lát phần nó cần; thiếu tiền đề → `StorywrightError('MISSING_ARTIFACT')` nói rõ thiếu gì.
- **`StepResult<T>`** = `{ artifact: T, usage, warnings }` — `usage` gom token của mọi lượt gọi model trong step (consumer thương mại cần tính tiền); `warnings` là điều đáng biết nhưng không đáng fail (ví dụ tỷ lệ 🔥 sát biên, mối phục bút chưa gặt).
- **`guidance?: string`** — van xả để người dùng cuối dặn thêm ("văn phong lạnh hơn"); không phải cơ chế override tri thức.
- **`revision?: { report: ReviewReport }`** — khi có, `writeChapter` viết lại dựa trên `state.chapters[n]` hiện tại + các vấn đề trong report. Viết mới và sửa là một implementation, một cửa vào.

### 3.2 Artifact (mức field chính — schema chi tiết chốt khi code)

| Artifact | Field chính |
|---|---|
| `StoryConfig` | `genres[]`, `audience`, `tone`, `ending`, `totalChapters`, `language: 'vi-VN'` |
| `CreativePlan` | phương án tên, bối cảnh thời-không, logline + xung đột cốt lõi, 3 hồi, bản đồ nhịp điệu, quy hoạch 💰, ma trận điểm sướng, thiết kế cái kết |
| `CharacterRoster` | hồ sơ nhân vật (thân phận công khai/thật, động cơ, chức năng điểm sướng, câu cửa miệng), quan hệ, cung nhân vật, mốc tuyến tình cảm, phản diện 4 tầng |
| `ChapterOutline` | `rows[{ number, title, oneLiner, tag: 'key' \| 'paywall' \| null }]` (🔥 = `key`, 💰 = `paywall`) |
| `BeatSheet` | `chapter`, `beats[{ id, summary, dialogueSketch?, foreshadow? }]`, `hook { type, description }`, điểm sướng của chương |
| `Chapter` | `number`, `title`, `content` (văn xuôi), `wordCount`, **`summary` (bắt buộc)**, `hook` |
| `ReviewReport` | điểm theo chiều (nhịp điệu, điểm sướng, lời thoại, liền mạch), `issues[]`, `verdict: 'publishable' \| 'needs-polish' \| 'rewrite'` |

Sổ phục bút: `foreshadow: { plants: ForeshadowId[], payoffs: ForeshadowId[] }` trên từng beat — `payoffs` phải trỏ tới mối đã gieo ở beat sheet trước đó (validator kiểm); mối gieo mà đến chương cuối chưa gặt → warning.

### 3.3 Vòng generate–validate–retry (lõi của mỗi step)

1. Cắt lát context từ `StoryState` (mục 3.4) + nạp knowledge fragment của step + `guidance`.
2. Gọi model. Artifact có cấu trúc → `generateObject`. **Riêng văn xuôi của `writeChapter` dùng `generateText`** (không bắt model escape 3.000 chữ trong JSON, chất lượng văn tốt hơn, phát `generation:delta` được), sau đó một lượt `generateObject` nhỏ sinh metadata (`summary`, `hook`); `wordCount` tính bằng code.
3. Chạy validator (bảng dưới). Fail → phát `generation:retry` kèm issues, regenerate với issues nhét vào prompt. Tối đa 3 attempt → `StorywrightError('VALIDATION_EXHAUSTED', { issues })`.

| Validator | Quy tắc (từ SKILL.md, giờ là code) |
|---|---|
| outline | phủ liên tục 1..totalChapters; 🔥 25–35%; 💰 10–15%; 10 chương đầu ≥ 3 🔥 và ≥ 2 💰 |
| beatSheet | có hook kết; foreshadow payoff phải trỏ tới mối đã gieo |
| chapter | `wordCount` trong ngưỡng (constants trong knowledge, mặc định 2.500–3.200); `summary` khác rỗng |
| cross (warning) | mối gieo chưa gặt khi tiến gần chương cuối; tỷ lệ sát biên |

### 3.4 Lắp context tất định (không recall tool trong v1)

- `draftBeatSheet(n)`: CreativePlan + CharacterRoster + cửa sổ outline `n−2..n+2` + `summary` của **mọi** chương đã viết + full text 2 chương liền trước + các mối phục bút đang mở.
- `writeChapter(n)`: BeatSheet n + lát roster (đúng nhân vật xuất hiện trong beat sheet) + summary mọi chương + full text 1 chương liền trước.

Chi phí token cố định, dự đoán được, test không cần model. Recall tool (model tự truy vấn StoryState tìm phục bút cũ) là ứng viên v2 — thêm sau không đổi public API vì lắp context là nội bộ step.

### 3.5 Sự kiện & lỗi

```ts
type StorywrightEvent =
  | { type: 'step:start';       step: StepName }
  | { type: 'step:finish';      step: StepName; usage: Usage }
  | { type: 'generation:delta'; step: StepName; attempt: number; text: string }
  | { type: 'generation:retry'; step: StepName; attempt: number; issues: ValidationIssue[] }

class StorywrightError extends Error {
  code: 'MISSING_ARTIFACT' | 'VALIDATION_EXHAUSTED' | 'UNSUPPORTED_LANGUAGE'
  // + payload theo code (thiếu artifact nào, issues gì...)
}
```

Delta mang `attempt` để UI consumer biết reset khi engine retry. Kênh này chỉ để quan sát — giá trị trả về của step mới là kết quả.

### 3.6 Tri thức nghề

8 file `references/` dịch thành module trong `src/knowledge/`: phần máy dùng được thành typed data — **catalog 13 thể loại export public (`GENRES`)** cho consumer dựng UI chọn đề tài, loại hook, tầng phản diện, ngưỡng tỷ lệ cho validator; phần văn hướng dẫn thành prompt fragment nội bộ, step nào cần tự nạp. Không override được trong v1.

### 3.7 Kiểm thử

- Unit (vitest, không cần model): validator, lắp context, schema — fixture lấy từ demo run có sẵn ở root repo (`.drama-state.json`, `episodes/`, `novel/`).
- Step test: `MockLanguageModel` của `ai/test` — kiểm vòng retry, gom usage, phát event.
- E2E thủ công: `examples/novel-cli` chạy trọn pipeline với provider thật (openai-compatible hoặc `@ai-sdk/google` theo bộ version đã research).

---

## 4. Phương án khác đã cân nhắc

| Phương án | Vì sao không chọn |
|---|---|
| Dual-product (kịch bản + novel) | Kéo theo `/overseas` formatting, `/export`, compliance phim — gấp đôi scope cho consumer không cần ([ADR-0001](../adr/0001-novel-only-beat-sheet-ir.md)) |
| Runner 2 tầng / autonomous `run()` | Tranh quyền điều khiển với consumer; seam một-adapter ([ADR-0002](../adr/0002-pure-step-engine.md)) |
| StoragePort | Engine chỉ cần giá trị, không cần biết persistence; ép granularity lên consumer ([ADR-0002](../adr/0002-pure-step-engine.md)) |
| Artifact markdown / hybrid | Quy tắc định lượng không máy kiểm được; cắt lát context phải đoán; hybrid bắt nuôi 2 cơ chế song song ([ADR-0003](../adr/0003-structured-artifacts-code-validators.md)) |
| Streaming API riêng (`streamChapter`) | Bên trong có validate-retry: dòng text đang sinh là *tiến độ*, không phải *kết quả*; stream "rút lại" khi retry là bài toán không đáng giải |
| Model map theo step trong config | Per-call override đã phủ nhu cầu model rẻ/xịn theo step, không cần map cứng public |
| Recall tool ngay v1 | Thêm độ trễ + bất định, cần eval; lắp tất định đủ cho v1, thêm sau không phá API |
| `ai` là dependency thường | Nguy cơ 2 instance `@ai-sdk/provider` lệch patch phá type identity → peer (chi tiết trong research doc) |

---

## 5. Đánh đổi (Tradeoffs)

- Consumer phải tự viết vòng lặp (gọi step tuần tự, tự lưu, tự quyết review loop) — đổi lấy engine thuần, test được, không I/O ẩn. Demo CLI là mẫu chép được.
- Văn xuôi sinh 2 lượt (text + metadata) tốn thêm một call nhỏ mỗi chương — đổi lấy chất lượng văn và delta stream được.
- Tri thức không override được v1 — đổi lấy không phải cam kết cấu trúc `KnowledgeSet` thành public API vĩnh viễn khi chưa ai cần.
- Viết schema bằng tập API chung zod v3/v4 — hạn chế vài tiện ích v4, đổi lấy không ép consumer về một phía zod.

## 6. Rủi ro

- **Chất lượng văn khi context dài** (chương 80+, summary của 79 chương): ngưỡng summary phải ngắn có kỷ luật (validator giới hạn độ dài). Nếu vẫn đuối → recall tool v2.
- **Drift tri thức**: bản dịch TS lệch dần khỏi `references/` gốc. Ghi rõ file gốc trong từng module knowledge; khi sửa phương pháp luận, sửa cả hai.
- **Zod dual-version**: tập API chung v3/v4 phải được xác minh bằng test chạy trên cả hai bản trong CI, không tin vào mắt thường.
- **Verdict/điểm của `reviewChapter` bất định giữa các model** — điểm theo chiều là judgment của LLM; consumer cần được docs dặn không coi điểm số là thước đo tuyệt đối giữa các model khác nhau. Để giảm bất định, `verdict` KHÔNG do LLM tự phán mà được code suy ra từ tổng điểm (ngưỡng trong `knowledge/thresholds.ts`), theo tinh thần ADR-0003: cái gì máy quyết được thì máy quyết.

## 7. Bảo mật & Quyền riêng tư

Engine không giữ secret nào: API key nằm trong provider instance do consumer tạo; engine không đọc/ghi filesystem, không mở network ngoài lượt gọi model của consumer.

## 8. Phụ thuộc

`peerDependencies`: `ai@^7`, `zod@^3.25.76 || ^4.1.8` (đúng range của ai-sdk, không thu hẹp). Không runtime dependency nào khác. Dev: `typescript` (strict), `tsup`, `vitest`, `pnpm`. Node ≥ 20, ESM-only. Bộ version tham chiếu: `ai@7.0.31` / `@ai-sdk/openai-compatible@3.0.12` / `@ai-sdk/google@4.0.18` (xem research doc).

## 10. Câu hỏi mở

- Scope npm cuối cùng: `@duyquangnvx/storywright` hay lập org riêng — chốt trước lần publish đầu.
- Ngưỡng `wordCount` chương (2.500–3.200) có nên cho consumer chỉnh qua `StoryConfig` không, hay giữ là hằng số knowledge.
- Số attempt tối đa của vòng retry (mặc định 3) có cần expose thành config factory không.
- `expectedCharacters` có nên nằm sẵn trong `ChapterOutline.rows` để lát roster sớm hơn từ bước beat sheet không — quyết khi viết schema.
