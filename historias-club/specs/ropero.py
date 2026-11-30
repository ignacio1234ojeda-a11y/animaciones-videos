# Historias Club #2 — La mujer que vivía en su ropero (Kasuya, Fukuoka, Japón, 2008).
# Facts checked 2026-11-29 (AP via NBC/Dawn, ABA Journal, China Daily/Reuters, Daily Herald): man (57) living alone,
# food vanished from the fridge for months, cameras sending images to his phone, saw someone while he was out, police
# searched the locked house, woman (58) curled in the top compartment of a closet, mattress inside, took showers,
# "no place to live", entered ~a year earlier through an unlocked door, about a year "but not all the time", arrested
# for trespassing. "Thought he was a sleepwalker" only in later retellings -> "según se cuenta". Private people: no names.
# Render: cd engine && python3 make.py ../historias-club/specs/ropero.py --video ropero
SCRIPT = [
    "Alguien vivía dentro de su casa… y él no lo *sabía*.",
    "Fukuoka, Japón, 2008.",
    "Un hombre de cincuenta y siete años vive *solo* en su casa.",
    "O eso cree.",
    "Un día abre la heladera… y falta *comida*.",
    "Según se cuenta, hasta pensó que era *sonámbulo*.",
    "Pero la comida sigue desapareciendo. Mes tras mes.",
    "Entonces instala *cámaras* que mandan imágenes a su celular.",
    "Un día, mientras está afuera… le llega una *alerta*.",
    "En la pantalla, alguien camina por su casa.",
    "Pero eso no era lo peor.",
    "Llama a la *policía*. Piensa que es un ladrón.",
    "La casa está cerrada con llave.",
    "Los policías la revisan de punta a punta.",
    "La cocina. El baño. Nada.",
    "Hasta que abren el ropero de un cuarto.",
    "Y adentro, en el estante de arriba…",
    "hay una *mujer* acurrucada.",
    "Una *desconocida* de cincuenta y ocho años.",
    "Vivía ahí. Desde hacía un *año*.",
    "Había metido un colchón en ese espacio diminuto.",
    "Todo ese tiempo, él durmió a pocos metros de ella… sin *saberlo*.",
    "Comía de su heladera… y hasta se *bañaba* en su casa.",
    "Le dijo a la policía que no tenía dónde vivir.",
    "Un día, él había dejado la puerta sin llave… y ella entró.",
    "La arrestaron por entrar sin permiso.",
    "La policía dijo que vivió ahí cerca de un año… aunque no todo el *tiempo*.",
    "Así que esta noche, antes de dormir…",
    "¿Seguro que vives *solo*?",
    "Seguí a Historias Club.",
]
VOICE, LANG = "gemini:Orus", "es"
VOICE_STYLE = ("Narrate in neutral Latin American Spanish, like a YouTube Shorts storyteller of true creepy mystery stories: deep, low, "
               "captivating male voice, quiet and suspenseful, almost whispering in the scariest lines, brisk natural pace (no long pauses)")
MUSIC, CAPTIONS_STYLE = "tension", "historias"
STYLE = dict(cel=1, grain=1, boil=1, vignette=0.8)
CREAM = "#f2efe6"
CLOSET = (500, 360, 540, 1070)          # oshiire x0, y0, w, h -> upper compartment y 360..852, seam x 770 (the right half opens)
MOON = "light(290, 720, 1150, '#9fc3ff', {k: 0.85, glow: 0.2})"
ANDON = "light(140, 1360, 760, '#ffb347', {k: 0.9, flicker: 0.3})"


def man(x, y, sc, expr="flat", **kw):
    """the man who lived alone (ordinary clothes, glasses = his one trait)"""
    return [guy(x=x, y=y, sc=sc, expr=expr, body="#6b7d8f", legs="#3a3f48", skin="#e0c9ad", **kw), art(f"glassesRound({x}, {y}, {sc})")]


