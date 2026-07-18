import { missingArtifact } from '../errors.js'
import { generateValidated } from '../generate.js'
import { VILLAIN_GUIDE, VILLAIN_TIERS } from '../knowledge/villains.js'
import { characterRosterSchema, type CharacterRoster } from '../schemas/character-roster.js'
import { validateRoster } from '../validate/roster.js'
import { rosterWarnings } from '../validate/warnings.js'
import {
  configBrief,
  generateArtifact,
  guidanceSection,
  issuesSection,
  joinSections,
  parseConfig,
  planBrief,
  resolveModel,
  withStepEvents,
  type StepDeps,
  type StepInput,
  type StepResult
} from './shared.js'

export async function runCastCharacters(
  deps: StepDeps,
  input: StepInput
): Promise<StepResult<CharacterRoster>> {
  const config = parseConfig(input.state)
  const plan = input.state.plan
  if (!plan) throw missingArtifact('plan', 'castCharacters')
  const model = resolveModel(deps, input)

  return withStepEvents('castCharacters', deps.onEvent, async () => {
    const { value, usage } = await generateValidated<CharacterRoster>({
      step: 'castCharacters',
      onEvent: deps.onEvent,
      validate: (roster) => validateRoster(roster, config.totalChapters),
      generate: async (attempt, priorIssues) => {
        const prompt = joinSections(
          configBrief(config),
          planBrief(plan),
          `## Hệ thống phản diện bốn tầng
${VILLAIN_TIERS.map((v) => `- ${v.name}: ${v.positioning}. Xuất hiện: ${v.appearsIn}. Thiết kế: ${v.designKeys}`).join('\n')}

${VILLAIN_GUIDE}`,
          guidanceSection(input.guidance),
          issuesSection(priorIssues),
          `## Nhiệm vụ
Tạo hệ thống nhân vật hoàn chỉnh theo schema: hồ sơ nhân vật (id slug không dấu, tên âm Hán-Việt), quan hệ, cung nhân vật từ chương 1 đến chương ${config.totalChapters}, mốc tuyến tình cảm (đánh số chương), cài sẵn đủ 4 loại cảnh tương tác then chốt (first-conflict, identity-reveal, romance-shift, final-showdown), và các tầng phản diện phù hợp thể loại. Mọi id trong relationships/arcs/villainTiers phải trỏ tới nhân vật có trong danh sách characters.`
        )

        return generateArtifact({
          model,
          schema: characterRosterSchema,
          name: 'character_roster',
          prompt,
          step: 'castCharacters',
          attempt,
          onEvent: deps.onEvent
        })
      }
    })

    return { artifact: value, usage, warnings: rosterWarnings(value) }
  })
}
