# War Room Board — Reference

The design system, the lens library, and the strategy-doc principles the strategy
lens is built on. `SKILL.md` is the procedure; this is the knowledge.

---

## Design system

- **Aesthetic:** warm graph-paper whiteboard, hand-drawn marker feel. Committed
  single light "paper" theme — a whiteboard is light; this is a deliberate choice,
  not a missing dark mode.
- **Font stack:** `board_kit.FONT_STACK` — Bradley Hand → Marker Felt → Chalkboard SE
  → Comic Sans MS → cursive. Renders as real handwriting on macOS; degrades to
  cursive elsewhere. For distribution beyond Mac, inline a hand webfont as a data URI.
- **Palette:** `board_kit.PALETTE`. Warm neutrals; "marker" accents (blue/teal/
  amber/green/red) each with a wash. Person-accents are separate from semantic
  color (red = unresolved/critical, green = good/keep).
- **Hand-drawn look:** SVG `feTurbulence`+`feDisplacementMap` (`#rough`, `#rough2`)
  for wobbly strokes; `#sticky` drop-shadow; `#grid` graph pattern. All in `DEFS`.
- **ASCII only:** text served as raw SVG without a charset mojibakes multibyte
  glyphs. `asciiSafe` maps the common ones; stars/checks/arrows are drawn paths.
- **Build with `lib/board_kit.mjs`, never hand-authored SVG.** Define regions →
  `assertLayout` → emit via primitives → `page()`. Run `node lib/selftest.mjs`
  after touching the kit.

---

## Genre detection

Name the genre before extracting. Signals:

| Genre | Tell-tale signals in the transcript |
|---|---|
| **Strategy** | Debating direction/positioning; "should we", bets under uncertainty; framing for an audience; few named action-owners; a thesis the meeting circles. |
| **1:1 feedback** | Two people; performance language (strengths, growth, "you tend to"); mutual/upward feedback; personal. |
| **Project kickoff** | Multiple people each assigned a build/workstream; stacks/tools; a deadline; "who owns what"; sequenced sessions/phases. |
| **(unknown)** | If it fits none cleanly, say so, pick the closest, and log a candidate new lens in failure-log. Do NOT force-fit. |

The classifier is currently a human judgment call. **State the genre you picked and
why** so a wrong call is visible. Auto-classification reliability is unproven.

---

## Lens library

Each lens = central visual form + sections + tone + audience/privacy. The thing
that changes across genres is not just the section labels — it is the **central
information design**.

### Lens 1 — Strategy
- **Central form:** one **thesis/bet** in the center, **strategic moments** radiating
  off it (arrows). Bets are the object; execution is a footnote.
- **Sections:** THE BET (thesis) · STRATEGIC MOMENTS (the positioning plays, tagged) ·
  DECIDED (execution decisions, condensed to tokens) · OPEN LOOPS (unresolved).
- **Upgrades from prior art (apply these):** every strategic moment/bet carries a
  one-line **rationale** and, where possible, a **falsifier** ("wrong if …").
  Carry a **status** per item (open / decided / superseded). Show a **throughline**
  (moments ladder up to the bet), not a checklist.
- **Tone/audience:** energetic, shareable; internal or external per meeting.

### Lens 2 — 1:1 feedback
- **Central form:** **two-column COMMITMENTS** (the report's / the manager's) —
  mutual accountability is the defining feature a summary flattens away.
- **Sections:** THE ONE THING (the single behavior change) · STRENGTHS (keep doing) ·
  GROWTH EDGES (condensed) · COMMITMENTS (two columns) · UNCLEAR SCOPE / actions.
- **Tone/audience:** calm, respectful; **PRIVATE** — between the two people only.
  No sticky-note playfulness, no share-to-channel. Mark PRIVATE on the board.

### Lens 3 — Project kickoff
- **Central form:** **assignment matrix** (person × build × stack) + a **timeline**
  to the deadline. Relational data wants a grid, not scattered notes.
- **Sections:** THE MISSION (goal + deadline) · WHO BUILDS WHAT (matrix cards) ·
  CONVENTIONS (shared rules/decisions) · OPEN / TO VERIFY · optional YOUR PLATE
  (recipient-personalized slice) · THE PATH (timeline).
- **Tone/audience:** neutral, internal-team; shareable to the working channel.

### Lens 4 — Weekly team cadence (status / check-in / check-out)
- **Central form:** a full-width **collective CHARGE/DRIVE banner** (the agreed
  "why now / what we're driving toward this week"), then **typed zones** that keep
  object types from blurring, a **compact per-person status strip**, an owner
  next-steps list, and a **week timeline** to the next load peak / launch.
- **Sections:** THE CHARGE (collective vision) · DECIDED (settled) · STANDARDS
  (norms/expectations — a genre-specific object type a summary flattens into
  "notes") · BET (positioning thread, only if one is present) · WHO'S ON WHAT
  (status cards; blockers red, good news green) · NEXT STEPS · THE WEEK.
