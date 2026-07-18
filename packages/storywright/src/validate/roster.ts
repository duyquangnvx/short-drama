import { keySceneTypeSchema, type CharacterRoster } from '../schemas/character-roster.js'
import type { ValidationIssue } from '../errors.js'

export function validateRoster(roster: CharacterRoster, totalChapters: number): ValidationIssue[] {
  const issues: ValidationIssue[] = []
  const ids = new Set(roster.characters.map((c) => c.id))

  if (!roster.characters.some((c) => c.role === 'protagonist')) {
    issues.push({
      path: 'characters',
      message: 'Roster phải có ít nhất một nhân vật role "protagonist".'
    })
  }

  roster.relationships.forEach((r, i) => {
    const unknown = [r.from, r.to].filter((id) => !ids.has(id))
    if (unknown.length > 0) {
      issues.push({
        path: `relationships[${i}]`,
        message: `Quan hệ trỏ id nhân vật không tồn tại: ${unknown.join(', ')}.`
      })
    }
  })

  roster.arcs.forEach((a, i) => {
    if (!ids.has(a.characterId)) {
      issues.push({
        path: `arcs[${i}]`,
        message: `Arc trỏ id nhân vật không tồn tại: ${a.characterId}.`
      })
    }
  })

  roster.villainTiers.forEach((v, i) => {
    if (!ids.has(v.characterId)) {
      issues.push({
        path: `villainTiers[${i}]`,
        message: `Tầng phản diện trỏ id nhân vật không tồn tại: ${v.characterId}.`
      })
    }
  })

  const sceneTypes = new Set(roster.keyScenes.map((s) => s.type))
  const missingScenes = keySceneTypeSchema.options.filter((t) => !sceneTypes.has(t))
  if (missingScenes.length > 0) {
    issues.push({
      path: 'keyScenes',
      message: `Thiếu cảnh tương tác then chốt loại: ${missingScenes.join(', ')}. Phải cài sẵn đủ 4 loại cảnh.`
    })
  }

  roster.keyScenes.forEach((s, i) => {
    if (s.chapter !== null && s.chapter > totalChapters) {
      issues.push({
        path: `keyScenes[${i}]`,
        message: `Cảnh then chốt trỏ chương ${s.chapter} ngoài phạm vi 1..${totalChapters}.`
      })
    }
  })

  roster.romanceMilestones.forEach((m, i) => {
    if (m.chapter > totalChapters) {
      issues.push({
        path: `romanceMilestones[${i}]`,
        message: `Mốc tình cảm trỏ chương ${m.chapter} ngoài phạm vi 1..${totalChapters}.`
      })
    }
  })

  return issues
}
