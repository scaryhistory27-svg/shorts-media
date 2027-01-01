# New channel — "Where will you be born this time?" (planned 2027-01-01, owner)

Status: CONCEPT — no channel, no uploads yet. Old channels (FearFiles, Strange Minute, It's Happening To You) are closed.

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
