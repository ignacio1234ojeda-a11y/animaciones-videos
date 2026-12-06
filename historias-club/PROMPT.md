# Historias Club — Animation Prompt (v2, 2026-11-29)

Read ONLY this file + `engine/FAST.md` (sections 0, 3, 3b, 4, 5) + `engine/example-spec.py`.
Do not read old docs, other specs or the whole `lib.js`. Do not touch Culture With Data specs, docs or defaults.
Talk to the user in Spanish (Argentine). All video content (voice, captions, titles) is Latin American Spanish.

---------------------------------------------------------------------------------------------------
## 0. Channel identity
- **Name:** Historias Club. **Promise:** "¡No vas a creer el final!" Every video must pay off a real twist.
- **Genres (user's choice):** secrets and betrayals · mystery / fear · old-time mafia (1920s-1960s) ·
  betrayals by high command and spies in war.
- **Never:** wedding drama, petty revenge, cheating gossip with no twist.
- **Format:** vertical Shorts, **90-150 s** (hard max 170 s so it stays a Short), one story per video.
- **Host:** the channel kid: orange hoodie `#ff8a3d`, jeans `#2b3a67`, red headphones, phone
  (`host()` in lib.js / make.py). He may appear small in 1-2 mid beats reacting; he never acts inside
  historical scenes. **No host intro and no host outro** (user, 2026-11-30): the story starts right after the hook and
  the video ends on the loop line.

---------------------------------------------------------------------------------------------------
## 1. Engine options (Phase 0 done 2026-11-29; Culture With Data renders verified byte-identical)
Setup: `bash setup.sh` also installs the Spanish voice (`em_alex.bin`, `espeakng_loader`, `phonemizer-fork`, `onnx`) and
Poppins ExtraBold. Spec globals (defaults keep Culture With Data unchanged):
- **Voice (chosen by the user 2026-11-29): `VOICE, LANG = "gemini:Orus", "es"`** = Google Gemini TTS (gemini-3.8-flash-tts),
  natural narrator (Kokoro em_alex was rejected as robotic). Needs the USER'S key: ask for it each new session, save it with
  `umask 077; mkdir -p ~/.config/hc; printf '%s' 'KEY' > ~/.config/hc/google_key` and NEVER commit it (the repo is public).
  The host `generativelanguage.googleapis.com` is already allowed in the user's claude.ai settings. Narration style can be
  changed with `VOICE_STYLE = "..."` (default in tts.py: deep, suspenseful, brisk Latin American storyteller). Word times
  come from a local faster-whisper pass aligned to the script (make prints "aligned NN%"; below 75% = listen to the take).
  Free-tier per-minute quota: tts.py waits and retries by itself. Mouth follows the audio.
  Fallback offline voice: `VOICE, LANG, SPEED = "em_alex", "es", 0.95` (Kokoro + espeak-ng, phoneme lip-sync).
- `CAPTIONS_STYLE = "historias"` -> upright cream Poppins 800 captions, key word red (mark it `*así*` in SCRIPT, never
  spoken; else auto: numbers > names > longest word). `label()` becomes a dark night tag with cream text.
- `MUSIC = "noir"` (felt piano, walking bass, brushes, 70 bpm) | `"tension"` (drone, pulse, heartbeat swells).
- `STYLE = dict(cel=1, grain=1, boil=1, vignette=0.8)` -> night vignette baked into the static grain overlay (free).
Spec helpers (make.py): `spy(x,y,sc,expr, coat=, hat=, ...)` · `host(x,y,sc,expr,pose, ch=[...], phone=True)` (narrator;
his phone lights his face in dark shots) · `hush("palabra", dur=0.6)` (music cut right before the twist word, then thud) ·
`guy(..., skin=, rim=(col,lx,ly), cast=(lx,ly,len[,lie]))`.
Backgrounds `bg=`: `office1940` `nightRoom` `forest` `street` `bar` `bunker`; their light sources: `BG_LIGHT[name]`
in lib.js (office lamp 790,1175 · nightRoom moon 700,520 · forest moon 760,330 · street lamp 790,532 ·
bar pendant 540,330 · bunker bulb 540,300).
Props: `desk1940 deskLamp telegram ashtray folderStack trenchCoat fedora`. Test frames without voice:
`cd engine && python3 still.py SPEC.py OUT.png [t]` (numeric anchors). Examples: `historias-club/tests/`.
Anchor gotcha: a shot anchor must not match an earlier word ("Es" matches "este"): use a unique word ("1941").

---------------------------------------------------------------------------------------------------
## 2. Visual style — "Dark storytime cartoon"
Reference picked by the user: a cartoon boy in a dark forest slowly opening a wooden door, lit only by his
own light. A simple 2D storytime cartoon placed in dark, cinematic lighting. Scary through light and
shadow, never through gore.

**Characters**
- Same construction as the host: rounded bodies, big expressive eyes, thick clean outlines `#141420`.
- Historical people are cartoon versions, recognisable by ONE trait (moustache, glasses, scar, hat), never a
  photo likeness. Era clothing: fedora, trench coat, suspenders, pinstripe suit, generic military uniform.
- **No real regime symbols or flags.** Use generic insignia (stars, bars, a plain eagle shape). Countries are
  shown by labels and map shapes.
- **Cast archetypes** (build once, recolour per story):
  `boss` (big, pinstripe, cigar, ring), `spy` (trench coat, hat brim over eyes), `officer` (cap, medals, stiff),
  `informant` (thin, nervous, sweat drop), `victim` (ordinary clothes, open face), `detective` (coat, notebook).
- **Acting by eyes and posture:** fear = wide eyes, pupils shrink, shoulders up · lie = half-lidded eyes,
  small smile · secret = eyes glance sideways, hand near mouth · shock = freeze + pupils pop.

**Palette (night-first)**
- Base: navy `#0d1326`, cold teal `#1f3b4d`, charcoal `#23232e`, desaturated skin.
- Light: ONE warm source per scene (flashlight, desk lamp, candle, window, match, phone) amber
  `#ffb347`-`#ffd27a`; a cold moon/streetlight `#9fc3ff` is allowed as second, weaker light.
- **Red `#d7263d` = the signature.** Only the key clue or twist object is red (letter, ring, file, phone
  screen, stain shown as a dark-red puddle shape, never wounds). Max one red item on screen.
- Host keeps his colours in his own shots.

**Readability floor (phones are bright-room screens)**
- Faces and the story's key object must always sit inside a light pool. Average frame brightness must not
  drop below ~18% (check `qa/sheet.png`; if a frame looks black at thumbnail size, open the light).
- Silhouette shots are allowed but max 2 s and with a lit edge.

**Composition and safe zones (1080x1920)**
- Main subject between y 350 and 1450. Keep the right 160 px free of key details (Shorts buttons).
- Labels/dates top-left area (y 180-330). Art above y 1700; captions at 1796.
- One focal point per shot; darkness does the framing.

**Texture:** `STYLE = dict(cel=1, grain=1, boil=1)` — cel shadow, paper grain, hand-drawn line wobble.
Atmosphere layers with parallax: fog bands, dust in light cones, rain streaks (mafia nights), smoke (bars).

---------------------------------------------------------------------------------------------------
## 3. Lighting system (Phase 0.6 spec)
Build once in `lib.js`, then every scene uses it:
- `darkness(alpha=0.82, col='#05070f')` — full-frame overlay with an SVG mask.
- `light(x, y, r, col, {flicker, sway, cone:[angle, width]})` — punches a soft radial hole in the darkness
  mask + adds a warm additive glow; `cone` makes flashlight/lamp beams; `flicker` = candle/bulb noise;
  `sway` = swinging lamp after an impact.
- `castShadow(itemSvg, lightX, lightY, length)` — skewed, blurred, dark copy of a character on floor/wall,
  opposite the light. `lie=true` makes it taller/wrong-shaped for fear beats.
- `rim(col)` option on `guy()/host()/archetypes`: thin light-coloured edge on the side facing the light.
- `vignette(strength)` — corners ~70% dark, always on.
- Helpers: `fogBand(y, speed)`, `rainStreaks(density)`, `dustMotes(x, y, r)`, `redClue(svg)` (adds a slow
  red pulse/glow), `eyesInDark(x, y)` (two blinking glints).
- Built (2026-11-29): `light()` only registers; the runtime draws darkness + glow after the shot's items (stamps/pops/
  counts stay above the dark, labels are never darkened). Darkness and glow are painted on a small canvas (cheap).
  Extra light options: `spill`, `spillK`, `spillAt:[dx,dy]` (move the soft spill onto the subject/wall), `cut: y` (light
  does not reach below y, e.g. desk front), `glow`. Cost: ~+30 ms/frame over a plain shot.
