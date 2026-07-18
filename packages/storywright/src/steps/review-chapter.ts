import { z } from 'zod'
import { assembleChapterContext } from '../context/assemble.js'
import { missingArtifact } from '../errors.js'
import { generateValidated } from '../generate.js'
import { THRESHOLDS } from '../knowledge/thresholds.js'
import {
  reviewIssueSchema,
  reviewScoresSchema,
  type ReviewReport,
  type ReviewScores
} from '../schemas/review-report.js'
import {
  generateArtifact,
  guidanceSection,
  joinSections,
  parseConfig,
  resolveModel,
  summariesSection,
  withStepEvents,
  type ChapterStepInput,
  type StepDeps,
  type StepResult
} from './shared.js'

const reviewGenSchema = z.object({
  scores: reviewScoresSchema,
  issues: z.array(reviewIssueSchema)
})

export function verdictFromScores(scores: ReviewScores): ReviewReport['verdict'] {
  const total = scores.pacing + scores.satisfaction + scores.dialogue + scores.continuity
  if (total >= THRESHOLDS.reviewPublishableMin) return 'publishable'
  if (total >= THRESHOLDS.reviewNeedsPolishMin) return 'needs-polish'
  return 'rewrite'
}

export async function runReviewChapter(
  deps: StepDeps,
  input: ChapterStepInput
): Promise<StepResult<ReviewReport>> {
  parseConfig(input.state)
  const n = input.chapter
  const chapter = input.state.chapters[n]
  if (!chapter) throw missingArtifact(`chapters[${n}]`, 'reviewChapter')
  const ctx = assembleChapterContext(input.state, n)
  const model = resolveModel(deps, input)

  return withStepEvents('reviewChapter', deps.onEvent, async () => {
    const { value, usage } = await generateValidated<z.infer<typeof reviewGenSchema>>({
      step: 'reviewChapter',
      onEvent: deps.onEvent,
      validate: () => [],
      generate: async (attempt) => {
        const prompt = joinSections(
          `## Chương cần kiểm tra
### Chương ${chapter.number}: ${chapter.title}
${chapter.content}`,
          `## Beat sheet gốc của chương (đối chiếu độ bám sát)
${ctx.beatSheet.beats.map((b) => `- ${b.summary}`).join('\n')}
Hook kết: ${ctx.beatSheet.hook.description}`,
          `## Nhân vật xuất hiện (đối chiếu độ phân biệt lời thoại)
${ctx.characters.map((c) => `- ${c.name}: ${c.publicIdentity}. Tính cách: ${c.personalityKeywords.join(', ')}${c.speechPattern ? `. Đặc trưng ngôn ngữ: ${c.speechPattern}` : ''}`).join('\n')}`,
          summariesSection(ctx.chapterSummaries),
          ctx.previousChapter
            ? `## Toàn văn chương liền trước (đối chiếu tính liền mạch và nối hook)
### Chương ${ctx.previousChapter.number}: ${ctx.previousChapter.title}
${ctx.previousChapter.content}`
            : '',
          guidanceSection(input.guidance),
          `## Nhiệm vụ
Chấm chương theo 4 chiều (1-10 điểm, khắt khe như biên tập viên nền tảng đọc truyện):
- pacing: mở chương đủ nhanh không, có đoạn lê thê không, căng-thả hợp lý không
- satisfaction: điểm sướng đủ số lượng, đủ cường độ, đa dạng không
- dialogue: thoại có thừa không, độ phân biệt giữa các nhân vật, tự nhiên khẩu ngữ không
- continuity: có mâu thuẫn với các chương trước không, hành vi nhân vật nhất quán không, phục bút được duy trì không
Liệt kê issues cụ thể (severity "critical" nếu phải sửa, "suggestion" nếu nên sửa) kèm gợi ý sửa.`
        )

        return generateArtifact({
          model,
          schema: reviewGenSchema,
          name: 'review_report',
          prompt,
          step: 'reviewChapter',
          attempt,
          onEvent: deps.onEvent
        })
      }
    })

    const artifact: ReviewReport = {
      chapter: n,
      scores: value.scores,
      issues: value.issues,
      verdict: verdictFromScores(value.scores)
    }
    return { artifact, usage, warnings: [] }
  })
}
