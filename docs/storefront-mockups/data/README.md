# Storefront mock-up data

Generated 2026-12-09. Read-only on all ledgers. Files: `works.json`, `thumbs/<v_id>.jpg`, `yt_raw.json` (raw yt-dlp output).

## Sources
- `projects/ai-video-hustle/docs/POSTING-LEDGER.md` (tables Videos and Posts, parsed in Python): video title, lane, made-on, post link, date, status=posted, Numbers cell (third figure = views, read date from the parenthesis; year assumed 2026; "about N" taken as N; K/M suffixes expanded).
- `docs/cpp/domo-cep-views.md`: newer per-post reads (X, RZ-IG, FB-PG, TH, TT) for 27 Domo videos; overrides the ledger Numbers cell for that P-id; read date kept. 67 reads come from here.
- YouTube: yt-dlp, flat listing of @ramz_ai_short/shorts (24 Shorts), then one signed-out page read per Short for the exact count (the flat listing rounds, e.g. 251,000 vs 251,035). Read date 2026-12-09. 24 reads.
- Series: `docs/series-map.json` ledger_match strings found in the V row's Files/Note; episode from the title ("N화" / "EP.N").
- Followers (2026-12-09, signed out, given by the requester): X 8,078; YT 2,470. Others null.

## Rules
- Only channels RZ-IG, X, TH, TT, YT, status posted. `total_views` = sum of known views on those five. `fb_page` = FB-PG posts of the same video (not in totals; sum in `fb_page_total_views_not_in_totals`).
- Series filled for 110 of 128 videos (older one-offs and Domo K-drama pieces have none in series-map).
- Videos = V-ids with at least one posted main-channel post: 128.
- `thumb`: top 16 by total_views only; frame at 40% of the `_완성본.mp4` in the lane's deliver folder, 480 px long side, JPEG q~80 (ffmpeg -q:v 5). Source files untouched. Others null (not requested).

## Gaps
- 31 posted main-channel posts (30 X, 1 TH) have no V-id in the ledger (V is "?" or "—": cards, text posts, early Domo pieces); excluded, so channel X counts 110 of 140 posted.
- 15 posts have null views: 6 posted 12-07/12-08 and not yet read (RZ-IG P-767, P-770, P-772, P-776; X P-775; TH P-768); deleted (P-203, P-403 TT, P-379 X), unavailable (P-378 YT), not in insights (P-375 TH), TH "—" (P-055, P-095), X P-615, P-618.
- Staleness: 181 of 290 reads are older than 2026-12-01 (X 70, TH 61, TT 31, RZ-IG 18, YT 1); oldest 2026-10-13. Ledger Numbers are 48 h reads, so older videos are understated. RZ-IG for Domo episodes is from 12-01 (cep table), TH mostly 11-19/11-20 or 12-06.
- P-324 (X, V-113) has a view count with no read date. P-377 (YT) is ledger-only (not in the live listing).
- Counts are not one snapshot; they are per-post reads at different dates.
- TikTok mismatch: cep table shows "—" for V-167 TT while the ledger has a TT post with 4,279; ledger value kept.
- Instagram `IG` (@ramg_td), AI-IG and other channels are ignored.