---------------------------------------------------------------------------------------------------
## 4. Motion, camera, transitions
- Slow and tense: `move="push"` on reveals, slow `("pan", ...)` across dark rooms, `"pull"` on the twist.
- Lights move: flashlight cones sweep, candles flicker, the lamp swings after a slam.
- Reveal from darkness: silhouette first, then the light reaches the face.
- Transitions: `"cut"` and `"match"` for tension, `"wipe"` for time jumps ("Tres años después..."),
  `"zoom"` only for the twist. Whips only in the host intro/outro.
- Something changes every ~2 s (light, eyes, a new object, a label), but the pace stays calm.
- Scares are suggested: a shadow that doesn't match, a hand at the edge of frame, an empty chair that was
  occupied, the light going out. Violence always off-screen (door closes, gunshot as a flash on a wall).
- `shake("word", amp=10)` only on the twist and on 1-2 impacts.

---------------------------------------------------------------------------------------------------
## 5. Sound
- `MUSIC = "noir"` for mafia, spies and betrayals; `"tension"` for mystery/fear; `"spooky"` as fallback.
- SFX (`sfx="..."` with existing sfx.py calls; add new ones at the end of sfx.py): door creak, footsteps,
  rain, clock tick, match strike, typewriter, phone buzz, heartbeat, low thud.
