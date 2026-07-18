import type { BeatSheet } from '../schemas/beat-sheet.js'
import type { ChapterOutline } from '../schemas/chapter-outline.js'
import { villainTierSchema, type CharacterRoster } from '../schemas/character-roster.js'
import { THRESHOLDS, type StorywrightWarning } from '../knowledge/thresholds.js'

export interface ForeshadowLedger {
  open: string[]
  paid: string[]
}

export function collectForeshadows(sheets: readonly BeatSheet[]): ForeshadowLedger {
  const planted: string[] = []
  const paid = new Set<string>()
  for (const sheet of sheets) {
    for (const beat of sheet.beats) {
      planted.push(...beat.foreshadow.plants)
      for (const payoff of beat.foreshadow.payoffs) paid.add(payoff)
    }
  }
  return {
    open: planted.filter((id) => !paid.has(id)),
    paid: planted.filter((id) => paid.has(id))
  }
}

export function foreshadowWarnings(
  sheets: readonly BeatSheet[],
  currentChapter: number,
  totalChapters: number
): StorywrightWarning[] {
  if (currentChapter <= totalChapters - THRESHOLDS.endgameWindow) return []
  const { open } = collectForeshadows(sheets)
  if (open.length === 0) return []
  return [
    {
      code: 'FORESHADOW_UNRESOLVED',
      message: `Đã vào ${THRESHOLDS.endgameWindow} chương cuối nhưng còn mối phục bút chưa gặt: ${open.join(', ')}. Lên kế hoạch thu hồi trước chương ${totalChapters}.`
    }
  ]
}

export function rosterWarnings(roster: CharacterRoster): StorywrightWarning[] {
  const present = new Set(roster.villainTiers.map((v) => v.tier))
  const missing = villainTierSchema.options.filter((t) => !present.has(t))
  if (missing.length === 0) return []
  return [
    {
      code: 'VILLAIN_TIER_MISSING',
      message: `Hệ thống phản diện thiếu tầng: ${missing.join(', ')}. Cấu trúc chuẩn có 4 tầng (minor/mid/major/hidden) — chấp nhận được với thể loại ít phản diện, nhưng nên cân nhắc bổ sung.`
    }
  ]
}

export function outlineWarnings(
  outline: ChapterOutline,
  totalChapters: number
): StorywrightWarning[] {
  const warnings: StorywrightWarning[] = []

  const check = (
    label: string,
    count: number,
    bounds: { min: number; max: number }
  ): void => {
    const ratio = count / totalChapters
    if (ratio < bounds.min || ratio > bounds.max) return
    const margin = (bounds.max - bounds.min) * THRESHOLDS.ratioEdgeMarginFraction
    if (ratio - bounds.min <= margin || bounds.max - ratio <= margin) {
      warnings.push({
        code: 'RATIO_NEAR_EDGE',
        message: `Tỷ lệ chương ${label} (${Math.round(ratio * 100)}%) sát biên khoảng cho phép ${bounds.min * 100}-${bounds.max * 100}%.`
      })
    }
  }

  check('key', outline.rows.filter((r) => r.tag === 'key').length, THRESHOLDS.keyChapterRatio)
  check(
    'paywall',
    outline.rows.filter((r) => r.tag === 'paywall').length,
    THRESHOLDS.paywallChapterRatio
  )

  return warnings
}
