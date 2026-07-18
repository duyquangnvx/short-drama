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
    const issues = validatePlan(
      { ...plan, paywallPlan: [{ chapter: 25, type: 'life-or-death', knotDesign: 'x' }] },
      20
    )
    expect(issues).toHaveLength(1)
    expect(issues[0]?.path).toBe('paywallPlan')
  })
})

describe('validateRoster', () => {
  test('roster hợp lệ không có issue', () => {
    expect(validateRoster(makeRoster(), 20)).toEqual([])
  })

  test('báo lỗi khi thiếu nhân vật chính', () => {
    const roster = makeRoster()
    const noProtagonist = {
      ...roster,
      characters: roster.characters.map((c) =>
        c.role === 'protagonist' ? { ...c, role: 'supporting' as const } : c
      )
    }
    const issues = validateRoster(noProtagonist, 20)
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
    const issues = validateRoster(broken, 20)
    expect(issues).toHaveLength(3)
    expect(issues.map((i) => i.path)).toEqual([
      'relationships[0]',
      'arcs[0]',
      'villainTiers[0]'
    ])
  })

  test('báo lỗi khi thiếu loại cảnh then chốt', () => {
    const roster = makeRoster()
    const missingScene = {
      ...roster,
      keyScenes: roster.keyScenes.filter((s) => s.type !== 'final-showdown')
    }
    const issues = validateRoster(missingScene, 20)
    expect(issues).toHaveLength(1)
    expect(issues[0]?.path).toBe('keyScenes')
    expect(issues[0]?.message).toContain('final-showdown')
  })

  test('báo lỗi khi cảnh then chốt hoặc mốc tình cảm trỏ chương ngoài phạm vi', () => {
    const roster = makeRoster()
    const outOfRange = {
      ...roster,
      keyScenes: roster.keyScenes.map((s) =>
        s.type === 'final-showdown' ? { ...s, chapter: 99 } : s
      ),
      romanceMilestones: [{ chapter: 30, milestone: 'x' }]
    }
    const issues = validateRoster(outOfRange, 20)
    expect(issues).toHaveLength(2)
    expect(issues.map((i) => i.path)).toEqual(['keyScenes[3]', 'romanceMilestones[0]'])
  })

  test('không báo lỗi khi cảnh then chốt chưa định chương (chapter null)', () => {
    const roster = makeRoster()
    const noChapter = {
      ...roster,
      keyScenes: roster.keyScenes.map((s) => ({ ...s, chapter: null }))
    }
    expect(validateRoster(noChapter, 20)).toEqual([])
  })
})
