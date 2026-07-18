import type { ChapterOutline, OutlineRow } from '../src/schemas/chapter-outline.js'
import type { BeatSheet } from '../src/schemas/beat-sheet.js'
import type { Chapter } from '../src/schemas/chapter.js'
import type { CharacterRoster } from '../src/schemas/character-roster.js'
import type { CreativePlan } from '../src/schemas/creative-plan.js'
import type { StoryState } from '../src/state.js'

export function makeOutline(
  total: number,
  keyChapters: readonly number[],
  paywallChapters: readonly number[]
): ChapterOutline {
  const keys = new Set(keyChapters)
  const paywalls = new Set(paywallChapters)
  const rows: OutlineRow[] = []
  for (let n = 1; n <= total; n++) {
    rows.push({
      number: n,
      title: `Chương ${n}`,
      oneLiner: `Xung đột chương ${n}`,
      tag: keys.has(n) ? 'key' : paywalls.has(n) ? 'paywall' : null
    })
  }
  return { rows }
}

export function makePlan(): CreativePlan {
  return {
    titleOptions: [
      { title: 'Mùa Hè Cậu Ấy Thích Tôi', rationale: 'Gợi thanh xuân' },
      { title: 'Nắng Nghiêng Về Phía Em', rationale: 'Gợi ngọt' },
      { title: 'Cậu Bạn Cùng Bàn', rationale: 'Gợi học đường' }
    ],
    setting: { era: 'Hiện đại', location: 'Giang Thành', socialContext: 'Trường trung học trọng điểm' },
    logline: 'Nữ sinh chuyển trường phát hiện cậu bạn cùng bàn lạnh lùng chính là ân nhân năm xưa.',
    coreConflict: 'Hiểu lầm quá khứ và khoảng cách gia thế',
    acts: [
      { act: 1, fromChapter: 1, toChapter: 6, summary: 'Thiết lập', keyEvents: ['Chuyển trường'] },
      { act: 2, fromChapter: 7, toChapter: 15, summary: 'Đối đầu', keyEvents: ['Hiểu lầm nổ ra'] },
      { act: 3, fromChapter: 16, toChapter: 20, summary: 'Cao trào', keyEvents: ['Đoàn viên'] }
    ],
    rhythmNotes: 'Cao trào tại 6, 15, 19; đáy vực tại 12.',
    paywallPlan: [{ chapter: 5, type: 'identity-reveal', knotDesign: 'Thân phận hé lộ một nửa' }],
    satisfactionMatrix: [{ type: 'ngọt sủng', placement: 'rải đều, đậm tại 6 và 19' }],
    endingDesign: {
      mainline: 'Đại đoàn viên',
      romance: 'Chính thức bên nhau',
      foreshadowResolution: 'Thu hồi mối lá thư tại chương 19'
    }
  }
}

export function makeRoster(): CharacterRoster {
  const base = {
    age: 17,
    appearance: 'Ngoại hình sáng.',
    personalityKeywords: ['kiên cường', 'ấm áp', 'thẳng thắn'],
    coreMotivation: 'Bảo vệ người thân',
    mainConflict: 'Gia thế chênh lệch',
    satisfactionRole: 'ngọt sủng',
    speechPattern: null,
    trueIdentity: null
  }
  return {
    characters: [
      { ...base, id: 'to-niem', name: 'Tô Niệm', publicIdentity: 'Nữ sinh chuyển trường', role: 'protagonist' },
      { ...base, id: 'lam-dich-than', name: 'Lâm Dịch Thần', publicIdentity: 'Học bá lạnh lùng', role: 'love-interest' },
      { ...base, id: 'tran-vu', name: 'Trần Vũ', publicIdentity: 'Bạn học ganh ghét', role: 'villain' }
    ],
    relationships: [{ from: 'tran-vu', to: 'to-niem', type: 'ganh ghét' }],
    arcs: [{ characterId: 'to-niem', arc: 'Từ rụt rè đến chủ động' }],
    romanceMilestones: [{ chapter: 6, milestone: 'Lần đầu nắm tay' }],
    keyScenes: [
      { type: 'first-conflict', description: 'Va chạm ngày chuyển trường', chapter: 1 },
      { type: 'identity-reveal', description: 'Lộ thân phận ân nhân', chapter: 15 },
      { type: 'romance-shift', description: 'Nắm tay dưới mưa', chapter: 6 },
      { type: 'final-showdown', description: 'Đối chất trước toàn trường', chapter: 19 }
    ],
    villainTiers: [{ tier: 'minor', characterId: 'tran-vu', strategy: 'Gây khó dễ giai đoạn đầu' }]
  }
}

export function sheetFx(
  chapter: number,
  opts: { plants?: string[]; payoffs?: string[]; mentions?: string } = {}
): BeatSheet {
  return {
    chapter,
    beats: [
      {
        id: `c${chapter}-b1`,
        summary: `${opts.mentions ?? 'Nhân vật'} đối mặt biến cố chương ${chapter}.`,
        dialogueSketch: null,
        foreshadow: { plants: opts.plants ?? [], payoffs: opts.payoffs ?? [] }
      },
      { id: `c${chapter}-b2`, summary: 'Đẩy xung đột.', dialogueSketch: null, foreshadow: { plants: [], payoffs: [] } },
      { id: `c${chapter}-b3`, summary: 'Chốt hook.', dialogueSketch: null, foreshadow: { plants: [], payoffs: [] } }
    ],
    hook: { type: 'cliffhanger', description: 'Nút thắt cuối chương.' },
    satisfactionPoints: ['ngọt sủng']
  }
}

export function chapterFx(number: number): Chapter {
  return {
    number,
    title: `Chương ${number}`,
    content: `Nội dung chương ${number}.`,
    wordCount: 2800,
    summary: `Tóm tắt chương ${number}.`,
    hook: { type: 'cliffhanger', description: 'Nút thắt.' }
  }
}

export function makeState(totalChapters = 20): StoryState {
  return {
    config: {
      genres: ['học đường thanh xuân', 'ngọt sủng'],
      audience: 'female-oriented',
      tone: 'ngọt nước, thiên ngọt sủng',
      ending: 'happy',
      totalChapters,
      language: 'vi-VN'
    },
    plan: makePlan(),
    roster: makeRoster(),
    outline: makeOutline(totalChapters, [1, 3, 6, 9, 14, 18], [5, 10, 16]),
    beatSheets: {},
    chapters: {}
  }
}
