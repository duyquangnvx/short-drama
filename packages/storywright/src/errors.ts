export interface ValidationIssue {
  path: string
  message: string
}

export type StorywrightErrorCode =
  | 'MISSING_ARTIFACT'
  | 'INVALID_INPUT'
  | 'UNSUPPORTED_LANGUAGE'
  | 'VALIDATION_EXHAUSTED'

export class StorywrightError extends Error {
  readonly code: StorywrightErrorCode
  readonly issues: ValidationIssue[]

  constructor(code: StorywrightErrorCode, message: string, issues: ValidationIssue[] = []) {
    super(message)
    this.name = 'StorywrightError'
    this.code = code
    this.issues = issues
  }
}

export function missingArtifact(artifact: string, requiredBy: string): StorywrightError {
  return new StorywrightError(
    'MISSING_ARTIFACT',
    `Step "${requiredBy}" cần artifact "${artifact}" nhưng StoryState chưa có. Chạy step sinh ra nó trước.`
  )
}
