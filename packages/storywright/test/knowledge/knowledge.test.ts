import { describe, expect, test } from 'vitest'
import { recommendedPaywallCount } from '../../src/knowledge/paywall.js'
import { phaseForChapter, RHYTHM_PHASES } from '../../src/knowledge/rhythm.js'

describe('phaseForChapter', () => {
  test('phủ đúng bốn giai đoạn theo mốc phần trăm của truyện 100 chương', () => {
    expect(phaseForChapter(1, 100).id).toBe('setup')
    expect(phaseForChapter(15, 100).id).toBe('setup')
    expect(phaseForChapter(16, 100).id).toBe('escalation')
    expect(phaseForChapter(45, 100).id).toBe('escalation')
    expect(phaseForChapter(46, 100).id).toBe('storm')
    expect(phaseForChapter(80, 100).id).toBe('storm')
    expect(phaseForChapter(81, 100).id).toBe('showdown')
    expect(phaseForChapter(100, 100).id).toBe('showdown')
  })

  test('các giai đoạn nối liền không hở: toPct giai đoạn trước = fromPct giai đoạn sau', () => {
    for (let i = 1; i < RHYTHM_PHASES.length; i++) {
      expect(RHYTHM_PHASES[i]?.fromPct).toBe(RHYTHM_PHASES[i - 1]?.toPct)
    }
  })
})

describe('recommendedPaywallCount', () => {
  test('ba bậc theo tổng số chương, biên tại 60 và 80', () => {
    expect(recommendedPaywallCount(20)).toEqual({ min: 5, max: 7 })
    expect(recommendedPaywallCount(60)).toEqual({ min: 5, max: 7 })
    expect(recommendedPaywallCount(61)).toEqual({ min: 7, max: 10 })
    expect(recommendedPaywallCount(80)).toEqual({ min: 7, max: 10 })
    expect(recommendedPaywallCount(81)).toEqual({ min: 10, max: 13 })
  })
})
