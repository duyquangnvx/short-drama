import type { Chapter } from '../schemas/chapter.js'
import type { ValidationIssue } from '../errors.js'
import { THRESHOLDS } from '../knowledge/thresholds.js'
import { countWords } from '../text.js'

const SCRIPT_MARKERS = ['△', '♪', '🎣', '📺', '**Cảnh:**', '**Nhân vật xuất hiện:**']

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

  const markers = SCRIPT_MARKERS.filter((m) => chapter.content.includes(m))
  if (/^#{1,6} /m.test(chapter.content)) markers.push('tiêu đề markdown')
  if (markers.length > 0) {
    issues.push({
      path: 'content',
      message: `Văn chương còn ký hiệu kịch bản/markdown: ${markers.join(', ')}. Viết văn xuôi thuần — bỏ mọi ký hiệu, nhãn meta và tiêu đề.`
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
