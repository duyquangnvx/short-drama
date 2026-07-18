import { describe, expect, test } from 'vitest'
import { generateValidated } from '../src/generate.js'
import { StorywrightError, type ValidationIssue } from '../src/errors.js'
import type { StorywrightEvent } from '../src/events.js'
import type { UsageSummary } from '../src/usage.js'

function usageFx(input: number, output: number): UsageSummary {
  return { inputTokens: input, outputTokens: output, totalTokens: input + output, calls: 1 }
}

const badIssue: ValidationIssue = { path: 'content', message: 'Quá ngắn' }

describe('generateValidated', () => {
  test('đạt ngay lần đầu: trả value + usage, không phát retry', async () => {
    const events: StorywrightEvent[] = []
    const result = await generateValidated({
      step: 'outline',
      onEvent: (e) => events.push(e),
      generate: async () => ({ value: 'ok', usage: usageFx(100, 50) }),
      validate: () => []
    })

    expect(result.value).toBe('ok')
    expect(result.usage).toEqual({ inputTokens: 100, outputTokens: 50, totalTokens: 150, calls: 1 })
    expect(events).toEqual([])
  })

  test('fail rồi đạt: lần hai nhận issues của lần một, phát retry, gom usage', async () => {
    const events: StorywrightEvent[] = []
    const receivedIssues: ValidationIssue[][] = []
    let calls = 0

    const result = await generateValidated({
      step: 'writeChapter',
      onEvent: (e) => events.push(e),
      generate: async (_attempt, priorIssues) => {
        receivedIssues.push(priorIssues)
        calls++
        return { value: calls === 1 ? 'bad' : 'good', usage: usageFx(10, 5) }
      },
      validate: (value) => (value === 'bad' ? [badIssue] : [])
    })

    expect(result.value).toBe('good')
    expect(result.usage.calls).toBe(2)
    expect(result.usage.totalTokens).toBe(30)
    expect(receivedIssues).toEqual([[], [badIssue]])
    expect(events).toEqual([
      { type: 'generation:retry', step: 'writeChapter', attempt: 1, issues: [badIssue] }
    ])
  })

  test('hết attempt: ném VALIDATION_EXHAUSTED kèm issues cuối', async () => {
    let calls = 0
    const events: StorywrightEvent[] = []

    const promise = generateValidated({
      step: 'outline',
      maxAttempts: 3,
      onEvent: (e) => events.push(e),
      generate: async () => {
        calls++
        return { value: 'bad', usage: usageFx(1, 1) }
      },
      validate: () => [badIssue]
    })

    await expect(promise).rejects.toThrowError(StorywrightError)
    await expect(promise).rejects.toMatchObject({
      code: 'VALIDATION_EXHAUSTED',
      issues: [badIssue]
    })
    expect(calls).toBe(3)
    expect(events.filter((e) => e.type === 'generation:retry')).toHaveLength(2)
  })
})
