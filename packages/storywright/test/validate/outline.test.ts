import { describe, expect, test } from 'vitest'
import { validateOutline } from '../../src/validate/outline.js'
import { makeOutline } from '../fixtures.js'

// Outline hợp lệ chuẩn cho 50 chương: 15 key (30%), 6 paywall (12%),
// 10 chương đầu có 3 key + 2 paywall.
const KEYS_50 = [2, 5, 8, 13, 17, 21, 25, 29, 33, 37, 40, 43, 46, 48, 50]
const PAYWALLS_50 = [6, 10, 20, 30, 39, 44]

describe('validateOutline', () => {
  test('outline hợp lệ không có issue', () => {
    const outline = makeOutline(50, KEYS_50, PAYWALLS_50)
    expect(validateOutline(outline, 50)).toEqual([])
  })

  test('báo lỗi khi không phủ liên tục 1..N', () => {
    const outline = makeOutline(50, KEYS_50, PAYWALLS_50)
    const missing = { rows: outline.rows.filter((r) => r.number !== 27) }
    const issues = validateOutline(missing, 50)
    expect(issues).toHaveLength(1)
    expect(issues[0]?.path).toBe('rows')
    expect(issues[0]?.message).toContain('27')
  })

  test('báo lỗi khi tỷ lệ chương key dưới 25%', () => {
    // 12/50 = 24%
    const outline = makeOutline(50, [2, 5, 8, 13, 17, 21, 25, 29, 33, 37, 40, 43], PAYWALLS_50)
    const issues = validateOutline(outline, 50)
    expect(issues).toHaveLength(1)
    expect(issues[0]?.path).toBe('rows.keyRatio')
    expect(issues[0]?.message).toContain('12')
  })

  test('báo lỗi khi tỷ lệ chương key trên 35%', () => {
    // 18/50 = 36%
    const outline = makeOutline(
      50,
      [2, 5, 8, 12, 13, 15, 17, 18, 21, 25, 29, 33, 37, 40, 43, 46, 48, 50],
      PAYWALLS_50
    )
    const issues = validateOutline(outline, 50)
    expect(issues).toHaveLength(1)
    expect(issues[0]?.path).toBe('rows.keyRatio')
  })

  test('báo lỗi khi tỷ lệ chương paywall ngoài 10-15%', () => {
    // 4/50 = 8%
    const low = validateOutline(makeOutline(50, KEYS_50, [6, 10, 20, 30]), 50)
    expect(low).toHaveLength(1)
    expect(low[0]?.path).toBe('rows.paywallRatio')

    // 9/50 = 18%
    const high = validateOutline(
      makeOutline(50, KEYS_50, [6, 10, 12, 15, 20, 25, 30, 39, 44]),
      50
    )
    expect(high).toHaveLength(1)
    expect(high[0]?.path).toBe('rows.paywallRatio')
  })

  test('báo lỗi khi 10 chương đầu thiếu key hoặc thiếu paywall', () => {
    // chỉ 2 key trong 10 chương đầu (tổng vẫn 15)
    const fewKeys = validateOutline(
      makeOutline(50, [2, 5, 12, 13, 17, 21, 25, 29, 33, 37, 40, 43, 46, 48, 50], PAYWALLS_50),
      50
    )
    expect(fewKeys).toHaveLength(1)
    expect(fewKeys[0]?.path).toBe('rows.opening')

    // chỉ 1 paywall trong 10 chương đầu (tổng vẫn 6)
    const fewPaywalls = validateOutline(
      makeOutline(50, KEYS_50, [6, 20, 30, 39, 44, 49]),
      50
    )
    expect(fewPaywalls).toHaveLength(1)
    expect(fewPaywalls[0]?.path).toBe('rows.opening')
  })

  test('outline nhỏ nhưng hợp lệ theo range hỗ trợ', () => {
    // 20 chương: 6 key (30%), 3 paywall (15%), mở màn đạt chuẩn
    const outline = makeOutline(20, [1, 3, 6, 9, 14, 18], [5, 10, 16])
    expect(validateOutline(outline, 20)).toEqual([])
  })
})
