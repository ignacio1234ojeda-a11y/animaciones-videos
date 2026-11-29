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
  (`host()` in `historias-club/branding/brand.js`). He is the narrator: he opens and closes every video
  and appears small in 1-2 mid beats reacting. He never acts inside historical scenes.

---------------------------------------------------------------------------------------------------
## 1. PHASE 0 — one-time engine work (do this before the first video, then delete this section's TODOs)
The shared engine is built for Culture With Data (English, yellow captions, bright scenes). Add these as
OPTIONS whose defaults keep Culture With Data renders byte-identical.

| # | Task | Acceptance |
|---|------|-----------|
| 0.1 | Spanish voice: `tts.py` is English-only (misaki). Add a `--lang es` path: phonemes from espeak-ng `es-419` (`espeakng_loader` + `phonemizer-fork`), voice `em_alex` (`.bin` from huggingface onnx-community/Kokoro-82M-v1.0-ONNX/voices). | "¿Sabías que este hombre engañó a Hitler?" sounds natural, accents correct. |
| 0.2 | Spec globals in `make.py`: `VOICE = "em_alex"`, `LANG = "es"`, `SPEED = 0.95` (default stays `am_puck` / en). | Old specs render unchanged. |
| 0.3 | Visemes: map Spanish IPA (a e i o u, m b p, f, s, r, l) to the existing viseme mouth. | Mouth closes on m/b/p, rounds on o/u. |
| 0.4 | Caption style option `CAPTIONS_STYLE = "historias"`: font Poppins 800 upright (not italic), fill `#f2efe6`, ink stroke, the KEY word of each chunk in red `#d7263d`, 2-3 words per chunk, same y `1796`. Keep `¿ ¡` and accents. | Readable on a dark frame at phone size. |
| 0.5 | Music moods in `sfx.py` MOODS: `"noir"` (slow minor, low piano + brushed hi-hat, ~70 bpm) and `"tension"` (drone + pulse + heartbeat swells). | Ducks under voice, no melody fighting the narration. |
| 0.6 | Lighting system in `lib.js` (see section 3). | One call lights a scene. |
| 0.7 | Move `host()` into the END of `lib.js` as `host(x,y,sc,expr,pose,...)` built on `guy()` so he talks, blinks and poses like `captain()`. | `host()` works inside `shot()` with `ch=[...]`. |
| 0.8 | New backgrounds via `bg=`: `"nightRoom"`, `"forest"`, `"street"` (rain-wet, streetlight), `"bar"`, `"bunker"`, `"office1940"`. Layered with parallax like the existing ones. | Each looks right with one light and the vignette. |

Commit Phase 0 separately with message `historias-club: phase 0 engine options`.
**Status 2026-11-29:** 0.6 done; 0.8 done for `"office1940"` only (other bgs pending); 0.1-0.5 and 0.7 pending.
Also built for the style test: `spy(x,y,sc,expr,...)` helper in `make.py` (trench coat + fedora, attached wear),
`guy(..., skin=, rim=(col,lx,ly), cast=(lx,ly,len[,lie]))`, props `desk1940 deskLamp telegram ashtray folderStack`,
and `engine/still.py SPEC OUT.png [t]` = one frame without voice (spec with numeric anchors, see
`historias-club/tests/test-office-1941.py`). Culture With Data renders verified byte-identical.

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
- Built (2026-11-29): `light()` only registers; the runtime draws darkness + glow + vignette after the shot's items
  (stamps/pops/counts stay above the dark, labels are never darkened). Extra light options: `spill`, `spillK`,
  `spillAt:[dx,dy]` (move the soft spill onto the subject/wall), `cut: y` (light does not reach below y, e.g. desk front),
  `glow`. Recipe for a desk scene: see `historias-club/tests/test-office-1941.py`.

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
- True stories: ONE web search (two max) to verify names, dates, numbers and the ending. If a detail can't be
  verified, leave it out or say "según se cuenta".
- Reddit-style stories: retell in your own words, change names and places, never copy the post.
- Keep a "Historias usadas" list in `historias-club/README.md` (title, date, views later). Never repeat.

