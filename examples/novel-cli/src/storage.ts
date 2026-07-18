import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { join } from 'node:path'
import {
  initStoryState,
  storyStateSchema,
  type Chapter,
  type StoryConfig,
  type StoryState
} from '@duyquangnvx/storywright'

const OUT_DIR = join(process.cwd(), 'out')
const STATE_PATH = join(OUT_DIR, 'state.json')
const CHAPTERS_DIR = join(OUT_DIR, 'chapters')

export async function loadOrInitState(config: StoryConfig): Promise<StoryState> {
  if (!existsSync(STATE_PATH)) return initStoryState(config)
  const raw = await readFile(STATE_PATH, 'utf8')
  return storyStateSchema.parse(JSON.parse(raw))
}

export async function saveState(state: StoryState): Promise<void> {
  await mkdir(OUT_DIR, { recursive: true })
  await writeFile(STATE_PATH, JSON.stringify(state, null, 2), 'utf8')
}

export async function saveChapterMarkdown(chapter: Chapter): Promise<void> {
  await mkdir(CHAPTERS_DIR, { recursive: true })
  const name = `chuong-${String(chapter.number).padStart(2, '0')}.md`
  const body = `# Chương ${chapter.number}: ${chapter.title}\n\n${chapter.content}\n`
  await writeFile(join(CHAPTERS_DIR, name), body, 'utf8')
}
