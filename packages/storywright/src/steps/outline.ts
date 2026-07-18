import { missingArtifact } from '../errors.js'
import { generateValidated } from '../generate.js'
import { HOOK_GUIDE } from '../knowledge/hooks.js'
import { PAYWALL_GUIDE } from '../knowledge/paywall.js'
import { RHYTHM_PHASES } from '../knowledge/rhythm.js'
import { THRESHOLDS } from '../knowledge/thresholds.js'
import { chapterOutlineSchema, type ChapterOutline } from '../schemas/chapter-outline.js'
import { validateOutline } from '../validate/outline.js'
import { outlineWarnings } from '../validate/warnings.js'
import {
  configBrief,
  generateArtifact,
  guidanceSection,
  issuesSection,
  joinSections,
  parseConfig,
  planBrief,
  resolveModel,
  rosterBrief,
  withStepEvents,
  type StepDeps,
  type StepInput,
  type StepResult
} from './shared.js'

export async function runOutline(
  deps: StepDeps,
  input: StepInput
): Promise<StepResult<ChapterOutline>> {
  const config = parseConfig(input.state)
  const plan = input.state.plan
  if (!plan) throw missingArtifact('plan', 'outline')
  const roster = input.state.roster
  if (!roster) throw missingArtifact('roster', 'outline')
  const model = resolveModel(deps, input)

  const total = config.totalChapters
  const keyMin = Math.ceil(total * THRESHOLDS.keyChapterRatio.min)
  const keyMax = Math.floor(total * THRESHOLDS.keyChapterRatio.max)
  const paywallMin = Math.ceil(total * THRESHOLDS.paywallChapterRatio.min)
  const paywallMax = Math.floor(total * THRESHOLDS.paywallChapterRatio.max)

  return withStepEvents('outline', deps.onEvent, async () => {
    const { value, usage } = await generateValidated<ChapterOutline>({
      step: 'outline',
      onEvent: deps.onEvent,
      validate: (outline) => validateOutline(outline, total),
      generate: async (attempt, priorIssues) => {
        const prompt = joinSections(
          configBrief(config),
          planBrief(plan),
          rosterBrief(roster),
          `## Đường cong nhịp điệu
${RHYTHM_PHASES.map((p) => `- ${p.name}: chương ${Math.floor(p.fromPct * total) + 1}-${Math.floor(p.toPct * total)}. ${p.intensity}`).join('\n')}`,
          PAYWALL_GUIDE,
          HOOK_GUIDE,
          guidanceSection(input.guidance),
          issuesSection(priorIssues),
          `## Nhiệm vụ
Tạo mục lục phân chương cho TOÀN BỘ ${total} chương (number liên tục 1..${total}), mỗi chương gồm tiêu đề + một câu về xung đột cốt lõi hoặc điểm sướng + tag.
Ràng buộc CỨNG (sẽ bị kiểm bằng máy):
- Số chương tag "key" (🔥 then chốt): ${keyMin}-${keyMax} chương.
- Số chương tag "paywall" (💰 trả phí): ${paywallMin}-${paywallMax} chương.
- ${THRESHOLDS.openingWindow} chương đầu: ít nhất ${THRESHOLDS.openingKeyMin} chương key và ${THRESHOLDS.openingPaywallMin} chương paywall.
- Chương không phải key/paywall để tag null.
Mục lục phải thể hiện biến đổi nhịp điệu ba hồi và bám sát điểm chốt trả phí đã quy hoạch trong plan.`
        )

        return generateArtifact({
          model,
          schema: chapterOutlineSchema,
          name: 'chapter_outline',
          prompt,
          step: 'outline',
          attempt,
          onEvent: deps.onEvent
        })
      }
    })

    return { artifact: value, usage, warnings: outlineWarnings(value, total) }
  })
}
