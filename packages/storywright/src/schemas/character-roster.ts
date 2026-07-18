import { z } from 'zod'

export const characterRoleSchema = z.enum(['protagonist', 'love-interest', 'supporting', 'villain'])
export const villainTierSchema = z.enum(['minor', 'mid', 'major', 'hidden'])
export const keySceneTypeSchema = z.enum([
  'first-conflict',
  'identity-reveal',
  'romance-shift',
  'final-showdown'
])

export const characterSchema = z.object({
  id: z.string().describe('Slug không dấu, ví dụ "to-niem"'),
  name: z.string().describe('Tên âm Hán-Việt, ví dụ "Tô Niệm"'),
  age: z.number().int().nullable(),
  appearance: z.string().describe('Đặc điểm ngoại hình 2-3 câu'),
  personalityKeywords: z.array(z.string()).min(3).max(5),
  publicIdentity: z.string(),
  trueIdentity: z.string().nullable().describe('Thân phận thật nếu khác thân phận công khai'),
  coreMotivation: z.string(),
  mainConflict: z.string(),
  satisfactionRole: z.string().describe('Nhân vật này đảm nhận điểm sướng nào trong câu chuyện'),
  speechPattern: z.string().nullable().describe('Câu cửa miệng hoặc đặc trưng ngôn ngữ'),
  role: characterRoleSchema
})

export const characterRosterSchema = z.object({
  characters: z.array(characterSchema).min(1),
  relationships: z.array(
    z.object({
      from: z.string().describe('id nhân vật'),
      to: z.string().describe('id nhân vật'),
      type: z.string().describe('Quan hệ, ví dụ "thầm thương", "hãm hại"')
    })
  ),
  arcs: z.array(
    z.object({
      characterId: z.string(),
      arc: z.string().describe('Quỹ đạo biến đổi từ chương một đến chương cuối')
    })
  ),
  romanceMilestones: z.array(
    z.object({ chapter: z.number().int().min(1), milestone: z.string() })
  ),
  keyScenes: z
    .array(
      z.object({
        type: keySceneTypeSchema,
        description: z.string(),
        chapter: z.number().int().min(1).nullable().describe('Chương dự kiến nếu đã định')
      })
    )
    .describe(
      'Cài đặt sẵn các cảnh tương tác then chốt, đủ 4 loại: first-conflict = cảnh xung đột lần đầu; identity-reveal = cảnh lộ diện thân phận; romance-shift = cảnh chuyển biến tình cảm; final-showdown = cảnh đối đầu cuối cùng'
    ),
  villainTiers: z.array(
    z.object({
      tier: villainTierSchema,
      characterId: z.string(),
      strategy: z.string().describe('Vai trò đối đầu của tầng này')
    })
  )
})

export type CharacterRole = z.infer<typeof characterRoleSchema>
export type VillainTier = z.infer<typeof villainTierSchema>
export type KeySceneType = z.infer<typeof keySceneTypeSchema>
export type Character = z.infer<typeof characterSchema>
export type CharacterRoster = z.infer<typeof characterRosterSchema>
