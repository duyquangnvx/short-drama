import type { BeatSheet } from '../schemas/beat-sheet.js'
import type { ValidationIssue } from '../errors.js'

export interface BeatSheetValidationContext {
  expectedChapter: number
  knownPlants: ReadonlySet<string>
}

export function validateBeatSheet(
  sheet: BeatSheet,
  ctx: BeatSheetValidationContext
): ValidationIssue[] {
  const issues: ValidationIssue[] = []

  if (sheet.chapter !== ctx.expectedChapter) {
    issues.push({
      path: 'chapter',
      message: `Beat sheet phải thuộc chương ${ctx.expectedChapter}, nhận được ${sheet.chapter}.`
    })
  }

  const sheetPlants = new Set(sheet.beats.flatMap((b) => b.foreshadow.plants))

  sheet.beats.forEach((beat, i) => {
    for (const plant of beat.foreshadow.plants) {
      if (ctx.knownPlants.has(plant)) {
        issues.push({
          path: `beats[${i}].foreshadow.plants`,
          message: `Mối phục bút "${plant}" đã được gieo ở chương trước — dùng id mới cho mối mới, hoặc chuyển sang payoffs nếu định gặt.`
        })
      }
    }
    for (const payoff of beat.foreshadow.payoffs) {
      if (sheetPlants.has(payoff)) {
        issues.push({
          path: `beats[${i}].foreshadow.payoffs`,
          message: `Payoff "${payoff}" gặt mối vừa gieo trong cùng chương — phục bút phải gieo ở chương trước rồi mới được gặt.`
        })
      } else if (!ctx.knownPlants.has(payoff)) {
        issues.push({
          path: `beats[${i}].foreshadow.payoffs`,
          message: `Payoff "${payoff}" không trỏ tới mối phục bút nào đã gieo. Chỉ được gặt mối đã tồn tại.`
        })
      }
    }
  })

  return issues
}
