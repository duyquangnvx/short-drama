import type { CreativePlan } from '../schemas/creative-plan.js'
import type { ValidationIssue } from '../errors.js'

export function validatePlan(plan: CreativePlan, totalChapters: number): ValidationIssue[] {
  const issues: ValidationIssue[] = []

  const acts = [...plan.acts].sort((a, b) => a.act - b.act)
  const first = acts[0]
  const last = acts.at(-1)
  let contiguous = true
  let previous: (typeof acts)[number] | undefined
  for (const act of acts) {
    if (previous && act.fromChapter !== previous.toChapter + 1) contiguous = false
    previous = act
  }
  if (first?.fromChapter !== 1 || last?.toChapter !== totalChapters || !contiguous) {
    issues.push({
      path: 'acts',
      message: `Ba hồi phải phủ liên tục 1..${totalChapters}: hồi 1 bắt đầu từ chương 1, mỗi hồi nối tiếp hồi trước, hồi 3 kết thúc ở chương ${totalChapters}.`
    })
  }

  const outOfRange = plan.paywallPlan.filter((p) => p.chapter < 1 || p.chapter > totalChapters)
  if (outOfRange.length > 0) {
    issues.push({
      path: 'paywallPlan',
      message: `Điểm chốt trả phí trỏ chương ngoài phạm vi 1..${totalChapters}: ${outOfRange.map((p) => p.chapter).join(', ')}.`
    })
  }

  return issues
}
