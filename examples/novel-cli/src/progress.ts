import type { StorywrightEvent } from '@duyquangnvx/storywright'

export function renderEvent(event: StorywrightEvent): void {
  switch (event.type) {
    case 'step:start':
      process.stdout.write(`\n▶ ${event.step}\n`)
      break
    case 'step:finish':
      process.stdout.write(
        `\n✔ ${event.step} — ${event.usage.totalTokens} tokens (${event.usage.calls} lượt gọi)\n`
      )
      break
    case 'generation:delta':
      process.stdout.write(event.text)
      break
    case 'generation:retry':
      process.stdout.write(
        `\n↻ ${event.step} thử lại (lần ${event.attempt}): ${event.issues.map((i) => i.message).join('; ')}\n`
      )
      break
  }
}
