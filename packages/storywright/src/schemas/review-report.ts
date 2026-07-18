import { z } from 'zod'

export const reviewVerdictSchema = z.enum(['publishable', 'needs-polish', 'rewrite'])

const score = z.number().int().min(1).max(10)

export const reviewScoresSchema = z.object({
  pacing: score.describe('Nhịp điệu: mở nhanh không, có đoạn lê thê không, căng-thả hợp lý không'),
  satisfaction: score.describe('Điểm sướng: đủ số lượng, đủ cường độ, đa dạng loại hình'),
  dialogue: score.describe('Lời thoại: không thừa, phân biệt nhân vật, tự nhiên khẩu ngữ'),
  continuity: score.describe('Liền mạch: không mâu thuẫn trước-sau, nhân vật nhất quán, phục bút được duy trì')
})

export const reviewIssueSchema = z.object({
  severity: z.enum(['critical', 'suggestion']),
  description: z.string(),
  fix: z.string().describe('Gợi ý chỉnh sửa cụ thể')
})

export const reviewReportSchema = z.object({
  chapter: z.number().int().min(1),
  scores: reviewScoresSchema,
  issues: z.array(reviewIssueSchema),
  verdict: reviewVerdictSchema
})

export type ReviewVerdict = z.infer<typeof reviewVerdictSchema>
export type ReviewScores = z.infer<typeof reviewScoresSchema>
export type ReviewIssue = z.infer<typeof reviewIssueSchema>
export type ReviewReport = z.infer<typeof reviewReportSchema>
