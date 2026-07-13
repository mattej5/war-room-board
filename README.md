# war-room

Turn a meeting transcript into a one-screen, hand-drawn **whiteboard brief** — the
version of the meeting that everyone in the room already agreed on. Not a prettier
summary (tools like Granola already summarize); the point is to lift the *one thing*
the reader reopens the doc for — the bet, the assignment, the commitment — and make
it the visual, with everything else condensed.

This is the reusable engine, extracted from a private project. Bring your own
transcripts; the maintainer's dogfood corpus is not included.

## How it works

```
transcript ─▶ detect GENRE ─▶ pick LENS ─▶ build with board_kit ─▶ verify-render ─▶ deliver
```

1. **Detect the genre.** A meeting is one of a small, finite set of archetypes —
   strategy, 1:1 feedback, project kickoff, weekly cadence, client build. Don't
   force-fit; the wrong genre is a trust failure, not a cosmetic one.
2. **Pick the lens.** Each genre has a *different central information design*, not
   just different section labels — a strategy board radiates from one bet; a 1:1 is
   two-column commitments; a kickoff is an assignment matrix + timeline. Lenses are
   pinned in [`reference.md`](reference.md) so the same genre yields a consistent board.
3. **Build with `board_kit`.** Never hand-author SVG. The kit ([`lib/board_kit.mjs`](lib/board_kit.mjs))
   emits every recurring element (rough boxes, sticky notes, star tags, matrix
   cards, chips, timeline nodes, drawn icons) and enforces two guardrails learned
   the hard way:
   - **`asciiSafe`** — SVG served without a charset mojibakes multibyte glyphs, so
     all text is kept ASCII and stars/checks/arrows are drawn as paths.
   - **`assertLayout`** — pass your region rectangles and it throws on overlap or
     viewBox spill *before* anything renders.
4. **Verify-render.** Look at the pixels in a real browser. `assertLayout` can't see
   rendered text width, so this catches overflow the guardrails can't.

## Files

| File | What |
|---|---|
| [`SKILL.md`](SKILL.md) | The procedure, hard rules, and model-routing policy |
| [`reference.md`](reference.md) | Design system, the five pinned lenses, strategy-doc principles from prior art |
| [`failure-log.md`](failure-log.md) | The learning loop — every real miss, as symptom → wrong instinct → correct move |
| [`test-corpus.md`](test-corpus.md) | Public meeting sources to test genre-detection against |
| [`lib/board_kit.mjs`](lib/board_kit.mjs) | The rendering library (dependency-free ESM) |
| [`lib/cost.mjs`](lib/cost.mjs) | Model-attributed token-cost reporting |
| [`lib/selftest.mjs`](lib/selftest.mjs) | Tests the guardrails + assembler |
| [`examples/example.gen.mjs`](examples/example.gen.mjs) | Renders `example.html` from fabricated data |

## Run

```bash
node lib/selftest.mjs          # verify the kit + guardrails (no deps)
node examples/example.gen.mjs  # render examples/example.html, then open it
```

No dependencies — plain Node ESM. Boards are self-contained HTML; the handwriting
font stack renders natively on macOS and degrades to a cursive fallback elsewhere.

## Cost model

Cost is entirely LLM tokens (rendering + hosting are free). ~80–90k tokens per board
end to end. The judgment (extraction) is the ~20% worth a strong model; classification
and assembly are mechanical and route to cheaper ones — see the model-routing policy
in [`SKILL.md`](SKILL.md). [`lib/cost.mjs`](lib/cost.mjs) prints a per-run cost line.

## License

No license yet — all rights reserved for now.
