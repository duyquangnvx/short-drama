import { describe, expect, test } from 'vitest'
import { simulateReadableStream } from 'ai'
import { MockLanguageModelV4 } from 'ai/test'
import { createStorywright } from '../../src/factory.js'
import { StorywrightError } from '../../src/errors.js'
import type { StorywrightEvent } from '../../src/events.js'
import type { StoryConfig } from '../../src/schemas/story-config.js'
import { chapterFx, makeOutline, makePlan, makeRoster, makeState, sheetFx } from '../fixtures.js'

function v3Usage(input = 10, output = 5) {
  return {
    inputTokens: { total: input, noCache: undefined, cacheRead: undefined, cacheWrite: undefined },
    outputTokens: { total: output, text: undefined, reasoning: undefined }
  }
}

function jsonModel(payload: unknown): MockLanguageModelV4 {
  return new MockLanguageModelV4({
    doGenerate: async () => ({
      content: [{ type: 'text' as const, text: JSON.stringify(payload) }],
      finishReason: { unified: 'stop' as const, raw: undefined },
      usage: v3Usage(),
      warnings: []
    })
  })
}

function stateWithProgress(upTo: number) {
  const state = makeState(20)
  for (let n = 1; n <= upTo; n++) {
    state.beatSheets[n] = sheetFx(n, n === 1 ? { plants: ['f-la-thu'] } : {})
    state.chapters[n] = chapterFx(n)
  }
  return state
}

describe('plan step', () => {
  test('trả artifact + usage, phát step:start/finish', async () => {
    const events: StorywrightEvent[] = []
    const sw = createStorywright({ model: jsonModel(makePlan()), onEvent: (e) => events.push(e) })
    const result = await sw.plan({ state: makeState(20) })

    expect(result.artifact.logline).toBe(makePlan().logline)
    expect(result.usage.calls).toBe(1)
    expect(result.usage.totalTokens).toBe(15)
    expect(events[0]).toEqual({ type: 'step:start', step: 'plan' })
    expect(events.at(-1)).toEqual({ type: 'step:finish', step: 'plan', usage: result.usage })

    const call = events.find((e) => e.type === 'generation:call')
    expect(call).toMatchObject({ step: 'plan', name: 'creative_plan', attempt: 1 })
    if (call?.type === 'generation:call') {
      expect(call.prompt).toContain('## Nhiệm vụ')
      expect(call.system).toContain('tác giả truyện mạng')
    }
    const generation = events.find((e) => e.type === 'generation:result')
    expect(generation).toMatchObject({ step: 'plan', name: 'creative_plan', attempt: 1 })
    if (generation?.type === 'generation:result') {
      expect(JSON.parse(generation.text)).toEqual(makePlan())
      expect(generation.usage.calls).toBe(1)
    }
  })

  test('ngôn ngữ không hỗ trợ ném UNSUPPORTED_LANGUAGE trước khi gọi model', async () => {
    const model = jsonModel(makePlan())
    const sw = createStorywright({ model })
    const state = makeState(20)
    const badState = {
      ...state,
      config: { ...state.config, language: 'en-US' as StoryConfig['language'] }
    }

    await expect(sw.plan({ state: badState })).rejects.toMatchObject({
      name: 'StorywrightError',
      code: 'UNSUPPORTED_LANGUAGE'
    })
    expect(model.doGenerateCalls).toHaveLength(0)
  })

  test('config sai khác ném INVALID_INPUT trước khi gọi model', async () => {
    const model = jsonModel(makePlan())
    const sw = createStorywright({ model })
    const state = makeState(20)
    const badState = { ...state, config: { ...state.config, totalChapters: 5 } }

    await expect(sw.plan({ state: badState })).rejects.toMatchObject({
      name: 'StorywrightError',
      code: 'INVALID_INPUT'
    })
    expect(model.doGenerateCalls).toHaveLength(0)
  })

  test('model per-call override thắng model của factory', async () => {
    const factoryModel = jsonModel(makePlan())
    const overrideModel = jsonModel(makePlan())
    const sw = createStorywright({ model: factoryModel })
    await sw.plan({ state: makeState(20), model: overrideModel })

    expect(factoryModel.doGenerateCalls).toHaveLength(0)
    expect(overrideModel.doGenerateCalls).toHaveLength(1)
  })
})

describe('castCharacters step', () => {
  test('thiếu plan ném MISSING_ARTIFACT', async () => {
    const sw = createStorywright({ model: jsonModel(makeRoster()) })
    const state = makeState(20)
    delete state.plan

    await expect(sw.castCharacters({ state })).rejects.toThrowError(StorywrightError)
    await expect(sw.castCharacters({ state })).rejects.toMatchObject({ code: 'MISSING_ARTIFACT' })
  })

  test('trả roster hợp lệ', async () => {
    const sw = createStorywright({ model: jsonModel(makeRoster()) })
    const result = await sw.castCharacters({ state: makeState(20) })
    expect(result.artifact.characters.map((c) => c.id)).toContain('to-niem')
  })
})

