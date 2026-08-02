#!/usr/bin/env node
// Validates novel-pipeline artifacts against their structural contracts.
// Usage: node scripts/novel-validate.mjs <type> <file> [--project <dir>]
// Types: plan | characters | outline | chapter | recap | bible
// Exit codes: 0 = ok (warnings allowed), 1 = errors, 2 = usage/IO error.

import { existsSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';

export const HOOK_TYPES = ['nút thắt', 'cú lật', 'cảm xúc', 'thông tin', 'nguy cơ'];

// Reference hook-mix ranges (%) from hook-design.md; deviations are warnings only.
const HOOK_RATIO = {
  'cảm xúc': [30, 40],
  'nút thắt': [20, 30],
  'nguy cơ': [10, 20],
  'thông tin': [10, 20],
  'cú lật': [5, 15],
};

const PLAN_HEADINGS = [
  'Premise',
  'Danh sách nhân vật',
  'Bối cảnh',
  'Tuyến truyện',
  'Tổng quan arc',
  'Chiến lược điểm sướng',
  'Chiến lược hook & điểm trả phí',
  'Thiết kế cái kết',
];

const CHARACTER_HEADINGS = ['Hồ sơ nhân vật', 'Sơ đồ quan hệ', 'Phản diện bốn tầng', 'Tuyến tình cảm'];

const err = (code, message) => ({ level: 'error', code, message });
const warn = (code, message) => ({ level: 'warning', code, message });

const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

export function parseFrontMatter(raw) {
  const text = raw.replace(/\r\n/g, '\n');
  const issues = [];
  if (!text.startsWith('---\n')) {
    return { data: null, body: text, issues: [err('fm-missing', 'Thiếu YAML front-matter mở đầu bằng ---')] };
  }
  const end = text.indexOf('\n---', 4);
  if (end === -1) {
    return { data: null, body: text, issues: [err('fm-unclosed', 'Front-matter không có dòng --- đóng')] };
  }
  const data = {};
  for (const line of text.slice(4, end).split('\n')) {
    if (!line.trim() || line.trim().startsWith('#')) continue;
    const m = line.match(/^([A-Za-z_][\w-]*):\s*(.*)$/);
    if (!m) {
      issues.push(err('fm-line', `Dòng front-matter không hợp lệ: "${line}" (chỉ hỗ trợ key: <giá trị JSON> phẳng)`));
      continue;
    }
    const rawVal = m[2].trim();
    try {
      data[m[1]] = JSON.parse(rawVal);
    } catch {
      data[m[1]] = rawVal;
    }
  }
  const body = text.slice(end + 4).replace(/^\n/, '');
  return { data, body, issues };
}

const hasHeading = (body, text) => new RegExp(`^##\\s+${escapeRe(text)}\\s*$`, 'm').test(body);

export function countWords(body) {
  const prose = body
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/^\*\s\*\s\*\s*$/gm, ' ');
  const tokens = prose.trim().split(/\s+/).filter(Boolean);
  return tokens.length;
}

function requireInt(fm, key, issues) {
  if (!Number.isInteger(fm[key])) issues.push(err('fm-field', `Front-matter thiếu hoặc sai kiểu: ${key} (cần số nguyên)`));
}

function requireStr(fm, key, issues) {
  if (typeof fm[key] !== 'string' || !fm[key].trim() || fm[key].startsWith('<')) {
    issues.push(err('fm-field', `Front-matter thiếu hoặc còn placeholder: ${key}`));
  }
}

function requireStrArray(fm, key, issues, { allowEmpty = false } = {}) {
  const v = fm[key];
  if (!Array.isArray(v) || v.some((x) => typeof x !== 'string') || (!allowEmpty && v.length === 0)) {
    issues.push(err('fm-field', `Front-matter thiếu hoặc sai kiểu: ${key} (cần mảng chuỗi${allowEmpty ? '' : ' khác rỗng'})`));
    return false;
  }
  return true;
}

// ---------- per-type validators ----------

