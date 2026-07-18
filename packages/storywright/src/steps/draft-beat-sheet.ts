import { assembleBeatSheetContext } from '../context/assemble.js'
import { generateValidated } from '../generate.js'
import { HOOK_GUIDE, HOOK_TYPES } from '../knowledge/hooks.js'
import { OPENING_GUIDE, OPENING_TEMPLATES } from '../knowledge/opening.js'
import { PAYWALL_GUIDE } from '../knowledge/paywall.js'
import { CHAPTER_MICROSTRUCTURE, phaseForChapter } from '../knowledge/rhythm.js'
import { SATISFACTION_GUIDE } from '../knowledge/satisfaction.js'
import { beatSheetSchema, type BeatSheet } from '../schemas/beat-sheet.js'
import { validateBeatSheet } from '../validate/beat-sheet.js'
import { foreshadowWarnings } from '../validate/warnings.js'
import {
  generateArtifact,
  guidanceSection,
  issuesSection,
  joinSections,
  parseConfig,
  planBrief,
  resolveModel,
  rosterBrief,
  summariesSection,
  withStepEvents,
  type ChapterStepInput,
  type StepDeps,
  type StepResult
} from './shared.js'

export async function runDraftBeatSheet(
  deps: StepDeps,
  input: ChapterStepInput
): Promise<StepResult<BeatSheet>> {
  const config = parseConfig(input.state)
  const n = input.chapter
  const ctx = assembleBeatSheetContext(input.state, n)
  const model = resolveModel(deps, input)
  const phase = phaseForChapter(n, config.totalChapters)
  const knownPlants = new Set(ctx.knownPlants)

  return withStepEvents('draftBeatSheet', deps.onEvent, async () => {
    const { value, usage } = await generateValidated<BeatSheet>({
      step: 'draftBeatSheet',
      onEvent: deps.onEvent,
      validate: (sheet) => validateBeatSheet(sheet, { expectedChapter: n, knownPlants }),
      generate: async (attempt, priorIssues) => {
        const prompt = joinSections(
          planBrief(ctx.plan),
          rosterBrief(ctx.roster),
          `## Vị trí chương trong truyện
Chương ${n}/${config.totalChapters} — ${phase.name}. ${phase.intensity}
Nhiệm vụ giai đoạn: ${phase.tasks}`,
          `## Cửa sổ mục lục quanh chương này
${ctx.outlineWindow.map((r) => `- Chương ${r.number}${r.number === n ? ' (CHƯƠNG NÀY)' : ''}: ${r.title} — ${r.oneLiner}${r.tag === 'key' ? ' [🔥 then chốt]' : r.tag === 'paywall' ? ' [💰 trả phí]' : ''}`).join('\n')}`,
          summariesSection(ctx.chapterSummaries),
          ctx.recentChapters.length > 0
            ? `## Toàn văn các chương liền trước
${ctx.recentChapters.map((c) => `### Chương ${c.number}: ${c.title}\n${c.content}`).join('\n\n')}`
            : '',
          CHAPTER_MICROSTRUCTURE,
          `## 5 loại hook
${HOOK_TYPES.map((h) => `- ${h.id} (${h.name}): ${h.definition}. Cơ chế: ${h.mechanism}. Lưu ý: ${h.caution}`).join('\n')}

${HOOK_GUIDE}`,
          SATISFACTION_GUIDE,
          ctx.targetRow.tag === 'paywall' ? PAYWALL_GUIDE : '',
          n === 1
            ? `${OPENING_GUIDE}

## 6 mẫu mở màn
${OPENING_TEMPLATES.map((t) => `- ${t.name} (hợp: ${t.suitableGenres}): ${t.structure}. Mấu chốt: ${t.key}`).join('\n')}`
            : '',
          `## Sổ phục bút
Mối đang mở (được phép gặt bằng payoffs): ${ctx.openForeshadows.length > 0 ? ctx.openForeshadows.join(', ') : '(chưa có)'}
Quy tắc: mối mới gieo dùng id mới dạng "f-<slug-khong-dau>" đặt trong plants; payoffs CHỈ được trỏ tới mối đang mở ở trên — không được gieo và gặt cùng một chương. Không gieo lại id đã tồn tại.`,
          guidanceSection(input.guidance),
          issuesSection(priorIssues),
          `## Nhiệm vụ
Tạo beat sheet cho chương ${n} theo schema: 3-6 beat dồn tiến từng lớp (id dạng "c${n}-b1", "c${n}-b2"...), phác thoại then chốt nếu cần, hook kết chương đúng loại phù hợp giai đoạn${ctx.targetRow.tag === 'paywall' ? ' — đây là chương 💰, hook phải mạnh nhất, cắt phựt ngay khoảnh khắc then chốt' : ''}, và các điểm sướng chương này nhắm tới. Trường chapter phải bằng ${n}.`
        )

        return generateArtifact({
          model,
          schema: beatSheetSchema,
          name: 'beat_sheet',
          prompt,
          step: 'draftBeatSheet',
          attempt,
          onEvent: deps.onEvent
        })
      }
    })

    const priorSheets = Object.values(input.state.beatSheets).filter((s) => s.chapter < n)
    return {
      artifact: value,
      usage,
      warnings: foreshadowWarnings([...priorSheets, value], n, config.totalChapters)
    }
  })
}
