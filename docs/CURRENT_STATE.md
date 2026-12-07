# CURRENT STATE (keep short — loaded at every session start)
_Updated: 2026-12-07 ~11:20 LA (Monday autopilot run)_

- **Owner** talks Russian (Yerevan, UTC+4). ONE persistent chat; daily task trig_019AGWEVNZ2pSkvrmwq8VS2V 10:41 LA fires here. Auto-compaction only.
- **Cadence:** Shorts 2/day on each of 3 YouTube channels, EVENING-ONLY 16:00–21:30 LA. TikTok STOPPED (owner 2026-12-01). Long videos SKIPPED (comps 3–23 views).
- **Pending owner answer:** cut horror to 1/day + long videos OFF (proposed Nov 29). Until answered: 2/day stays.
- **Gates:** check_hook.py + check_variety.py PASS; 40–58 s; ch4 scripts need ≥ 14 lines; end title must differ from the previous video; horror/ch4 last scene calls endCard(seg,t), SM calls smEnd.
- **SLUG COLLISION LESSON (Dec 7):** before creating series/<slug>, check `grep '"slug"' series/log.json` + series/jobs.json — "fearfiles-doorbell" already existed (Nov 23) and got overwritten; restored from git, new episode moved to fearfiles-porchman.
- **Winners (week Nov 30–Dec 6):** horror = something outside watching / getting closer (Wave Back 666); SM = Earth/Moon what-ifs (~1k); ch4 = HOME emergencies at 17:30 (Gas 1149, Choking 1011, Smoke 1004). Flops: holiday gimmicks, news hooks, outdoor cold.
- **Dec 7 scheduled (LA):** horror Porch man 16:30 (458282822), Floodlight 19:30 (458282870); SM #41 Earth 2× 17:00 (458282900), #42 year on Moon 20:00 (458282937); ch4 #19 tornado 17:30 (458282968), #20 basement flood 20:30 (458283002).
- **Hour plan Dec 8–14** set in series/log.json + SM log.json (slot_overrides + hour_test). ch4 uses default 17:30/20:30 (no overrides needed).
- Metricool post stats: getAnalyticsDataByMetrics metrics YTVP02,YTVP17,YTVP06,YTVP09,YTVP11 (title, views, likes, comments). Windsor quota exhausted. vidIQ 3 credits until Dec 17 → no comment replies.
- Scratch helpers (scratchpad): up.sh / fin.sh / qa.sh / head.js / smhead.js. Slot for up.sh = the slot printed by `jobs.py next-slots` (override time).
- NEVER `git add -f channels/...` (pulls build/raw.mp4, push 408).
- Weekly xlsx: reports/weekly-2026-12-07.xlsx (first one).
