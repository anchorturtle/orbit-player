#!/usr/bin/env node
// README claims vs code, doc paths exist, and Jazzpot lyrics in player.js
// stay in sync with lyrics/jazzpot.json. Drift fails the process.
//
//   node scripts/verify-docs.mjs
//
// scripts/verify-pass.mjs runs this first, then the Playwright pass.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (rel) => fs.readFileSync(path.join(root, rel), 'utf8');
const exists = (rel) => fs.existsSync(path.join(root, rel));

let passed = 0;
let failed = 0;
function check(name, ok, detail = '') {
  if (ok) {
    passed++;
    console.log(`  PASS  ${name}`);
  } else {
    failed++;
    console.log(`  FAIL  ${name}${detail ? '  -> ' + detail : ''}`);
  }
}

function resolveRef(rel) {
  const candidates = [rel, rel.replace(/\/$/, '')];
  if (!rel.includes('/')) {
    candidates.push(`js/${rel}`, `scripts/${rel}`, `css/${rel}`, `lyrics/${rel}`, `functions/${rel}`);
  }
  return candidates.find(exists) || null;
}

const readme = read('README.md');
const videosReadme = exists('videos/README.md') ? read('videos/README.md') : '';
const player = read('js/player.js');
const pkg = JSON.parse(read('package.json'));

console.log('A. Paths named in the docs exist in the repo');
const FILE_EXT = /\.(js|mjs|cjs|json|ya?ml|md|html|css|py|txt|jsonc)$/i;
const docs = [
  ['README.md', readme],
  ['videos/README.md', videosReadme],
];
for (const [doc, text] of docs) {
  const refs = new Set();
  for (const m of text.matchAll(/`([^`\n]+)`/g)) {
    let r = m[1].trim().replace(/[),.;:]+$/, '');
    if (!r || /\s/.test(r) || /^https?:/.test(r) || /[<>*{}$]/.test(r) || r.startsWith('/')) continue;
    const isDir = r.endsWith('/');
    const isFile = FILE_EXT.test(r);
    if (!isDir && !isFile) continue;
    refs.add(r);
  }
  for (const r of [...refs].sort()) {
    const found = resolveRef(r);
    check(`${doc} names ${r}`, !!found, 'named in the doc, not in the repo');
  }
}

console.log('\nB. README claims vs code');
check('README does not name wrangler.jsonc', !/\bwrangler\.jsonc\b/.test(readme));
check('wrangler.json exists', exists('wrangler.json'));
check('README does not claim "no lingering timeouts"', !/no lingering timeouts/i.test(readme));
check('README does not claim a 950 ms lyric float', !/\b950\s*ms\b/.test(readme) && !/\(~950/.test(readme));

const resumeCode = player.match(/LYRICS_RESUME_MS\s*=\s*(\d+)/);
check('js/player.js defines LYRICS_RESUME_MS', !!resumeCode);
const claimedMs = (readme.match(/\b(\d+)\s*ms\b/) || [])[1];
if (readme.includes('LYRICS_RESUME_MS') || claimedMs) {
  check(
    `README lyrics resume (${claimedMs} ms) matches LYRICS_RESUME_MS`,
    !!resumeCode && claimedMs === resumeCode[1],
    `README ${claimedMs}, code ${resumeCode ? resumeCode[1] : 'missing'}`,
  );
}
check('player.js still uses the resume timer', /lyricsResumeTimer\s*=\s*setTimeout/.test(player));

const startScript = String((pkg.scripts && (pkg.scripts.start || pkg.scripts.dev)) || '');
const portMention = readme.match(/localhost:(\d+)/);
if (portMention) {
  check(
    `README port ${portMention[1]} matches npm start`,
    startScript.includes(portMention[1]),
    `package.json start is: ${startScript || '(missing)'}`,
  );
}

const jsFiles = fs.readdirSync(path.join(root, 'js')).filter((f) => f.endsWith('.js'));
const missingJs = jsFiles.filter((f) => !readme.includes(f));
check(
  `README names every file in js/ (${jsFiles.length})`,
  missingJs.length === 0,
  missingJs.length ? `undocumented: ${missingJs.join(', ')}` : '',
);

for (const route of ['functions/og/song', 'functions/audio', 'functions/video', 'functions']) {
  if (readme.includes('functions/')) {
    check(`${route}/ exists`, exists(route));
  }
}

console.log('\nC. Jazzpot lyrics in player.js == lyrics/jazzpot.json');
const json = JSON.parse(read('lyrics/jazzpot.json'));
const jazzpotBlock = player.match(/title:\s*['"]Jazzpot['"][\s\S]*?lyrics:\s*(\[[\s\S]*?\n\s*\])/);
let arr = null;
if (jazzpotBlock) {
  try {
    arr = JSON.parse(jazzpotBlock[1]);
  } catch (err) {
    check('player.js Jazzpot lyrics array is parseable JSON', false, String(err));
  }
} else {
  check('player.js has a Jazzpot lyrics array', false);
}
if (arr) {
  const same =
    arr.length === json.length &&
    arr.every((a, n) => Math.abs(Number(a.time) - Number(json[n].time)) < 0.01 && a.text === json[n].text);
  check(
    'player.js array matches lyrics/jazzpot.json',
    same,
    `${arr.length} lines in player.js, ${json.length} in the JSON`,
  );
}
if (/\b40\b/.test(readme) && /jazzpot/i.test(readme)) {
  check('README "40 lines" matches lyrics/jazzpot.json', json.length === 40, `JSON has ${json.length}`);
}

console.log(`\nverify-docs: ${passed} passed, ${failed} failed`);
if (failed) process.exit(1);
