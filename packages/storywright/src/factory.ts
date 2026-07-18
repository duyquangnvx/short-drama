import type { LanguageModel } from 'ai'
import type { EventHandler } from './events.js'
import { runCastCharacters } from './steps/cast-characters.js'
import { runDraftBeatSheet } from './steps/draft-beat-sheet.js'
import { runOutline } from './steps/outline.js'
import { runPlan } from './steps/plan.js'
import { runReviewChapter } from './steps/review-chapter.js'
import { runWriteChapter, type WriteChapterInput } from './steps/write-chapter.js'
import type { ChapterStepInput, StepDeps, StepInput } from './steps/shared.js'

export interface StorywrightOptions {
  model: LanguageModel
  onEvent?: EventHandler
}

export function createStorywright(options: StorywrightOptions) {
  const deps: StepDeps = { model: options.model, onEvent: options.onEvent }
  return {
    plan: (input: StepInput) => runPlan(deps, input),
    castCharacters: (input: StepInput) => runCastCharacters(deps, input),
    outline: (input: StepInput) => runOutline(deps, input),
    draftBeatSheet: (input: ChapterStepInput) => runDraftBeatSheet(deps, input),
    writeChapter: (input: WriteChapterInput) => runWriteChapter(deps, input),
    reviewChapter: (input: ChapterStepInput) => runReviewChapter(deps, input)
  }
}

export type Storywright = ReturnType<typeof createStorywright>
