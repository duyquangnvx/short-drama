import type { ChapterOutline } from '../schemas/chapter-outline.js'
import type { ValidationIssue } from '../errors.js'
import { THRESHOLDS } from '../knowledge/thresholds.js'

export function validateOutline(outline: ChapterOutline, totalChapters: number): ValidationIssue[] {
  const issues: ValidationIssue[] = []

  const seen = new Set(outline.rows.map((r) => r.number))
  const missing: number[] = []
  for (let n = 1; n <= totalChapters; n++) {
    if (!seen.has(n)) missing.push(n)
  }
  const extras = outline.rows.filter((r) => r.number < 1 || r.number > totalChapters)
  if (missing.length > 0 || extras.length > 0 || outline.rows.length !== seen.size) {
    issues.push({
      path: 'rows',
      message:
        `Mục lục phải phủ liên tục đúng các chương 1..${totalChapters}.` +
        (missing.length > 0 ? ` Thiếu: ${missing.join(', ')}.` : '') +
        (extras.length > 0 ? ` Ngoài phạm vi: ${extras.map((r) => r.number).join(', ')}.` : '') +
        (outline.rows.length !== seen.size ? ' Có số chương bị lặp.' : '')
    })
  }

  const keyCount = outline.rows.filter((r) => r.tag === 'key').length
  const keyRatio = keyCount / totalChapters
  if (keyRatio < THRESHOLDS.keyChapterRatio.min || keyRatio > THRESHOLDS.keyChapterRatio.max) {
    issues.push({
      path: 'rows.keyRatio',
      message: `Có ${keyCount}/${totalChapters} chương key (${Math.round(keyRatio * 100)}%), yêu cầu 25-35%. Điều chỉnh số chương gắn tag "key".`
    })
  }

  const paywallCount = outline.rows.filter((r) => r.tag === 'paywall').length
  const paywallRatio = paywallCount / totalChapters
  if (
    paywallRatio < THRESHOLDS.paywallChapterRatio.min ||
    paywallRatio > THRESHOLDS.paywallChapterRatio.max
  ) {
    issues.push({
      path: 'rows.paywallRatio',
      message: `Có ${paywallCount}/${totalChapters} chương paywall (${Math.round(paywallRatio * 100)}%), yêu cầu 10-15%. Điều chỉnh số chương gắn tag "paywall".`
    })
  }

  const opening = outline.rows.filter((r) => r.number <= THRESHOLDS.openingWindow)
  const openingKeys = opening.filter((r) => r.tag === 'key').length
  const openingPaywalls = opening.filter((r) => r.tag === 'paywall').length
  if (openingKeys < THRESHOLDS.openingKeyMin || openingPaywalls < THRESHOLDS.openingPaywallMin) {
    issues.push({
      path: 'rows.opening',
      message: `${THRESHOLDS.openingWindow} chương đầu cần ít nhất ${THRESHOLDS.openingKeyMin} chương key và ${THRESHOLDS.openingPaywallMin} chương paywall (hiện có ${openingKeys} key, ${openingPaywalls} paywall).`
    })
  }

  return issues
}
