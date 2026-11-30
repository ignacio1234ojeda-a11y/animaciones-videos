# Historias Club #3 — Tadamasa Goto, el jefe de la yakuza que cambió secretos por un hígado.
# Facts checked 2026-11-30 (Wikipedia "Tadamasa Goto", NBC/LA Times 2008): Goto-gumi (Yamaguchi-gumi affiliate); visa in 2001
# in exchange for leads on yakuza activity in the US; liver transplant July 2001 at UCLA Medical Center by a world-renowned
# surgeon; US$100,000 donation; 186 people died in the LA region waiting for a liver that year; 4 Japanese gang figures got
# livers there (2000-2004); ex-FBI chief Jim Stern: "I don't think Goto gave the bureau anything of significance";
# LA Times story May 2008; Jake Adelstein (Tokyo Vice) says he was warned Goto wanted him dead; expelled Oct 2008; became a
# Buddhist priest; memoir "Habakarinagara" (2010), royalties to charity; died 8 Feb 2026, aged 83.
# Demand: "El jefe yakuza que consiguió un hígado nuevo gracias al FBI" (Conspiraciones Ocultas, 2.3K subs) 26.3K views, 2502x.
# Render: cd engine && python3 make.py ../historias-club/specs/goto.py --video goto
SCRIPT = [
    "Un jefe de la yakuza cambió secretos por un *hígado*.",
    "Japón. Tadamasa Goto es uno de los mafiosos más temidos del país.",
    "Pero tiene un enemigo que no puede asustar.",
    "Su propio *hígado*.",
    "Se está muriendo. Necesita un trasplante urgente.",
    "Y en Japón casi no hay *donantes*.",
    "Los mejores cirujanos están en *Estados Unidos*… donde un mafioso no puede entrar.",
    "Entonces hace algo impensable para un mafioso.",
    "Golpea la puerta del *FBI*.",
    "Les ofrece secretos de la yakuza… a cambio de una *visa*.",
    "Y el FBI dice que *sí*.",
    "Julio de 2001. Goto entra a un hospital de *Los Ángeles*.",
    "Lo opera uno de los mejores cirujanos de hígado del mundo.",
    "Sobrevive… y deja una donación de cien mil *dólares*.",
    "Pero eso no era lo peor.",
    "Ese año, ciento ochenta y seis personas murieron en Los Ángeles esperando un *hígado*.",
    "Y en ese hospital, otros tres *mafiosos* japoneses recibieron uno.",
    "¿Y los secretos que le prometió al *FBI*?",
    "Un exjefe del FBI dijo que Goto no les dio *nada* importante.",
    "Él tuvo su hígado… y el FBI se quedó con las manos *vacías*.",
    "En 2008, un diario de Los Ángeles destapa *todo*.",
    "Un periodista que lo investigaba contó que Goto lo quería *muerto*.",
    "Ese mismo año, la yakuza lo *expulsa*.",
    "¿Y qué hace el mafioso más temido de Japón?",
    "Se rapa la cabeza… y se hace *monje* budista.",
    "Escribe sus memorias y dona las ganancias a la *caridad*.",
    "Muere en 2026, a los ochenta y tres años.",
    "El monje budista… que alguna vez fue…",
]
VOICE, LANG = "gemini:Orus", "es"
MUSIC, CAPTIONS_STYLE = "noir", "historias"
STYLE = dict(cel=1, grain=1, boil=1, vignette=0.8)

CREAM, INKC = "#f2efe6", "#2a2420"
SUIT, SKIN, THUG = "#1c1d24", "#e0c9ad", "#26272f"
AGENT, AGENT_TIE = "#2c3446", "#3e5a7a"
ROBE = "#5f5a66"
BAR = "light(540, 330, 1300, '#ffb347', {cone: [90, 70], spill: 0.55, spillK: 0.8, flicker: 0.3})"
MOON = "light(290, 720, 1150, '#9fc3ff', {k: 0.85, glow: 0.2})"
ANDON = "light(140, 1360, 760, '#ffb347', {k: 0.9, flicker: 0.3})"
HOSP = "light(540, 250, 1350, '#dfefff', {cone: [90, 100], spill: 0.65, spillK: 0.9, flicker: 0.15})"
OFFICE_LIGHT = "light(790, 1175, 1100, '#ffb347', {cone: [95, 120], flicker: 1, spill: 0.7, spillK: 0.95, spillAt: [-220, -300], glow: 0.38, cut: 1415})"
COOLER = "redClue(organCooler(800, 1650, 0.8))"