export function validatePlan({ fm, body, arcs, state }) {
  const issues = [];
  if (fm.type !== 'novel-plan') issues.push(err('fm-type', `type phải là "novel-plan", đang là "${fm.type}"`));
  requireStr(fm, 'title', issues);
  requireStrArray(fm, 'characters', issues);
  for (const h of PLAN_HEADINGS) {
    if (!hasHeading(body, h)) issues.push(err('section-missing', `Thiếu khối bắt buộc: ## ${h}`));
  }
  if (!arcs) {
    issues.push(err('arc-map-missing', 'Không đọc được arc-map.md trong dự án (front-matter `arcs`)'));
    return issues;
  }
  if (!state) {
    issues.push(err('state-missing', 'Không đọc được .novel-state.json để đối chiếu arc map'));
    return issues;
  }
  const { totalChapters, arcChapters } = state.config;
  const sorted = [...arcs].sort((a, b) => a.n - b.n);
  sorted.forEach((arc, i) => {
    if (arc.n !== i + 1) issues.push(err('arc-seq', `Số arc không liên tục tại arc ${arc.n} (kỳ vọng ${i + 1})`));
    const size = arc.to - arc.from + 1;
    if (size < arcChapters[0] || size > arcChapters[1]) {
      issues.push(err('arc-size', `Arc ${arc.n} có ${size} chương, ngoài khoảng ${arcChapters[0]}–${arcChapters[1]}`));
    }
    const expectedFrom = i === 0 ? 1 : sorted[i - 1].to + 1;
    if (arc.from !== expectedFrom) issues.push(err('arc-gap', `Arc ${arc.n} bắt đầu ở chương ${arc.from}, kỳ vọng ${expectedFrom} (phủ kín, không chồng lấn)`));
  });
  const last = sorted[sorted.length - 1];
  if (!last || last.to !== totalChapters) {
    issues.push(err('arc-total', `Arc map kết thúc ở chương ${last ? last.to : 0}, config totalChapters = ${totalChapters}`));
  }
  return issues;
}

