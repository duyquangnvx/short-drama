import type { LanguageModelUsage } from 'ai'

export interface UsageSummary {
  inputTokens: number
  outputTokens: number
  totalTokens: number
  calls: number
}

export const emptyUsage: UsageSummary = { inputTokens: 0, outputTokens: 0, totalTokens: 0, calls: 0 }

export function addUsage(acc: UsageSummary, usage: LanguageModelUsage): UsageSummary {
  return {
    inputTokens: acc.inputTokens + (usage.inputTokens ?? 0),
    outputTokens: acc.outputTokens + (usage.outputTokens ?? 0),
    totalTokens: acc.totalTokens + (usage.totalTokens ?? 0),
    calls: acc.calls + 1
  }
}

export function mergeUsage(a: UsageSummary, b: UsageSummary): UsageSummary {
  return {
    inputTokens: a.inputTokens + b.inputTokens,
    outputTokens: a.outputTokens + b.outputTokens,
    totalTokens: a.totalTokens + b.totalTokens,
    calls: a.calls + b.calls
  }
}
