import { z } from 'zod'

export const hookTypeSchema = z.enum(['cliffhanger', 'reversal', 'emotional', 'information', 'danger'])

export const hookSchema = z.object({
  type: hookTypeSchema,
  description: z.string().describe('Mô tả nút thắt giữ người đọc ở cuối chương')
})

export const beatSchema = z.object({
  id: z.string().describe('Định danh beat, ví dụ "c12-b1"'),
  summary: z.string().describe('Nội dung beat: hành động, xung đột, cảm xúc'),
  dialogueSketch: z.string().nullable().describe('Phác thoại then chốt nếu có'),
  foreshadow: z.object({
    plants: z.array(z.string()).describe('Id các mối phục bút beat này gieo'),
    payoffs: z.array(z.string()).describe('Id các mối phục bút beat này gặt — phải là mối đã gieo trước đó')
  })
})

export const beatSheetSchema = z.object({
  chapter: z.number().int().min(1),
  beats: z.array(beatSchema).min(3).max(6),
  hook: hookSchema,
  satisfactionPoints: z.array(z.string()).describe('Các điểm sướng chương này nhắm tới')
})

export type HookType = z.infer<typeof hookTypeSchema>
export type Hook = z.infer<typeof hookSchema>
export type Beat = z.infer<typeof beatSchema>
export type BeatSheet = z.infer<typeof beatSheetSchema>
