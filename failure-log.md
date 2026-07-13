# Failure Log — War Room Board

Read this first, every run. Append after every run. Format per entry:
**symptom → wrong instinct → correct move.** This is the only thing that narrows
the gap between runs; the skill does not get smarter on its own.

---

### 1. Mojibake in served SVG
**Symptom:** `—`, `★`, `≠`, `→`, curly quotes rendered as `â€"`, `â˜…`, etc. when
the board was served on localhost.
**Wrong instinct:** assumed the file being UTF-8 meant glyphs would render; pasted
`★ ✓ →` straight into SVG text.
**Correct move:** raw SVG served without `<meta charset>` decodes as Latin-1. Keep
all text ASCII (`asciiSafe`, strict in tooling); draw stars/checks/arrows as paths,
never as glyphs. Guardrail lives in `board_kit.asciiSafe`.

### 2. Hand-placed note landed inside a card (twice)
**Symptom:** on a kickoff board, a footnote rendered on top of a person card;
earlier boards had near-misses from eyeballed coordinates.
**Wrong instinct:** placed absolute x/y by eye and trusted it without checking.
**Correct move:** define region rectangles and call `assertLayout(regions,{width,height})`
BEFORE emitting — it throws on overlap or viewBox spill. Still verify-render after.

### 3. Genre overfit — forced the strategy schema onto a 1:1
**Symptom:** first instinct on a 1:1 feedback meeting was to reuse "THE BET /
strategic moments," which would have invented strategy that wasn't in the room.
**Wrong instinct:** treat one successful template as universal.
**Correct move:** detect the genre first and pick the matching lens; never force-fit.
A wrong genre is a trust failure, not a cosmetic one.

### 4. Tone + privacy mismatch
**Symptom:** nearly applied the same playful colored stickies and "share to channel"
framing to a private 1:1 feedback meeting.
**Wrong instinct:** one house aesthetic for all boards.
**Correct move:** tone and audience are part of the extraction. 1:1 = calm, bordered,
PRIVATE. Match aesthetic + privacy to genre.

### 5. The wizard risk (PARTIALLY RESOLVED 2026-07-12)
**Symptom:** across the first three boards, a human chose the genre and hand-composed
the layout; the "it works" evidence was all human-in-the-loop.
**Wrong instinct:** conclude the pipeline is proven because the outputs were good.
**Update:** ran the real test — 3 subagents classified genre + defined lenses + built
boards through board_kit with NO hand-holding. All 3 classified correctly, defined
sensible new lenses, passed assertLayout, came out ASCII-clean, and rendered as valid
vision boards. **Classification held.** Still open: layout consistency (entry 7) and
text-overflow (entry 8). So: the classifier is proven-enough; the *layout* isn't.

### 6. Generator import path breaks outside the skill dir
**Symptom:** a generator script in the scratchpad failed module resolution importing
board_kit (relative path resolved against /private/tmp, not the repo).
**Wrong instinct:** assume a relative `../lib/board_kit.mjs` works from anywhere.
**Correct move:** when the generator lives outside the skill dir, import via a
`file:///Users/.../skills/war-room-board/lib/board_kit.mjs` absolute URL, or run the
generator from within the skill dir.

### 7. Same genre, two runs, two different boards
**Symptom:** the two weekly-cadence meetings were classified identically but rendered
with different layouts and lens names ("This Week's Drive" vs "Weekly Ops Cadence").
**Wrong instinct:** assume a correctly-named genre yields a consistent board.
**Correct move:** the genre classifier is reliable; the layout is not until PINNED.
reference.md now pins a fixed central form + section order per lens. Follow the pinned
lens; don't re-invent the layout each run.

### 8. Text overflow is the guardrail's blind spot
**Symptom:** `assertLayout` only checks declared region rects, not rendered text width;
the handwriting font renders wider than character-count estimates, so long chips/lines
can overrun invisibly.
**Wrong instinct:** trust assertLayout to catch all placement problems.
**Correct move:** partial mitigations shipped in board_kit v2 — `wrapText` (width-aware
wrap), wider `chip` char factor, `badge`/`section` helpers. Real fix needs font metrics.
Until then, **verify-render in a browser is still mandatory** — it is the only check
that sees text overflow.

---

### 9. Cheaper-model board quality is unvalidated
**Symptom:** the routing policy defaults boards to Sonnet 5 (2x cheaper), but all
five exemplar boards were generated on Opus 4.8 — we have zero evidence Sonnet (or
Haiku) extracts the strategic/epistemic structure as well.
**Wrong instinct:** ship the cost saving as if it were free.
**Correct move:** the extraction step is the quality-critical 20%. Before defaulting
boards to Sonnet, run a Sonnet-vs-Opus A/B on one transcript and compare the boards
side by side. Classification and assembly are safe to downgrade now; extraction is not
until tested. Cost is measured per run via `lib/cost.mjs`.

## Enhancement backlog (not failures — deferred improvements)
- Diff-across-meetings (ADR "supersede" / status on each item) — the longitudinal
  differentiator vs. a plain summary. Needs a series of transcripts.
- Falsifier line on each strategic bet ("wrong if …") — from Roger Martin prior art.
- Inline a hand webfont as a data URI so boards look right off macOS.
- Promote `arrow()` connector routing (currently a fixed mid-point curve) to avoid
  crossing cards on dense boards.
