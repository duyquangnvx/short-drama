import { mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import type { StorywrightEvent } from '@duyquangnvx/storywright'

export function createTraceWriter(dir: string): (event: StorywrightEvent) => void {
  mkdirSync(dir, { recursive: true })
  const pendingCalls = new Map<string, { system: string; prompt: string }>()
  let sequence = 0

  return (event) => {
    if (event.type === 'generation:call') {
      pendingCalls.set(`${event.step}:${event.name}:${event.attempt}`, {
        system: event.system,
        prompt: event.prompt
      })
      return
    }
    if (event.type !== 'generation:result') return

    const key = `${event.step}:${event.name}:${event.attempt}`
    const call = pendingCalls.get(key)
    pendingCalls.delete(key)
    sequence += 1

    const file = `${String(sequence).padStart(3, '0')}-${event.step}-${event.name}-lan${event.attempt}.md`
    const body = [
      `# ${event.step} / ${event.name} — lần thử ${event.attempt}`,
      '## System',
      call?.system ?? '(không bắt được generation:call tương ứng)',
      '## Prompt',
      call?.prompt ?? '',
      '## Output',
      event.text,
      '## Usage',
      `in ${event.usage.inputTokens} / out ${event.usage.outputTokens} / total ${event.usage.totalTokens} tokens`
    ].join('\n\n')
    writeFileSync(join(dir, file), `${body}\n`, 'utf8')
  }
}
