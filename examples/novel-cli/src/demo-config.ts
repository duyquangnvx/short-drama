import { readFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { z } from 'zod'
import type { StoryConfig } from '@duyquangnvx/storywright'

const dramaStateSchema = z.object({
  genre: z.array(z.string()).min(1),
  audience: z.enum(['hướng nam', 'hướng nữ', 'mọi lứa tuổi']),
  tone: z.string().min(1),
  ending: z.enum(['đại đoàn viên', 'kết mở', 'cú lật', 'bi kịch']),
  totalEpisodes: z.number().int(),
  language: z.literal('vi-VN')
})

type DramaState = z.infer<typeof dramaStateSchema>

const AUDIENCES: Record<DramaState['audience'], StoryConfig['audience']> = {
  'hướng nam': 'male-oriented',
  'hướng nữ': 'female-oriented',
  'mọi lứa tuổi': 'all-ages'
}

const ENDINGS: Record<DramaState['ending'], StoryConfig['ending']> = {
  'đại đoàn viên': 'happy',
  'kết mở': 'open',
  'cú lật': 'twist',
  'bi kịch': 'tragic'
}

const DRAMA_STATE_PATH = join(
  dirname(fileURLToPath(import.meta.url)),
  '../../../.drama-state.json'
)

export async function configFromDramaState(): Promise<StoryConfig> {
  const raw = await readFile(DRAMA_STATE_PATH, 'utf8')
  const demo = dramaStateSchema.parse(JSON.parse(raw))
  return {
    genres: demo.genre,
    audience: AUDIENCES[demo.audience],
    tone: demo.tone,
    ending: ENDINGS[demo.ending],
    totalChapters: demo.totalEpisodes,
    language: demo.language
  }
}