def goto(x, y, sc, expr="smug", shades=True, **kw):
    """Goto: black suit, slicked-back hair, dark glasses (his one trait)"""
    it = [guy(x=x, y=y, sc=sc, expr=expr, body=SUIT, legs=SUIT, skin=SKIN, **kw),
          art(f"suitTie({x}, {y}, {sc}, '{SUIT}', '#3a3a44')"), art(f"slickHair({x}, {y}, {sc})")]
    if shades: it.append(art(f"sunglasses({x}, {y}, {sc})"))
    return it


def thug(x, y, sc, expr="flat", **kw):
    return [guy(x=x, y=y, sc=sc, expr=expr, body=THUG, legs=THUG, skin="#d9c3a6", **kw),
            art(f"suitTie({x}, {y}, {sc}, '{THUG}', '#1a1a20')"), art(f"slickHair({x}, {y}, {sc}, '#2a2a30')"), art(f"sunglasses({x}, {y}, {sc})")]


def agent(x, y, sc, expr="flat", **kw):
    return [guy(x=x, y=y, sc=sc, expr=expr, body=AGENT, legs=AGENT, skin="#e6cfb4", **kw),
            art(f"suitTie({x}, {y}, {sc}, '{AGENT}', '{AGENT_TIE}')"), art(f"slickHair({x}, {y}, {sc}, '#6a4a30')")]


def monk(x, y, sc, expr="flat", **kw):
    return [guy(x=x, y=y, sc=sc, expr=expr, body=ROBE, legs=ROBE, skin=SKIN, **kw),
            art(f"monkRobe({x}, {y}, {sc}, '{ROBE}')"), art(f"prayerBeads({x}, {y}, {sc})")]


def surgeon(x, y, sc, expr="determined", **kw):
    return [guy(x=x, y=y, sc=sc, expr=expr, body="#3f8f8a", legs="#3f8f8a", skin="#e6cfb4", **kw), art(f"scrubCap({x}, {y}, {sc})")]


def reporter(x, y, sc, expr="flat", **kw):
    return [guy(x=x, y=y, sc=sc, expr=expr, body="#6b5a4a", legs="#3a3f48", skin="#ecd6bd", **kw),
            art(f"slickHair({x}, {y}, {sc}, '#c9a46a')"), art(f"glassesRound({x}, {y}, {sc})")]


def dossier(*extra, k=0.95):
    return [art(f"light(540, 760, 1350, '#ffd27a', {{k: {k}, glow: 0.25}})"), art("darkness(0.8)"), *extra]


def office(*extra, lamp=1.0):
    return [*extra, art("desk1940(1400, {depth: 130})"), art("folderStack(190, 1335, 0.9)"), art("deskLamp(790, 1335, 1.1)"),
            art(OFFICE_LIGHT.replace("flicker: 1", f"flicker: 1, k: {lamp}")), art("darkness(0.88)"), art("dustMotes(740, 1060, 200)")]


def room(*extra, dark=0.84, andon_k=1):
    return [*extra, art("andon(140, 1510, 1, 1)"), art(MOON), art(ANDON.replace("k: 0.9", f"k: {andon_k}")), art(f"darkness({dark})")]


def ward(*extra, dark=0.8, mon=True):
    it = [*extra]
    if mon: it += [art("heartMonitor(120, 1660, 0.85, t)"), art("light(120, 1310, 520, '#5dffa0', {k: 0.55, glow: 0.3})")]
    return it + [art(HOSP), art(f"darkness({dark})")]


BED = "hospitalBed(600, 1610, 1.1, t, {hair: 1})"

