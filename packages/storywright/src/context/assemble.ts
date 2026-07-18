import type { BeatSheet } from '../schemas/beat-sheet.js'
import type { Chapter } from '../schemas/chapter.js'
import type { OutlineRow } from '../schemas/chapter-outline.js'
import type { Character, CharacterRoster } from '../schemas/character-roster.js'
import type { CreativePlan } from '../schemas/creative-plan.js'
import type { StoryState } from '../state.js'
import { missingArtifact, StorywrightError } from '../errors.js'
import { collectForeshadows } from '../validate/warnings.js'

const OUTLINE_WINDOW_RADIUS = 2
const RECENT_CHAPTERS_FOR_BEAT_SHEET = 2

export interface ChapterSummaryRef {
  number: number
  summary: string
}

export interface BeatSheetContext {
  plan: CreativePlan
  roster: CharacterRoster
  targetRow: OutlineRow
  outlineWindow: OutlineRow[]
  chapterSummaries: ChapterSummaryRef[]
  recentChapters: Chapter[]
  openForeshadows: string[]
  knownPlants: string[]
}

export interface ChapterContext {
  beatSheet: BeatSheet
  targetRow: OutlineRow
  characters: Character[]
  chapterSummaries: ChapterSummaryRef[]
  previousChapter: Chapter | null
}

function completedChapters(state: StoryState): Chapter[] {
  return Object.values(state.chapters).sort((a, b) => a.number - b.number)
}

function priorBeatSheets(state: StoryState, chapter: number): BeatSheet[] {
  return Object.values(state.beatSheets)
    .filter((s) => s.chapter < chapter)
    .sort((a, b) => a.chapter - b.chapter)
}

function findTargetRow(state: StoryState, chapter: number, requiredBy: string): OutlineRow {
  const outline = state.outline
  if (!outline) throw missingArtifact('outline', requiredBy)
  const row = outline.rows.find((r) => r.number === chapter)
  if (!row) {
    throw new StorywrightError(
      'INVALID_INPUT',
      `Chương ${chapter} không có trong outline (outline phủ 1..${outline.rows.length}).`
    )
  }
  return row
}

export function assembleBeatSheetContext(state: StoryState, chapter: number): BeatSheetContext {
  if (!state.plan) throw missingArtifact('plan', 'draftBeatSheet')
  if (!state.roster) throw missingArtifact('roster', 'draftBeatSheet')
  const targetRow = findTargetRow(state, chapter, 'draftBeatSheet')

  const outline = state.outline
  const outlineWindow =
    outline?.rows
      .filter(
        (r) =>
          r.number >= chapter - OUTLINE_WINDOW_RADIUS &&
          r.number <= chapter + OUTLINE_WINDOW_RADIUS
      )
      .sort((a, b) => a.number - b.number) ?? []

  const done = completedChapters(state).filter((c) => c.number < chapter)
  const sheets = priorBeatSheets(state, chapter)
  const ledger = collectForeshadows(sheets)

  return {
    plan: state.plan,
    roster: state.roster,
    targetRow,
    outlineWindow,
    chapterSummaries: done.map((c) => ({ number: c.number, summary: c.summary })),
    recentChapters: done.slice(-RECENT_CHAPTERS_FOR_BEAT_SHEET),
    openForeshadows: ledger.open,
    knownPlants: [...ledger.open, ...ledger.paid]
  }
}

function beatSheetText(sheet: BeatSheet): string {
  const parts = sheet.beats.flatMap((b) => [b.summary, b.dialogueSketch ?? ''])
  return [...parts, sheet.hook.description].join('\n')
}

function sliceRoster(roster: CharacterRoster, sheet: BeatSheet): Character[] {
  const text = beatSheetText(sheet)
  return roster.characters.filter(
    (c) => c.role === 'protagonist' || c.role === 'love-interest' || text.includes(c.name)
  )
}

export function assembleChapterContext(state: StoryState, chapter: number): ChapterContext {
  if (!state.roster) throw missingArtifact('roster', 'writeChapter')
  const beatSheet = state.beatSheets[chapter]
  if (!beatSheet) throw missingArtifact(`beatSheets[${chapter}]`, 'writeChapter')
  const targetRow = findTargetRow(state, chapter, 'writeChapter')

  const done = completedChapters(state).filter((c) => c.number < chapter)

  return {
    beatSheet,
    targetRow,
    characters: sliceRoster(state.roster, beatSheet),
    chapterSummaries: done.map((c) => ({ number: c.number, summary: c.summary })),
    previousChapter: done.length > 0 ? (done[done.length - 1] ?? null) : null
  }
}
