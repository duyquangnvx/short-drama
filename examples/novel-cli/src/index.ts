import { join } from 'node:path'
import { parseArgs } from 'node:util'
import {
  createStorywright,
  type StoryState,
  type StorywrightEvent
} from '@duyquangnvx/storywright'
import { configFromDramaState } from './demo-config.js'
import { modelFromEnv } from './env.js'
import { renderEvent } from './progress.js'
import { loadOrInitState, saveChapterMarkdown, saveState } from './storage.js'
import { createTraceWriter } from './trace.js'

function nextChapterNumber(state: StoryState): number | null {
  for (let n = 1; n <= state.config.totalChapters; n++) {
    if (!state.chapters[n]) return n
  }
  return null
}

async function main(): Promise<void> {
  // pnpm forwards the `--` arg separator literally; drop a leading one so `pnpm start -- --chapters 3` works.
  const rawArgs = process.argv.slice(2)
  const args = rawArgs[0] === '--' ? rawArgs.slice(1) : rawArgs
  const { values } = parseArgs({
    args,
    options: { chapters: { type: 'string', default: '1' } }
  })
  const chapterCount = Number.parseInt(values.chapters ?? '1', 10)
  if (!Number.isInteger(chapterCount) || chapterCount < 1) {
    throw new Error(`--chapters phải là số nguyên dương, nhận được: ${values.chapters}`)
  }

  const model = modelFromEnv()
  const config = await configFromDramaState()
  let state = await loadOrInitState(config)
  const writeTrace = createTraceWriter(join(process.cwd(), 'out', 'trace'))
  const onEvent = (event: StorywrightEvent): void => {
    renderEvent(event)
    writeTrace(event)
  }
  const sw = createStorywright({ model, onEvent })

  if (!state.plan) {
    const { artifact } = await sw.plan({ state })
    state = { ...state, plan: artifact }
    await saveState(state)
  }

  if (!state.roster) {
    const { artifact, warnings } = await sw.castCharacters({ state })
    state = { ...state, roster: artifact }
    await saveState(state)
    for (const w of warnings) console.warn(`⚠ [${w.code}] ${w.message}`)
  }

  if (!state.outline) {
    const { artifact, warnings } = await sw.outline({ state })
    state = { ...state, outline: artifact }
    await saveState(state)
    for (const w of warnings) console.warn(`⚠ [${w.code}] ${w.message}`)
  }

  for (let i = 0; i < chapterCount; i++) {
    const n = nextChapterNumber(state)
    if (n === null) {
      console.log('Đã viết đủ toàn bộ chương.')
      break
    }

    if (!state.beatSheets[n]) {
      const { artifact, warnings } = await sw.draftBeatSheet({ state, chapter: n })
      state = { ...state, beatSheets: { ...state.beatSheets, [n]: artifact } }
      await saveState(state)
      for (const w of warnings) console.warn(`⚠ [${w.code}] ${w.message}`)
    }

    const draft = await sw.writeChapter({ state, chapter: n })
    state = { ...state, chapters: { ...state.chapters, [n]: draft.artifact } }
    await saveState(state)

    const review = await sw.reviewChapter({ state, chapter: n })
    console.log(
      `Chương ${n}: verdict=${review.artifact.verdict}, điểm=${JSON.stringify(review.artifact.scores)}`
    )

    if (review.artifact.verdict === 'rewrite') {
      const revised = await sw.writeChapter({
        state,
        chapter: n,
        revision: { report: review.artifact }
      })
      state = { ...state, chapters: { ...state.chapters, [n]: revised.artifact } }
      await saveState(state)
    }

    const finalChapter = state.chapters[n]
    if (finalChapter) await saveChapterMarkdown(finalChapter)
  }

  console.log('\nHoàn tất. Kết quả nằm trong ./out')
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : error)
  process.exitCode = 1
})