def woman(x, y, sc, expr="worried", **kw):
    return [guy(x=x, y=y, sc=sc, expr=expr, body="#7a6a7a", legs="#3a3a44", skin="#d9c3a6", **kw), art(f"longHair({x}, {y}, {sc})")]


def cop(x, y, sc, expr="flat", **kw):
    return officer(x, y, sc, expr, uniform="#26324a", cap="#1c2436", **kw)


def closet(open_="0", peek=1, inside="", low=0):
    x0, y0, w, h = CLOSET
    ins = f", inside: {inside}" if inside else ""
    return art(f"oshiire({x0}, {y0}, {w}, {h}, {open_}, {{peek: {peek}{ins}, lowOpen: {low}}})")


def flash(x, y, ang, width=30, k=1.0, sweep=0, r=1100):
    a = f"{ang} + {sweep} * Math.sin(t * 1.4)" if sweep else f"{ang}"
    return art(f"light({x}, {y}, {r}, '#fff2c4', {{cone: [{a}, {width}], spill: 0.18, spillK: 0.5, glow: 0.35, k: {k}}})")


NEST = "closetNest(905, 800, 0.78, {eyes: 1, look: 1})"
NEST_EMPTY = "closetNest(905, 800, 0.78, {woman: 0})"

SHOTS = [
    # 0 hook: he sleeps; in the closet behind him, a red cloth corner and two eyes in the dark
    shot(0, closet("0.05"), art("eyesInDark(770, 600, 1.3)"), art("futonSleeper(560, 1570, 1.15, t, {glasses: 1})"),
         art("andon(140, 1510, 1, 1)"), art(MOON), art(ANDON), art("darkness(0.86)"),
         label("¿VIVES SOLO?", None, 540, 260, size=70), bg="japanRoom", move="push"),
    # 2 Fukuoka 2008: the man at home, evening
    shot("Fukuoka", closet("0"), *man(330, 1640, 1.6, "flat", lookAt=(540, 900), ch=[("solo", dict(expr="smug"))]),
         art("andon(140, 1510, 1, 1)"), art(MOON), art(ANDON), art("darkness(0.82)"),
         label("FUKUOKA, JAPÓN · 2008", None, 380, 230, size=48), bg="japanRoom", tr="wipe", move=("pan", 120)),
    # 3 "or so he thinks": the closet seam, an eye blinks
    shot("eso", closet("0.05"), art("eyesInDark(770, 600, 1.3, {seed: 2})"), art(MOON), art("darkness(0.92)"),
         bg="japanRoom", tr="cut", cam=(1.4, 1.55), focus=(790, 640)),
    # 4 he opens the fridge (its light on his face)
    shot("abre", *man(450, 1600, 1.6, "flat", lookAt=(760, 1000), flip=True, ch=[("falta", dict(expr="confused"))]),
         art("fridge(780, 1520, 1.05, prog(t, T.cut3 + 0.2, T.cut3 + 0.8), {missing: 0.4})"),
         art("light(770, 950, 900, '#dfefff', {k: prog(t, T.cut3 + 0.2, T.cut3 + 0.8), glow: 0.35})"), art("darkness(0.9)"),
         bg="kitchen", tr="cut", move="push"),
    # 5 food is missing (inside the fridge, close)
    shot("falta", art("fridge(780, 1520, 1.05, 1, {missing: 0.45 + 0.1 * prog(t, T.cut4, T.cut4 + 1.5)})"),
         art("light(770, 950, 900, '#dfefff', {k: 1, glow: 0.35})"), art("darkness(0.9)"), pop("?", "comida", x=700, y=760, size=160, col=CREAM),
         bg="kitchen", tr="cut", cam=(1.35, 1.45), focus=(760, 900)),
    # 6 sleepwalker?
    shot("Según", *man(450, 1600, 1.6, "confused", lookAt=(540, 700), flip=True),
         art("fridge(780, 1520, 1.05, 1, {missing: 0.55})"), art("light(770, 950, 900, '#dfefff', {k: 1, glow: 0.35})"), art("darkness(0.9)"),
         label("¿SONÁMBULO?", "sonámbulo", 540, 300, size=64), bg="kitchen", tr="cut"),
    # 7 month after month
    shot("sigue", art("fridge(780, 1520, 1.05, 1, {missing: 0.55 + 0.4 * prog(t, T.cut6, T.cut6 + 3)})"),
         art("wallCalendar(330, 820, 1.4, ['MAR', 'ABR', 'MAY', 'JUN'][Math.min(3, Math.floor((t - T.cut6) * 1.4))], '2008')"),
         art("light(770, 950, 900, '#dfefff', {k: 1, glow: 0.35})"), art("light(330, 820, 500, '#ffb347', {k: 0.7})"), art("darkness(0.9)"),
         label("MES TRAS MES", None, 540, 300, size=60), bg="kitchen", tr="cut", move="push"),
    # 8 he installs cameras
    shot("instala", *man(560, 1640, 1.6, "determined", lookAt=(880, 430), flip=True, pose="point"), closet("0"),
         art("securityCam(880, 430, 1.1*k, 25, t)", at="cámaras", reveal=(880, 430)), art("andon(140, 1510, 1, 1)"), art(ANDON), art(MOON),
         art("darkness(0.84)"), bg="japanRoom", tr="cut"),
    # 9 the feed on his phone (empty room)
    shot("mandan", art("phoneFeed(540, 960, 1.05, t, {time: 'CAM 1  14:32'})"), art("light(540, 960, 900, '#cfe2ff', {k: 0.9, glow: 0.25})"),
         art("darkness(0.9)"), bg="#141a26", tr="cut", move="push"),
    # 10 one day, while he's out... an alert
    shot("mientras", *man(500, 1640, 1.6, "flat", ch=[("alerta", dict(expr="surprised", lookAt=(540, 760)))]),
         art("light(790, 532, 1300, '#ffd27a', {cone: [90, 80], spill: 0.62, spillK: 0.85})"), shake("alerta", amp=6),
         bg="street", tr="wipe", move=("pan", 120)),
    # 11 someone walks through his house
    shot("pantalla", art("phoneFeed(540, 960, 1.05, t, {alert: prog(t, T.cut10, T.cut10 + 0.4), ghost: prog(t, T.cut10 + 0.6, T.cut11), time: 'CAM 1  14:47'})"),
         art("light(540, 960, 900, '#cfe2ff', {k: 0.9, glow: 0.25})"), art("darkness(0.9)"), bg="#141a26", tr="cut", move="push"),
    # 12 re-hook: host, small, bottom-left, lit by his phone
    shot("Pero", closet("0.05"), art("eyesInDark(770, 600, 1.3, {seed: 3})"), art(MOON), art("darkness(0.9)"),
         *host(200, 1720, 0.95, "worried", lookAt=(770, 600)), bg="japanRoom", tr="cut"),
    # 13 he calls the police (a blue light pulses)
    shot("Llama", *man(500, 1640, 1.6, "worried", lookAt=(540, 760)),
         art("light(790, 532, 1300, '#ffd27a', {cone: [90, 80], spill: 0.62, spillK: 0.85})"),
         art("light(960, 1100, 900, '#4a7dff', {k: 0.35 + 0.35 * (Math.sin(t * 9) > 0), glow: 0.4})"),
         label("POLICÍA", "policía", 540, 300, size=64), bg="street", tr="cut"),
    # 14 the house is locked
    shot("cerrada", art("bgDoor(540, 1480, 1.2, 0, '#7a5538')"), art("light(540, 700, 900, '#9fc3ff', {k: 0.7})"),
         art("darkness(0.86)"), label("CERRADA CON LLAVE", None, 540, 300, size=56), stamp("LLAVE", "llave", x=560, y=1000, col=CREAM),
         bg="#26324a", tr="cut", move="push"),
    # 15 the police search it, top to bottom (flashlights)
    shot("revisan", *cop(300, 1650, 1.6, "flat", lookAt=(800, 900), flip=True), *cop(160, 1720, 1.5, "flat", lookAt=(800, 900), flip=True),
         closet("0"), flash(400, 1460, -30, 30, sweep=25), art(MOON), art("darkness(0.86)"), bg="japanRoom", tr="cut", move=("pan", 140)),
    # 16 kitchen, bathroom: nothing
    shot("cocina", art("fridge(780, 1520, 1.05, 0)"), flash(80, 1300, -10, 28, sweep=30), art(MOON), art("darkness(0.86)"),
         bg="kitchen", tr="cut"),
    # 17 until they open the closet in a room
    shot("Hasta", *cop(380, 1660, 1.7, "determined", lookAt=(800, 700), flip=True), closet("0.04 + 0.05 * prog(t, T.cut16 + 1, T.cut17)"),
         flash(470, 1460, -55, 30), art(MOON), art("darkness(0.86)"), bg="japanRoom", tr="cut", move="push"),
    # 18 inside, the top shelf (the door slides; the dark; the music cuts before 'mujer')
    shot("adentro", closet("0.1 + 0.85 * prog(t, T.cut17 + 0.2, T.cut17 + 1.6)", inside=NEST),
         flash(470, 1460, -62, 26, k=0.75), art(MOON), art("darkness(0.88)"), hush("mujer"), bg="japanRoom", tr="cut", cam=(1.2, 1.3), focus=(870, 700)),
    # 19 TWIST: a woman curled up on the shelf (light on her face, red mattress)
    shot("mujer", closet("1", inside=NEST), flash(470, 1460, -45, 34, r=1300), art(MOON),
         art("darkness(0.84)"), shake("mujer", amp=10), bg="japanRoom", tr="zoom", cam=(1.6, 1.7), focus=(890, 720)),
    # 19b a 58-year-old stranger
    shot("desconocida", closet("1", inside="closetNest(905, 800, 0.78, {eyes: 1, look: 0})"), flash(470, 1460, -45, 34, r=1300), art(MOON),
         art("darkness(0.84)"), label("UNA DESCONOCIDA · 58 AÑOS", None, 540, 260, size=46), bg="japanRoom", tr="cut", cam=(1.3, 1.4), focus=(870, 700)),
    # 20 she lived there, for a year (pull out)
    shot("Vivía", closet("1", inside="closetNest(905, 800, 0.78, {eyes: 1, look: -1})"), *cop(300, 1660, 1.6, "surprised", lookAt=(880, 700), flip=True),
         flash(400, 1460, -40, 36, r=1300), art(MOON), art("darkness(0.84)"), label("1 AÑO", "año", 760, 1000, size=90, col="#0d1326"),
         bg="japanRoom", tr="cut", move="pull"),
    # 21 a mattress in that tiny space
    shot("colchón", closet("1", inside="closetNest(905, 800, 0.78, {eyes: 0.4, look: 0})"), flash(470, 1460, -45, 40, r=1300), art(MOON), art("darkness(0.84)"),
         bg="japanRoom", tr="cut", cam=(1.45, 1.55), focus=(870, 700)),
    # 21b all that time he slept a few metres from her (the hook frame again, eyes in the seam)
    shot("Todo", closet("0.05"), art("futonSleeper(560, 1570, 1.15, t, {glasses: 1})"), art("andon(140, 1510, 1, 1)"), art(MOON), art(ANDON),
         art("darkness(0.86)"), art("eyesInDark(770, 600, 1.3, {seed: 6})"), bg="japanRoom", tr="match", move="push"),
    # 22 she ate from his fridge (reconstruction, at night)
    shot("Comía", *woman(450, 1600, 1.6, "worried", lookAt=(760, 1000), flip=True),
         art("fridge(780, 1520, 1.05, 1, {missing: 0.6})"), art("light(770, 950, 900, '#dfefff', {k: 1, glow: 0.35})"), art("darkness(0.9)"),
         bg="kitchen", tr="wipe"),
    # 23 ...and even showered in his house (light and steam behind a door)
    shot("bañaba", art("light(200, 1050, 800, '#ffe3a8', {k: 0.9})"), art("fogBand(1050, 30, {op: 0.25})"), art("fogBand(800, 18, {op: 0.2})"),
         art("darkness(0.88)"), bg="nightRoom", tr="cut", move="push"),
    # 24 she told the police she had nowhere to live
    shot("dijo", art("light(540, 760, 1350, '#ffd27a', {k: 0.95, glow: 0.25})"), art("darkness(0.8)"), art("photoFrame(540, 900, 1.4, -3, 0)"),
         label("“NO TENÍA DÓNDE VIVIR”", "dónde", 540, 1360, size=50), bg="dossier", tr="cut", move="push"),
    # 25 one day he left the door unlocked... and she came in
    shot("puerta", art("bgDoor(540, 1480, 1.2, 0.35 * prog(t, T.cut26 + 0.3, T.cut26 + 1.5), '#7a5538')"),
         *woman(560, 1700, 1.4, "worried", lookAt=(540, 1000), ch=[("entró", dict(x=540, y=1560, pose="walk"))]),
         art("light(540, 700, 1000, '#ffb347', {k: 0.7})"), art("darkness(0.88)"), bg="#26324a", tr="cut"),
    # 26 arrested for trespassing
    shot("arrestaron", *cop(260, 1650, 1.6, "flat", lookAt=(540, 900), flip=True), *woman(540, 1660, 1.6, "worried", lookAt=(540, 1300)),
         *cop(820, 1650, 1.6, "flat", lookAt=(540, 900)), closet("1", inside=NEST_EMPTY), art(MOON), art("andon(140, 1510, 1, 1)"), art(ANDON),
         art("darkness(0.84)"), label("ARRESTADA", None, 540, 260, size=60), bg="japanRoom", tr="cut"),
    # 27 about a year... but not all the time (the empty nest; the door slides shut)
    shot("policía", closet("1 - 0.9 * prog(t, T.cut29 - 1.6, T.cut29 - 0.2)", inside=NEST_EMPTY), flash(470, 1460, -45, 38, k=0.8, r=1300), art(MOON),
         art("darkness(0.86)"), bg="japanRoom", tr="cut", cam=(1.25, 1.35), focus=(870, 700), move="push"),
    # 28 loop: tonight, before you sleep...
    shot("Así", closet("0.05"), art("futonSleeper(560, 1570, 1.15, t, {glasses: 1})"), art("andon(140, 1510, 1, 1)"), art(MOON), art(ANDON),
         art("darkness(0.86)"), art("eyesInDark(770, 600, 1.3, {seed: 1})", at="dormir"), bg="japanRoom", tr="match", move="pull"),
    # 29 are you sure you live alone?
    shot("Seguro", closet("0.05"), art("eyesInDark(770, 600, 1.5, {seed: 4})"), art(MOON), art(MOON), art("darkness(0.86)"), shake("solo", amp=6),
         bg="japanRoom", tr="cut", cam=(1.5, 1.6), focus=(790, 640)),
    # 30 host outro... and two eyes in the door behind him
    shot("Seguí", *host(560, 1650, 1.6, "smug", pose="wave", lookAt=(540, 900)), art("eyesInDark(200, 1060, 1.1, {seed: 5})", at="Club"),
         art("light(700, 520, 900, '#9fc3ff', {cone: [115, 70], k: 0.8, spill: 0.4})"), bg="nightRoom", tr="whip"),
]
