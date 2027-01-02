# New channel — "Where will you be born this time?" (planned 2027-01-01, owner)

Status: CONCEPT — no channel, no uploads yet. Old channels (FearFiles, Strange Minute, It's Happening To You) are closed.

## HOW WE MAKE EVERY VIDEO (owner 2027-01-02: "remember everything we do, so the next videos are made exactly the same way") - PERMANENT
**Before rendering: mixcheck ≥ .93, else lower mus_gain (ep006: .45) and level quiet lines.** **REFERENCE = ep005 Centralia, final version (owner 2027-01-02: "Bomb, keep going like this, don't forget realistic animation and physics"). Opening, voice, mystical music, warm light: make every next video like this one, with point 4 (body, physics) checked in every shot.** This list is the current standard. Where older sections below differ, this list wins.
1. Real event, never used before (`check_repeat.py` PASS), facts from 2+ sources, second person, one personal thing through the story.
2. **Opening: ALWAYS exactly like videos 1-4 (owner 2027-01-02: he rejected the first ep005/ep006 with "the start is not right, the voice is not right, everything is not right, make it like the first ones").** Blue sunny sky, cartoon globe, the line "Where will you be born this time?", then TWO cities as questions ("Cairo?" "London?"), then "Place. Year." as its own line (`land`), then the gloom. Only the cities change. No other first line, no pink or teal sky, no single city.
   Then GLOOM .5-.6 with WARM skies and light (sunset orange, lamp light), not grey-blue. Never name an episode scene `globe, city, land, again, sub`: it replaces the globe's own scene (ep006 showed a dark city at 2 s because of this).
3. New cast, new sets, new sounds every time; same drawing style, red item for "you".
4. Body, physics, moving world: "Realistic body standard" + "Moving world standard" (the floor passes under the feet, nobody slides, things fall and bounce).
5. Voice: **the owner CHOSE "voice 2" (2027-01-02): deep calm storyteller. Use it in every video, do not change it.** It is free and local: `bash voice_act.sh <ep>` (fixed reference `voices/narrator_low.wav`, synthetic). He rejected the cold Kokoro voice and the over-acted one (whisper effect, shouting, stretched words), so feelings stay natural: slightly softer on sad and scary lines, slightly livelier on happy and dramatic ones. Delivery target = videos 1-4: 3.1-3.6 words per second of speech, wide intonation, clear highs (2-8 kHz about -12 dB); voice_mix.py only adds clear highs and at most 6% tape-like slowdown. 2-3 lines are read in one go. Every spoken line has at least 3 words. Character lines are allowed, few. Never clone the voice of videos 1-4.
6. Music and effects from audio.py, new per episode; they step back under the quiet lines (automatic with `"dyn":1`).
   **MYSTICAL STORY (owner 2027-01-02: "when the story is told, let the voice become more mystical, and the music too").** The globe opening stays cheerful and dry. From the first story line: narrator low, firm, only slightly rough and completely DRY (owner: "remove the echo, add a rough hard voice"), but NATURAL (owner: "the voice is like a robot"): the low slow voice must come from the model itself (reference `voices/narrator_low.wav` = voice 2 lowered 5%; 10% was "a bit too rough, otherwise fine", owner 2027-01-02: keep it now), never by stretching, pitch-shifting or adding gravel to finished recordings; music from `mystic.py` (choir, glass pads, celesta or music box, harp, low strings, heartbeat drum). episode.json `"mystic": {root, bpm, scale, lead, sparkle, map:{scene: wonder|eerie|dread|rush|sorrow|reveal|hush}}` and `"mus_gain": 0.6`: new values and map in EVERY video. Check: `python3 mixcheck.py <ep>` at least 0.93 and music about 9-11 dB under the voice.
7. Ending: "This really happened. Search: ..." + subscribe; short.
8. Check the final file several times (qa.sh, motion.py, check_voice.py), fix, check again. **Then compare it side by side with ep003/ep004: first 6 seconds, voice pace and clarity (`compare.py`), brightness, warmth, emotions. Send only when it matches.**
9. Everything made by ourselves: no paid or limited services. Upload only through YouTube Studio on the owner's computer with one ready prompt.
10. To the owner: Russian, simple words; video + cover + title + description + tags + first comment + time; the upload prompt last.
Any new wish of the owner goes into this list the same day.

## Confirmed by the owner
- Language: English. **Market: USA** (owner 2027-01-01) — country United States, US English, US evening posting, US-relevant hooks. Branding + setup: branding/SETUP.md.
- Opening: "Where will you be born this time?" — a spinning globe, a marker jumps across countries, then stops on PLACE · YEAR.
- Story in 2nd person ("You're seven…"): a REAL, verifiable event (people can google it), scary but interesting, told as if it happens to you.
- Look: hand-drawn feel like the owner's 2 reference videos (grey characters with big eyes, muted colours, paper texture,
  2–3-word captions, a new image every 1–2 s) — our OWN characters and art, never copied.
