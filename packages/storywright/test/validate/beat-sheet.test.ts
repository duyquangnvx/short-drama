import { describe, expect, test } from 'vitest'
import { validateBeatSheet } from '../../src/validate/beat-sheet.js'
import type { BeatSheet } from '../../src/schemas/beat-sheet.js'

function makeSheet(overrides: Partial<BeatSheet> = {}): BeatSheet {
  return {
    chapter: 12,
    beats: [
      {
        id: 'c12-b1',
        summary: 'Tô Niệm phát hiện lá thư cũ.',
        dialogueSketch: null,
        foreshadow: { plants: ['f-la-thu'], payoffs: [] }
      },
      {
        id: 'c12-b3',
        summary: 'Hiểu lầm cũ được hoá giải một nửa.',
        dialogueSketch: null,
        foreshadow: { plants: [], payoffs: ['f-hieu-lam'] }
      }
    ],
    hook: { type: 'cliffhanger', description: 'Cửa mở, người không ngờ tới bước vào.' },
    satisfactionPoints: ['ngọt sủng'],
    ...overrides
  }
}

describe('validateBeatSheet', () => {
  test('sheet hợp lệ: payoff trỏ mối đã gieo ở chương trước', () => {
    const issues = validateBeatSheet(makeSheet(), {
      expectedChapter: 12,
      knownPlants: new Set(['f-hieu-lam'])
    })
    expect(issues).toEqual([])
  })

  test('báo lỗi khi payoff trỏ mối vừa gieo trong chính chương này', () => {
    const issues = validateBeatSheet(
      makeSheet({
        beats: [
          {
            id: 'c12-b1',
            summary: 'Tô Niệm phát hiện lá thư cũ.',
            dialogueSketch: null,
            foreshadow: { plants: ['f-la-thu'], payoffs: [] }
          },
          {
            id: 'c12-b2',
            summary: 'Lâm Dịch Thần đọc lá thư ngay lập tức.',
            dialogueSketch: null,
            foreshadow: { plants: [], payoffs: ['f-la-thu'] }
          }
        ]
      }),
      { expectedChapter: 12, knownPlants: new Set() }
    )
    expect(issues).toHaveLength(1)
    expect(issues[0]?.path).toBe('beats[1].foreshadow.payoffs')
    expect(issues[0]?.message).toContain('cùng chương')
  })

  test('báo lỗi khi số chương không khớp', () => {
    const issues = validateBeatSheet(makeSheet({ chapter: 13 }), {
      expectedChapter: 12,
      knownPlants: new Set(['f-hieu-lam'])
    })
    expect(issues).toHaveLength(1)
    expect(issues[0]?.path).toBe('chapter')
  })

  test('báo lỗi khi payoff trỏ mối chưa từng gieo', () => {
    const issues = validateBeatSheet(makeSheet(), {
      expectedChapter: 12,
      knownPlants: new Set()
    })
    expect(issues).toHaveLength(1)
    expect(issues[0]?.path).toBe('beats[1].foreshadow.payoffs')
    expect(issues[0]?.message).toContain('f-hieu-lam')
  })

  test('báo lỗi khi gieo lại mối đã tồn tại', () => {
    const issues = validateBeatSheet(makeSheet(), {
      expectedChapter: 12,
      knownPlants: new Set(['f-hieu-lam', 'f-la-thu'])
    })
    expect(issues).toHaveLength(1)
    expect(issues[0]?.path).toBe('beats[0].foreshadow.plants')
    expect(issues[0]?.message).toContain('f-la-thu')
  })
})
