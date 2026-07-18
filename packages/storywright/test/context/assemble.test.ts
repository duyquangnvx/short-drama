import { describe, expect, test } from 'vitest'
import {
  assembleBeatSheetContext,
  assembleChapterContext
} from '../../src/context/assemble.js'
import { StorywrightError } from '../../src/errors.js'
import { chapterFx, makeState, sheetFx } from '../fixtures.js'

function stateWithProgress(upTo: number) {
  const state = makeState(20)
  for (let n = 1; n <= upTo; n++) {
    state.beatSheets[n] = sheetFx(n, n === 1 ? { plants: ['f-la-thu'] } : {})
    state.chapters[n] = chapterFx(n)
  }
  return state
}

describe('assembleBeatSheetContext', () => {
  test('chương giữa truyện: window ±2, summary mọi chương, 2 chương full liền trước', () => {
    const ctx = assembleBeatSheetContext(stateWithProgress(4), 5)

    expect(ctx.targetRow.number).toBe(5)
    expect(ctx.outlineWindow.map((r) => r.number)).toEqual([3, 4, 5, 6, 7])
    expect(ctx.chapterSummaries.map((s) => s.number)).toEqual([1, 2, 3, 4])
    expect(ctx.recentChapters.map((c) => c.number)).toEqual([3, 4])
    expect(ctx.openForeshadows).toEqual(['f-la-thu'])
    expect(ctx.knownPlants).toEqual(['f-la-thu'])
  })

  test('chương 1: window bị cắt, không có chương trước', () => {
    const ctx = assembleBeatSheetContext(makeState(20), 1)
    expect(ctx.outlineWindow.map((r) => r.number)).toEqual([1, 2, 3])
    expect(ctx.chapterSummaries).toEqual([])
    expect(ctx.recentChapters).toEqual([])
    expect(ctx.openForeshadows).toEqual([])
  })

  test('chỉ tính beat sheet của các chương TRƯỚC n khi gom phục bút', () => {
    const state = stateWithProgress(4)
    state.beatSheets[6] = sheetFx(6, { plants: ['f-tuong-lai'] })
    const ctx = assembleBeatSheetContext(state, 5)
    expect(ctx.knownPlants).toEqual(['f-la-thu'])
  })

  test('thiếu plan thì báo MISSING_ARTIFACT', () => {
    const state = makeState(20)
    delete state.plan
    expect(() => assembleBeatSheetContext(state, 1)).toThrowError(StorywrightError)
    expect(() => assembleBeatSheetContext(state, 1)).toThrowError(
      expect.objectContaining({ code: 'MISSING_ARTIFACT', message: expect.stringContaining('plan') })
    )
  })
})

describe('assembleChapterContext', () => {
  test('lấy beat sheet n, chương full n-1, lát roster theo nhân vật xuất hiện', () => {
    const state = stateWithProgress(4)
    state.beatSheets[5] = sheetFx(5, { mentions: 'Tô Niệm' })
    const ctx = assembleChapterContext(state, 5)

    expect(ctx.beatSheet.chapter).toBe(5)
    expect(ctx.targetRow.number).toBe(5)
    expect(ctx.previousChapter?.number).toBe(4)
    expect(ctx.chapterSummaries.map((s) => s.number)).toEqual([1, 2, 3, 4])
    // Tô Niệm được nhắc tên; Lâm Dịch Thần vào theo vai chính; Trần Vũ (villain, không nhắc) bị loại
    expect(ctx.characters.map((c) => c.id).sort()).toEqual(['lam-dich-than', 'to-niem'])
  })

  test('thiếu beat sheet của chương thì báo MISSING_ARTIFACT', () => {
    const state = stateWithProgress(4)
    expect(() => assembleChapterContext(state, 5)).toThrowError(StorywrightError)
  })
})
