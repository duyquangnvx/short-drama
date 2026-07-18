import { describe, expect, test } from 'vitest'
import { validatePlan } from '../../src/validate/plan.js'
import { validateRoster } from '../../src/validate/roster.js'
import { makePlan, makeRoster } from '../fixtures.js'

describe('validatePlan', () => {
  test('plan hợp lệ: ba hồi phủ liên tục 1..N', () => {
    expect(validatePlan(makePlan(), 20)).toEqual([])
  })

  test('báo lỗi khi ba hồi không phủ kín tổng số chương', () => {
    const plan = makePlan()
    const brokenActs = plan.acts.map((a) => (a.act === 3 ? { ...a, toChapter: 18 } : a))
    const issues = validatePlan({ ...plan, acts: brokenActs }, 20)
    expect(issues).toHaveLength(1)
    expect(issues[0]?.path).toBe('acts')
  })

  test('báo lỗi khi hồi sau không nối tiếp hồi trước', () => {
    const plan = makePlan()
    const gapActs = plan.acts.map((a) => (a.act === 2 ? { ...a, fromChapter: 9 } : a))
    const issues = validatePlan({ ...plan, acts: gapActs }, 20)
    expect(issues).toHaveLength(1)
    expect(issues[0]?.path).toBe('acts')
  })

  test('báo lỗi khi paywallPlan trỏ chương ngoài phạm vi', () => {
    const plan = makePlan()
    const issues = validatePlan({ ...plan, paywallPlan: [{ chapter: 25, knotDesign: 'x' }] }, 20)
    expect(issues).toHaveLength(1)
    expect(issues[0]?.path).toBe('paywallPlan')
  })
})

describe('validateRoster', () => {
  test('roster hợp lệ không có issue', () => {
    expect(validateRoster(makeRoster())).toEqual([])
  })

  test('báo lỗi khi thiếu nhân vật chính', () => {
    const roster = makeRoster()
    const noProtagonist = {
      ...roster,
      characters: roster.characters.map((c) =>
        c.role === 'protagonist' ? { ...c, role: 'supporting' as const } : c
      )
    }
    const issues = validateRoster(noProtagonist)
    expect(issues).toHaveLength(1)
    expect(issues[0]?.path).toBe('characters')
  })

  test('báo lỗi khi quan hệ/arc/villainTiers trỏ id không tồn tại', () => {
    const roster = makeRoster()
    const broken = {
      ...roster,
      relationships: [{ from: 'khong-ton-tai', to: 'to-niem', type: 'ganh ghét' }],
      arcs: [{ characterId: 'cung-khong-co', arc: 'x' }],
      villainTiers: [{ tier: 'minor' as const, characterId: 'ma', strategy: 'x' }]
    }
    const issues = validateRoster(broken)
    expect(issues).toHaveLength(3)
    expect(issues.map((i) => i.path)).toEqual([
      'relationships[0]',
      'arcs[0]',
      'villainTiers[0]'
    ])
  })
})
