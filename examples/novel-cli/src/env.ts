import { join } from 'node:path'
import {
  createProxyModelProvider,
  createWireLogMiddleware,
  type LanguageModel,
  type ProxyConfig
} from './llm/index.js'

export function modelFromEnv(): LanguageModel {
  const apiKey = process.env.STORYWRIGHT_API_KEY
  const modelId = process.env.STORYWRIGHT_MODEL
  const baseURL = process.env.STORYWRIGHT_BASE_URL

  if (!apiKey || !modelId) {
    const missing = [
      !apiKey && 'STORYWRIGHT_API_KEY',
      !modelId && 'STORYWRIGHT_MODEL'
    ].filter((v): v is string => typeof v === 'string')
    throw new Error(`Thiếu biến môi trường: ${missing.join(', ')}`)
  }

  const wireLog = createWireLogMiddleware(join(process.cwd(), 'out', 'trace', 'wire.jsonl'))
  const config: ProxyConfig = baseURL ? { apiKey, baseURL, wireLog } : { apiKey, wireLog }
  return createProxyModelProvider(config).languageModel(modelId)
}
