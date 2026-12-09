# CURRENT STATE (keep short — loaded at every session start)
_Updated: 2026-12-09 ~11:20 LA (Wednesday autopilot run)_

- **Owner** talks Russian (Yerevan, UTC+4). ONE persistent chat; daily task trig_019AGWEVNZ2pSkvrmwq8VS2V 10:41 LA fires here. Auto-compaction only.
- **Cadence:** Shorts 2/day on each of 3 YouTube channels, EVENING-ONLY 16:00–21:30 LA. TikTok STOPPED (owner 2026-12-01). Long videos SKIPPED (comps 3–23 views).
- **Pending owner answer:** cut horror to 1/day + long videos OFF (proposed Nov 29). Until answered: 2/day stays.
- **Gates:** check_hook.py + check_variety.py PASS; 40–58 s; ch4 scripts need ≥ 14 lines; end title must differ from the previous video; horror/ch4 last scene calls endCard(seg,t), SM calls smEnd.
- **SLUG COLLISION LESSON (Dec 7):** before creating series/<slug>, check `grep '"slug"' series/log.json` + series/jobs.json — "fearfiles-doorbell" already existed (Nov 23) and got overwritten; restored from git, new episode moved to fearfiles-porchman.
- **Winners (week Nov 30–Dec 6):** horror = something outside watching / getting closer (Wave Back 666); SM = Earth/Moon what-ifs (~1k); ch4 = HOME emergencies at 17:30 (Gas 1149, Choking 1011, Smoke 1004). Flops: holiday gimmicks, news hooks, outdoor cold.
- **Dec 7 scheduled (LA):** horror Porch man 16:30 (458282822), Floodlight 19:30 (458282870); SM #41 Earth 2× 17:00 (458282900), #42 year on Moon 20:00 (458282937); ch4 #19 tornado 17:30 (458282968), #20 basement flood 20:30 (458283002).
- **Dec 8 scheduled (LA):** horror Miso cat 17:00 (459785471), Idling car 21:30 (459785504); SM #43 Kamoʻoalewa 16:00 (459785540), #44 glass-rain planet 19:00 (459785564); ch4 #21 tree fire 17:30 (459785600), #22 train tracks 20:30 (459785632). Dec 7 all published.
- **Dec 9 scheduled (LA):** horror Kiwi parrot 16:30 (461347968), Black Screen TV 20:45 (461337089); SM #45 tidally-locked Earth 17:45 (461336982), #46 rogue planet 20:00 (461337027); ch4 #24 charging dog 20:30 (461348013); ch4 #23 earthquake-in-bed 17:30 — render was slow/hung, re-rendering (check jobs). Dec 8 all published.
- **Dec 9 lesson:** horror outdoor "someone watching outside" died (4 flops 44–115) → stay INSIDE the home + pet/object reacting. Never put two channels on the same minute (check all 3 brands' times).
- Winners Dec 8 data: horror Dog 899; SM exotic extremes (neutron star 1050, tunnel 1017, diamond 922); ch4 crowd crush 1050, power out 957.
- ch4 hook gate: 'Your <ONE word> is…' or 'You're…' — 'Your car just stalled' / 'Your Christmas tree…' FAIL.
- **Hour plan Dec 8–14** set in series/log.json + SM log.json (slot_overrides + hour_test). ch4 uses default 17:30/20:30 (no overrides needed).
- Metricool post stats: getAnalyticsDataByMetrics metrics YTVP02,YTVP17,YTVP06,YTVP09,YTVP11 (title, views, likes, comments). Windsor quota exhausted. vidIQ 3 credits until Dec 17 → no comment replies.
- Scratch helpers (scratchpad): up.sh / fin.sh / qa.sh / head.js / smhead.js. Slot for up.sh = the slot printed by `jobs.py next-slots` (override time).
- NEVER `git add -f channels/...` (pulls build/raw.mp4, push 408).
- Weekly xlsx: reports/weekly-2026-12-07.xlsx (first one).
