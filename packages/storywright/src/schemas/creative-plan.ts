import { z } from 'zod'

export const paywallKnotTypeSchema = z.enum([
  'identity-reveal',
  'life-or-death',
  'emotional-interrupt',
  'villain-triumph',
  'truth-withheld'
])

export const creativePlanSchema = z.object({
  titleOptions: z
    .array(z.object({ title: z.string(), rationale: z.string() }))
    .min(3)
    .describe('3 phương án tên truyện kèm một câu giải thích'),
  setting: z.object({
    era: z.string(),
    location: z.string(),
    socialContext: z.string().describe('Môi trường xã hội, quan hệ giai tầng')
  }),
  logline: z.string().describe('Tuyến truyện một câu'),
  coreConflict: z.string(),
  acts: z
    .array(
      z.object({
        act: z.number().int().min(1).max(3),
        fromChapter: z.number().int().min(1),
        toChapter: z.number().int().min(1),
        summary: z.string(),
        keyEvents: z.array(z.string())
      })
    )
    .length(3)
    .describe('Cấu trúc ba hồi: thiết lập, đối đầu, cao trào/kết thúc'),
  rhythmNotes: z.string().describe('Biểu đồ sóng nhịp điệu toàn truyện mô tả bằng chữ: cao trào, đáy vực, vị trí chương trả phí'),
  paywallPlan: z
    .array(
      z.object({
        chapter: z.number().int().min(1),
        type: paywallKnotTypeSchema.describe(
          'Chiêu thức chốt: identity-reveal = sắp lộ thân phận; life-or-death = ranh giới sinh tử; emotional-interrupt = ngắt giữa cảm xúc bùng nổ; villain-triumph = âm mưu phản diện đắc thủ; truth-withheld = sự thật sắp phơi bày'
        ),
        knotDesign: z.string()
      })
    )
    .describe('Quy hoạch chương trả phí: số chương + loại điểm chốt + thiết kế nút thắt'),
  satisfactionMatrix: z
    .array(z.object({ type: z.string(), placement: z.string() }))
    .describe('Phân bố điểm sướng toàn truyện theo loại'),
  endingDesign: z.object({
    mainline: z.string(),
    romance: z.string(),
    foreshadowResolution: z.string().describe('Kế hoạch thu hồi phục bút')
  })
})

export type PaywallKnotType = z.infer<typeof paywallKnotTypeSchema>
export type CreativePlan = z.infer<typeof creativePlanSchema>
