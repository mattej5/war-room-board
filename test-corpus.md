# Test Corpus — War Room Board

Inputs to run the skill against so extraction regressions are catchable. Re-run the
skill on these when the kit or a lens changes; compare against the exemplars in
`examples/`.

## Private / dogfood corpus (not included)

The maintainer's dogfood corpus — real meeting transcripts across all five genres
(strategy, 1:1 feedback, project kickoff, weekly cadence, client build) — is private
and intentionally omitted from this repo. Bring your own transcripts, or use the
public sources below. `examples/example.html` shows the output on a fabricated meeting.

## Public, verified reachable (for genre-detection + extraction tests)
Each fetched and confirmed to have substantive content (research pass, 2026-07-12).

| Title | URL | Genre | Why it tests something |
|---|---|---|---|
| CNCF Governing Board Minutes (2023-12-14) | https://www.cncf.io/wp-content/uploads/2024/01/CNCF-Governing-Board-Meeting-Minutes-2023-12-14-PUBLIC.pdf | strategy (foundation board) | Formal motions/votes + budget — decisions vs. FYI |
| PSF Board Minutes (2025-02-12) | https://www.python.org/psf/records/board/minutes/2025-02-12/ | strategy (nonprofit board) | Multi-topic; tests segmentation across work groups |
| W3C TAG F2F Minutes (2009-06-24) | https://www.w3.org/2001/tag/2009/06/24-minutes.html | kickoff / technical roadmap | Verbatim named-speaker dialogue, not prose minutes |
| Wikimedia Movement Strategy — Resource Allocation WG notes | https://meta.wikimedia.org/wiki/Strategy/Wikimedia_movement/2018-20/Working_Groups/Resource_Allocation/Meeting_notes | strategy (long-horizon, multi-session) | Evolving positions across ~10 meetings — diff/longitudinal test |
| City of Norman OK — Council Planning Retreat (2018-08-02) | https://www.normanok.gov/sites/default/files/documents/2020-12/2018-08-02_city_council_goal-planning_retreat_minutes.pdf | strategy (gov strategic planning) | SWOT-exercise structure — structured-but-informal framework |
| Town of Franklin NC — Council Retreat Minutes (2025-02-22) | https://franklinnc.com/Documents/Government/Town%20Council/Agendas%20and%20Minutes/2025/Minutes/February-22-2025-Retreat-Minutes.pdf | strategy (gov strategic planning) | Mission/vision drafting + itemized motions/votes/dissent |

**Not used (known-thin or unverifiable):** Python Steering Council summaries (too
thin), Kubernetes SIG Google Docs (couldn't confirm body text/public view), a GSA
FAC transcript (URLs 404'd). Re-locate with a fresh search if a verbatim government
transcript is wanted.

## Prior-art sources (strategy-doc formats behind `reference.md` principles)
Roger Martin choice cascade · Blue Ocean strategy canvas · Amazon PR/FAQ ·
One-Page Strategic Plan · OKRs · ADRs · EOS V/TO · Minto/SCQA. URLs recorded in the
research pass; all fetched and verified 2026-07-12.
