# Historias Club #15 — Vuelo 19: cinco aviones se esfumaron… y el que fue a buscarlos, también (origen del Triángulo de las Bermudas).
# Facts checked 2026-12-06 (Smithsonian Magazine "How the disappearance of Flight 19... fueled the legend of the Bermuda Triangle",
# NHHC H-Gram 057-4 "The Disappearance of Flight 19 and Training 49", HISTORY.com "The Mysterious Disappearance of Flight 19",
# Deseret News 19-05-1991 "Navy to sue salvors who found lost squadron"):
# 5-12-1945, NAS Fort Lauderdale: five Avenger torpedo bombers, 14 men, routine navigation training over the northern Bahamas
# (~2 h 40 min). Leader Lt. Charles C. Taylor (28, 2,500+ flight hours), transferred from Miami the month before, unfamiliar with the
# area. Radio: "Both my compasses are out", "I'm sure I'm in the Keys"; students: "Dammit, if we could just fly west we could get
# home". He was over the Bahamas; at 18:04 he turned back east, away from land; weather worse, night; "when the first plane drops
# below ten gallons, we all go down together". Rescue PBM-5 Mariner (Training 49, 13 men) left Banana River ~19:27; at 19:50 the
# tanker SS Gaines Mills saw a burst of flames; it never returned. 6 aircraft, 27 men, no wreckage found. Jan 1946 report blamed
# Taylor; his mother ("I shall never give up until I find out why!") got it changed in 1947: "causes or reasons unknown".
# 1964: Vincent Gaddis, "The Deadly Bermuda Triangle" (Argosy). May 1991: treasure hunters (Scientific Search Project, looking for a
# Spanish galleon) found five Avengers within one mile, 600 ft down, 10 miles NE of Fort Lauderdale; serial numbers did not match
# Flight 19 (another group of Navy planes). Flight 19 was never found.
# Demand: Spanish TikToks (@moises.arias06 "Vuelo 19 ... Triángulo de las Bermudas", @ongveteranos) + many Spanish YouTube videos
# + CNN en Español, Semana, National Geographic LA, El Tiempo; vidIQ out of credits.
# Render: cd engine && python3 make.py ../historias-club/specs/vuelo19.py --video vuelo19
SCRIPT = [
    "Cinco aviones se esfumaron… y el que fue a *buscarlos*, también.",
    "Diciembre de *1945*. Fort Lauderdale, Florida.",
    "Cinco bombarderos *Avenger* despegan para una práctica.",
    "Catorce hombres. Un vuelo corto sobre las *Bahamas*.",
    "El líder es el teniente Charles *Taylor*, un piloto veterano.",
    "Pero llegó hace un mes. No conoce la *zona*.",
    "Por la *radio*, otro piloto lo escucha decir:",
    "«Mis dos *brújulas* no funcionan».",
    "«Estoy seguro de que estoy sobre los *Cayos*».",
    "Pero no estaba *ahí*.",
    "Estaba sobre las *Bahamas*, del otro lado.",
    "Creyendo volver a tierra, los lleva mar *adentro*.",
    "Un alumno grita: «¡Si volamos al *oeste*, llegamos a casa!».",
    "Pero nadie se separa del *líder*.",
    "Cae la noche. Llega la tormenta. Se acaba el *combustible*.",
    "«Cuando el primer avión baje de diez galones, bajamos todos *juntos*».",
    "Y después, *silencio*.",
    "Pero eso no era lo *peor*.",
    "Un hidroavión sale a buscarlos con *trece* hombres.",
    "Minutos después, un barco ve una *llamarada* en el cielo.",
    "El hidroavión tampoco *vuelve*.",
    "Seis aviones. *Veintisiete* hombres. Ni un solo resto.",
    "La Marina culpa a *Taylor*.",
    "Su madre pelea: «No voy a rendirme hasta saber por *qué*».",
    "En *1947*, la Marina cambia el informe: «causas desconocidas».",
    "Con esas dos palabras nace una *leyenda*.",
    "En *1964*, una revista la bautiza: el Triángulo de las *Bermudas*.",
    "En *1991*, unos cazadores de tesoros hallan cinco Avenger juntos, bajo el mar.",
    "A *dieciséis* kilómetros de la base.",
    "Todos creen que el misterio se *resolvió*.",
    "Hasta que leen los números de *serie*.",
    "No eran *ellos*. Eran otros cinco aviones.",
    "Del Vuelo 19 no apareció *nada*.",
    "Y ochenta y un años después, nadie sabe por *qué*…",
]
VOICE, LANG = "gemini:Orus", "es"
MUSIC, CAPTIONS_STYLE = "tension", "historias"
STYLE = dict(cel=1, grain=1, boil=1, vignette=0.8)

