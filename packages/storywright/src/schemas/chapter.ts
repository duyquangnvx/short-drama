import { z } from 'zod'
import { hookSchema } from './beat-sheet.js'

export const chapterSchema = z.object({
  number: z.number().int().min(1),
  title: z.string(),
  content: z.string().describe('Văn xuôi thuần, không ký hiệu kịch bản'),
  wordCount: z.number().int().min(0),
  summary: z.string().min(1).describe('Tóm tắt ngắn làm nguyên liệu liền mạch cho các chương sau'),
  hook: hookSchema
})

export type Chapter = z.infer<typeof chapterSchema>
