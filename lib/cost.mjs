// cost.mjs — model-attributed token cost for a board run.
// So every run prints a measured cost line instead of us guessing after the fact.
// Prices are per MILLION tokens (standard rates). Update when pricing changes.

export const PRICES = {
  //            input $/M   output $/M
  opus:    { in: 5,  out: 25 },  // Opus 4.8
  sonnet:  { in: 3,  out: 15 },  // Sonnet 5 (intro rate $2/$10 through 2026-08-31)
  haiku:   { in: 1,  out: 5 },   // Haiku 4.5
  fable:   { in: 10, out: 50 },  // Fable 5
};

// Dollar cost for a single model call given input/output token counts.
export function cost(model, inTok, outTok) {
  const p = PRICES[model];
  if (!p) throw new Error(`cost: unknown model "${model}" (use ${Object.keys(PRICES).join(' / ')})`);
  return (inTok / 1e6) * p.in + (outTok / 1e6) * p.out;
}

// When telemetry only gives a combined total, split it by an assumed input share.
// Board/research agents run ~80% input (re-read skill files + transcript each turn).
export function costFromTotal(model, totalTok, inShare = 0.8) {
  return cost(model, Math.round(totalTok * inShare), Math.round(totalTok * (1 - inShare)));
}

const usd = (n) => `$${n.toFixed(4)}`;

// runs: [{ label, model, inTok, outTok }] OR [{ label, model, totalTok, inShare? }]
export function report(runs) {
  const rows = runs.map((r) => {
    const c = r.totalTok != null
      ? costFromTotal(r.model, r.totalTok, r.inShare ?? 0.8)
      : cost(r.model, r.inTok, r.outTok);
    const tok = r.totalTok ?? (r.inTok + r.outTok);
    return { label: r.label, model: r.model, tok, c };
  });
  const total = rows.reduce((s, r) => s + r.c, 0);
  const totalTok = rows.reduce((s, r) => s + r.tok, 0);
  const w = Math.max(12, ...rows.map((r) => r.label.length));
  const line = (l, m, t, c) => `${l.padEnd(w)}  ${m.padEnd(7)}  ${String(t).padStart(9)}  ${(typeof c === 'number' ? usd(c) : c).padStart(10)}`;
  const out = [
    line('WORK', 'MODEL', 'TOKENS', 'EST $'),
    '-'.repeat(w + 32),
    ...rows.map((r) => line(r.label, r.model, r.tok, r.c)),
    '-'.repeat(w + 32),
    line('TOTAL', '', totalTok, total),
  ];
  return out.join('\n');
}