describe('outline step', () => {
  test('trả outline hợp lệ kèm warnings sát biên nếu có', async () => {
    const outline = makeOutline(20, [1, 3, 6, 9, 14, 18], [5, 10, 16])
    const sw = createStorywright({ model: jsonModel(outline) })
    const result = await sw.outline({ state: makeState(20) })

    expect(result.artifact.rows).toHaveLength(20)
    expect(Array.isArray(result.warnings)).toBe(true)
  })
})

describe('draftBeatSheet step', () => {
  test('trả beat sheet hợp lệ với sổ phục bút', async () => {
    const state = stateWithProgress(4)
    const sheet = sheetFx(5, { payoffs: ['f-la-thu'] })
    const sw = createStorywright({ model: jsonModel(sheet) })
    const result = await sw.draftBeatSheet({ state, chapter: 5 })

    expect(result.artifact.chapter).toBe(5)
    expect(result.warnings).toEqual([])
  })
})

describe('writeChapter step', () => {
  test('stream prose + metadata, hook copy từ beat sheet, phát delta', async () => {
    const state = stateWithProgress(4)
    state.beatSheets[5] = sheetFx(5, { mentions: 'Tô Niệm' })

    const half = 'chữ '.repeat(1400).trim()
    const model = new MockLanguageModelV4({
      doStream: async () => ({
        stream: simulateReadableStream({
          chunks: [
            { type: 'stream-start' as const, warnings: [] },
            { type: 'text-start' as const, id: '1' },
            { type: 'text-delta' as const, id: '1', delta: half },
            { type: 'text-delta' as const, id: '1', delta: ` ${half}` },
            { type: 'text-end' as const, id: '1' },
            {
              type: 'finish' as const,
              finishReason: { unified: 'stop' as const, raw: undefined },
              usage: v3Usage(100, 50)
            }
          ]
        })
      }),
      doGenerate: async () => ({
        content: [
          {
            type: 'text' as const,
            text: JSON.stringify({ title: 'Chương 5', summary: 'Tóm tắt chương 5.' })
          }
        ],
        finishReason: { unified: 'stop' as const, raw: undefined },
        usage: v3Usage(20, 10),
        warnings: []
      })
    })

    const events: StorywrightEvent[] = []
    const sw = createStorywright({ model, onEvent: (e) => events.push(e) })
    const result = await sw.writeChapter({ state, chapter: 5 })

    expect(result.artifact.number).toBe(5)
    expect(result.artifact.wordCount).toBe(2800)
    expect(result.artifact.summary).toBe('Tóm tắt chương 5.')
    expect(result.artifact.hook).toEqual(state.beatSheets[5]?.hook)
    expect(result.usage.calls).toBe(2)
    const deltas = events.filter((e) => e.type === 'generation:delta')
    expect(deltas.length).toBeGreaterThan(0)
    expect(deltas[0]).toMatchObject({ step: 'writeChapter', attempt: 1 })

    const calls = events.filter(
      (e): e is Extract<StorywrightEvent, { type: 'generation:call' }> =>
        e.type === 'generation:call'
    )
    expect(calls.map((e) => e.name)).toEqual(['chapter_prose', 'chapter_meta'])
    const results = events.filter(
      (e): e is Extract<StorywrightEvent, { type: 'generation:result' }> =>
        e.type === 'generation:result'
    )
    expect(results.map((e) => e.name)).toEqual(['chapter_prose', 'chapter_meta'])
    expect(results[0]?.text).toBe(`${half} ${half}`)
  })

  test('revision thiếu bản nháp cũ ném MISSING_ARTIFACT', async () => {
    const state = stateWithProgress(4)
    state.beatSheets[5] = sheetFx(5)
    const sw = createStorywright({ model: jsonModel({}) })
    const report = {
      chapter: 5,
      scores: { pacing: 5, satisfaction: 5, dialogue: 5, continuity: 5 },
      issues: [],
      verdict: 'rewrite' as const
    }

    await expect(
      sw.writeChapter({ state, chapter: 5, revision: { report } })
    ).rejects.toMatchObject({ code: 'MISSING_ARTIFACT' })
  })
})

describe('reviewChapter step', () => {
  async function reviewWithScores(pacing: number) {
    const state = stateWithProgress(5)
    const sw = createStorywright({
      model: jsonModel({
        scores: { pacing, satisfaction: pacing, dialogue: pacing, continuity: pacing },
        issues: [{ severity: 'suggestion', description: 'x', fix: 'y' }]
      })
    })
    return sw.reviewChapter({ state, chapter: 5 })
  }

  test('verdict tính bằng code từ tổng điểm', async () => {
    expect((await reviewWithScores(9)).artifact.verdict).toBe('publishable')
    expect((await reviewWithScores(7)).artifact.verdict).toBe('needs-polish')
    expect((await reviewWithScores(5)).artifact.verdict).toBe('rewrite')
  })

  test('thiếu chương ném MISSING_ARTIFACT', async () => {
    const state = stateWithProgress(4)
    state.beatSheets[5] = sheetFx(5)
    const sw = createStorywright({ model: jsonModel({}) })
    await expect(sw.reviewChapter({ state, chapter: 5 })).rejects.toMatchObject({
      code: 'MISSING_ARTIFACT'
    })
  })
})
