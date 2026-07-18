import { describe, expect, test } from 'vitest'
import {
  collectForeshadows,
  foreshadowWarnings,
  outlineWarnings,
  rosterWarnings
} from '../../src/validate/warnings.js'
import type { BeatSheet } from '../../src/schemas/beat-sheet.js'
import { makeOutline, makeRoster } from '../fixtures.js'

function sheet(chapter: number, plants: string[], payoffs: string[]): BeatSheet {
  return {
    chapter,
    beats: [
      {
        id: `c${chapter}-b1`,
        summary: 'Beat',
        dialogueSketch: null,
        foreshadow: { plants, payoffs }
      },
      { id: `c${chapter}-b2`, summary: 'Beat', dialogueSketch: null, foreshadow: { plants: [], payoffs: [] } },
      { id: `c${chapter}-b3`, summary: 'Beat', dialogueSketch: null, foreshadow: { plants: [], payoffs: [] } }
    ],
    hook: { type: 'cliffhanger', description: 'Hook' },
    satisfactionPoints: []
  }
}

describe('collectForeshadows', () => {
  test('mối gieo chưa gặt nằm trong open, đã gặt nằm trong paid', () => {
    const ledger = collectForeshadows([
      sheet(1, ['f-a', 'f-b'], []),
      sheet(3, [], ['f-a'])
    ])
    expect(ledger.open).toEqual(['f-b'])
    expect(ledger.paid).toEqual(['f-a'])
  })
})

describe('foreshadowWarnings', () => {
  const sheets = [sheet(1, ['f-a'], [])]

  test('cảnh báo khi gần cuối truyện còn mối chưa gặt', () => {
    const warnings = foreshadowWarnings(sheets, 47, 50)
    expect(warnings).toHaveLength(1)
    expect(warnings[0]?.code).toBe('FORESHADOW_UNRESOLVED')
    expect(warnings[0]?.message).toContain('f-a')
  })

  test('không cảnh báo khi còn xa cuối truyện', () => {
    expect(foreshadowWarnings(sheets, 40, 50)).toEqual([])
  })

  test('không cảnh báo khi mọi mối đã gặt', () => {
    const paid = [sheet(1, ['f-a'], []), sheet(2, [], ['f-a'])]
    expect(foreshadowWarnings(paid, 47, 50)).toEqual([])
  })
})

describe('rosterWarnings', () => {
  test('cảnh báo tầng phản diện còn thiếu', () => {
    const warnings = rosterWarnings(makeRoster())
    expect(warnings).toHaveLength(1)
    expect(warnings[0]?.code).toBe('VILLAIN_TIER_MISSING')
    expect(warnings[0]?.message).toContain('mid, major, hidden')
  })

  test('không cảnh báo khi đủ 4 tầng', () => {
    const roster = makeRoster()
    const full = {
      ...roster,
      villainTiers: (['minor', 'mid', 'major', 'hidden'] as const).map((tier) => ({
        tier,
        characterId: 'tran-vu',
        strategy: 'x'
      }))
    }
    expect(rosterWarnings(full)).toEqual([])
  })
})

describe('outlineWarnings', () => {
  test('không cảnh báo khi tỷ lệ nằm giữa khoảng', () => {
    // 15/50 = 30% key, 6/50 = 12% paywall
    const outline = makeOutline(
      50,
      [2, 5, 8, 13, 17, 21, 25, 29, 33, 37, 40, 43, 46, 48, 50],
      [6, 10, 20, 30, 39, 44]
    )
    expect(outlineWarnings(outline, 50)).toEqual([])
  })

  test('cảnh báo khi tỷ lệ sát biên', () => {
    // 13/50 = 26% key (sát biên 25%), 5/50 = 10% paywall (đúng biên)
    const outline = makeOutline(
      50,
      [2, 5, 8, 13, 17, 21, 25, 29, 33, 37, 40, 43, 46],
      [6, 10, 20, 30, 39]
    )
    const warnings = outlineWarnings(outline, 50)
    expect(warnings).toHaveLength(2)
    expect(warnings.every((w) => w.code === 'RATIO_NEAR_EDGE')).toBe(true)
  })
})
