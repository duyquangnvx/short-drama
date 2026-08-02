import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { countWords, parseFrontMatter, validateFile } from '../scripts/novel-validate.mjs';

const STATE = {
  currentStep: 'chapter',
  currentArc: 1,
  completedChapters: 0,
  chapterStatus: {},
  flags: [],
  styleGuideLocked: false,
  config: {
    title: 'Truyện Thử', genre: ['Ngọt sủng'], audience: 'hướng nữ', tone: 'ngọt',
    ending: 'HE', totalChapters: 3, chapterWords: [50, 4000], arcChapters: [3, 3],
    setting: 'china', language: 'vi-VN',
  },
};

const PLAN = `---
type: novel-plan
title: "Truyện Thử"
characters: ["Tô Niệm", "Lâm Dịch Thần"]
---

## Premise

Chủ tiệm bánh va phải tổng tài.

## Danh sách nhân vật

| Tô Niệm | chính | chủ tiệm bánh |

## Bối cảnh

Giang Thành hiện đại.

## Tuyến truyện

Tuyến chính: yêu đương ngọt sủng.

## Tổng quan arc

Arc 1: chương 1–3, gặp gỡ.

## Chiến lược điểm sướng

Ngọt sủng 60%, hài hước 20%, tát mặt 20%.

## Chiến lược hook & điểm trả phí

Hook cảm xúc chủ đạo, chưa đặt điểm trả phí.

## Thiết kế cái kết

HE, cầu hôn tại tiệm bánh.
`;

const ARC_MAP = `---
type: arc-map
arcs: [{"n": 1, "title": "Gặp gỡ", "from": 1, "to": 3, "villain": "Trần Mạn", "climax": "Lộ thân phận tổng tài"}]
---

## Arc 1: Gặp gỡ (chương 1–3)

Premise arc: hai người va phải nhau.
`;

const CHARACTERS = `---
type: characters
characters: ["Tô Niệm", "Lâm Dịch Thần"]
---

## Hồ sơ nhân vật

### Tô Niệm

26 tuổi, chủ tiệm bánh ngọt.

### Lâm Dịch Thần

30 tuổi, tổng tài tập đoàn Lâm thị.

## Sơ đồ quan hệ

Tô Niệm --- Lâm Dịch Thần.

## Phản diện bốn tầng

### Tầng 1 — Trần Mạn

Đồng nghiệp cũ hay gây khó dễ.

### Tầng 2 — Chu Tước

Đối thủ thương trường.

### Tầng 3 — Hứa Sâm

Kẻ giật dây phía sau.

### Tầng 4 — Tô Uyển

Người thân tín nhất.

## Tuyến tình cảm

Nút 1: va chạm đầu tiên.
`;

const outlineChapter = (n, title, hook, threads) => `## Chương 00${n} — ${title}

**POV:** Tô Niệm

**Beat:**

- Sự kiện mở màn của chương ${n}.
- Diễn tiến giữa chương.
- Cú đẩy cuối chương.

**Mục tiêu cảm xúc:** tò mò ngọt ngào

**Hook cuối chương:** ${hook}

**Thread:** ${threads}
`;

const OUTLINE = `---
type: outline
arc: 1
from: 1
to: 3
---

${outlineChapter(1, 'Gặp gỡ định mệnh', 'cảm xúc — Ánh mắt chạm nhau qua tủ bánh.', '["T01"]')}
${outlineChapter(2, 'Chiếc bánh thứ hai', 'nút thắt — Đơn hàng bí ẩn xuất hiện.', '["T01"]')}
${outlineChapter(3, 'Lộ diện', 'nguy cơ — Trần Mạn xuất hiện trước cửa tiệm.', '["T01", "T02"]')}`;

