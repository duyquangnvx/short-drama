import { z } from 'zod'

export const chapterTagSchema = z.enum(['key', 'paywall'])

export const outlineRowSchema = z.object({
  number: z.number().int().min(1),
  title: z.string(),
  oneLiner: z.string().describe('Một câu về xung đột cốt lõi hoặc điểm sướng của chương'),
  tag: chapterTagSchema.nullable().describe('key = chương tình tiết then chốt (🔥), paywall = chương trả phí (💰), null = chương thường')
})

export const chapterOutlineSchema = z.object({
  rows: z.array(outlineRowSchema).min(1)
})

export type ChapterTag = z.infer<typeof chapterTagSchema>
export type OutlineRow = z.infer<typeof outlineRowSchema>
export type ChapterOutline = z.infer<typeof chapterOutlineSchema>
