---
name: war-room-board
description: >
  Turn a meeting transcript or notes (Granola, Otter, plain text) into a
  one-screen hand-drawn "whiteboard" brief that foregrounds what the reader
  reopens the doc for. Detects the meeting genre first, then applies the
  matching lens (strategy / 1:1 feedback / project kickoff / ...). Use whenever
  the user shares a meeting transcript, Granola link, or notes and wants a
  strategy board, whiteboard, visual summary, or "war room" doc. Self-improving:
  reads and appends to failure-log.md on every run.
---

# War Room Board

Input: a meeting transcript or notes. Output: a self-contained HTML "whiteboard"
brief, verified in a real browser, delivered as a hosted artifact (private by
default).

The value is NOT prettier notes — a tool like Granola already summarizes. The
value is **lifting the one thing the reader reopens the doc for** (the bets, the
assignment, the commitment) and making it the visual, with everything else
condensed. If the output is just a reskinned summary, it has failed.

## First action, every run

1. **Read `failure-log.md`.** It is the learning loop; past misses are how this
   skill gets less wrong. Then answer the five-question self-test in one line each:
   (1) What is actually being asked? (2) What would make the board wrong?
   (3) What am I assuming about this meeting I haven't verified? (4) Cheapest way
   to check the load-bearing extraction? (5) If I mislabel something, how does it
   surface to the reader?

## Procedure

1. **Ingest.** Get the transcript text. Granola share links 403 on raw fetch —
   load them in the browser pane (`preview_start {url}` then `get_page_text`).
2. **Detect the genre** (see `reference.md` § Genre detection). Do NOT default to
   the strategy lens. Name the genre explicitly before extracting.
3. **Extract through that genre's lens** (`reference.md` § Lens library). Each
   lens defines: the central visual form, the sections, the tone, and the
   audience/privacy. Separate *decisions* (settled) from *bets* (positioning
   calls) from *open questions* (unresolved) from *owners* — do not blur them.
4. **Build with `lib/board_kit.mjs` — never hand-author SVG.** Write a small
   generator script that:
   - defines the region rectangles and calls `assertLayout(regions, {width,height})`
     BEFORE emitting anything (this is the overlap guardrail);
   - emits each region via kit primitives (`roughBox`, `sticky`, `star`,
     `matrixCard`, `heading`, `textBlock`, `chip`, `timelineNode`, `flag`, `arrow`);
   - wraps with `page({title, viewBox, body})`;
   - the kit runs `asciiSafe` on all text automatically — but keep source text
     ASCII anyway and never paste multibyte glyphs (stars/checks are drawn paths).
5. **Verify-render before delivering.** Serve the file on localhost, open it in
   the browser pane, screenshot it. Fix overlaps, clipping, wrong colors. A board
   is not done until you have looked at the pixels.
6. **Deliver.** Publish as an Artifact (hosted, private URL) and `SendUserFile`
   with `display: render`. Respect the lens's privacy: a 1:1 is private — do not
   suggest sharing it; mark it PRIVATE on the board.
7. **Log.** Append any new miss to `failure-log.md` in the format there. If the
   meeting was a genre not yet in `reference.md`, add the new lens.
8. **Report cost.** Print a model-attributed cost line via `lib/cost.mjs`
   (`report([{label, model, totalTok}])`) so spend is measured, not guessed.

## Model routing (spend the model where the judgment is)

~80% of the value is in the extraction/judgment; genre classification and board
assembly are mechanical. Route to match — don't pay Opus rates for `board_kit` calls:

- **Default — Sonnet 5 runs the whole board** (classify → extract → build). ~2x
  cheaper than Opus. NOTE: board quality on Sonnet is **UNVALIDATED** — every
  exemplar ran on Opus, and the extraction step is the quality risk. Run a
  Sonnet-vs-Opus A/B on one transcript before trusting it blindly (failure-log).
- **Escalate the *extraction* to Opus 4.8** for the 20% that carries the value:
  strategy genre with contested/high-stakes bets, low genre-classification
  confidence, or a meeting the user flags as important.
- **Haiku 4.5** for the purely mechanical: genre-only classification, or
  regenerating an existing board's layout from an already-extracted structure.
- Regardless of tier, `assertLayout` + verify-render + `asciiSafe` still run —
  those are model-independent guardrails.

## Hard rules (each earned from a real miss — see failure-log)

- **ASCII only.** Non-ASCII glyphs mojibake when SVG is served without a charset.
  Use `asciiSafe`; draw stars/checks/arrows as paths, never as `★ ✓ →`.
- **Use the kit, not hand-placed coordinates.** Two overlap bugs shipped by hand.
  `assertLayout` exists so that can't happen silently again.
- **Never force a genre.** Applying "strategic moment" framing to a 1:1 fabricates
  strategy that wasn't in the room. Wrong genre = broken trust, not a cosmetic miss.
- **Tone and audience are part of the extraction.** Match aesthetic and privacy to
  the genre, not to a house style.
- **You are still the classifier.** Auto-genre-detection reliability is UNPROVEN.
  State the genre you picked and why, so a wrong call is visible and correctable.

## Self-improvement protocol (the "recursive" part)

This skill is meant to get better over ~a week of real use:
- Every run: read the failure log first, append to it after.
- When a recurring hand-drawn element shows up a 2nd time, promote it to a
  `board_kit` primitive and re-run `node lib/selftest.mjs`.
- When a 4th distinct genre appears, add a lens to `reference.md` (and note
  whether the lens library is converging or fragmenting — that's the open
  product question).
- Keep `test-corpus.md` current so regressions are catchable on real inputs.