- Name: **Born Somewhere Else**.
- Voice: sample A = Kokoro `am_michael`, speed 0.9, voice_fx "none" (calm American baritone, closest to the references), quiet tense music under it.

## Open (to confirm with the owner)
- Length, videos per day, ending format,
  publishing route (Metricool failed on YouTube quota; manual upload by the owner is the fallback), first story (suggested: Boston molasses flood, 1919).

## Character style v2 (owner 2027-01-01: v1 paper-cutout rejected — "make it similar to my references, but not a 1:1 copy")
Sample: style/boston_frame_v3.png (style/chars3.html) — v3 adds form shading from the upper right, cast shadows, AO, rim light, vignette, dust, and small details (knee patch, laces, button shine, pigeon, window glow, poster, laundry, newspaper, cold breath).
- Hand-drawn INK look like the references: thick wobbly black outlines, muted desaturated palette, paper grain, hatching, detailed era backgrounds.
- Faces: pale warm-grey skin (not the references' flat grey), big eyes with COLOURED irises + glint, soft tired shadows instead of black eye rings,
  freckles, expressive brows; slightly elongated oval heads, visible ears.
- Signature: "you" always wears a RED SCARF (matches the red globe pin). Serif place·year labels, white serif captions.
- **APPROVED LOOK = v4** (owner 2027-01-01: "bomb, just slightly lighter"; lightened after that): style/boston_frame_v4.png (style/chars4.html, render with style/shot.js).
  Lighting recipe: night multiply gradient (#66788f / #a6a9b2 / #85879a) -> warm lamp + window as `overlay` glow (keeps blacks black) + small `screen` core ->
  soft warm side light clipped to the figure on the lamp side -> glints in the eyes -> long soft shadow away from the lamp -> light vignette (0.42).
  Keep it gloomy but never darker than this frame; 1-2 warm light sources against cold blue-grey in every scene.

## Cast — Boston 1919 (drawn 2027-01-01): style/cast_boston.png (style/cast.html = reusable parametric characters)
YOU (red scarf) · SISTER (pigtails, pail for dripping molasses) · MOM (shawl, worried) · DAD (docker, moustache, cargo hook) · FIREMAN (Engine 31, lantern) ·
COMPANY MAN (top hat, glasses, brown paint bucket). All are composite/fictional people, no real names or likenesses; the facts behind them (children collected
leaking molasses, the leaks were hidden with brown paint, the Engine 31 firehouse was hit) must be source-checked when the script is written.
Roles carry over to every story: YOU, family, someone who helps, someone who knew and kept silent. Only YOU ever wears red scarf.

## RULE: NEW CHARACTERS IN EVERY VIDEO (owner 2027-01-01: "different characters for every video, but in this style")
- Every story gets its own newly designed cast (faces, hair, age, clothes, props, era, country). Never reuse a character from an earlier video.
- Constant: the drawing style and lighting only (approved look v4 + cast.html construction). "YOU" also changes each time (boy, girl, teen, adult);
  the red item stays as the "you" marker but its form fits the era/place (scarf, ribbon, cap, belt...).

## Production state (2027-01-01)
- Engine: lib.js (figures, sets, light, captions), render.js (`node render.js <ep> <out> [--var A|B|C] [--stills t,..]`), ep001/scenes.js. TTS/timeline = pipeline/tts.py + pipeline/timeline.py.
- demo/ = 16-s test in 3 animation variants: A smooth, B dynamic (fast cuts, punch-zoom), C stop-motion 10 fps. Owner did not pick by number; current tests use B (dynamic).
- ep001 (Boston 1919): script + voice done, 90 s, 31 lines; scenes drawn so far: globe, land, you, leak, burst, run. The other scenes in episode.json still have to be drawn.
- Facts checked by web search 2027-01-01 (boston.gov, history.com, NBC, Mass. Secretary of State): Jan 15 1919 about noon, >40F, 21 dead / 150 hurt, 25 ft, 35 mph, ~2.3M gal, ~50 ft tank,
  painted brown to hide leaks, children collected molasses, Engine 31 knocked off foundation, company blamed a bomb, ruling 1925. NOT confirmed, do not use: popping rivets, smell for decades.
  Re-check before the final render: night-time groaning, rescue "all night", a worker's warning (one source only).

## Opening + sound (owner 2027-01-01)
- EVERY video opens VERY COLOURFUL and cheerful (sunny sky, rays, clouds, balloon, plane, confetti, bright spinning globe); the globe stops on the story's pin, and only THEN the colours die:
  a dark wave spreads out of the pin (on the year), the music tape-stops, and the gloomy look v4 begins. Scenes `globe` + `land`, episode.json `bright_until`.
- "Don't use your standard sounds, change music and effects": use audio.py (recorded CC0 foley in sfx/ + own music on sampled instruments), run after tts.py + timeline.py. Do not use timeline.py's synth music/sfx here.
  Vary instruments, tune and foley per episode. Needs: apt fluidsynth fluid-soundfont-gm, pip mido.
- demo_cast/ = character animation reel in the real story scenes (scenes2.js: sister, dad, mom, office, paint, rescue, home). Still to draw for ep001: tank, inside, kids, hidden, noon, shake, train,
  nottrain, wave, firehouse, stairs, thick, count, bomb, court, knew, search, again.
- PLANET (owner approved "Вот так бомба"): cartoon Earth with real coastlines (earth3.js + earth_tex.js); ONE continuous spin, brakes and stops only on the story's place (`PLACE` in scenes.js). Never stop anywhere else, no "EGYPT?" stops.

## Motion standard (owner 2027-01-01: "the frame trembles" -> "make animation and frequency like the 2 videos I sent")
Measured on the 2 reference videos: 30 fps; a NEW picture every ~1.4 s (video 1) / ~2.1 s (video 2); hard cuts; slow steady push-in; no camera shake, no whip zooms, no sliding transitions.
- Shot list per episode in `epNNN/shots.js` (`SHOTS[scene] = [[word index, picture, [x,y,zoom]], ...]`): cut on words, 1-2 s per picture (min ~0.6), mix wide / face close-up / hands / objects.
  `python3 shots_check.py` prints the shot lengths and the still times for a QA sheet.
- Something in every picture must move all the time: breathing, blinking, glances, steps with knees and elbows, drips, hands doing things, smoke, birds.
- Lines never tremble (outline wobble is fixed per point). Shake only as a short decay at the burst.
- ep001 is complete (all 31 lines drawn in scenes.js, scenes2.js, scenes3.js, shots.js). Order: tts.py -> timeline.py -> audio.py -> render.js (+ --cover).

## Physics standard (owner 2027-01-01: "make physics and animation better, closer to realism")
- Liquids are SIMULATED: `phys/fluid.cpp` (particle fluid) -> `phys/make.sh` -> `ep001/build/phys.js`; drawn by `G.fluid()` (smooth ink outline, gloss, flow lines along real particle paths). New episode = new sim mode.
- Walking: phase comes from distance (`G.gait(dist, scale, character, run)`), so feet never slide; stairs use explicit foot targets (`feet`). Running scenes scroll the street at the running speed.
- Scarf, braids, pails, coat hems hang on `G.chain()` (gravity + inertia). Debris flies by `G.ball()` (gravity, bounces). Drips use `G.drop()`.
- render.js replays ~1 s before any still / worker start so that the physics state is right. QA on moving frames, not only stills.
- ep001 script: two unconfirmed claims replaced ("A worker warned", "search all night") with wording the sources support.

## Realistic body standard (owner 2027-01-01: "make animation and physics more realistic and remember this") - MANDATORY for every episode
- Characters are built with `person({...})` (ep002/scenes.js; copy it to the next episode with a NEW cast). Never draw a moving body as one rigid shape.
- Spine: hips and shoulders move apart (`hx` hip shift, `lean`, `bd` bend). Weight goes over the standing foot; walking = counter-swing; standing = slow weight shift + breathing.
- Arms have a FIXED length (`G.arm2`). Free hands and the head are masses on springs (`G.spr`): they lag, overshoot and settle. Use `loose:1` for free arms, exact targets only for hands that hold or use something.
- Contact is real: whoever holds somebody uses the other person's actual hand (`G.LHL / G.LHR` -> `gL / gR`) and gets pulled by it. Nothing goes through the floor (`floor`).
- Jumps: quick crouch on landing, heel lifts, push-off, parabola. Every beat and every person differs (`Nz` noise): no copies moving in sync.
- Falls: knees buckle -> body topples with growing speed -> impact, small bounce, limbs flop (`collapse`). Getting up: head, hand pushes off the floor, knee, stand. Never rotate a stiff figure.
- Close-ups of feet: shoe turns about the heel or toe, the shin stays on its own line (`step2`).
- Sounds sit on the computed moment of contact. QA = strips of moving frames (8 per second) for every moving scene, not only stills.

## Moving world standard (owner 2027-01-02: "the character runs and the floor runs with him" + "remember: animation AND physics more realistic in all videos") - PERMANENT, every episode
- Whoever runs or walks with the camera stands on a floor that PASSES under the feet. `const M=G.move(distance,speed,{y0:wall line,yf:row of the feet,k:.5})`, then buildings with offset `M.o*M.k`, ground (`cobbles / road / pave / pumice`) with `M`, `G.pan(M)` (shutter blur of the background, drawn BEFORE the characters), `G.kick(M,...)` dust that stays behind, `stones({M})`. Never a scrolling street over a fixed floor.
- Gait phase = distance travelled at that row (`running(f,M.at(y),s)`, dog: `dogPh(dist,s)`). `node physics_check.js` must print slip 0.
- Believable speed: run ~ 3.5 x leg length(px) x scale per second, walk ~ 1.2 x. Faster = buzzing legs, slower = moon walk.
- If the floor is fixed, the character really crosses the picture (ep003 `rain`) or comes closer (ep004 `five`). No walking on the spot; dancing = `dancer()` with planted feet and hops.
- Easy on the eyes: no shaking above ~2.5 Hz, camera jolt short and small, floor pattern visible but soft.
- Falling things: fall, a bounce, a smaller bounce, then they lie still and travel with the ground.

## Check every video and fix the errors (owner 2027-01-01: "check the video every time and fix mistakes") - MANDATORY before sending
1. `bash channels/globe/qa.sh <ep>` on the FINAL mp4: 2 frames per second sheets + strips at every cut + loudness, peak, silence, length, frame count.
2. Look at every sheet: extra / missing / stretched limbs, feet or cloth through the floor, hands off the thing they hold, faces under captions, things cut off, text typos, pops between frames, wrong order of layers.
2b. SEVERAL passes (owner 2027-01-02: "check every video several times"): (1) `motion.py <ep>` = 8-frame strip of EVERY shot, (2) the 2-fps sheets, (3) both again after the fixes.
3. Fix everything found, re-render (`--range` for small parts), and run the check AGAIN on the new file. Send only a file that passed; tell the owner what was found and fixed.

## Opening and ending standard (owner 2027-01-01)
- Opening: "Where will you be born this time?" -> globe passes 3 other cities while the voice calls them ("Tokyo? Mumbai? Rome?", new cities every video, `CITIES` in scenes.js, one `city` line each) -> brakes and stops ONLY on the story's place. The pin is ALWAYS visible and hops city to city.
- Ending: "So... where will you be born next? Subscribe to find out." + button that gets pressed + "DON'T LOSE THIS CHANNEL"; the spin loops into the first frame.

## Episode 2: Strasbourg 1518, Dancing Plague (2027-01-01)
- New cast and sets in `ep002/scenes.js` (parametric `person({...})`, half-timbered `house`, `cathedral`), pictures + shot list in `ep002/scenes2.js`, sound in `ep002/snd.py`.
- Dance physics: `ST.dance()` (see Realistic body standard); beat BT=.46 s on GLOBAL time, so stomps and music in snd.py hit the landings.
- Reusable from now on: `globe.js` (opening + subscribe ending; data in `<ep>/globe.json`), `audio.py` hooks (`snd.py`: EPFX, EPMUS, EPLV), `shots_check.py <ep>`.
- Order: tts.py -> timeline.py -> audio.py -> render.js (+ --cover).
- Partial fix: `render.js <ep> <out> --only 21-24,55-57` (seconds) re-renders just those parts (kept in build/parts) and joins the whole video again.
- Facts confirmed by search (National Geographic, Public Domain Review, history.com, Wikipedia): Frau Troffea July 1518, husband begged her to stop, 30+ in a week, up to 400, "hot blood" diagnosis, stage + musicians,
  music and dance ban, wagons to the St Vitus shrine near Saverne, red shoes, ended September, deaths disputed. Weakest: strong men holding dancers up. The family (you, dad, brother) is fictional.

## Acted voice + emotion standard (owner 2027-01-02: "no emotion in the voice", chose BRIAN) - every episode
- OUTDATED (videos 1-4 only; the voice now is "voice 2", see point 5 at the top): Narrator = vidIQ voice Brian (`nPczCjzI2devNBz1zQrb`), made with `vidiq_voiceover_generate` `dialogue` and audio tags ([excited], [whispers], [desperate], [crying], [dread]...), one turn per line of episode.json. Dialogue costs 1 credit / 100 characters (about 16 per episode, 150 a month, reset on the 17th); plain `script` mode costs more.
- Characters SPEAK 3-5 short lines in their own voices (husband Callum `N2lVS1w4EtoT3dr4eOWO`, woman Sarah `EXAVITQu4vr4xnSDxMaL`, young man Liam `TX3LPaxmHKxFdv7VOQHJ`, official George `JBFqnCBsd6RMkjVDRZzb`); captions of speech in quotes. Mouth follows the real sound: `shout:ST.mouth(t)`.
- Files: `<ep>/voice/v.mp3` (from assets.vidiq.com, allowed) + `turns.json` -> `voice.py <ep>` (instead of tts.py) -> timeline.py -> audio.py -> render.js. Line fields: `maxp` longest inner pause, `tempo` speed.
- Structure: NO teaser: the video starts at once with the globe and "Where will you be born this time?" (owner 2027-01-02 removed the teaser); only 2 cities; story starts before second 7; total about 80-85 s; uneven rhythm: fast chains, then 0.8-1 s of silence after the scary line.
- Faces: different emotion in every close-up (`tears`, `bags`, `teeth`, `shout`, smile, disbelief), close-ups at zoom 1.8-2.3.
- Colour: one mood per chapter (`C`/`M` maps in ep002/scenes3.js): hot blue-sky day, pink dawn, warm amber candle-lit sick room, red crowd, blue night, grey ban, purple dusk, candle red shrine. Skin must not turn green or yellow.

## Format approved (owner 2027-01-02: ep002 = "bomb, now remake the first video exactly the same way")
- ep002 v3 is the reference format. **ep001 (Boston 1919) was remade to it on 2027-01-02** (new script with acted lines, new cast, 81 s); the v1 scene files are only in git history.
- Shared body model is now `body.js` (`person({...})`, loaded for episodes with globe.json; `HAT` is extendable). New spec fields: jaw, fo, browc, glove, cut, front, braids, scarf, face, hairf. ep002 keeps its own copy.
- voice.py line field `pitch` = semitones up (child voice).
- ep001 files: scenes.js = cast + sets, scenes2.js = before the flood, scenes3.js = flood, aftermath, colour chapters, shot list; snd.py = waltz that goes wrong + foley.
- Check list learned here: no hand over a face, nobody cut by the edge after a zoom, sets painted to the bottom of the frame, hugging arms go behind the children's heads.

## Gloomy picture standard (owner 2027-01-02: "make it gloomy - not too much, but gloomier than now"; PERMANENT for new episodes)
- First line of the episode's `scenes.js`: `window.GLOOM=.6;`. lib.js `gloom()` then mutes colours, pulls bright pictures down to dusk, adds cold shadows and heavy corners; the globe is only slightly toned down; captions stay bright. 1.0 was tested: too dark, faces get lost.
- Colours may be warm or green, but never clean and sunny. People who glow in the dark keep a light, natural-looking skin (pale green), never dark blue.

## Close framing, emotions, one personal line (from ep003)
- Close-ups with `cu(person, headX, headY, scale)` (body.js) - the character fills the frame; wide shots only to show the place. Scale is raised automatically so feet are never cut above the frame bottom (`small:1` = off, for groups).
- Emotions = `EMO` presets (joy, laugh, worry, grief, resolve...), a different one in every shot. `mouth` > 0 = sad, < 0 = smile.
- A character's own close-up hands = `armTo(person, side, x, y, scale, rot)` with `noL/noR` on the body: one continuous arm. Never a big `hand()` from below the frame plus the body's own arms (= four arms).
- One personal thing runs through the whole story: ep003 your dog + dad's bread, ep004 best friend + her yellow scarf.

## Episodes
- ep001 Boston 1919, ep002 Strasbourg 1518 (approved), ep003 Pompeii 79 AD, ep004 Radium Girls (New Jersey 1917) - ep003/004 made 2027-01-02 in the gloomy look. Cities already called: see each `globe.json`.
- ep005 Centralia 1981 (55 s), ep006 Carrington Event / Portland, Maine 1859 (52 s), made 2027-01-02 with voice 2. The first versions (hurried muffled voice, other opening, 1 city, cold grey light) were REJECTED by the owner and remade to the standard of videos 1-4. About 1.4-2 s per shot.
- After `voice_act.sh` run `bash build_audio.sh <ep>` (voice.py + timeline + audio + loudness in one step). The "land" line (place + year) is always recorded alone, because a split inside one take once put the year into the next line; check_voice.py shows it ("heard" must contain the year).
- A hand or a tool must be visible doing the work (the dipstick really goes into the tank, a vegetable really is in the hand): look at the enlarged still, not only the small sheet.

## Everything is made by ourselves (owner 2027-01-02) - PERMANENT, replaces the vidIQ voice below and above
No paid or limited outside services (vidIQ, Metricool, Windsor...). The voice is "voice 2" (`voice_act.sh`, point 5 at the top), checked with `check_voice.py`. The acting rules of "Acted voice + emotion standard" still apply.

## No repeated stories (owner 2027-01-02: "the most important thing to remember") - PERMANENT
Every real event is used ONCE. `check_repeat.py <ep>` must print PASS before the voice and before sending (AUTOPILOT.md, step 3).

## Publishing rules (owner 2027-01-02: "remember everything you found, we continue at this pace")
- Publish ONLY through YouTube Studio (Schedule), done by a local session on the owner's PC or by the owner. No Metricool: the owner does not trust it for this channel.
- Pace: 1-2 Shorts a day, hours apart (default 2 PM and 7 PM New York = 23:00 and 04:00 Yerevan). If quality would drop, make 1. Adjust hours by the channel's own statistics later.
- Every video must really differ: story, characters, first line, title, description. Our main repetition risk is the globe opening and the ending: vary them from video to video and keep them shorter.
- Never delete and re-upload a video because of low views; judge after about a week.
- No bought views/subs, no sub-for-sub, no identical comments under other people's videos. Honest titles, 3-5 hashtags. Only our own picture and properly licensed sound.
- First comment: cannot be set in Studio while a video is scheduled. It is written and pinned after the release (owner's phone, or a scheduled task in the local session). Always give the text.
- Each delivery of new videos = ONE prompt for the local session: upload + schedule + first-comment tasks.
- Low views: look at "viewed vs swiped away" and retention first, then fix the first 2 seconds. YouTube confirms no "shadowban"; its real penalties are for spam, mass-produced near-identical videos and unoriginal content (support.google.com/youtube/answer/2801973).
