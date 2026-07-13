// selftest.mjs — run: `node lib/selftest.mjs`
// Verifies the guardrails actually fire and the assembler emits ASCII-clean,
// tag-balanced SVG. Exits non-zero on any failure.
import {
  PALETTE, asciiSafe, assertLayout, page, roughBox, heading, textBlock,
  star, matrixCard, timelineNode, flag, chip, iconCheck,
  badge, section, commitmentCard, wrapText, connector,
} from './board_kit.mjs';
import { cost, costFromTotal, report } from './cost.mjs';
import { writeFileSync } from 'node:fs';

let failures = 0;
const ok = (name) => console.log(`  ok  ${name}`);
const bad = (name, e) => { failures++; console.log(`FAIL  ${name}: ${e}`); };
function expectThrow(name, fn) { try { fn(); bad(name, 'did not throw'); } catch { ok(name); } }
function expect(name, cond) { cond ? ok(name) : bad(name, 'assertion false'); }

// 1. asciiSafe maps the glyphs that caused the mojibake incident.
expect('asciiSafe maps em dash', asciiSafe('a — b') === 'a - b');
expect('asciiSafe maps arrow + star + neq',
  asciiSafe('→ ★x≠y').replace(/\s+/g, ' ').includes('->'));
expectThrow('asciiSafe strict throws on emoji', () => asciiSafe('hi \u{1F600}', { strict: true }));

// 2. assertLayout catches overlap and spill, passes a clean grid.
expectThrow('assertLayout catches overlap', () =>
  assertLayout([
    { name: 'a', x: 0, y: 0, w: 100, h: 100 },
    { name: 'b', x: 50, y: 50, w: 100, h: 100 },
  ], { width: 300, height: 300 }));
expectThrow('assertLayout catches spill', () =>
  assertLayout([{ name: 'a', x: 250, y: 0, w: 100, h: 100 }], { width: 300, height: 300 }));
expect('assertLayout passes a clean 2-col grid', assertLayout([
  { name: 'l', x: 0, y: 0, w: 140, h: 100 },
  { name: 'r', x: 160, y: 0, w: 140, h: 100 },
], { width: 300, height: 300 }));

// 2b. v2 primitives.
expect('wrapText splits a long line into >1', wrapText('the quick brown fox jumps over the lazy dog again and again', { width: 120, size: 16 }).length > 1);
expect('wrapText respects max chars', wrapText('aaaa bbbb cccc dddd eeee', { width: 90, size: 16 }).every((l) => l.length <= 14));
expect('badge returns a pill string', /rect|text/.test(badge({ x: 0, y: 0, text: 'LIVE', tone: 'good' })));
const sec = section({ x: 40, y: 40, w: 400, h: 200, label: 'SHIP THIS WEEK', accent: PALETTE.teal });
expect('section returns svg + inner body region', typeof sec.svg === 'string' && sec.body.x > 40 && sec.body.y > 40);
expect('section body stays inside the section', sec.body.x + sec.body.w <= 40 + 400 && sec.body.y + sec.body.h <= 40 + 200);
expect('commitmentCard non-empty', commitmentCard({ x: 0, y: 0, w: 300, h: 130, owner: 'Sam', due: 'TODAY', dueTone: 'good', title: 'Ship the guide', note: ['ships today'], accent: PALETTE.green }).length > 200);
expect('connector straight is ASCII-clean', !/[^\x00-\x7F]/.test(connector({ x1: 0, y1: 0, x2: 100, y2: 0, style: 'straight' })));

// 2c. cost meter.
expect('cost computes opus board', Math.abs(cost('opus', 63780, 15945) - 0.717488) < 1e-4);
expect('costFromTotal matches explicit split', Math.abs(costFromTotal('opus', 79725) - cost('opus', 63780, 15945)) < 1e-6);
expect('sonnet is cheaper than opus per token', cost('sonnet', 1e6, 1e6) < cost('opus', 1e6, 1e6));
expect('haiku is cheapest per token', cost('haiku', 1e6, 1e6) < cost('sonnet', 1e6, 1e6));
expectThrow('cost throws on unknown model', () => cost('gpt', 1, 1));
expect('report renders a TOTAL row', report([{ label: 'x', model: 'sonnet', totalTok: 90000 }]).includes('TOTAL'));

// 3. Assemble a small board through the primitives and validate output.
const body = [
  roughBox({ x: 44, y: 40, w: 600, h: 100, stroke: PALETTE.blue }),
  star({ cx: 66, cy: 70, scale: 0.9, fill: PALETTE.blue }),
  heading({ x: 84, y: 74, s: 'THE BET', color: PALETTE.blue, ruleTo: 300 }),
  textBlock({ x: 62, y: 110, lines: ['A one-line claim the board is built around.'] }),
  matrixCard({ x: 44, y: 170, w: 380, h: 160, name: 'Sam', chip: 'stack',
    title: 'Sample Agent', accent: PALETTE.green, highlight: true, marked: true,
    blurb: ['One-line what it does.', 'A second detail line.'] }),
  iconCheck({ x: 470, y: 190, color: PALETTE.teal }),
  chip({ x: 470, y: 220, text: 'Some SDK', accent: PALETTE.teal, fill: PALETTE.tealWash }),
  timelineNode({ cx: 520, cy: 300, num: 1, label: 'Scope', sub: 'Sam', color: PALETTE.blue }),
  flag({ cx: 640, cy: 300, label: 'JUL 27', sub: 'demo day' }),
].join('\n');
const html = page({ title: 'Self-test board', viewBox: '0 0 900 360', body });

expect('page output non-trivial', html.length > 800);
expect('page has one <svg', (html.match(/<svg/g) || []).length === 1);
expect('page is ASCII-clean', !/[^\x00-\x7F]/.test(html));
// Only paired containers need matching open/close; rect/path/circle/fe* self-close.
const paired = ['g', 'text', 'svg', 'style', 'div', 'filter', 'pattern'];
const unbalanced = paired.filter((t) => {
  const opens = (html.match(new RegExp(`<${t}[\\s>]`, 'g')) || []).length;
  const closes = (html.match(new RegExp(`</${t}>`, 'g')) || []).length;
  return opens !== closes;
});
expect(`paired tags balanced (${paired.join(',')})`, unbalanced.length === 0);

writeFileSync(new URL('./selftest-out.html', import.meta.url), html);
console.log(failures ? `\n${failures} FAILED` : '\nALL PASS -> lib/selftest-out.html');
process.exit(failures ? 1 : 0);