export function validateCharacters({ fm, body, planFm }) {
  const issues = [];
  if (fm.type !== 'characters') issues.push(err('fm-type', `type phải là "characters", đang là "${fm.type}"`));
  const okList = requireStrArray(fm, 'characters', issues);
  for (const h of CHARACTER_HEADINGS) {
    if (!hasHeading(body, h)) issues.push(err('section-missing', `Thiếu khối bắt buộc: ## ${h}`));
  }
  const layers = new Set([...body.matchAll(/^###\s+Tầng\s+([1-4])\b/gm)].map((m) => m[1]));
  for (const n of ['1', '2', '3', '4']) {
    if (!layers.has(n)) issues.push(err('villain-layer', `Thiếu phản diện Tầng ${n} (### Tầng ${n} — ...)`));
  }
  if (okList) {
    for (const name of fm.characters) {
      if (!new RegExp(`^###\\s+${escapeRe(name)}\\s*$`, 'm').test(body)) {
        issues.push(err('profile-missing', `Nhân vật "${name}" không có hồ sơ (### ${name})`));
      }
    }
  }
  if (planFm && Array.isArray(planFm.characters) && okList) {
    for (const name of planFm.characters) {
      if (!fm.characters.includes(name)) issues.push(err('plan-mismatch', `Nhân vật "${name}" có trong novel-plan nhưng thiếu hồ sơ`));
    }
  }
  return issues;
}

export function validateOutline({ fm, body, arcs, threads }) {
  const issues = [];
  if (fm.type !== 'outline') issues.push(err('fm-type', `type phải là "outline", đang là "${fm.type}"`));
  requireInt(fm, 'arc', issues);
  requireInt(fm, 'from', issues);
  requireInt(fm, 'to', issues);
  if (issues.some((i) => i.level === 'error')) return issues;

  if (arcs) {
    const arc = arcs.find((a) => a.n === fm.arc);
    if (!arc) issues.push(err('arc-unknown', `Arc ${fm.arc} không có trong arc-map`));
    else if (arc.from !== fm.from || arc.to !== fm.to) {
      issues.push(err('arc-range', `Khoảng chương ${fm.from}–${fm.to} lệch arc-map (${arc.from}–${arc.to})`));
    }
  }

  const headingRe = /^##\s+Chương\s+(\d{1,3})\s*—.+$/gm;
  const found = [...body.matchAll(headingRe)].map((m) => Number(m[1]));
  for (let ch = fm.from; ch <= fm.to; ch++) {
    if (!found.includes(ch)) issues.push(err('chapter-missing', `Thiếu mục đề cương cho chương ${ch}`));
  }
  for (const ch of found) {
    if (ch < fm.from || ch > fm.to) issues.push(err('chapter-extra', `Chương ${ch} nằm ngoài khoảng arc ${fm.from}–${fm.to}`));
  }

  const sections = body.split(/^##\s+Chương\s+/m).slice(1);
  const hookCounts = Object.fromEntries(HOOK_TYPES.map((h) => [h, 0]));
  const knownIds = new Set((threads?.threads ?? []).map((t) => t.id));
  for (const section of sections) {
    const num = section.match(/^(\d{1,3})/)?.[1] ?? '?';
    const need = (re, label) => {
      if (!re.test(section)) issues.push(err('beat-field', `Chương ${num}: thiếu ${label}`));
    };
    need(/\*\*POV:\*\*\s*\S/, '**POV:**');
    need(/\*\*Mục tiêu cảm xúc:\*\*\s*\S/, '**Mục tiêu cảm xúc:**');
    if (!/\*\*Beat:\*\*/.test(section) || (section.match(/^-\s+\S/gm) ?? []).length < 2) {
      issues.push(err('beat-field', `Chương ${num}: **Beat:** cần tối thiểu 2 gạch đầu dòng`));
    }
    const hook = section.match(/\*\*Hook cuối chương:\*\*\s*(.+)$/m);
    if (!hook) issues.push(err('beat-field', `Chương ${num}: thiếu **Hook cuối chương:**`));
    else {
      const type = HOOK_TYPES.find((t) => hook[1].trim().toLowerCase().startsWith(t));
      if (!type) issues.push(err('hook-type', `Chương ${num}: hook "${hook[1].trim()}" phải mở đầu bằng một trong: ${HOOK_TYPES.join(' | ')}`));
      else hookCounts[type]++;
    }
    const thread = section.match(/\*\*Thread:\*\*\s*(\[.*\])/);
    if (!thread) issues.push(err('beat-field', `Chương ${num}: thiếu **Thread:** (mảng JSON)`));
    else {
      try {
        const ids = JSON.parse(thread[1]);
        for (const id of ids) {
          if (!/^T\d{2,}$/.test(id)) issues.push(warn('thread-id', `Chương ${num}: id thread "${id}" không theo dạng Tnn`));
          else if (threads && !knownIds.has(id)) issues.push(warn('thread-new', `Chương ${num}: thread ${id} chưa có trong bible — sẽ được mở tại chương này`));
        }
      } catch {
        issues.push(err('beat-field', `Chương ${num}: **Thread:** không phải mảng JSON hợp lệ`));
      }
    }
  }

  const total = sections.length || 1;
  for (const [type, [lo, hi]] of Object.entries(HOOK_RATIO)) {
    const pct = (hookCounts[type] / total) * 100;
    if (pct < lo || pct > hi) {
      issues.push(warn('hook-ratio', `Tỷ lệ hook "${type}" = ${pct.toFixed(0)}% (tham khảo ${lo}–${hi}%)`));
    }
  }
  return issues;
}

export function validateChapter({ fm, body, state, bible, arcs, threads }) {
  const issues = [];
  if (fm.type !== 'chapter') issues.push(err('fm-type', `type phải là "chapter", đang là "${fm.type}"`));
  requireInt(fm, 'chapter', issues);
  requireInt(fm, 'arc', issues);
  requireStr(fm, 'title', issues);
  requireStr(fm, 'pov', issues);
  requireStrArray(fm, 'appears', issues);
  requireStrArray(fm, 'threads', issues, { allowEmpty: true });
  if (typeof fm.hook !== 'string' || !HOOK_TYPES.includes(fm.hook)) {
    issues.push(err('hook-type', `hook phải là một trong: ${HOOK_TYPES.join(' | ')}`));
  }

  if (state) {
    const [lo, hi] = state.config.chapterWords;
    const words = countWords(body);
    if (words < lo || words > hi) issues.push(err('word-count', `Chương dài ${words} chữ, ngoài khoảng ${lo}–${hi}`));
  } else {
    issues.push(err('state-missing', 'Không đọc được .novel-state.json để lấy khoảng word count'));
  }

  if (/[△♪]/.test(body)) issues.push(err('screenplay-symbol', 'Thân chương còn ký hiệu kịch bản (△ hoặc ♪)'));
  if (/^##\s+/m.test(body)) issues.push(err('screenplay-symbol', 'Thân chương còn tiêu đề cảnh (## ...) — chuyển cảnh dùng * * *'));
  if (/^\*\*[^*\n]+\*\*\s*[:：]/m.test(body)) issues.push(err('screenplay-symbol', 'Thân chương còn nhãn thoại kiểu kịch bản (**Tên**: ...)'));
  if (/<!--/.test(body)) issues.push(warn('template-comment', 'Thân chương còn sót comment của template'));

  if (Array.isArray(fm.appears)) {
    if (typeof fm.pov === 'string' && !fm.appears.includes(fm.pov)) {
      issues.push(warn('pov-appears', `POV "${fm.pov}" không nằm trong appears`));
    }
    const registry = new Set(Object.keys(bible?.characters ?? {}));
    if (bible) {
      for (const name of fm.appears) {
        if (!registry.has(name)) issues.push(warn('unknown-character', `"${name}" chưa có trong story bible — nhân vật mới?`));
      }
    }
  }
  if (Array.isArray(fm.threads) && threads) {
    const known = new Set(threads.threads.map((t) => t.id));
    for (const id of fm.threads) {
      if (!known.has(id)) issues.push(warn('thread-new', `Thread ${id} chưa có trong bible — sẽ được mở tại chương này`));
    }
  }
  if (arcs && Number.isInteger(fm.arc) && Number.isInteger(fm.chapter)) {
    const arc = arcs.find((a) => a.n === fm.arc);
    if (!arc) issues.push(err('arc-unknown', `Arc ${fm.arc} không có trong arc-map`));
    else if (fm.chapter < arc.from || fm.chapter > arc.to) {
      issues.push(err('arc-range', `Chương ${fm.chapter} nằm ngoài arc ${fm.arc} (${arc.from}–${arc.to})`));
    }
  }
  return issues;
}

export function validateRecap({ json, threads }) {
  const issues = [];
  if (!Number.isInteger(json.chapter)) issues.push(err('field', 'chapter phải là số nguyên'));
  if (!Array.isArray(json.events) || json.events.length === 0) issues.push(err('field', 'events phải là mảng khác rỗng'));
  if (typeof json.stateChanges !== 'object' || json.stateChanges === null) issues.push(err('field', 'stateChanges phải là object'));
  if (!Array.isArray(json.newCharacters)) issues.push(err('field', 'newCharacters phải là mảng'));
  const t = json.threads;
  if (typeof t !== 'object' || t === null || !['opened', 'advanced', 'closed'].every((k) => Array.isArray(t[k]))) {
    issues.push(err('field', 'threads phải có opened/advanced/closed là mảng'));
    return issues;
  }
  if (threads) {
    const known = new Set(threads.threads.map((x) => x.id));
    for (const k of ['opened', 'advanced', 'closed']) {
      for (const id of t[k]) {
        if (!known.has(id)) issues.push(err('thread-ref', `Recap tham chiếu thread ${id} (${k}) không tồn tại trong threads.json — Continuity phải ghi threads trước recap`));
      }
    }
  }
  return issues;
}

export function validateBible({ file, json, state, arcs }) {
  const issues = [];
  const arcOf = (ch) => arcs?.find((a) => ch >= a.from && ch <= a.to)?.n ?? null;

  if (file.endsWith('threads.json')) {
    if (!Array.isArray(json.threads)) return [err('field', 'threads phải là mảng')];
    const seen = new Set();
    for (const t of json.threads) {
      if (typeof t.id !== 'string' || !/^T\d{2,}$/.test(t.id)) issues.push(err('thread-id', `id thread không hợp lệ: ${JSON.stringify(t.id)}`));
      else if (seen.has(t.id)) issues.push(err('thread-dup', `id thread trùng: ${t.id}`));
      else seen.add(t.id);
      if (typeof t.desc !== 'string' || !t.desc.trim()) issues.push(err('field', `Thread ${t.id}: thiếu desc`));
      if (!['open', 'closed'].includes(t.status)) issues.push(err('field', `Thread ${t.id}: status phải là open|closed`));
      if (!Number.isInteger(t.openedIn) || !Number.isInteger(t.lastTouched) || t.lastTouched < t.openedIn) {
        issues.push(err('field', `Thread ${t.id}: openedIn/lastTouched không hợp lệ`));
      }
      const touchedArc = arcOf(t.lastTouched);
      if (t.status === 'open' && state && touchedArc !== null && state.currentArc - touchedArc >= 2) {
        issues.push(warn('thread-stale', `Thread ${t.id} mở từ arc ${touchedArc}, không được đụng tới đã ${state.currentArc - touchedArc} arc`));
      }
    }
    return issues;
  }

  if (typeof json.characters !== 'object' || json.characters === null || Object.keys(json.characters).length === 0) {
    issues.push(err('field', 'characters phải là object khác rỗng'));
  } else {
    for (const [name, c] of Object.entries(json.characters)) {
      for (const key of ['role', 'status']) {
        if (typeof c[key] !== 'string' || !c[key].trim()) issues.push(err('field', `Nhân vật "${name}": thiếu ${key}`));
      }
      if (!Number.isInteger(c.lastSeen)) issues.push(err('field', `Nhân vật "${name}": lastSeen phải là số nguyên`));
    }
  }
  if (!Array.isArray(json.world)) issues.push(err('field', 'world phải là mảng'));
  if (!Array.isArray(json.timeline) || json.timeline.some((e) => !Number.isInteger(e.chapter))) {
    issues.push(err('field', 'timeline phải là mảng các mục có chapter số nguyên'));
  }
  return issues;
}

// ---------- project loading & orchestration ----------

export function findProject(filePath) {
  let dir = resolve(dirname(filePath));
  for (;;) {
    if (existsSync(join(dir, '.novel-state.json'))) return dir;
    const parent = dirname(dir);
    if (parent === dir) return null;
    dir = parent;
  }
}

function loadJson(path) {
  if (!existsSync(path)) return null;
  return JSON.parse(readFileSync(path, 'utf8'));
}

function loadFrontMatter(path) {
  if (!existsSync(path)) return null;
  return parseFrontMatter(readFileSync(path, 'utf8')).data;
}

export function validateFile(type, filePath, projectDir) {
  const project = projectDir ?? findProject(filePath);
  const ctx = {
    state: project ? loadJson(join(project, '.novel-state.json')) : null,
    arcs: project ? loadFrontMatter(join(project, 'arc-map.md'))?.arcs ?? null : null,
    bible: project ? loadJson(join(project, 'bible', 'story-bible.json')) : null,
    threads: project ? loadJson(join(project, 'bible', 'threads.json')) : null,
    planFm: project ? loadFrontMatter(join(project, 'novel-plan.md')) : null,
  };

  let issues;
  if (type === 'recap' || type === 'bible') {
    let json;
    try {
      json = JSON.parse(readFileSync(filePath, 'utf8'));
    } catch (e) {
      issues = [err('json-parse', `Không parse được JSON: ${e.message}`)];
    }
    if (json) {
      issues = type === 'recap'
        ? validateRecap({ json, threads: ctx.threads })
        : validateBible({ file: filePath.replace(/\\/g, '/'), json, state: ctx.state, arcs: ctx.arcs });
    }
  } else {
    const { data: fm, body, issues: fmIssues } = parseFrontMatter(readFileSync(filePath, 'utf8'));
    if (!fm) {
      issues = fmIssues;
    } else {
      const input = { fm, body, ...ctx };
      issues = {
        plan: () => validatePlan(input),
        characters: () => validateCharacters(input),
        outline: () => validateOutline(input),
        chapter: () => validateChapter(input),
      }[type]();
      issues.unshift(...fmIssues);
    }
  }

  const errors = issues.filter((i) => i.level === 'error').map(({ code, message }) => ({ code, message }));
  const warnings = issues.filter((i) => i.level === 'warning').map(({ code, message }) => ({ code, message }));
  return { type, file: filePath, project, ok: errors.length === 0, errors, warnings };
}

const TYPES = ['plan', 'characters', 'outline', 'chapter', 'recap', 'bible'];

function main() {
  const args = process.argv.slice(2);
  const projIdx = args.indexOf('--project');
  const projectDir = projIdx !== -1 ? resolve(args.splice(projIdx, 2)[1]) : null;
  const [type, file] = args;
  if (!TYPES.includes(type) || !file) {
    console.error(`Usage: node scripts/novel-validate.mjs <${TYPES.join('|')}> <file> [--project <dir>]`);
    process.exit(2);
  }
  if (!existsSync(file)) {
    console.error(`File không tồn tại: ${file}`);
    process.exit(2);
  }
  const result = validateFile(type, file, projectDir);
  console.log(JSON.stringify(result, null, 2));
  process.exit(result.ok ? 0 : 1);
}

if (process.argv[1] && import.meta.url === new URL(`file:///${resolve(process.argv[1]).replace(/\\/g, '/')}`).href) {
  main();
}