INKC = "#2a2420"
MOON = "light(760, 380, 1450, '#dfe9ff', {spill: 0.72, spillK: 0.92, spillAt: [-220, 700], glow: 0.28})"
DAY = "light(780, 300, 1500, '#fff4d6', {spill: 0.8, spillK: 0.95, glow: 0.2})"
DUSK = "light(700, 1000, 1500, '#ffb070', {spill: 0.75, spillK: 0.92, spillAt: [-100, -300], glow: 0.3})"
STORM = "light(540, 480, 1450, '#9fc3ff', {spill: 0.66, spillK: 0.9, spillAt: [0, 500], glow: 0.2})"
PANEL = "light(540, 1400, 1150, '#ffd27a', {spill: 0.72, spillK: 0.95, spillAt: [0, -520], glow: 0.3, flicker: 0.3})"
BULB = "light(540, 300, 1300, '#ffd27a', {cone: [90, 95], spill: 0.62, spillK: 0.88, flicker: 0.4, glow: 0.3})"
LAMP = "light(790, 1175, 1100, '#ffb347', {cone: [95, 120], flicker: 1, spill: 0.7, spillK: 0.95, spillAt: [-220, -300], glow: 0.38, cut: 1415})"
ROV = "light(540, 250, 1800, '#cfe8ff', {cone: [92 + 6 * Math.sin(t * 0.7), 58], spill: 0.85, spillK: 0.96, spillAt: [0, 1250], glow: 0.25})"
FORM = [(560, 900, 0.75), (250, 1150, 0.55), (820, 1200, 0.55), (380, 650, 0.45), (780, 600, 0.42)]


def formation(dx="0", ghost=None, lit=0.5):
    g = f", ghost: {ghost}" if ghost is not None else ""
    return [art(f"avenger({x} + {dx}, {y}, {s}, t, {{lit: {lit if i == 0 else 0}{g}}})") for i, (x, y, s) in enumerate(FORM)]


def sea(*extra, dark=0.8, lt=MOON):
    return [*extra, art(lt), art(f"darkness({dark})")]


def dossier(*extra, k=0.95):
    return [art(f"light(540, 760, 1350, '#ffd27a', {{k: {k}, glow: 0.25}})"), art("darkness(0.8)"), *extra]


def flyer(x, y, sc, expr="determined", body="#6b4a32", helm="#5a3c28", skin="#e8c9a8", **kw):
    """WWII navy aviator: leather jacket, leather flying helmet with goggles up (Taylor = brown; students = olive)"""
    return [guy(x=x, y=y, sc=sc, expr=expr, body=body, legs="#8a7a5a", skin=skin, **kw), art(f"flightHelmet({x}, {y}, {sc}, '{helm}')")]


def student(x, y, sc, expr="worried", **kw):
    return flyer(x, y, sc, expr, body="#6e6a44", helm="#4a3a2a", skin="#f0d2b4", **kw)


def cockpit(who, bg_lt=STORM, dark=0.78, spin=0, fuel=0.8, extra=()):
    """close-up from the seat: pilot (big) + instrument panel + canopy frame, lit by the dials"""
    return [*who, art(f"cockpitPanel(540, 1330, 1.0, t, {{spin: {spin}, fuel: {fuel}, lit: 1, frame: 1}})"), *extra, art(bg_lt), art(PANEL), art(f"darkness({dark})")]


def mother(x, y, sc, expr="determined", **kw):
    """Katherine Taylor: dark 1940s dress, grey hair, round glasses"""
    return [guy(x=x, y=y, sc=sc, expr=expr, body="#3e3a52", legs="#2a2a33", skin="#ecd2b8", **kw), art(f"dressSkirt({x}, {y}, {sc}, '#3e3a52')"),
            art(f"longHair({x}, {y}, {sc}, '#bdbdc4')"), art(f"glassesRound({x}, {y}, {sc})")]