- **Key move:** status vs decision vs bet vs standard each get their own visual
  zone, so a per-person readout never reads as a team decision.
- **Tone/audience:** energetic, operational, internal / team-shareable.
- **Primitives:** `commitmentCard` for owner→due cards, `badge` for urgency
  (TODAY/THIS WK/BLOCKER), `section` for zones, compact cards for the status strip.

### Lens 5 — Client build partnership (consulting working session)
- **Central form:** the **build pipeline** (stages badged LIVE / IN-PROGRESS) as the
  centerpiece — "the machine we're building together" — orbited by a client
  snapshot, a roadmap, a separate recommendation zone, and engagement terms.
- **Sections:** WHO WE'RE BUILDING FOR (client snapshot) · THE ENGINE (live pipeline
  + in-flight upgrades) · WHERE IT'S GOING (roadmap, each item tagged NEXT / PLANNED
  / VISION / IDEAS) · OUR RECOMMENDATION (advice, in its own zone) · THE DEAL
  (engagement/scope terms) · NEXT STEPS.
- **Critical rule:** keep epistemic states separate — **live** vs **advised** vs
  **parked** — so the board never implies the client agreed to something they
  didn't. This is the 1:1 privacy discipline applied to client trust.
- **Tone/audience:** collaborative, client-facing; mark SHARED WITH <client>.

**Available lenses:** strategy · 1:1 · project kickoff · weekly cadence · client build.

> **Convergence finding (2026-07-12):** three fresh blind runs classified genres
> correctly (2 weekly-cadence, 1 client-build). Two agents *independently* landed
> on the same "weekly cadence" genre — evidence the archetype set is **finite and
> convergent**, not 60 snowflakes. BUT the two same-genre runs produced *different
> layouts*. So: **the classifier is reliable; the lens is not, until pinned.** Each
> lens above pins a fixed central form + section order for exactly this reason —
> keep them pinned so the same genre yields a consistent board across runs.

---

## Strategy-doc principles (prior art)

Synthesized from durable strategy/decision formats (Roger Martin's Strategic Choice
Cascade, Blue Ocean Strategy Canvas, Amazon PR/FAQ, One-Page Strategic Plan, OKRs,
ADRs, EOS V/TO + Level 10, Minto Pyramid/SCQA). Sources in `test-corpus.md` notes.

1. **Lead with the answer.** Decision/recommendation at the top; rationale below. (Minto)
2. **One screen is the forcing function, not a limit.** If it doesn't fit, it isn't
   decided yet. Cut anything that isn't a choice, a bet, a question, or an owner. (OPSP, V/TO)
3. **Separate the four object types** — decisions (settled, record the *why*), bets
   (wagers under uncertainty), open questions (first-class zone), owners (name a
   person + measurable). Different epistemic states, distinct zones. (ADR, Martin, EOS, OKR)
4. **Make bets defensible, not just declared.** Each bet carries its rationale and a
   falsifier ("wrong if …"). That's what makes people reopen it instead of quietly
   abandoning it. (Martin "can't/won't test"; PR/FAQ internal FAQ)
5. **Prose or a picture for the load-bearing part**, bullets only for enumerations. (PR/FAQ, Strategy Canvas)
6. **Anchor to the outcome/customer, not internal capability**, so it means something
   to someone who wasn't in the room. (PR/FAQ, OKR)
7. **Build the reopen ritual in:** name the next review date; show status on every item. (OKR, V/TO, ADR, OPSP)
8. **Supersede, don't overwrite.** Keep the reasoning; when it changes, add a
   superseding entry. For a board regenerated from transcripts this = **diff-ability**:
   the viewer should see what changed since last meeting. This is the longitudinal
   differentiator vs. a plain summary. (ADR)
9. **One coherent shape, not a checklist** — items reinforce each other; show the throughline. (Martin, OPSP)
10. **Success test = identical understanding.** An absent stakeholder reconstructs the
    meeting's conclusions without narration. (PR/FAQ, Strategy Canvas)

---

## Cost & model routing

Cost is entirely LLM tokens (Granola + Artifact hosting are free). A board runs ~80–90k
tokens end to end. Route by where the judgment is (SKILL.md § Model routing): **Sonnet 5**
default for the whole board, **Opus 4.8** for the extraction on hard/strategy meetings,
**Haiku 4.5** for pure classification/regeneration. Prices (`lib/cost.mjs`, per M tokens,
standard): Opus $5/$25, Sonnet $3/$15 (intro $2/$10 to 2026-08-31), Haiku $1/$5, Fable
$10/$50. Every run prints `report([{label, model, totalTok}])`. Static skill files are
cacheable — cache them to cut the input side (the bulk) ~10x. Ballpark: Opus no-cache
≈ $0.75/board; Haiku + cached skill files ≈ $0.05–0.15/board.
