import { generateText, Output, type LanguageModel } from 'ai'
import type { z } from 'zod'
import { StorywrightError, type ValidationIssue } from '../errors.js'
import type { EventHandler, StepName } from '../events.js'
import { GENRES } from '../knowledge/genres.js'
import { SETTING_RULES } from '../knowledge/prose.js'
import type { StorywrightWarning } from '../knowledge/thresholds.js'
import type { CharacterRoster } from '../schemas/character-roster.js'
import type { CreativePlan } from '../schemas/creative-plan.js'
import { storyConfigSchema, type StoryConfig } from '../schemas/story-config.js'
import type { StoryState } from '../state.js'
import { addUsage, emptyUsage, type UsageSummary } from '../usage.js'
import type { ChapterSummaryRef } from '../context/assemble.js'

export interface StepDeps {
  model: LanguageModel
  onEvent?: EventHandler | undefined
}

export interface StepInput {
  state: StoryState
  guidance?: string
  model?: LanguageModel
}

export interface ChapterStepInput extends StepInput {
  chapter: number
}

export interface StepResult<T> {
  artifact: T
  usage: UsageSummary
  warnings: StorywrightWarning[]
}

export function resolveModel(deps: StepDeps, input: StepInput): LanguageModel {
  return input.model ?? deps.model
}

export async function generateArtifact<T>(options: {
  model: LanguageModel
  schema: z.ZodType<T>
  name: string
  prompt: string
  step: StepName
  attempt: number
  onEvent?: EventHandler | undefined
}): Promise<{ value: T; usage: UsageSummary }> {
  options.onEvent?.({
    type: 'generation:call',
    step: options.step,
    name: options.name,
    attempt: options.attempt,
    system: SYSTEM_ROLE,
    prompt: options.prompt
  })
  const result = await generateText({
    model: options.model,
    output: Output.object({ schema: options.schema, name: options.name }),
    system: SYSTEM_ROLE,
    prompt: options.prompt
  })
  const usage = addUsage(emptyUsage, result.usage)
  options.onEvent?.({
    type: 'generation:result',
    step: options.step,
    name: options.name,
    attempt: options.attempt,
    text: result.text,
    usage
  })
  return { value: result.output, usage }
}

export function parseConfig(state: StoryState): StoryConfig {
  const parsed = storyConfigSchema.safeParse(state.config)
  if (!parsed.success) {
    const issues: ValidationIssue[] = parsed.error.issues.map((i) => ({
      path: i.path.join('.'),
      message: i.message
    }))
    const isLanguageIssue = issues.some((i) => i.path === 'language')
    throw new StorywrightError(
      isLanguageIssue ? 'UNSUPPORTED_LANGUAGE' : 'INVALID_INPUT',
      `StoryConfig không hợp lệ: ${issues.map((i) => `${i.path}: ${i.message}`).join(' | ')}`,
      issues
    )
  }
  return parsed.data
}

const AUDIENCE_LABELS: Record<StoryConfig['audience'], string> = {
  'male-oriented': 'hướng nam',
  'female-oriented': 'hướng nữ',
  'all-ages': 'mọi lứa tuổi'
}

const ENDING_LABELS: Record<StoryConfig['ending'], string> = {
  happy: 'đại đoàn viên',
  open: 'kết mở',
  twist: 'cú lật',
  tragic: 'bi kịch'
}

export const SYSTEM_ROLE = `Bạn là tác giả truyện mạng dài tập chuyên nghiệp, thành thạo phương pháp luận phim ngắn ăn khách (hook cuối chương, điểm chốt trả phí, đường cong nhịp điệu, ma trận điểm sướng). Bạn viết truyện chữ để đăng nền tảng đọc truyện.

${SETTING_RULES}`

export function configBrief(config: StoryConfig): string {
  const genreLines = config.genres.map((g) => {
    const found = GENRES.find(
      (entry) => entry.id === g || entry.name.toLowerCase() === g.toLowerCase()
    )
    if (!found) return `- ${g}`
    return `- ${found.name}: ${found.description}. Điểm sướng tiêu biểu: ${found.typicalSatisfaction.join(', ')}. Yêu cầu then chốt: ${found.keyRequirement}`
  })
  return `## Hướng sáng tác
Tổ hợp thể loại:
${genreLines.join('\n')}
Khán giả: ${AUDIENCE_LABELS[config.audience]}. Tông chủ đạo: ${config.tone}. Kiểu kết thúc: ${ENDING_LABELS[config.ending]}. Tổng số chương: ${config.totalChapters}.`
}

export function planBrief(plan: CreativePlan): string {
  return `## Khung xương câu chuyện
Logline: ${plan.logline}
Xung đột cốt lõi: ${plan.coreConflict}
Bối cảnh: ${plan.setting.era}, ${plan.setting.location} — ${plan.setting.socialContext}
Ba hồi:
${plan.acts.map((a) => `- Hồi ${a.act} (chương ${a.fromChapter}-${a.toChapter}): ${a.summary}. Sự kiện chính: ${a.keyEvents.join('; ')}`).join('\n')}
Nhịp điệu: ${plan.rhythmNotes}
Điểm chốt trả phí dự kiến: ${plan.paywallPlan.map((p) => `chương ${p.chapter} (${p.type} — ${p.knotDesign})`).join('; ')}
Thiết kế cái kết: tuyến chính — ${plan.endingDesign.mainline}; tình cảm — ${plan.endingDesign.romance}; thu hồi phục bút — ${plan.endingDesign.foreshadowResolution}`
}

export function rosterBrief(roster: CharacterRoster): string {
  return `## Nhân vật
${roster.characters
  .map(
    (c) =>
      `- ${c.name} (${c.id}, ${c.role}): ${c.publicIdentity}${c.trueIdentity ? ` / thân phận thật: ${c.trueIdentity}` : ''}. Động cơ: ${c.coreMotivation}. Tính cách: ${c.personalityKeywords.join(', ')}${c.speechPattern ? `. Đặc trưng ngôn ngữ: ${c.speechPattern}` : ''}`
  )
  .join('\n')}
Quan hệ: ${roster.relationships.map((r) => `${r.from} —${r.type}→ ${r.to}`).join('; ')}
Cảnh then chốt cài sẵn: ${roster.keyScenes.map((s) => `${s.type}${s.chapter !== null ? ` (chương ~${s.chapter})` : ''}: ${s.description}`).join('; ')}`
}

export function summariesSection(summaries: ChapterSummaryRef[]): string {
  if (summaries.length === 0) return ''
  return `## Tóm tắt các chương đã viết
${summaries.map((s) => `- Chương ${s.number}: ${s.summary}`).join('\n')}`
}

export function guidanceSection(guidance: string | undefined): string {
  if (!guidance) return ''
  return `## Lời dặn thêm từ người dùng (ưu tiên tuân theo, nhưng không phá các quy tắc trên)
${guidance}`
}

export function issuesSection(issues: ValidationIssue[]): string {
  if (issues.length === 0) return ''
  return `## LẦN TRƯỚC KHÔNG ĐẠT — bắt buộc sửa các lỗi sau
${issues.map((i) => `- [${i.path}] ${i.message}`).join('\n')}`
}

export function joinSections(...sections: string[]): string {
  return sections.filter((s) => s !== '').join('\n\n')
}

export async function withStepEvents<T>(
  step: StepName,
  onEvent: EventHandler | undefined,
  fn: () => Promise<StepResult<T>>
): Promise<StepResult<T>> {
  onEvent?.({ type: 'step:start', step })
  const result = await fn()
  onEvent?.({ type: 'step:finish', step, usage: result.usage })
  return result
}