- **Silence beat:** cut the music for ~0.6 s right before the twist line, then thud + music back.

---------------------------------------------------------------------------------------------------
## 6. Story selection and research
- Pick stories with: (1) a hidden identity or secret, (2) a clear betrayal or reveal, (3) an ending most people
  don't know. Prefer famous names or famous events with an unknown side.
- **Demand check first (2026-11-30, from vidIQ's "0 -> 1.000 suscriptores con 1 video"):** a new channel grows on
  topics that ALREADY go viral. Before writing, search YouTube in Spanish for the story (vidiq_youtube_search and/or
  vidiq_outliers, Shorts) and pick it only if at least one Spanish video about it is an outlier (far more views than
  its channel's subscribers or average). No proof of demand -> pick another story. Note the evidence (video + views)
  in the README row.
- **TikTok search terms (user, 2026-12-01, Creator Search Insights screenshots in README "Búsquedas en TikTok"):** prefer stories
  that fit a rising in-niche search ("historias sin resolver" 119K ▲1.000%+, "terror historias" 362K) and use that phrase as one
  of the caption hashtags (#historiassinresolver / #historiasdeterror / #historiasverdaderas) and, only when it reads naturally,
  in the hook. "mafia" and "espías" are fiction/game searches on TikTok: use real names in captions instead. The user may send new
  screenshots: add them to that README section.
- True stories: ONE web search (two max) to verify names, dates, numbers and the ending. If a detail can't be
  verified, leave it out or say "según se cuenta".
- Reddit-style stories: retell in your own words, change names and places, never copy the post.
- Keep a "Historias usadas" list in `historias-club/README.md` (title, date, views later). Never repeat.

---------------------------------------------------------------------------------------------------
## 7. Script rules (Spanish, Latin American neutral, "tú")
- ~2.25 words/s with `SPEED=0.95` incl. the pauses between lines (measured 2026-11-29) -> **90 s ≈ 200 words, 120 s ≈ 270 words.** 22-35 lines.
- Short sentences (max ~14 words). One idea per line. Present tense for the action ("Es 1941. Un hombre entra...").
- Beat sheet (seconds for a 100 s video):
  1. **0-3 Hook:** the most shocking fact as a bold claim or question, max 9 words.
     e.g. "Este hombre engañó a Hitler… y Hitler le dio una medalla."
     If the story is well known, use the 3-step copywriter hook: bold claim -> brush aside what everybody already
     knows -> the angle almost nobody knows.
  2. **3-20 Setup, straight away:** who, where, when (date-stamped label). **NEVER a line that teases the ending or
     asks people to stay ("el final te va a volar la cabeza", "quedate hasta el final", "no vas a creer lo que pasó"):
     the user dislikes it (2026-11-30). Tell the story from the first second.**
  4. **25-45 The secret:** the first sign something is off.
  5. **45-50 Re-hook:** "Pero eso no era lo peor…" / "Y acá todo se dio vuelta."
  6. **50-80 Escalation:** 2-3 beats, each darker, each with an evidence insert.
  7. **80-92 Twist:** silence beat, red object, pull-out.
  8. **92-100 Aftermath + loop:** one or two lines of what happened next, then a line that leads back to the
     hook — and the video ENDS there, abruptly. **No outro: no "Seguí a Historias Club", no "gracias por ver", no
     subscribe request** (anything that signals the end makes people swipe before it ends and hurts retention;
     user, 2026-11-30). The follow call goes in the description.
- Animation has no face to hold people, so pacing does all the work: cut every dead second, something new on
  screen every ~2 s.
- Numbers and names spoken simply ("veintisiete espías que no existían").
- Claude approves the script itself unless the user asks to see it.

---------------------------------------------------------------------------------------------------
## 8. Shot plan
- 90-120 s -> **32-45 shots**, 2-3.5 s each (hook shot ≤ 2.5 s).
- Shot types to rotate: establishing (dark place + one light) · close-up eyes · insert/evidence (letter, photo,
  map with moving arrow, telegram, stamp "SECRETO" / "TRAIDOR" / "CASO CERRADO") · silhouette reveal ·
  POV flashlight · two-shot confrontation · host reaction (small, bottom-left, lit by phone).
- **Shot 0** = the twist object or the main character in light + the hook question as `label(..., at=None)`,
  visible from frame 1.
- Evidence inserts use `bg="paper"` tinted sepia, typewriter-style labels, the red object if relevant.
- Template (tested: `historias-club/tests/test-clip-engine.py`):
```python
SCRIPT = ["¿Sabías que este hombre engañó a *Hitler*?", "Es 1941, en Lisboa. ...", ...]
VOICE, LANG = "gemini:Orus", "es"
MUSIC, CAPTIONS_STYLE = "noir", "historias"
STYLE = dict(cel=1, grain=1, boil=1, vignette=0.8)
LAMP = (790, 1175)
SHOTS = [
  shot(0, *spy(450, 1437, 1.9, "smug", flip=True, lookAt=(610, 1345), rim=("#ffd27a", *LAMP), cast=(*LAMP, 1.55)),
       art("desk1940(1400, {depth: 130})"), art("redClue(telegram(610, 1345, 0.8, -8))"), art("deskLamp(790, 1335, 1.1)"),
       art("light(790, 1175, 1100, '#ffb347', {cone: [95, 120], flicker: 1, spill: 0.7, spillK: 0.95, spillAt: [-220, -300], glow: 0.38, cut: 1415})"),
       art("darkness(0.88)"), label("¿Engañó a Hitler?", None, 540, 300, size=70), bg="office1940", move="push"),
  shot("1941", ..., label("LISBOA · 1941", None, 330, 250, size=52), bg="street", tr="wipe"),
  shot("Y", ..., hush("alemanes"), shake("alemanes", amp=10), bg="bunker", tr="cut", move="pull"),
  shot("Porque", ..., bg="office1940", tr="match"),   # last shot = the loop line back to the hook, no host outro
]
```

---------------------------------------------------------------------------------------------------
## 9. QA before rendering (read `qa/sheet.png` once)
- [ ] Shot 0 readable at thumbnail size, hook text visible from frame 1.
- [ ] No frame too dark (the sheet prints `DARK nn%` in red under any frame below 18%); faces and key object lit.
- [ ] Only one red item per shot; red appears on the twist.
- [ ] Nothing important under the captions or the right-side Shorts buttons.
- [ ] Captions in Spanish with ¿ ¡ and accents; key word red.
- [ ] No gore, no real symbols, no photo likenesses.
- [ ] Re-hook around the middle, silence beat before the twist, loop line at the end — and nothing after it.

---------------------------------------------------------------------------------------------------
## 10. Render and publish
- `python3 make.py spec.py` -> check sheet -> `python3 make.py spec.py --video NAME` (lit scenes ~105 ms/frame on
  2 CPUs: 90 s ≈ 9-10 min; run it in the background with timeout 900000).
- Save: `historias-club/videos/NAME-1080p.mp4`, `historias-club/specs/NAME.py`; commit + push.
- **The user uploads the videos HIMSELF (2026-11-30): never publish or schedule through vidIQ.** Each run makes the
  video, pushes it and reminds him (SendUserFile with the mp4 + SendUserMessage + PushNotification) with the slot time,
  the download link and copy-paste blocks: YouTube title, description, tags and the TikTok caption.
  **Schedule (user, 2026-11-30): one story every 12 h, published at 08:15 and 20:15 Argentina time** by a scheduled
  task that starts ~1 h 45 min earlier; it makes a new video and sends the reminder.
  YouTube: public, category 24 (Entertainment). TikTok: PUBLIC_TO_EVERYONE, comments on, isAiGenerated true.
- **Title:** ≤ 60 chars, curiosity + real name/event, Spanish, 1 emoji max.
  e.g. "El español que engañó a Hitler 🕵️".
- **Description:** 2 lines of hook + "Historia real. Seguí a Historias Club para más." + 3-5 hashtags (`#historias #misterio #historiareal
  #shorts` + one topical).
- After publishing, add the story to "Historias usadas" with the links.
- After the first 5-6 published videos, read their retention: early drop = hook, mid drop = the middle drags,
  drop at the end = something signals the end. Fix the next scripts accordingly and note it in the changelog.

---------------------------------------------------------------------------------------------------
## 11. Never
"Stay till the end" / ending-teaser lines (user's rule) · gore or wounds · glorifying criminals (show the consequences) · real regime symbols · real photos or logos ·
copying Reddit posts word for word · invented facts presented as real · wedding drama · bright cheerful
daylight scenes (except one contrast shot) · more than one red item · opening on the host alone.

---------------------------------------------------------------------------------------------------
## 12. Worked example (first story, facts to verify with one search)
**Garbo — Joan Pujol García:** Spaniard who offered himself as a spy to the British, was rejected, became a
German agent instead and fed them invented reports from a network of fictional sub-agents; later worked for
MI5 and helped convince the Germans that D-Day (Normandy) was a decoy. Decorated by both sides, faked his
death and disappeared; found decades later.
Beats: hook (medal from both sides) · Barcelona/Lisbon, rejected by the British · invents reports with a
tourist guide and maps · the fake network grows (labels counting agents) · re-hook "y entonces llegó el Día D" ·
the decoy message (red telegram) · Germans keep troops waiting · twist: both medals side by side, one red ·
aftermath: faked death, found years later · loop back to the hook.

---------------------------------------------------------------------------------------------------
## Changelog
- v1 2026-11-29: style brief.
- v2 2026-11-29: full recipe — Phase 0 engine tasks, lighting system, readability and safe zones, cast,
  script timings, shot plan, QA, publishing, worked example.
- 2026-11-29: Phase 0.6 lighting + 0.8 office1940 built; style test frame `tests/test-office-1941.png` approved by the user.
- 2026-11-29: Voice switched to Gemini "Orus" (user's choice after comparing Kokoro, Piper, Chatterbox and 5 Gemini voices).
- 2026-11-29: Phase 0 complete (Spanish voice with exact word/phoneme timing, historias captions + labels, noir/tension,
  host, 5 more bgs, hush). Lighting moved to a small canvas: 270 -> ~115 ms/frame. Sheet flags frames under 18%.
- 2026-11-30: from two vidIQ videos (user's request): no host outro (end on the loop line, follow call in the
  description), demand check before picking a story, 3-step hook, retention review after 5-6 videos.
  Applies to new videos only (Garbo and Ropero were already uploaded by the user).
- 2026-11-30: user rule: no host intro / "the ending will blow your mind" lines; story starts after the hook.
  Garbo and Ropero re-cut without it. Twelve-hourly publishing routine (scheduled task) created.
- 2026-11-29 video #1 Garbo (111 s, 34 shots): new pieces officer() archetype (generic uniform + cap), spy(moustache/beard/
  glasses), medal, typewriter, mapInsert/mapArrow, spyGrid, coinRain, soldierRow, photoFrame, newsClip, bg "dossier";
  art() code can use A (its anchor time). Lesson: anything anchored to a word that ends its line appears too late:
  show the subject from the shot start and anchor only the change.
- 2026-11-30 video #3 Goto (102 s, 42 shots, first one with no intro/outro): new lib.js pieces sunglasses, slickHair,
  suitTie, monkRobe, prayerBeads, scrubCap (all registered as wear in make.py WEAR), hospitalBed, ivPole, heartMonitor,
  organCooler, liverOrgan, passport, pacificMap (Tokyo -> Los Angeles flight), peopleGrid (icons that go dark one by one),
  fileFolder (opens to empty pages), doorSign, incense, memoirBook, bg "hospital". Improvement: the spec writes
  `T.cut[anchor]` instead of `T.cutN` and resolves it at the end (see specs/goto.py), so inserting shots never breaks timings;
  every shot ≤ ~4.5 s (split long lines into two shots). `art("''", at=..., sfx="knock(0.9)")` = a sound with no picture.
- 2026-12-01 video #4 Lustig (122 s, 48 shots, TikTok only): new lib.js pieces eiffelTower (rust/lit), cigar (wear, in WEAR),
  cashStack, wallSafe (door swings), sheetRope (knotted bedsheets), MAPP PARÍS/AUSTRIA. Lessons: in CAPTIONS_STYLE
  "historias" label(col=...) is the TAG background (never cream: the text vanishes); anchor a shot on the FIRST word of its
  line ("Le", "Dos", "día"), not on the key word, or the shot before swallows the line and the new shot lasts ~1 s.
- 2026-12-01 video #5 Cicerón (112 s, 46 shots, TikTok only): new lib.js pieces bowTie (wear, in WEAR), spyCamera, filmRoll,
  poundNote, keyMold, printPress, barbedWire, watchTower, buildingSketch, mapEast (Berlín -> Teherán/El Cairo map with MAPE places,
  ping rings and arrows); cashStack({sym: '£'}). Lesson: anchors match by PREFIX ("Lo" hits "los"): pick an anchor no word between
  the previous shot's start and it begins with (here "que").
- 2026-12-01: TikTok Creator Search Insights (user screenshots): unsolved real cases are the rising search; search phrase as a
  caption hashtag; "mafia"/"espías" are not useful search words.
- 2026-12-02 video #6 D. B. Cooper (117 s, 52 shots, TikTok only): new lib.js pieces bg "cabin" (airliner aisle, aftDoor()),
  bg "stormSky", bg "riverBank" (daylight contrast), jet727 (stair/vane/jolt/gear), bombCase, parachute (canopy or pack),
  planeSeat (back: 1 hides a guy's body = seated), clipTie, planeTicket, moneyBag, notepad (red circle), wantedPoster, lowball,
  rake, rottenBills. Lesson: Gemini ADDED an unscripted line ("¿Por qué? Porque hasta hoy nadie sabe quién era.") inside a 4 s
  pause: after the first make, run `python3 ../historias-club/tools/vo_fix.py` (finds gaps with speech) and `--cut A-B --squeeze`.
  Stamps hold ~9 characters at zoom 1: longer text -> label(..., size=).
- 2026-12-02 video #7 Al Capone (125 s, 47 shots, TikTok only): new lib.js pieces ledger (red cover, or open pages with a red ring
  drawn around the key line), juryBox (swap: the bribed jury slides out, a new one slides in), gavel (ang > 0 raises it), judgeBench,
  badge, roomKey, greyhound (racing, legs cycle), sigCards (a magnifier sweeps signature cards, the match lights gold), bgs "courtroom"
  and "hotelHall". Lessons: put door signs above the door frame (hats hide them); no move="push" on a shot with an 8-9 letter stamp.
- 2026-12-03 video #8 Paso Diátlov (130 s, 50 shots, TikTok only): new lib.js pieces bgs "snowSlope", "snowForest", "tentInside" (+ tentSlits),
  pineSnow, tent1959 (cut/sag/lit/snow), footprints, campfire, geiger, slopeSection (2021 avalanche diagram: load/wind/crack/slide), simScreen,
  crashCar, clapper (red), ribXray, uralMap (MAPU), valenki, parkaPile, snowFall (fx), knitHat (wear, in WEAR); sfx wind(), rip(), geiger().
  Improvement: new pieces checked first in ONE still.py test sheet with numeric anchors (no voice spent), then the real make. Lesson: Orus
  read ~2.15 words/s here (296 words = 137 s): run vo_fix.py --squeeze (−7.5 s) and aim for ~260 words.
- 2026-12-03 video #9 Frank Abagnale (103 s, 43 shots, TikTok only): new lib.js pieces pilotCap, pilotJacket, labCoat, kepi (wear, in WEAR),
  bankCheck (red: 1 = clue), inmateCard (mugshot + typed fields, hi = red ring on the dates), typedSheet (records with a blank row), archiveBox,
  bgs "cell" (moon window), "archive" (shelves, bulb), "cinema" (screen 110..970 x 300..900) + screenSky(t, {title|night}) to show "the film" with
  guys on the screen. Lesson: Gemini READ THE STYLE PROMPT ALOUD ("...ritmo rápido, pero natural. No hay pausas largas") after a line ending in
  "…"; the aligner stretched one word over it (7 s) so the gap check missed it -> vo_fix.py now also flags stretched words (> 1.6 s).
  Avoid ending a mid-story line with "…" before a short follow-up line.
- 2026-12-04 video #10 Fuga de Alcatraz (105 s, 47 shots, TikTok only): new lib.js pieces bg "bay" (SF Bay at night, city lights, moon path) +
  alcatraz(x, y, sc, t, {lit, lamp}) island (lighthouse lamp at local (-240,-352) for a sweeping light cone), bg "police2013" (office1940 with a 2013
  calendar), sinkWall (vent dug out: hole/open/card/stuck), spoon, drill, dummyHead (paint/hair), dummyBed (fall: the head rolls off), soapBar,
  toiletRoll, accordion, raft (back/front parts: riders sit between, the water band hides their legs), paddle, handLetter (red letter, write 0..1),
  bayMap, oldPhoto. Improvement: a mid-shot event on a word = two copies of the item, art(..., at="shotword-0.6", out="word-0.22", sfx=None) + art(..., at="word",
  sfx=None) using A (the anchor time) in the second (out= only works on items that have at=), so the shot can start one word earlier. Lessons: stamps fit ~6 characters (longer -> label()); a 2-letter shot
  anchor ("La") hit "la" in the line before ("Y la inflan") -> anchor on a rarer word ("noche").
- 2026-12-04 video #11 Robo de la Mona Lisa (99 s, 45 shots, TikTok only): new lib.js pieces bgs "louvre" (red gallery, skylight; hang monaLisa at 540,700),
  "stairs" (stone service stairwell, wall lamp 300,560), "office1911"/"office1913" (office1940 with that calendar), monaLisa (pegs/glass/empty = 4 pegs + pale patch/
  frameOnly/frame 0), woodTrunk (open, show = the painting inside), woodTable, thumbPrint, printCard (1909 police card, hi = red ring on the thumb box), workSmock,
  beret, sailorStripes (wear, in WEAR). Improvement: the T.cut resolver in the spec also takes `T.cut[Pero#3]` (n-th shot with the same anchor word). Lessons: Gemini
  read the style prompt aloud again (16 s, after "meses.", a line with no "…") -> vo_fix --cut; and when Gemini changes a word ("les" for "le") the aligner can
  collapse the whole line to ~0 s (vo_fix reports it as EXTRA SPEECH): patch that line's word times in vo/take1.orig.json from the speech segments BEFORE --cut/--squeeze.
- 2026-12-05 video #12 Anna Anderson / Anastasia (111 s, 45 shots, TikTok only): new lib.js pieces bg "canal" (Berlin canal at night: bridge, water,
  cobbled quay + lamp, light 790,520), bg "office1927", dressSkirt + clocheHat (women's wear, in WEAR), portraitPhoto (sepia portrait: pearls/scarf/scar/q/fade/red),
  familyPhoto (family of 7, ring/fade/gone), grenade, sampleJar (red label = clue), dnaGel (DNA lanes: cmp/p/no X/match red), urn, digPit. A crown drawn at
  (x, y - 392*sc, 0.85*sc) with at= pops onto a guy's head. Lesson: Gemini read the style prompt aloud AGAIN and then repeated the line before it; find exact cut
  points with a 50 ms RMS scan of vo/take1.orig.wav (speech > -35 dB, silence < -60 dB) and cut from mid-silence to mid-silence.
- 2026-12-05 video #13 Mata Hari (109 s, 44 shots, TikTok only): new lib.js pieces headJewel (dancer headdress, wear, in WEAR), glassCase (museum bell jar, cloth 0..1 = exhibit/empty),
  bgs "theatre" (operaStage red curtains, spotlight 540,140) and "office1916". Improvement: office(..., top=[...]) draws desk props AFTER desk1940 (cash, telegram, typewriter
  placed before the desk were hidden) and blackout(word, offset) = black frame + one white flash for an off-screen death. Lesson: vo_fix flags "1917." as EXTRA SPEECH when
  the aligner gives the year too little time (the gap is just "...diecisiete"): extend that word's end in vo/take1(.orig).json instead of cutting.
- 2026-12-06 video #14 Hiroo Onoda (117 s, 43 shots, TikTok only): new lib.js pieces bg "jungle" (night jungle, moon 760,330) + palmTree, fernClump; wear
  fieldCap (cap with star + neck flaps), slungRifle, shaggyHair, packStraps (in WEAR); rifle, capProp (a cap lying on the ground), leaflet (o.red = the red
  order), leafletRain, muzzleFlash + flashK (off-screen gunshot: use flashK as a light's k), nipaHut, bulletTrain, katana, panda, yeti ({sil} = dark with glinting
  eyes), phMap (Tokio -> Lubang); sfx gunshot(n, gap). Lessons: small olive props on the dark jungle floor vanish at thumbnail size (two caps at sc 0.9) -> sc ≥ 1.3, a lighter
  colour, keep them above y 1620 (captions); Gemini repeated two lines (vo_fix EXTRA SPEECH) -> RMS scan + --cut; a twist line that ends a line with no pause gets a 0.6 s shot ->
  start the twist shot a few words earlier and let it run into the next line.
- 2026-12-06 video #15 Vuelo 19 (116 s, 41 shots, TikTok only): new lib.js pieces bgs "nightSea"/"daySea"/"duskSea" (seaLayers: open sea, moon or sun path),
  "airfield" (1945 naval air station, the daylight contrast), "seabed" (light it with a cone from the top = ROV lamp), avenger (o.wreck/ghost/lit/tilt), mariner (flying boat,
  o.beam), tankerShip, fireBurst (+ a light with k: flashK), compassDial (o.spin), cockpitPanel (o.fuel, o.frame = canopy posts), radio1945 (on/talk/stat), flightHelmet
  (wear, in WEAR), floridaMap (route/path/keys ?/cross X/here/find rings), bermudaMap (tri draws the triangle), sonarScreen (hits), serialCard (red ≠). Improvement: radio
  quotes get a face with a cockpit close-up (spec helper cockpit(): pilot sc 2.6 behind cockpitPanel(540, 1330, 1, t, {frame: 1}) lit from the dials). Lessons: a shot
  anchor "Estaba" also matched "estaba" in the line before ("Pero no estaba ahí") -> "Estaba#2" (T.cut[Estaba#2] works); vo_fix rebuilds from take1.orig.json, so
  fix word times ("1945." too short again) THERE before --squeeze (−5.6 s here); newsClip heads fit ~10 characters.
- Improve one thing per video; note each improvement here in one line.