---------------------------------------------------------------------------------------------------
## 7. Script rules (Spanish, Latin American neutral, "tú")
- ~2.4 words/s with `SPEED=0.95` -> **90 s ≈ 215 words, 120 s ≈ 290 words.** 22-35 lines.
- Short sentences (max ~14 words). One idea per line. Present tense for the action ("Es 1941. Un hombre entra...").
- Beat sheet (seconds for a 100 s video):
  1. **0-3 Hook:** the most shocking fact as a question or claim, max 9 words.
     e.g. "Este hombre engañó a Hitler… y Hitler le dio una medalla."
  2. **3-8 Host:** "Esta historia es real, y el final te va a volar la cabeza."
  3. **8-25 Setup:** who, where, when (date-stamped label).
  4. **25-45 The secret:** the first sign something is off.
  5. **45-50 Re-hook:** "Pero eso no era lo peor…" / "Y acá todo se dio vuelta."
  6. **50-80 Escalation:** 2-3 beats, each darker, each with an evidence insert.
  7. **80-92 Twist:** silence beat, red object, pull-out.
  8. **92-100 Aftermath + loop:** one or two lines of what happened next, then a line that leads back to the
     hook, + "Seguí a Historias Club." (host).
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
- Template:
```python
VOICE, LANG, SPEED = "em_alex", "es", 0.95
MUSIC, CAPTIONS_STYLE = "noir", "historias"
STYLE = dict(cel=1, grain=1, boil=1)
SHOTS = [
  shot(0, art("office1940(0,0,1)"), *spy(540,1450,1.1,"smug"), art("light(700,820,520,'#ffb347',{flicker:1})"),
       art("redClue(telegram(560,1180,0.9))"), label("¿Engañó a Hitler?", None, 540, 300),
       bg="office1940", move="push"),
  # ...
]
```

---------------------------------------------------------------------------------------------------
## 9. QA before rendering (read `qa/sheet.png` once)
- [ ] Shot 0 readable at thumbnail size, hook text visible from frame 1.
- [ ] No frame too dark; faces and key object always lit.
- [ ] Only one red item per shot; red appears on the twist.
- [ ] Nothing important under the captions or the right-side Shorts buttons.
- [ ] Captions in Spanish with ¿ ¡ and accents; key word red.
- [ ] No gore, no real symbols, no photo likenesses.
- [ ] Re-hook around the middle, silence beat before the twist, loop line at the end.

---------------------------------------------------------------------------------------------------
## 10. Render and publish
- `python3 make.py spec.py` -> check sheet -> `python3 make.py spec.py --video NAME` (90 s ≈ 7 min render;
  run in the background with timeout 600000).
- Save: `historias-club/videos/NAME-1080p.mp4`, `historias-club/specs/NAME.py`; commit + push.
- Publish ONLY to the Historias Club YouTube and TikTok accounts (never ClipsZone or Culture With Data).
  If they are not connected in vidIQ yet, stop and ask the user to connect them. Schedule: ask the user once,
  then write it here.
- **Title:** ≤ 60 chars, curiosity + real name/event, Spanish, 1 emoji max.
  e.g. "El español que engañó a Hitler 🕵️".
- **Description:** 2 lines of hook + "Historia real." + 3-5 hashtags (`#historias #misterio #historiareal
  #shorts` + one topical).
- After publishing, add the story to "Historias usadas" with the links.

---------------------------------------------------------------------------------------------------
## 11. Never
Gore or wounds · glorifying criminals (show the consequences) · real regime symbols · real photos or logos ·
copying Reddit posts word for word · invented facts presented as real · wedding drama · bright cheerful
daylight scenes (except one contrast shot) · more than one red item · opening on the host alone.

---------------------------------------------------------------------------------------------------
## 12. Worked example (first story, facts to verify with one search)
**Garbo — Joan Pujol García:** Spaniard who offered himself as a spy to the British, was rejected, became a
German agent instead and fed them invented reports from a network of fictional sub-agents; later worked for
MI5 and helped convince the Germans that D-Day (Normandy) was a decoy. Decorated by both sides, faked his
death and disappeared; found decades later.
Beats: hook (medal from both sides) · host · Barcelona/Lisbon, rejected by the British · invents reports with a
tourist guide and maps · the fake network grows (labels counting agents) · re-hook "y entonces llegó el Día D" ·
the decoy message (red telegram) · Germans keep troops waiting · twist: both medals side by side, one red ·
aftermath: faked death, found years later · loop back to the hook.

---------------------------------------------------------------------------------------------------
## Changelog
- v1 2026-11-29: style brief.
- v2 2026-11-29: full recipe — Phase 0 engine tasks, lighting system, readability and safe zones, cast,
  script timings, shot plan, QA, publishing, worked example.
- 2026-11-29: Phase 0.6 lighting + 0.8 office1940 built; style test frame `tests/test-office-1941.png` (23% brightness).
- Improve one thing per video; note each improvement here in one line.
