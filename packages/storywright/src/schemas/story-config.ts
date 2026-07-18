import { z } from 'zod'

export const audienceSchema = z.enum(['male-oriented', 'female-oriented', 'all-ages'])
export const endingSchema = z.enum(['happy', 'open', 'twist', 'tragic'])

export const storyConfigSchema = z.object({
  genres: z.array(z.string()).min(1).describe('Tổ hợp thể loại, ví dụ ["ngọt sủng", "học đường thanh xuân"]'),
  audience: audienceSchema,
  tone: z.string().min(1).describe('Tông chủ đạo tự do, ví dụ "ngọt nước, thiên ngọt sủng"'),
  ending: endingSchema,
  totalChapters: z.number().int().min(10).max(200),
  language: z.literal('vi-VN')
})

export type Audience = z.infer<typeof audienceSchema>
export type Ending = z.infer<typeof endingSchema>
export type StoryConfig = z.infer<typeof storyConfigSchema>
