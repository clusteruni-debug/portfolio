# Brand storefront mock-ups (2026-12-09)

ARTIFACT-URL: https://claude.ai/artifact/PquCbaBLhrjwTU1NnqkUpC

Design canvas (private) with three options that differ in structure only; tokens are the site's
dark mode from `projects/portfolio/DESIGN.md` (stone-900 ground, amber-400 accent, Inter + Noto Sans KR).

- A `Main.dc.html` - numbers first: total views, five channel cards, works by views.
- B `Channels.dc.html` - channel tabs (interactive): the picked channel's numbers and its top works.
- C `Series.dc.html` - one shelf per series with its total.

Data: `data/works.json` (built 2026-12-09 from POSTING-LEDGER, docs/cpp/domo-cep-views.md and a
yt-dlp read of @ramz_ai_short; see `data/README.md` for gaps). Instagram reads are mostly 12-01 and
many cells are 48 h reads, so totals are understated until the SNS pane refreshes them.
Republish with `root` = this folder and the same url.
