import { generateValidated } from '../generate.js'
import { GENRE_STACKING_GUIDE } from '../knowledge/genres.js'
import { OPENING_GUIDE } from '../knowledge/opening.js'
import { PAYWALL_GUIDE, recommendedPaywallCount } from '../knowledge/paywall.js'
import { RHYTHM_PHASES } from '../knowledge/rhythm.js'
import { SATISFACTION_GUIDE, SATISFACTION_TYPES } from '../knowledge/satisfaction.js'
import { creativePlanSchema, type CreativePlan } from '../schemas/creative-plan.js'
import { validatePlan } from '../validate/plan.js'
import {
  configBrief,
  generateArtifact,
  guidanceSection,
  issuesSection,
  joinSections,
  parseConfig,
  resolveModel,
  withStepEvents,
  type StepDeps,
  type StepInput,
  type StepResult
} from './shared.js'

export async function runPlan(deps: StepDeps, input: StepInput): Promise<StepResult<CreativePlan>> {
  const config = parseConfig(input.state)
  const model = resolveModel(deps, input)

  return withStepEvents('plan', deps.onEvent, async () => {
    const paywallCount = recommendedPaywallCount(config.totalChapters)
    const { value, usage } = await generateValidated<CreativePlan>({
      step: 'plan',
      onEvent: deps.onEvent,
      validate: (plan) => validatePlan(plan, config.totalChapters),
      generate: async (attempt, priorIssues) => {
        const prompt = joinSections(
          configBrief(config),
          GENRE_STACKING_GUIDE,
          `## Đường cong nhịp điệu bốn giai đoạn
${RHYTHM_PHASES.map((p) => `- ${p.name} (${p.fromPct * 100}%-${p.toPct * 100}% số chương): ${p.intensity}. ${p.tasks}`).join('\n')}`,
          PAYWALL_GUIDE,
          `## 5 loại điểm sướng
${SATISFACTION_TYPES.map((s) => `- ${s.name}: ${s.formula}`).join('\n')}

${SATISFACTION_GUIDE}`,
          OPENING_GUIDE,
          guidanceSection(input.guidance),
          issuesSection(priorIssues),
          `## Nhiệm vụ
Tạo khung xương câu chuyện hoàn chỉnh cho truyện ${config.totalChapters} chương theo đúng schema. Ba hồi phải phủ liên tục chương 1..${config.totalChapters} (hồi 1 thiết kế mở màn theo quy tắc chương 1 ở trên). Quy hoạch ${paywallCount.min}-${paywallCount.max} điểm chốt trả phí theo vị trí vàng ở trên, mỗi điểm ghi rõ chiêu thức chốt (type) trong 5 chiêu thức.`
        )

        return generateArtifact({
          model,
          schema: creativePlanSchema,
          name: 'creative_plan',
          prompt,
          step: 'plan',
          attempt,
          onEvent: deps.onEvent
        })
      }
    })

    return { artifact: value, usage, warnings: [] }
  })
}
