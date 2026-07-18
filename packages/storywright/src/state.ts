import { z } from 'zod'
import { beatSheetSchema } from './schemas/beat-sheet.js'
import { chapterSchema } from './schemas/chapter.js'
import { chapterOutlineSchema } from './schemas/chapter-outline.js'
import { characterRosterSchema } from './schemas/character-roster.js'
import { creativePlanSchema } from './schemas/creative-plan.js'
import { storyConfigSchema, type StoryConfig } from './schemas/story-config.js'

const chapterNumberKey = z.coerce.number().int().positive()

export const storyStateSchema = z.object({
  config: storyConfigSchema,
  plan: creativePlanSchema.optional(),
  roster: characterRosterSchema.optional(),
  outline: chapterOutlineSchema.optional(),
  beatSheets: z.record(chapterNumberKey, beatSheetSchema),
  chapters: z.record(chapterNumberKey, chapterSchema)
})

export type StoryState = z.infer<typeof storyStateSchema>

export function initStoryState(config: StoryConfig): StoryState {
  return { config, beatSheets: {}, chapters: {} }
}
