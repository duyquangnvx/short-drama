import { streamText } from 'ai'
import { z } from 'zod'
import { assembleChapterContext } from '../context/assemble.js'
import { missingArtifact } from '../errors.js'
import { generateValidated } from '../generate.js'
import { OPENING_GUIDE } from '../knowledge/opening.js'
import { PROSE_RULES } from '../knowledge/prose.js'
import { THRESHOLDS } from '../knowledge/thresholds.js'
import { phaseForChapter } from '../knowledge/rhythm.js'
import type { Chapter } from '../schemas/chapter.js'
import type { ReviewReport } from '../schemas/review-report.js'
import { countWords } from '../text.js'
import { addUsage, emptyUsage, mergeUsage } from '../usage.js'
import { validateChapter } from '../validate/chapter.js'
import {
  generateArtifact,
  guidanceSection,
  issuesSection,
  joinSections,
  parseConfig,
  resolveModel,
  summariesSection,
  withStepEvents,
  SYSTEM_ROLE,
  type ChapterStepInput,
  type StepDeps,
  type StepResult
} from './shared.js'

export interface WriteChapterInput extends ChapterStepInput {
  revision?: { report: ReviewReport }
}

const chapterMetaSchema = z.object({
  title: z.string().min(1).describe('Tiêu đề chương, bám tiêu đề trong mục lục'),
  summary: z
    .string()
    .min(1)
    .describe(`Tóm tắt chương dưới ${THRESHOLDS.summaryMaxChars} ký tự — nguyên liệu liền mạch cho các chương sau: sự kiện chính, thay đổi quan hệ, phục bút gieo/gặt`)
})

export async function runWriteChapter(
  deps: StepDeps,
  input: WriteChapterInput
): Promise<StepResult<Chapter>> {
  const config = parseConfig(input.state)
  const n = input.chapter
  const ctx = assembleChapterContext(input.state, n)
  const model = resolveModel(deps, input)
  const phase = phaseForChapter(n, config.totalChapters)

  const previousDraft = input.revision ? input.state.chapters[n] : undefined
  if (input.revision && !previousDraft) throw missingArtifact(`chapters[${n}]`, 'writeChapter (revision)')

  return withStepEvents('writeChapter', deps.onEvent, async () => {
    const { value, usage } = await generateValidated<Chapter>({
      step: 'writeChapter',
      onEvent: deps.onEvent,
      validate: (chapter) => validateChapter(chapter, n),
      generate: async (attempt, priorIssues) => {
        const revisionSection =
          input.revision && previousDraft
            ? `## Bản nháp hiện tại (viết lại dựa trên bản này)
${previousDraft.content}

## Kết quả review cần khắc phục
${input.revision.report.issues.map((i) => `- [${i.severity}] ${i.description} → ${i.fix}`).join('\n')}`
            : ''

        const prompt = joinSections(
          `## Beat sheet chương ${n} (bám sát tuyệt đối, không bịa tình tiết mới)
Tiêu đề mục lục: ${ctx.targetRow.title} — ${ctx.targetRow.oneLiner}
${ctx.beatSheet.beats.map((b, i) => `Beat ${i + 1} (${b.id}): ${b.summary}${b.dialogueSketch ? `\n  Phác thoại: ${b.dialogueSketch}` : ''}${b.foreshadow.plants.length > 0 ? `\n  Gieo phục bút: ${b.foreshadow.plants.join(', ')}` : ''}${b.foreshadow.payoffs.length > 0 ? `\n  Gặt phục bút: ${b.foreshadow.payoffs.join(', ')}` : ''}`).join('\n')}
Hook kết chương (${ctx.beatSheet.hook.type}): ${ctx.beatSheet.hook.description}
Điểm sướng: ${ctx.beatSheet.satisfactionPoints.join(', ')}`,
          `## Nhân vật xuất hiện
${ctx.characters.map((c) => `- ${c.name}: ${c.publicIdentity}. Tính cách: ${c.personalityKeywords.join(', ')}${c.speechPattern ? `. Đặc trưng ngôn ngữ: ${c.speechPattern}` : ''}`).join('\n')}`,
          summariesSection(ctx.chapterSummaries),
          ctx.previousChapter
            ? `## Toàn văn chương liền trước (nối mạch cảm xúc và hook từ đây)
### Chương ${ctx.previousChapter.number}: ${ctx.previousChapter.title}
${ctx.previousChapter.content}`
            : '',
          PROSE_RULES,
          n === 1 ? OPENING_GUIDE : '',
          revisionSection,
          guidanceSection(input.guidance),
          issuesSection(priorIssues),
          `## Nhiệm vụ
Viết TOÀN VĂN chương ${n} (${phase.name}) bằng văn xuôi thuần, ${THRESHOLDS.chapterWordCount.min}-${THRESHOLDS.chapterWordCount.max} chữ. Kết chương dừng đúng hook của beat sheet. Chỉ trả về văn truyện, không tiêu đề, không lời bình.`
        )

        deps.onEvent?.({
          type: 'generation:call',
          step: 'writeChapter',
          name: 'chapter_prose',
          attempt,
          system: SYSTEM_ROLE,
          prompt
        })
        const stream = streamText({ model, system: SYSTEM_ROLE, prompt })
        for await (const delta of stream.textStream) {
          deps.onEvent?.({ type: 'generation:delta', step: 'writeChapter', attempt, text: delta })
        }
        const content = await stream.text
        const proseUsage = addUsage(emptyUsage, await stream.usage)
        deps.onEvent?.({
          type: 'generation:result',
          step: 'writeChapter',
          name: 'chapter_prose',
          attempt,
          text: content,
          usage: proseUsage
        })

        const meta = await generateArtifact({
          model,
          schema: chapterMetaSchema,
          name: 'chapter_meta',
          prompt: `Đọc chương truyện sau và trả về tiêu đề + tóm tắt theo schema. Tiêu đề bám mục lục: "${ctx.targetRow.title}".\n\n${content}`,
          step: 'writeChapter',
          attempt,
          onEvent: deps.onEvent
        })

        const chapter: Chapter = {
          number: n,
          title: meta.value.title,
          content,
          wordCount: countWords(content),
          summary: meta.value.summary,
          hook: ctx.beatSheet.hook
        }
        return {
          value: chapter,
          usage: mergeUsage(proseUsage, meta.usage)
        }
      }
    })

    return { artifact: value, usage, warnings: [] }
  })
}