SHOTS = [
    # 0 hook: five Avengers flying into the night over the sea, the question from frame 1
    shot(0, *sea(*formation()), label("¿DÓNDE ESTÁN?", None, 540, 300, size=64), bg="nightSea", move="push", focus=(540, 900)),
    # 1 ...and the one that went to look for them (the flying boat, searchlight on)
    shot("que", *sea(art("mariner(500, 820, 0.85, t, {beam: 1, lit: 1})", sfx="engine(1.2)"),
                     art("light(850, 820, 1300, '#fff6d8', {cone: [55, 30], spill: 0.5, glow: 0.3})"), dark=0.84),
         label("Y EL RESCATE", "buscarlos", 540, 300, size=62), bg="nightSea", tr="cut", move="push", focus=(560, 900)),
    # 2 December 1945, Fort Lauderdale: Avengers on the apron, the crews walk to them (the one daylight scene)
    shot("Diciembre", art("avenger(260, 1330, 0.6, t)"), art("avenger(820, 1400, 0.62, t)"), art("avenger(540, 1560, 0.75, t)"),
         art(DAY), art("darkness(0.35)"), label("DICIEMBRE · 1945", None, 540, 280, size=60), bg="airfield", tr="wipe", move="push", focus=(540, 1300)),
    # 2b Fort Lauderdale naval air station: the crews walk to their planes
    shot("Fort", art("avenger(260, 1330, 0.6, t)"), art("avenger(820, 1400, 0.62, t)"),
         *flyer(-120, 1660, 1.3, "smug", flip=True, ch=[("Fort", dict(x=420, pose="walk"))]),
         *student(-320, 1690, 1.15, "curious", flip=True, ch=[("Fort", dict(x=230, pose="walk"))]),
         *student(1200, 1680, 1.15, "curious", ch=[("Fort", dict(x=760, pose="walk"))]),
         art(DAY), art("darkness(0.35)"), label("FORT LAUDERDALE · FLORIDA", None, 540, 280, size=50), bg="airfield", tr="cut", move=("pan", 90)),
    # 3 five Avenger bombers take off
    shot("Cinco", *[art(f"avenger({-60 + i * 170} + 260 * (t - T.cut[Cinco]), {1380 - i * 150} - 110 * (t - T.cut[Cinco]), {0.6 - i * 0.06}, t, {{tilt: -9}})",
                        sfx="engine(2.0)" if i == 0 else None) for i in range(5)],
         art(DAY), art("darkness(0.38)"), label("5 AVENGER", "Avenger", 540, 280, size=64), bg="airfield", tr="cut", move=("pan", 160)),
    # 4 fourteen men, a short flight over the Bahamas (the planned training triangle draws itself)
    shot("Catorce", *dossier(art("floridaMap(t, {route: [T.cut[Catorce] + 0.9, T.cut[Catorce] + 2.8]})")),
         label("14 HOMBRES", "Catorce", 540, 280, size=64), bg="dossier", tr="cut", move="push", focus=(560, 900)),
    # 5 the leader, Lt. Charles Taylor
    shot("líder", art("avenger(760, 1300, 0.7, t)"), *flyer(470, 1680, 2.1, "smug", lookAt=(540, 900)),
         art(DAY), art("darkness(0.42)"), label("TTE. CHARLES TAYLOR", "Charles", 540, 290, size=58, out="veterano"),
         label("+2.500 HORAS DE VUELO", "veterano", 540, 290, size=54), bg="airfield", tr="cut", move="push", focus=(500, 1100)),
    # 6 he arrived a month ago, he doesn't know the area (dark office, a map on the wall)
    shot("Pero", art("framedMap(540, 760, 1.5)"), art("wallCalendar(860, 640, 1.0, 'NOV', '1945')"),
         *flyer(500, 1660, 1.8, "curious", lookAt=(540, 760), ch=[("zona", dict(expr="confused"))]),
         art("light(540, 520, 1250, '#ffd27a', {cone: [90, 90], spill: 0.65, spillK: 0.9, flicker: 0.3, glow: 0.3})"), art("darkness(0.82)"),
         label("HACE 1 MES EN LA BASE", "llegó", 540, 290, size=54, out="No"), label("NO CONOCE LA ZONA", "No", 540, 290, size=56),
         bg="bunker", tr="cut", move="push", focus=(540, 1000)),
    # 7 over the radio, another pilot hears him
    shot("radio", *cockpit(student(540, 1560, 2.6, "worried", lookAt=(900, 700)), bg_lt=DAY, dark=0.55,
                           extra=[art("radioWaves(760, 760, t, 1, '#ffd27a')")]),
         label("OTRO PILOTO ESCUCHA", "radio", 540, 290, size=54), bg="daySea", tr="cut", move="push", focus=(540, 950)),
    # 8 "both my compasses are out" (the two compasses spin)
    shot("Mis", art("`<rect x='-600' y='-600' width='2280' height='3200' fill='#22262d'/>`"),
         art("compassDial(300, 980, 1.4, t, {spin: 1, lit: 1})"), art("compassDial(780, 980, 1.4, t + 3.7, {spin: 1, lit: 1})"),
         art("light(540, 980, 1200, '#ffd27a', {spill: 0.8, spillK: 0.95, glow: 0.3})"), art("darkness(0.6)"),
         label("«MIS DOS BRÚJULAS…»", "Mis", 540, 300, size=56), bg="#22262d", tr="cut", move="push", focus=(540, 980)),
    # 9 "I'm sure I'm over the Keys"
    shot("Estoy", *cockpit(flyer(540, 1560, 2.6, "smug", lookAt=(540, 1500)), bg_lt=DAY, dark=0.55, spin=1),
         label("«ESTOY EN LOS CAYOS»", "Cayos", 540, 290, size=56), bg="daySea", tr="cut", move="push", focus=(540, 950)),
    # 10 but he wasn't there (the Keys: ? then X)
    shot("Pero", *dossier(art("floridaMap(t, {keys: T.cut[Pero#2] + 0.1, cross: T.cut[Pero#2] + 0.9})")),
         bg="dossier", tr="cut", move="push", focus=(400, 1000)),
    # 11 he was over the Bahamas, on the other side
    shot("Estaba#2", *dossier(art("floridaMap(t, {keys: 0, cross: 0, here: T.cut[Estaba#2] + 0.5})")),
         label("BAHAMAS", "Bahamas", 540, 280, size=64), bg="dossier", tr="cut", move="push", focus=(700, 950)),
    # 12 thinking he is heading back to land, he leads them out to sea (they fly into the dusk, getting smaller)
    shot("Creyendo", *[art(f"avenger({120 + i * 150} + 110 * (t - T.cut[Creyendo]), {700 + (i % 3) * 120}, {0.5 - i * 0.04} * (1 - 0.15 * (t - T.cut[Creyendo])), t, {{flip: 0}})") for i in range(5)],
         art(DUSK), art("darkness(0.62)"), label("MAR ADENTRO", "adentro", 540, 290, size=60), bg="duskSea", tr="wipe", move=("pan", 120)),
    # 13 a student shouts: if we fly west, we get home!
    shot("alumno", *cockpit(student(540, 1560, 2.6, "worried", lookAt=(200, 700), ch=[("oeste", dict(expr="surprised"))]), bg_lt=DUSK, dark=0.62),
         label("«¡AL OESTE!»", "oeste", 540, 290, size=64), shake("oeste", amp=6), bg="duskSea", tr="cut", move="push", focus=(540, 950)),
    # 14 but nobody leaves the leader (the formation follows him into the dark)
    shot("nadie", *[art(f"avenger({760 - i * 170}, {820 + i * 110}, {0.55 - i * 0.05}, t)") for i in range(5)],
         art(DUSK), art("darkness(0.7)"), label("SIGUEN AL LÍDER", "líder", 540, 290, size=60), bg="duskSea", tr="cut", move=("pan", -120)),
    # 15 night falls, the storm comes (rain, lightning)
    shot("Cae", *[art(f"avenger({x}, {y}, {s}, t)") for x, y, s in ((560, 950, 0.5), (300, 1150, 0.38), (800, 1180, 0.38))],
         art("strike(820, -100, 700, 900, t, times(T.cut[Cae] + 1.3, 2, 0.9))", sfx="crack"), art("rainStreaks(1.4)", sfx="rain(3)"),
         art(STORM), art("darkness(0.8)"), label("NOCHE · TORMENTA", "noche", 540, 290, size=58), bg="stormSky", tr="cut", move="push", focus=(540, 1000)),
    # 16 fuel running out (the needle falls, the warning lamp blinks)
    shot("acaba", art("cockpitPanel(540, 760, 1.25, t, {fuel: 0.35 - 0.3 * prog(t, T.cut[acaba], T.cut[acaba] + 1.4), lit: 1})"),
         art("light(540, 1000, 1200, '#ffd27a', {spill: 0.8, spillK: 0.95, glow: 0.3, flicker: 0.4})"), art("darkness(0.66)"),
         label("SIN COMBUSTIBLE", "combustible", 540, 300, size=58), bg="#22262d", tr="cut", move="push", focus=(540, 1000)),
    # 17 "when the first plane drops below ten gallons, we all go down together"
    shot("Cuando", *cockpit(flyer(540, 1560, 2.6, "flat", lookAt=(540, 1700)), spin=1, fuel=0.08, extra=[art("rainStreaks(1.6)")]),
         label("«BAJAMOS TODOS JUNTOS»", "bajamos", 540, 290, size=54), bg="stormSky", tr="cut", move="push", focus=(540, 950)),
    # 18 then, silence (the radio dies)
    shot("después", art("radio1945(540, 1450, 1.2, t, {on: 1 - prog(t, T.cut[después] + 0.6, T.cut[después] + 1.1), talk: 1, stat: 1})", sfx="hiss(0.9)"),
         art("light(540, 1100, 1100, '#ffd27a', {spill: 0.7, glow: 0.3, k: 1 - 0.6 * prog(t, T.cut[después] + 0.6, T.cut[después] + 1.1)})"), art("darkness(0.86)"),
         label("SILENCIO", "silencio", 540, 300, size=66), bg="bunker", tr="cut", move="push", focus=(540, 1200)),
    # 19 RE-HOOK: but that wasn't the worst (empty sea, fog, a flash of lightning)
    shot("eso", art("fogBand(1150, 18, {})"), art("fogBand(1450, -14, {})"),
         art("strike(300, -100, 420, 1000, t, times(T.cut[eso] + 0.9, 1, 1))", sfx=None), *sea(dark=0.86),
         shake("peor", amp=8), bg="nightSea", tr="cut", move="pull"),
    # 20 a flying boat goes out to look for them, 13 men aboard
    shot("hidroavión", *sea(art("mariner(500, 820, 0.85, t, {beam: 1, lit: 1})", sfx="engine(1.5)"),
                            art("light(850, 820, 1300, '#fff6d8', {cone: [55, 30], spill: 0.5, glow: 0.3})"), dark=0.84),
         label("13 HOMBRES", "trece", 540, 290, size=64), bg="nightSea", tr="cut", move=("pan", 100)),
    # 21 minutes later a ship sees a burst of flames in the sky
    shot("Minutos", art("tankerShip(420, 1240, 0.85, t)"),
         art("fireBurst(380, 640, 1.0, t, A)", at="llamarada", sfx="thud(1.6)"),
         art("light(380, 640, 1300, '#ffb347', {k: flashK(t, [A], 1.2), glow: 0.5})", at="llamarada", sfx=None),
         *sea(dark=0.86), label("19:50", None, 300, 280, size=60), bg="nightSea", tr="cut", move="push", focus=(500, 1000)),
    # 22 the flying boat doesn't come back either (smoke drifting over the empty sea)
    shot("hidroavión", art("fireBurst(420, 640, 1.0, t, T.cut[hidroavión#2] - 2.0)"), art("fogBand(1250, 16, {})"), *sea(dark=0.86),
         label("TAMPOCO VUELVE", "vuelve", 540, 290, size=60), bg="nightSea", tr="cut", move=("pan", -90)),
    # 23 six planes, twenty-seven men, not a trace
    shot("Seis", art("peopleGrid(t, T.cut[Seis] + 1.1, 27, {cols: 9, t1: T.cut[Seis] + 2.6, x0: 140, y0: 800, dx: 100, dy: 150})"),
         label("6 AVIONES", "Seis", 540, 300, size=66, out="Veintisiete"), label("27 HOMBRES", "Veintisiete", 540, 300, size=66),
         bg="#1e2636", tr="cut", move="push"),
    # 23b not a single trace (search lights sweep the empty sea)
    shot("Ni", art("fogBand(1250, 14, {})"), art(MOON),
         art("light(1000, 300, 1500, '#fff6d8', {cone: [115 + 25 * Math.sin(t * 0.9), 22], spill: 0.3, glow: 0.2})"),
         art("light(80, 360, 1500, '#fff6d8', {cone: [70 + 25 * Math.sin(t * 0.7 + 2), 22], spill: 0.3, glow: 0.2})"), art("darkness(0.84)"),
         label("NI UN RESTO", "resto", 540, 300, size=66), bg="nightSea", tr="cut", move=("pan", -80)),
    # 24 the Navy blames Taylor (the 1946 report)
    shot("Marina", *dossier(art("typedSheet(540, 900, 1.1*k, -3, {head: 'INFORME · 1946', sub: 'MARINA DE EE. UU.', lines: ['VUELO 19', '', 'CAUSA:', 'EL LÍDER SE', 'DESORIENTÓ', '', 'TTE. C. TAYLOR']})", reveal=(540, 900))),
         stamp("CULPA", "Taylor", x=600, y=1330, col=INKC, ang=-10), bg="dossier", tr="cut", move="push"),
    # 25 his mother fights: I won't give up until I know why (writing letters under the desk lamp)
    shot("madre", *mother(500, 1500, 1.7, "determined", lookAt=(560, 1380)), art("desk1940(1400, {depth: 130})"),
         art("handLetter(560, 1385, 0.45, -6, {n: 6, write: prog(t, T.cut[madre] + 0.3, T.cut[madre] + 3.5)})"),
         art("deskLamp(790, 1335, 1.1)"), art(LAMP), art("darkness(0.84)"),
         label("SU MADRE", "madre", 540, 290, size=62, out="rendirme"), label("«HASTA SABER POR QUÉ»", "rendirme", 540, 290, size=54),
         bg="office1940", tr="wipe", move="push", focus=(540, 1150)),
    # 26 1947: the Navy changes the report: "causes unknown"
    shot("1947", *officer(500, 1500, 1.7, "flat", uniform="#1f2a44", cap="#1f2a44", lookAt=(560, 1380)), art("desk1940(1400, {depth: 130})"),
         art("typedSheet(560, 1385, 0.3, -4, {head: 'INFORME', lines: ['VUELO 19']})"), art("deskLamp(790, 1335, 1.1)"), art(LAMP), art("darkness(0.84)"),
         label("1947", None, 540, 280, size=72), label("LA MARINA CAMBIA EL INFORME", "cambia", 540, 400, size=46),
         bg="office1940", tr="wipe", move="push", focus=(540, 1150)),
    shot("causas", *dossier(art("typedSheet(540, 900, 1.1*k, 3, {head: 'INFORME · 1947', sub: 'MARINA DE EE. UU.', lines: ['VUELO 19', '', 'CAUSA:', 'DESCONOCIDA']})", reveal=(540, 900))),
         label("«CAUSAS DESCONOCIDAS»", "causas", 540, 1560, size=52, col=INKC), bg="dossier", tr="cut", move="push"),
    # 27 with those two words a legend is born (ghost planes in the fog)
    shot("esas", art("fogBand(1000, 20, {})"), *formation(dx="40 * Math.sin(t * 0.4)", ghost="0.35 + 0.15 * Math.sin(t * 2)", lit=0),
         art("fogBand(1300, -16, {})"), *sea(dark=0.84), label("UNA LEYENDA", "leyenda", 540, 290, size=62), bg="nightSea", tr="cut", move="push", focus=(540, 900)),
    # 28 1964: a magazine names it
    shot("1964", *dossier(art("newsClip(540, 860, 1.15*k, -3, 'TRIÁNGULO', 'MORTAL · REVISTA 1964')", reveal=(540, 860))),
         label("1964", None, 540, 280, size=72), bg="dossier", tr="wipe", move="push"),
    # 29 the Bermuda Triangle (it draws itself on the map)
    shot("Triángulo", *dossier(art("bermudaMap(t, {tri: [T.cut[Triángulo] + 0.1, T.cut[Triángulo] + 1.6]})")),
         label("TRIÁNGULO DE LAS BERMUDAS", "Bermudas", 540, 1560, size=46, col=INKC), bg="dossier", tr="cut", move="push", focus=(520, 900)),
    # 30 1991: treasure hunters' sonar finds five planes
    shot("1991", *dossier(art("sonarScreen(540, 880, 1.15, t, {t0: T.cut[1991] + 1.6})", sfx="beep(1400, 0.15)")),
         label("1991", None, 540, 280, size=72), bg="dossier", tr="wipe", move="push"),
    # 31 five Avengers together on the sea floor
    shot("juntos", art("avenger(280, 1430, 0.55, t, {wreck: 1, tilt: -6})"), art("avenger(790, 1480, 0.6, t, {wreck: 1, tilt: 8, flip: 1})"),
         art("avenger(560, 1660, 0.72, t, {wreck: 1, tilt: 3})"), art("avenger(180, 1720, 0.5, t, {wreck: 1, tilt: -3, flip: 1})"),
         art("avenger(930, 1730, 0.5, t, {wreck: 1, tilt: 5})"), art(ROV), art("darkness(0.62)"),
         label("5 AVENGER", "juntos", 540, 290, size=64), bg="seabed", tr="cut", move="push", focus=(540, 1400)),
    # 32 16 km from the base
    shot("dieciséis", *dossier(art("floridaMap(t, {find: T.cut[dieciséis] + 0.2, only: ['FORT LAUDERDALE', 'BAHAMAS']})")),
         label("A 16 KM DE LA BASE", "dieciséis", 540, 280, size=58), bg="dossier", tr="cut", move=("push", 1.25), focus=(430, 850)),
    # 33 everyone thinks the mystery is solved
    shot("Todos", *dossier(art("newsClip(540, 860, 1.15*k, 3, '¿VUELO 19?', 'HALLAZGO · 1991')", reveal=(540, 860))),
         label("¿CASO RESUELTO?", "resolvió", 540, 1560, size=56, col=INKC), bg="dossier", tr="cut", move="push"),
    # 34 until they read the serial numbers (a magnifier over the sheet)
    shot("Hasta", *dossier(art("serialCard(540, 900, 1.05, 3, {})"),
                           art("magnifier(480 + 120 * Math.sin(t * 1.3), 860 + 160 * Math.sin(t * 0.9), 1.1, -25)")),
         bg="dossier", tr="cut", move="push"),
    # 35 TWIST: it wasn't them (silence beat, the red ≠)
    shot("eran", *dossier(art("redClue(serialCard(540, 900, 1.05, 3, {red: 1}))")),
         hush("ellos"), shake("ellos", amp=10), stamp("NO SON", "ellos+0.2", x=540, y=500, col=INKC, ang=-8),
         label("OTROS 5 AVIONES", "otros", 540, 1560, size=56, col=INKC), bg="dossier", tr="zoom", move="pull"),
    # 36 nothing of Flight 19 ever turned up (the empty sea)
    shot("Vuelo", art("fogBand(1200, 16, {})"), *sea(dark=0.84), label("NADA", "nada", 540, 290, size=70),
         bg="nightSea", tr="cut", move=("pan", 140)),
    # 37 loop: 81 years later, nobody knows why... (back to the hook frame)
    shot("ochenta", *sea(*formation()), bg="nightSea", tr="cut", move="push", focus=(540, 900)),
]

# T.cut[anchor] -> T.cutN (shot index by its anchor word; "word#n" = the n-th shot with that anchor), so inserting shots never breaks timings
_IDX, _SEEN = {}, {}
for _i, _sh in enumerate(SHOTS):
    _SEEN[_sh["at"]] = _SEEN.get(_sh["at"], 0) + 1
    _IDX[f"{_sh['at']}#{_SEEN[_sh['at']]}"] = _i
    _IDX.setdefault(_sh["at"], _i)
for _sh in SHOTS:
    for _it in _sh["items"]:
        if _it.get("kind") == "art":
            _it["code"] = __import__("re").sub(r"T\.cut\[([^\]]+)\]", lambda m: f"T.cut{_IDX[m.group(1)]}", _it["code"])
