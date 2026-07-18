import type { Chapter } from '../schemas/chapter.js'
import type { ValidationIssue } from '../errors.js'
import { THRESHOLDS } from '../knowledge/thresholds.js'
import { countWords } from '../text.js'

export function validateChapter(chapter: Chapter, expectedChapter: number): ValidationIssue[] {
  const issues: ValidationIssue[] = []

  if (chapter.number !== expectedChapter) {
    issues.push({
      path: 'number',
      message: `Chương phải mang số ${expectedChapter}, nhận được ${chapter.number}.`
    })
  }

  const actualWords = countWords(chapter.content)
  const { min, max } = THRESHOLDS.chapterWordCount
  if (actualWords < min || actualWords > max) {
    issues.push({
      path: 'content',
      message: `Chương dài ${actualWords} chữ, yêu cầu ${min}-${max} chữ. ${actualWords < min ? 'Khai triển thêm cảm xúc, không bịa tình tiết mới.' : 'Cắt bớt độc thoại nội tâm trước.'}`
    })
  }

  if (chapter.summary.length > THRESHOLDS.summaryMaxChars) {
    issues.push({
      path: 'summary',
      message: `Summary dài ${chapter.summary.length} ký tự, tối đa ${THRESHOLDS.summaryMaxChars}. Tóm gọn lại — summary là nguyên liệu context cho mọi chương sau.`
    })
  }

  return issues
}