SHOTS = [
    # 0 hook: Goto under the bar pendant, the red transplant cooler at his feet, the question from frame 1
    shot(0, *goto(470, 1600, 1.8, "smug", lookAt=(800, 1500), ), art(COOLER),
         art(BAR), art("darkness(0.86)"), art("dustMotes(540, 760, 220)"),
         label("¿SECRETOS POR UN HÍGADO?", None, 540, 290, size=58), bg="bar", move="push"),
    # 0b close: the red cooler and his smirk
    shot("secretos", *goto(470, 1600, 1.8, "smug", lookAt=(540, 760)), art(COOLER), art(BAR), art("darkness(0.86)"),
         bg="bar", tr="cut", cam=(1.4, 1.5), focus=(640, 1330)),
    # 1 Japan: Goto and his men in a Japanese room
    shot("Japón", *thug(250, 1560, 1.45, "flat"), *thug(830, 1560, 1.45, "flat", flip=True), *goto(540, 1660, 1.7, "smug"),
         *room(dark=0.82), label("JAPÓN", None, 300, 250, size=56), bg="japanRoom", tr="wipe", move=("pan", 120)),
    # 2 Tadamasa Goto, one of the most feared (close on the dark glasses)
    shot("Tadamasa", *thug(250, 1560, 1.45, "flat"), *thug(830, 1560, 1.45, "flat", flip=True), *goto(540, 1660, 1.7, "smug"),
         *room(dark=0.82), label("TADAMASA GOTO", None, 540, 300, size=56), sparkle("temidos", 500, 1130, 0.8),
         bg="japanRoom", tr="cut", cam=(1.5, 1.6), focus=(520, 1150)),
    # 2b one of the most feared mafiosos (the gang, pull out)
    shot("mafiosos", *thug(250, 1560, 1.45, "smug"), *thug(830, 1560, 1.45, "smug", flip=True), *goto(540, 1660, 1.7, "smug", lookAt=(540, 760)),
         *room(dark=0.82), label("YAKUZA · GOTO-GUMI", None, 540, 280, size=52), bg="japanRoom", tr="cut", move="pull"),
    # 3 but he has an enemy he can't scare (alone, his shadow on the wall)
    shot("tiene", *goto(540, 1640, 1.7, "flat", cast=(140, 1360, 1.3), ch=[("asustar", dict(expr="worried"))]),
         *room(dark=0.86), bg="japanRoom", tr="cut", move="push"),
    # 4 his own liver (textbook insert, it darkens)
    shot("propio", *dossier(art("redClue(liverOrgan(540, 950, 1.5*k, {sick: prog(t, T.cut[propio] + 0.3, T.cut[propio] + 2)}))", reveal=(540, 950))),
         label("HÍGADO", "hígado", 540, 1300, size=64, col=INKC), shake("hígado", amp=6), bg="dossier", tr="zoom", focus=(540, 950), move="push"),
    # 5 he is dying: hospital bed in Japan, monitor beeping
    shot("muriendo", *ward(art("ivPole(250, 1600, 1)"), art(BED)), label("JAPÓN", None, 300, 250, size=52),
         bg="hospital", tr="cut", move="push"),
    # 5b needs a transplant, fast (close on the monitor and his face)
    shot("Necesita", *ward(art("ivPole(250, 1600, 1)"), art(BED)), label("TRASPLANTE URGENTE", "trasplante", 540, 280, size=52),
         bg="hospital", tr="cut", cam=(1.45, 1.55), focus=(300, 1300)),
    # 6 almost no donors in Japan (the waiting list)
    shot("casi", *dossier(art("telegram(540, 930, 1.55, -3, {col: '#e9dcc0', head: 'EN ESPERA', flat: 1})")),
         label("CASI SIN DONANTES", "donantes", 540, 1300, size=54), bg="dossier", tr="cut", move="push"),
    # 7 the best surgeons are in the US (map, the arc crosses the Pacific)
    shot("mejores", *dossier(art("pacificMap(t, {arrow: [T.cut[mejores] + 0.6, T.cut[mejores] + 1.8]})")),
         label("ESTADOS UNIDOS", "Estados", 540, 300, size=56), bg="dossier", tr="wipe"),
    # 8 ...where a mafioso can't get in (passport, DENIED)
    shot("donde", *dossier(art("passport(540, 960, 1.25, -4, {name: 'GOTO'})")),
         stamp("DENEGADA", "entrar", x=500, y=1060, col=INKC, ang=-12), bg="dossier", tr="cut", move="push"),
    # 9 then he does the unthinkable (sideways glance)
    shot("Entonces", *goto(540, 1640, 1.7, "smug", lookAt=(980, 1000)), *room(dark=0.86), bg="japanRoom", tr="cut", cam=(1.25, 1.35), focus=(540, 1150)),
    # 10 he knocks on the FBI's door
    shot("Golpea", art("bgDoor(540, 1480, 1.2, 0, '#5a4636')"), art("doorSign(540, 760, 1.2, 'FBI')"),
         art("light(540, 380, 1200, '#ffd27a', {cone: [90, 70], spill: 0.6, spillK: 0.8})"), art("darkness(0.84)"),
         art("''", at="Golpea+0.15", sfx="knock(0.9)"), art("''", at="puerta", sfx="knock(1.0)"), shake("FBI", amp=6),
         bg="#26324a", tr="cut", move="push"),
    # 11 offers yakuza secrets (two-shot at the agent's desk)
    shot("ofrece", *agent(690, 1437, 1.7, "flat", lookAt=(250, 1000)), art("desk1940(1400, {depth: 130})"), art("deskLamp(470, 1335, 1.1)"),
         *goto(230, 1770, 2.0, "smug", flip=True, lookAt=(690, 900)),
         art("light(470, 1175, 1150, '#ffb347', {cone: [90, 120], spill: 0.75, spillK: 0.95, spillAt: [0, -300], cut: 1415})"), art("darkness(0.86)"),
         label("UN TRATO SECRETO", None, 540, 280, size=52), bg="office1940", tr="cut"),
    # 12 ...in exchange for a visa
    shot("cambio", *dossier(art("passport(540, 960, 1.25, -4, {name: 'GOTO'})")),
         stamp("VISA", "visa", x=700, y=980, col=INKC, ang=-10), shake("visa", amp=5), bg="dossier", tr="cut", move="push"),
    # 13 and the FBI says yes
    shot("dice", *agent(600, 1640, 1.8, "flat", lookAt=(300, 1000), ch=[("sí", dict(expr="smug"))]),
         art("light(470, 1175, 1150, '#ffb347', {cone: [90, 120], spill: 0.75, spillK: 0.95, spillAt: [0, -300]})"), art("darkness(0.84)"),
         stamp("SÍ", "sí", x=740, y=620, col=CREAM), bg="office1940", tr="cut", cam=(1.2, 1.28), focus=(600, 1100)),
    # 14 July 2001: the flight Tokyo -> Los Angeles
    shot("Julio", *dossier(art("pacificMap(t, {arrow: [T.cut[Julio] + 0.2, T.cut[Julio] + 2.4]})")), art("''", at="Julio+0.2", sfx="engine(2.0)"),
         label("JULIO · 2001", None, 330, 250, size=52), bg="dossier", tr="wipe"),
    # 15 Goto walks into a Los Angeles hospital
    shot("entra", *ward(*goto(200, 1640, 1.6, "flat", flip=True, ch=[("hospital", dict(x=560, pose="walk"))]), mon=False),
         label("LOS ÁNGELES", "Ángeles", 540, 280, size=56), bg="hospital", tr="wipe", move=("pan", 120)),
    # 16 one of the best liver surgeons in the world operates (white surgical lamp)
    shot("opera", *surgeon(660, 1420, 1.5, "determined", lookAt=(400, 1300)), art(BED),
         art("light(560, 220, 1400, '#ffffff', {cone: [90, 50], spill: 0.5, spillK: 0.8, glow: 0.35})"), art("darkness(0.86)"),
         bg="hospital", tr="cut", move="push"),
    # 17 he survives (awake, smug, the monitor beeps steady)
    shot("Sobrevive", *ward(art("ivPole(250, 1600, 1)"), art("hospitalBed(600, 1610, 1.1, t, {hair: 1, awake: 1})"), dark=0.76),
         bg="hospital", tr="cut", cam=(1.3, 1.38), focus=(420, 1250)),
    # 18 ...and leaves a 100,000 dollar donation
    shot("donación", *dossier(art("coinRain(t, A, 540, 1460, 760, 40)", at="cien")),
         label("US$ 100.000", "cien", 540, 760, size=110, col=INKC), label("DONACIÓN", None, 540, 280, size=56), bg="dossier", tr="cut"),
    # 19 re-hook: the host reacts (dark ward, empty light)
    shot("Pero", *ward(art(BED), dark=0.9), *host(200, 1720, 0.95, "worried", lookAt=(600, 1300)), bg="hospital", tr="cut"),
    # 20 186 people died in Los Angeles waiting for a liver that year
    shot("Ese", art("light(540, 900, 1300, '#9fc3ff', {k: 0.9})"), art("darkness(0.75)"),
         art("peopleGrid(t, 9999, 186, {y0: 600, dy: 60})"), label("LOS ÁNGELES · 2001", None, 540, 280, size=48),
         count("ciento", 186, "personas", x=540, y=490, size=130, col=CREAM), bg="#1b2333", tr="cut"),
    # 20b ...died waiting for a liver (closer: one by one the figures go dark)
    shot("murieron", art("light(540, 900, 1300, '#9fc3ff', {k: 0.9})"), art("darkness(0.75)"),
         art("peopleGrid(t, T.cut[murieron] + 0.1, 186, {t1: T.cut[murieron] + 2.6, y0: 600, dy: 60})"),
         label("ESPERANDO UN HÍGADO", "esperando", 540, 1560, size=50), bg="#1b2333", tr="cut", cam=(1.25, 1.32), focus=(540, 1000)),
    # 21 and three more Japanese mobsters got one in that same hospital
    shot("otros", *ward(*thug(280, 1600, 1.4, "smug", flip=True), *thug(540, 1620, 1.45, "smug"), *thug(800, 1600, 1.4, "smug"), mon=False, dark=0.84),
         label("+3 MAFIOSOS", "mafiosos", 540, 280, size=60), bg="hospital", tr="cut", move="push"),
    # 22 and the secrets he promised the FBI?
    shot("prometió", *dossier(art("fileFolder(540, 960, 1.3, -3, {title: 'FBI · SECRETO'})")), bg="dossier", tr="cut", move="push", focus=(540, 960)),
    # 23 an ex-FBI chief said...
    shot("exjefe", *office(*agent(450, 1437, 1.9, "flat", flip=True, lookAt=(700, 1300), ch=[("Goto", dict(expr="confused"))])),
         label("EXJEFE DEL FBI", None, 540, 280, size=52), bg="office1940", tr="cut"),
    # 24 ...nothing important (the case file opens: empty pages)
    shot("nada", *dossier(art("fileFolder(540, 960, 1.3, -3, {title: 'FBI · SECRETO', open: prog(t, T.cut[nada], T.cut[nada] + 0.4)})")),
         stamp("NADA", "nada+0.2", x=700, y=980, col=INKC, ang=-10), shake("nada", amp=9), bg="dossier", tr="cut", focus=(540, 960)),
    # 25 he got his liver (back in the bar, the red cooler)
    shot("tuvo", *goto(470, 1600, 1.8, "smug", lookAt=(800, 1500)), art(COOLER), art(BAR), art("darkness(0.86)"), bg="bar", tr="cut", move="push"),
    # 26 ...and the FBI was left empty-handed
    shot("quedó", *office(*agent(450, 1437, 1.9, "confused", flip=True, ch=[("vacías", dict(pose="shrug"))])), bg="office1940", tr="cut"),
    # 27 2008: a Los Angeles newspaper blows it open
    shot("2008", *dossier(art("newsClip(540, 950, 1.3*k, -4, 'ESCÁNDALO', 'LOS ÁNGELES · 2008')", reveal=(540, 950))),
         shake("todo", amp=8), bg="dossier", tr="wipe", move="push"),
    # 28 a reporter who was investigating him
    shot("periodista", *office(*reporter(450, 1437, 1.9, "determined", flip=True, lookAt=(700, 1300))),
         label("JAKE ADELSTEIN · PERIODISTA", None, 540, 280, size=42), bg="office1940", tr="cut"),
    # 29 ...said Goto wanted him dead (eyes in the dark window behind him)
    shot("contó", *office(*reporter(450, 1437, 1.9, "worried", flip=True, lookAt=(700, 1300), ch=[("muerto", dict(expr="surprised", lookAt=(900, 700)))]), lamp=0.8),
         art("eyesInDark(900, 700, 1.2)", at="Goto"), shake("muerto", amp=8), bg="office1940", tr="cut", cam=(1.3, 1.4), focus=(560, 1000)),
    # 30 that same year the yakuza throws him out (his men walk away)
    shot("mismo", *thug(250, 1560, 1.45, "flat", ch=[("expulsa", dict(x=-250, pose="walk"))]),
         *thug(830, 1560, 1.45, "flat", flip=True, ch=[("expulsa", dict(x=1350, pose="walk"))]), *goto(540, 1660, 1.7, "worried"),
         *room(dark=0.84), stamp("EXPULSADO", "expulsa", x=560, y=560, col=CREAM), bg="japanRoom", tr="cut"),
    # 31 and what does the most feared mafioso in Japan do? (glasses off, the lamp dims)
    shot("qué", *goto(540, 1640, 1.7, "flat", shades=False, lookAt=(540, 900)), *room(dark=0.88, andon_k="0.9 - 0.4 * prog(t, T.cut[qué], T.cut[rapa])"),
         bg="japanRoom", tr="cut", move="push", focus=(540, 1150)),
    # 32 he shaves his head... (close, eyes closed, bald)
    shot("rapa", *monk(540, 1640, 1.7, "flat", lookAt=(540, 1300)), *room(dark=0.86), hush("monje"),
         bg="japanRoom", tr="cut", cam=(1.6, 1.7), focus=(540, 1180)),
    # 33 TWIST: ...and becomes a Buddhist monk (pull out: robe, red beads, incense)
    shot("monje", *monk(540, 1640, 1.7, "flat", lookAt=(540, 900)), art("incense(830, 1650, 1, t)"), *room(dark=0.82),
         art("light(830, 1500, 600, '#ffb347', {k: 0.6, flicker: 0.5})"),
         label("MONJE BUDISTA", "monje", 540, 290, size=60), shake("monje", amp=10), bg="japanRoom", tr="zoom", focus=(540, 1150), move="pull"),
    # 34 writes his memoirs, the money goes to charity
    shot("Escribe", *dossier(art("memoirBook(540, 940, 1.2*k, -5, 'MEMORIAS')", at="memorias", reveal=(540, 940))),
         stamp("PARA CARIDAD", "caridad", x=560, y=1280, col=INKC, ang=-8), bg="dossier", tr="wipe", move="push"),
    # 35 dies in 2026, aged 83 (the incense burns, the lamp goes out)
    shot("Muere", art("incense(540, 1500, 1.3, t)"), *room(dark=0.86, andon_k="0.9 - 0.7 * prog(t, T.cut[Muere] + 0.5, T.cut[El])"),
         label("1942 – 2026", None, 540, 300, size=60), bg="japanRoom", tr="wipe", move="push"),
    # 36 loop: the monk... (standing where Goto stood in the hook)
    shot("El", *monk(470, 1600, 1.8, "flat", lookAt=(540, 760)), art(BAR), art("darkness(0.86)"), art("dustMotes(540, 760, 220)"),
         bg="bar", tr="match", focus=(470, 1150), move="push"),
    # 37 ...who once was (hard cut back to the hook frame: the video ends here)
    shot("fue", *goto(470, 1600, 1.8, "smug", lookAt=(540, 760)), art(COOLER), art(BAR), art("darkness(0.86)"), art("dustMotes(540, 760, 220)"),
         bg="bar", tr="cut", focus=(470, 1150), move="push"),
]

# T.cut[anchor] -> T.cutN (shot index by its anchor word), so inserting shots never breaks the timing references
_IDX = {sh["at"]: i for i, sh in enumerate(SHOTS)}
for _sh in SHOTS:
    for _it in _sh["items"]:
        if _it.get("kind") == "art":
            _it["code"] = __import__("re").sub(r"T\.cut\[([^\]]+)\]", lambda m: f"T.cut{_IDX[m.group(1)]}", _it["code"])