const CHAPTER_BODY = `Tô Niệm xếp khay bánh tart chanh vào tủ kính, lòng thầm nhủ hôm nay nhất định bán hết sớm.
Cửa tiệm bật mở, người đàn ông áo vest đen bước vào, ánh mắt lạnh như băng quét qua quầy bánh ngọt.

* * *

Cô đưa hộp bánh, tay khẽ run. Anh nhận lấy, ngón tay chạm nhau một giây rất ngắn.
Ngoài cửa kính, một bóng người đứng lặng nhìn vào, nụ cười bên môi lạnh dần từng chút một.`;

const CHAPTER = `---
type: chapter
chapter: 1
arc: 1
title: "Gặp gỡ định mệnh"
pov: "Tô Niệm"
appears: ["Tô Niệm", "Lâm Dịch Thần"]
threads: ["T01"]
hook: "cảm xúc"
---

${CHAPTER_BODY}
`;

const BIBLE = {
  characters: {
    'Tô Niệm': { role: 'chính', status: 'mở tiệm bánh', location: 'Giang Thành', knows: [], relationships: {}, lastSeen: 0 },
    'Lâm Dịch Thần': { role: 'chính', status: 'điều hành Lâm thị', location: 'Giang Thành', knows: [], relationships: {}, lastSeen: 0 },
  },
  world: ['Tiệm bánh Niệm Niệm nằm ở khu cũ Giang Thành'],
  timeline: [{ chapter: 1, when: 'sáng thứ hai', note: 'lần gặp đầu tiên' }],
};

const THREADS = {
  threads: [{ id: 'T01', desc: 'Thân phận thật của Lâm Dịch Thần', openedIn: 1, status: 'open', lastTouched: 1 }],
};

const RECAP = {
  chapter: 1,
  events: ['Tô Niệm gặp Lâm Dịch Thần tại tiệm bánh'],
  stateChanges: { 'Tô Niệm': 'bắt đầu chú ý vị khách lạ' },
  threads: { opened: ['T01'], advanced: [], closed: [] },
  newCharacters: [],
};

function makeProject(overrides = {}) {
  const dir = mkdtempSync(join(tmpdir(), 'novel-test-'));
  mkdirSync(join(dir, 'outlines'), { recursive: true });
  mkdirSync(join(dir, 'chapters'), { recursive: true });
  mkdirSync(join(dir, 'bible', 'recaps'), { recursive: true });
  const files = {
    '.novel-state.json': JSON.stringify(STATE, null, 2),
    'novel-plan.md': PLAN,
    'arc-map.md': ARC_MAP,
    'characters.md': CHARACTERS,
    'outlines/arc01.md': OUTLINE,
    'chapters/ch001.md': CHAPTER,
    'bible/story-bible.json': JSON.stringify(BIBLE, null, 2),
    'bible/threads.json': JSON.stringify(THREADS, null, 2),
    'bible/recaps/ch001.json': JSON.stringify(RECAP, null, 2),
    ...overrides,
  };
  for (const [rel, content] of Object.entries(files)) {
    if (content !== null) writeFileSync(join(dir, rel), content, 'utf8');
  }
  return dir;
}

const codes = (r) => [...r.errors, ...r.warnings].map((i) => i.code);

describe('parseFrontMatter', () => {
  test('parses flat keys with JSON values', () => {
    const { data, body } = parseFrontMatter('---\ntitle: "Chương 1: abc"\nn: 3\nlist: ["a"]\n---\n\nnội dung');
    assert.deepEqual(data, { title: 'Chương 1: abc', n: 3, list: ['a'] });
    assert.equal(body.trim(), 'nội dung');
  });

  test('reports missing front-matter', () => {
    const { data, issues } = parseFrontMatter('không có front-matter');
    assert.equal(data, null);
    assert.equal(issues[0].code, 'fm-missing');
  });
});

describe('countWords', () => {
  test('ignores comments and scene breaks', () => {
    assert.equal(countWords('một hai ba\n\n* * *\n\nbốn năm <!-- sáu bảy -->'), 5);
  });
});

