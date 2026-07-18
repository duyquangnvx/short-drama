import { createOpenAICompatible } from '@ai-sdk/openai-compatible'
import type { LanguageModel } from 'ai'

export function modelFromEnv(): LanguageModel {
  const baseURL = process.env.STORYWRIGHT_BASE_URL
  const apiKey = process.env.STORYWRIGHT_API_KEY
  const modelId = process.env.STORYWRIGHT_MODEL

  if (!baseURL || !apiKey || !modelId) {
    const missing = [
      !baseURL && 'STORYWRIGHT_BASE_URL',
      !apiKey && 'STORYWRIGHT_API_KEY',
      !modelId && 'STORYWRIGHT_MODEL'
    ].filter((v): v is string => typeof v === 'string')
    throw new Error(`Thiếu biến môi trường: ${missing.join(', ')}`)
  }

  const provider = createOpenAICompatible({ name: 'storywright-demo', baseURL, apiKey })
  return provider(modelId)
}
