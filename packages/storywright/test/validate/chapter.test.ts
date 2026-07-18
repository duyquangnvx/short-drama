import { describe, expect, test } from 'vitest'
import { validateChapter } from '../../src/validate/chapter.js'
import type { Chapter } from '../../src/schemas/chapter.js'

function makeChapter(words: number, overrides: Partial<Chapter> = {}): Chapter {
  const content = Array.from({ length: words }, (_, i) => `chữ${i}`).join(' ')
  return {
    number: 3,
    title: 'Cơn mưa đầu hạ',
    content,
    wordCount: words,
    summary: 'Tô Niệm gặp lại Lâm Dịch Thần dưới mưa, hiểu lầm năm xưa hé lộ một góc.',
    hook: { type: 'emotional', description: 'Cô quay đi, không thấy ánh mắt anh đổi khác.' },
    ...overrides
  }
}

describe('validateChapter', () => {
  test('chương hợp lệ không có issue', () => {
    expect(validateChapter(makeChapter(2800), 3)).toEqual([])
  })

  test('báo lỗi khi số chương không khớp', () => {
    const issues = validateChapter(makeChapter(2800, { number: 4 }), 3)
    expect(issues).toHaveLength(1)
    expect(issues[0]?.path).toBe('number')
  })

  test('báo lỗi khi văn quá ngắn — đếm lại từ content, không tin field wordCount', () => {
    const issues = validateChapter(makeChapter(1200, { wordCount: 2800 }), 3)
    expect(issues).toHaveLength(1)
    expect(issues[0]?.path).toBe('content')
    expect(issues[0]?.message).toContain('1200')
  })

  test('báo lỗi khi văn quá dài', () => {
    const issues = validateChapter(makeChapter(4000), 3)
    expect(issues).toHaveLength(1)
    expect(issues[0]?.path).toBe('content')
  })

  test('báo lỗi khi summary vượt ngưỡng ký tự', () => {
    const issues = validateChapter(makeChapter(2800, { summary: 'x'.repeat(500) }), 3)
    expect(issues).toHaveLength(1)
    expect(issues[0]?.path).toBe('summary')
  })
})