describe('plan', () => {
  test('pass fixture is ok', () => {
    const p = makeProject();
    const r = validateFile('plan', join(p, 'novel-plan.md'), p);
    assert.equal(r.ok, true, JSON.stringify(r));
  });

  test('missing block fails', () => {
    const p = makeProject({ 'novel-plan.md': PLAN.replace('## Premise', '## Mở đầu') });
    const r = validateFile('plan', join(p, 'novel-plan.md'), p);
    assert.equal(r.ok, false);
    assert.ok(codes(r).includes('section-missing'));
  });

  test('arc map not covering totalChapters fails', () => {
    const p = makeProject({ 'arc-map.md': ARC_MAP.replace('"to": 3', '"to": 2') });
    const r = validateFile('plan', join(p, 'novel-plan.md'), p);
    assert.equal(r.ok, false);
    assert.ok(codes(r).includes('arc-total'));
  });
});

describe('characters', () => {
  test('pass fixture is ok', () => {
    const p = makeProject();
    const r = validateFile('characters', join(p, 'characters.md'), p);
    assert.equal(r.ok, true, JSON.stringify(r));
  });

  test('missing villain layer fails', () => {
    const p = makeProject({ 'characters.md': CHARACTERS.replace('### Tầng 4 — Tô Uyển', '### Vai ẩn — Tô Uyển') });
    const r = validateFile('characters', join(p, 'characters.md'), p);
    assert.equal(r.ok, false);
    assert.ok(codes(r).includes('villain-layer'));
  });

  test('plan character without profile fails', () => {
    const p = makeProject({
      'novel-plan.md': PLAN.replace('"Lâm Dịch Thần"]', '"Lâm Dịch Thần", "Người Bí Ẩn"]'),
    });
    const r = validateFile('characters', join(p, 'characters.md'), p);
    assert.equal(r.ok, false);
    assert.ok(codes(r).includes('plan-mismatch'));
  });
});

