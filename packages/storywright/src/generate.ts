import { StorywrightError, type ValidationIssue } from './errors.js'
import type { EventHandler, StepName } from './events.js'
import { THRESHOLDS } from './knowledge/thresholds.js'
import { emptyUsage, mergeUsage, type UsageSummary } from './usage.js'

export interface GenerateAttempt<T> {
  value: T
  usage: UsageSummary
}

export interface GenerateValidatedOptions<T> {
  step: StepName
  maxAttempts?: number
  onEvent?: EventHandler | undefined
  generate: (attempt: number, priorIssues: ValidationIssue[]) => Promise<GenerateAttempt<T>>
  validate: (value: T) => ValidationIssue[]
}

export interface GenerateValidatedResult<T> {
  value: T
  usage: UsageSummary
}

export async function generateValidated<T>(
  options: GenerateValidatedOptions<T>
): Promise<GenerateValidatedResult<T>> {
  const maxAttempts = options.maxAttempts ?? THRESHOLDS.maxAttempts
  let usage = emptyUsage
  let issues: ValidationIssue[] = []

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    const result = await options.generate(attempt, issues)
    usage = mergeUsage(usage, result.usage)

    issues = options.validate(result.value)
    if (issues.length === 0) {
      return { value: result.value, usage }
    }

    if (attempt < maxAttempts) {
      options.onEvent?.({ type: 'generation:retry', step: options.step, attempt, issues })
    }
  }

  throw new StorywrightError(
    'VALIDATION_EXHAUSTED',
    `Step "${options.step}" không tạo được kết quả hợp lệ sau ${maxAttempts} lần thử. Vấn đề còn lại: ${issues.map((i) => `${i.path}: ${i.message}`).join(' | ')}`,
    issues
  )
}
