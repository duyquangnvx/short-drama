import type { ValidationIssue } from './errors.js'
import type { UsageSummary } from './usage.js'

export type StepName =
  | 'plan'
  | 'castCharacters'
  | 'outline'
  | 'draftBeatSheet'
  | 'writeChapter'
  | 'reviewChapter'

export type StorywrightEvent =
  | { type: 'step:start'; step: StepName }
  | { type: 'step:finish'; step: StepName; usage: UsageSummary }
  | {
      type: 'generation:call'
      step: StepName
      name: string
      attempt: number
      system: string
      prompt: string
    }
  | {
      type: 'generation:result'
      step: StepName
      name: string
      attempt: number
      text: string
      usage: UsageSummary
    }
  | { type: 'generation:delta'; step: StepName; attempt: number; text: string }
  | { type: 'generation:retry'; step: StepName; attempt: number; issues: ValidationIssue[] }

export type EventHandler = (event: StorywrightEvent) => void