describe('outline', () => {
  test('pass fixture is ok (hook-ratio warnings allowed)', () => {
    const p = makeProject();
    const r = validateFile('outline', join(p, 'outlines', 'arc01.md'), p);
    assert.equal(r.ok, true, JSON.stringify(r));
  });

  test('missing chapter entry fails', () => {
    const p = makeProject({ 'outlines/arc01.md': OUTLINE.replace(/## Chương 003[\s\S]*$/, '') });
    const r = validateFile('outline', join(p, 'outlines', 'arc01.md'), p);
    assert.equal(r.ok, false);
    assert.ok(codes(r).includes('chapter-missing'));
  });

  test('invalid hook type fails', () => {
    const p = makeProject({ 'outlines/arc01.md': OUTLINE.replace('cảm xúc — Ánh mắt', 'bí ẩn — Ánh mắt') });
    const r = validateFile('outline', join(p, 'outlines', 'arc01.md'), p);
    assert.equal(r.ok, false);
    assert.ok(codes(r).includes('hook-type'));
  });
});

describe('chapter', () => {
  test('pass fixture is ok', () => {
    const p = makeProject();
    const r = validateFile('chapter', join(p, 'chapters', 'ch001.md'), p);
    assert.equal(r.ok, true, JSON.stringify(r));
  });

  test('screenplay symbols fail', () => {
    const p = makeProject({ 'chapters/ch001.md': CHAPTER.replace('* * *', '△ Toàn cảnh: tiệm bánh') });
    const r = validateFile('chapter', join(p, 'chapters', 'ch001.md'), p);
    assert.equal(r.ok, false);
    assert.ok(codes(r).includes('screenplay-symbol'));
  });

  test('dialogue label fails', () => {
    const p = makeProject({ 'chapters/ch001.md': CHAPTER.replace('* * *', '**Tô Niệm**: (mỉm cười) chào anh') });
    const r = validateFile('chapter', join(p, 'chapters', 'ch001.md'), p);
    assert.equal(r.ok, false);
    assert.ok(codes(r).includes('screenplay-symbol'));
  });

  test('word count out of range fails', () => {
    const p = makeProject({ 'chapters/ch001.md': CHAPTER.replace(CHAPTER_BODY, 'Quá ngắn.') });
    const r = validateFile('chapter', join(p, 'chapters', 'ch001.md'), p);
    assert.equal(r.ok, false);
    assert.ok(codes(r).includes('word-count'));
  });

  test('unknown character is a warning, not an error', () => {
    const p = makeProject({ 'chapters/ch001.md': CHAPTER.replace('"Lâm Dịch Thần"]', '"Lâm Dịch Thần", "Khách Lạ"]') });
    const r = validateFile('chapter', join(p, 'chapters', 'ch001.md'), p);
    assert.equal(r.ok, true, JSON.stringify(r));
    assert.ok(r.warnings.some((w) => w.code === 'unknown-character'));
  });
});

describe('recap', () => {
  test('pass fixture is ok', () => {
    const p = makeProject();
    const r = validateFile('recap', join(p, 'bible', 'recaps', 'ch001.json'), p);
    assert.equal(r.ok, true, JSON.stringify(r));
  });

  test('unknown thread reference fails', () => {
    const p = makeProject({
      'bible/recaps/ch001.json': JSON.stringify({ ...RECAP, threads: { opened: [], advanced: ['T99'], closed: [] } }),
    });
    const r = validateFile('recap', join(p, 'bible', 'recaps', 'ch001.json'), p);
    assert.equal(r.ok, false);
    assert.ok(codes(r).includes('thread-ref'));
  });
});

describe('bible', () => {
  test('threads and story bible pass', () => {
    const p = makeProject();
    assert.equal(validateFile('bible', join(p, 'bible', 'threads.json'), p).ok, true);
    assert.equal(validateFile('bible', join(p, 'bible', 'story-bible.json'), p).ok, true);
  });

  test('lastTouched before openedIn fails', () => {
    const bad = { threads: [{ ...THREADS.threads[0], openedIn: 2, lastTouched: 1 }] };
    const p = makeProject({ 'bible/threads.json': JSON.stringify(bad) });
    const r = validateFile('bible', join(p, 'bible', 'threads.json'), p);
    assert.equal(r.ok, false);
  });

  test('open thread untouched for 2+ arcs warns', () => {
    const state = { ...STATE, currentArc: 3, config: { ...STATE.config, totalChapters: 9 } };
    const arcMap = ARC_MAP.replace(/arcs: .*/, 'arcs: ' + JSON.stringify([
      { n: 1, title: 'A', from: 1, to: 3, villain: 'X', climax: 'x' },
      { n: 2, title: 'B', from: 4, to: 6, villain: 'Y', climax: 'y' },
      { n: 3, title: 'C', from: 7, to: 9, villain: 'Z', climax: 'z' },
    ]));
    const p = makeProject({ '.novel-state.json': JSON.stringify(state), 'arc-map.md': arcMap });
    const r = validateFile('bible', join(p, 'bible', 'threads.json'), p);
    assert.equal(r.ok, true, JSON.stringify(r));
    assert.ok(r.warnings.some((w) => w.code === 'thread-stale'));
  });
});

describe('integration: demo chapter as real prose', () => {
  test('demo/novel/ch001.md with front-matter passes chapter checks', () => {
    const demo = readFileSync(new URL('../demo/novel/ch001.md', import.meta.url), 'utf8')
      .replace(/^# .*\r?\n/, '');
    const state = { ...STATE, config: { ...STATE.config, chapterWords: [2500, 3200] } };
    const fm = `---
type: chapter
chapter: 1
arc: 1
title: "Ngày đầu bị ép xin lỗi"
pov: "Tô Niệm"
appears: ["Tô Niệm", "Lâm Dịch Thần"]
threads: ["T01"]
hook: "nguy cơ"
---

`;
    const p = makeProject({
      '.novel-state.json': JSON.stringify(state),
      'chapters/ch001.md': fm + demo,
    });
    const r = validateFile('chapter', join(p, 'chapters', 'ch001.md'), p);
    assert.equal(r.errors.length, 0, JSON.stringify(r.errors));
  });
});
