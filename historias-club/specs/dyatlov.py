# Historias Club #8 — El paso Diátlov (1959): nueve excursionistas huyeron de su carpa sin botas… y la mejor explicación llegó
# gracias al código de la nieve de "Frozen".
# Facts checked 2026-12-03 (es.wikipedia "Incidente del paso Diátlov", Smithsonian 2021 "Scientists may have finally unraveled
# the mystery of the Dyatlov Pass incident"): group left Vizhai 27 Jan 1959; one member turned back on 28 Jan (ill) and was the only
# survivor; nine left, led by Igor Dyatlov (23); night of 1-2 Feb 1959, tent on the bare slope of Kholat Syakhl ("Dead Mountain" in
# Mansi); about -25 °C; 26 Feb rescuers found the tent cut open from the inside, boots and coats left inside, footprints of people
# in socks or barefoot going down towards the forest; ~1.5 km away, remains of a fire under a big pine, first bodies in underwear;
# last four found 4 May in a ravine under ~4 m of snow, with fractured ribs / skulls (force "like a car crash") but no external
# wounds; traces of radioactivity on some clothes; 1959 file closed: "a compelling natural force"; July 2020 Russian prosecutors:
# avalanche (many sceptical: the slope looked too gentle); Jan 2021 Gaume (EPFL) & Puzrin (ETH Zurich), Communications Earth &
# Environment: delayed slab avalanche (cut into the slope for the tent + katabatic winds loading snow), modelled with the snow
# animation code the makers of Disney's "Frozen" shared + 1970s General Motors crash-test data.
# Demand: TikTok discover page "dylatov pass" (lang=es) + Spanish TikToks on the case; fits the rising TikTok searches "historias sin
# resolver" / "terror historias" (vidIQ had no credits on 2026-12-03, so no outlier numbers).
# Render: cd engine && python3 make.py ../historias-club/specs/dyatlov.py --video dyatlov
SCRIPT = [
    "Nueve excursionistas huyeron de su carpa sin botas… a veinticinco bajo cero.",
    "Seguro escuchaste las teorías: ovnis, un yeti, un arma secreta.",
    "Pero la mejor explicación llegó gracias a… *Frozen*.",
    "Montes Urales, Unión Soviética. Enero de *1959*.",
    "Diez excursionistas salen a esquiar hacia una montaña remota.",
    "Uno se enferma y se vuelve a casa.",
    "Será el único que *sobreviva*.",
    "Los otros nueve siguen, guiados por Ígor *Diátlov*.",
    "El uno de febrero arman la carpa en una ladera pelada.",
    "Los lugareños la llaman la *Montaña Muerta*.",
    "Esa noche, algo los hace salir *corriendo*.",
    "Veinticinco días después, los rescatistas encuentran la carpa.",
    "Está cortada… *desde adentro*.",
    "Adentro quedaron las botas y los *abrigos*.",
    "Afuera, huellas de pies sin botas bajan hacia el *bosque*.",
    "Kilómetro y medio después, bajo un pino, hay restos de una *fogata*.",
    "Y ahí, los primeros cuerpos, casi sin *ropa*.",
    "Pero eso no era lo peor.",
    "En mayo, al derretirse la nieve, aparecen los últimos *cuatro*.",
    "Estaban en un barranco, bajo cuatro metros de *nieve*.",
    "Tenían costillas y cráneos rotos, como en un choque de *auto*.",
    "Pero sin heridas por *fuera*.",
    "Y en algunas prendas había rastros de *radiación*.",
    "El caso se cerró así: «una fuerza natural *irresistible*».",
    "En 2020, la fiscalía rusa concluyó: fue una *avalancha*.",
    "Muchos no le creyeron: la ladera parecía demasiado *suave*.",
    "En 2021, dos científicos en Suiza probaron algo raro.",
    "Le pidieron a Disney el código que animó la nieve de… *Frozen*.",
    "Lo mezclaron con viejas pruebas de choque de autos… y recrearon esa *noche*.",
    "Para armar la carpa, habían cavado un *corte* en la ladera.",
    "Durante horas, el viento fue cargando nieve *arriba*.",
    "Y en plena noche, un bloque de nieve dura se *desprendió*.",
    "Pequeño… pero capaz de romper *huesos*.",
    "Aterrados, cortaron la carpa y escaparon hacia el *bosque*.",
    "El frío hizo el *resto*.",
    "Un bloque de nieve. Por eso…",
]
VOICE, LANG = "gemini:Orus", "es"
MUSIC, CAPTIONS_STYLE = "tension", "historias"
STYLE = dict(cel=1, grain=1, boil=1, vignette=0.8)

INKC = "#2a2420"
SKIN = "#e6cfb4"
MOON_FILL = "light(540, 900, 1500, '#9fc3ff', {k: 0.95, glow: 0.15})"
DAY_FILL = "light(540, 800, 1700, '#eef3ff', {k: 1, glow: 0.12})"
HOOK_TENT = "redClue(tent1959(260, 1560, 0.95, t, {cut: 1, sag: 0.25, snow: 0.6}), {x: 529, y: 1395, r: 250})"
HOOK_PRINTS = "footprints(230, 1600, 40, 1690, 1, {n: 5, s0: 0.55, s1: 0.85})"


def hiker(x, y, sc, expr="flat", body="#4a5a6a", hat="#3f6f8a", **kw):
    """1959 ski hiker: winter jacket + wool beanie (no names on screen except Dyatlov's label)"""
    return [guy(x=x, y=y, sc=sc, expr=expr, body=body, legs="#2e3440", skin=SKIN, **kw), art(f"knitHat({x}, {y}, {sc}, '{hat}')")]


def dyatlov(x, y, sc, expr="determined", **kw):
    return hiker(x, y, sc, expr, body="#2f4a5a", hat="#c9a24a", **kw)


def scientist(x, y, sc, expr="curious", body="#5a6a7a", hair="#3a2a22", **kw):
    return [guy(x=x, y=y, sc=sc, expr=expr, body=body, legs="#2e3440", skin=SKIN, **kw),
            art(f"slickHair({x}, {y}, {sc}, '{hair}')"), art(f"glassesRound({x}, {y}, {sc})")]


def night(*extra, dark=0.8, snow=0.6):
    """moonlit snow at night: cold fill light over the frame + falling snow"""
    return [*extra, art(f"snowFall({snow})"), art(MOON_FILL), art(f"darkness({dark})")]


def day(*extra, dark=0.42, snow=0.3):
    """grey overcast winter day (the search, February 26)"""
    return [*extra, art(f"snowFall({snow})"), art(DAY_FILL), art(f"darkness({dark})")]


def dossier(*extra, k=0.95):
    return [art(f"light(540, 760, 1350, '#ffd27a', {{k: {k}, glow: 0.25}})"), art("darkness(0.8)"), *extra]


def blueprint(*extra):
    """dark diagram board for the 2021 explanation"""
    return [*extra, art("light(540, 1000, 1400, '#dfe9ff', {k: 0.95, glow: 0.1})"), art("darkness(0.6)")]


def lab(*extra, sim="t", code=0):
    """2021: dark office lit only by a monitor"""
    return [art("desk1940(1400, {depth: 130})"), art(f"simScreen(540, 1080, 0.8, {sim}, {{code: {code}}})"), *extra,
            art("light(540, 1080, 1000, '#9fd0ff', {k: 0.95, glow: 0.35, spill: 0.7, spillK: 0.9})"), art("darkness(0.86)")]


def slope(o="", dark=0.6):
    return blueprint(art(f"slopeSection(540, 1150, 0.95, t, {{sleepers: 1{', ' + o if o else ''}}})"))


SHOTS = [
    # 0 hook: the tent on the bare slope at night, cut open (red-edged slits), footprints leading away; question from frame 1
    shot(0, *night(art(HOOK_TENT), art(HOOK_PRINTS), art("''", at=0.1, sfx="wind(2.5)"), dark=0.82),
         label("¿POR QUÉ HUYERON?", None, 540, 300, size=66), bg="snowSlope", move="push"),
    # 1 ...without boots (sock/bare footprints appear in the snow)
    shot("sin", *night(art("footprints(380, 1690, 760, 1420, prog(t, T.cut[sin], T.cut[sin] + 1.2), {n: 7, s0: 1.5, s1: 0.8})"), dark=0.74),
         label("SIN BOTAS", "botas", 540, 300, size=64), bg="snowSlope", tr="cut", cam=(1.15, 1.22), focus=(560, 1450)),
    # 2 ...at minus 25 (the thermometer drops, snow blows)
    shot("veinticinco", *night(art("thermometer(540, 1230, 1.5, 0.62 - 0.5 * prog(t, T.cut[veinticinco], T.cut[veinticinco] + 1.4), '')"),
                               art("light(540, 1100, 700, '#dfe9ff', {k: 0.9, glow: 0.2})"), snow=1.6, dark=0.78),
         label("−25 °C", "veinticinco", 540, 300, size=90), bg="snowSlope", tr="cut", move="push"),
    # 3 you've heard the theories: UFOs, a yeti, a secret weapon (old newspapers)
    shot("Seguro", *dossier(art("newsClip(280, 760, 0.62*k, -8, '¿OVNIS?', 'URSS · 1959')", at="teorías"),
                            art("newsClip(790, 900, 0.62*k, 6, '¿YETI?', 'URSS · 1959')", at="yeti"),
                            art("newsClip(520, 1260, 0.62*k, -3, '¿ARMAS?', 'SECRETAS')", at="arma")),
         label("LAS TEORÍAS", None, 540, 290, size=58), bg="dossier", tr="cut", move="push"),
    # 3b ...a yeti, a secret weapon (closer on the clippings)
    shot("yeti", *dossier(art("newsClip(280, 760, 0.62, -8, '¿OVNIS?', 'URSS · 1959')"), art("newsClip(790, 900, 0.62, 6, '¿YETI?', 'URSS · 1959')"),
                          art("newsClip(520, 1260, 0.62*k, -3, '¿ARMAS?', 'SECRETAS')", at="arma")),
         bg="dossier", tr="cut", cam=(1.2, 1.28), focus=(540, 1020)),
    # 4 ...but the best explanation came thanks to... Frozen (the red clapperboard pops over the monitor)
    shot("Pero", *lab(art("clapper(540, 640, 0.95*k, t, {open: 1 - prog(t, A + 0.35, A + 0.5)})", at="Frozen", reveal=(540, 640)),
                      art("light(540, 640, 650, '#ffd27a', {k: 0.85, glow: 0.3})", at="Frozen", sfx=None),
                      art("''", at="Frozen+0.45", sfx="clack()")),
         bg="#121826", tr="cut", move="push"),
    # 5 the Urals, USSR, January 1959 (map: route from Sverdlovsk to the pass, pin)
    shot("Montes", *dossier(art("uralMap(t, {route: [T.cut[Montes] + 0.3, T.cut[Montes] + 2.4], pin: T.cut[Montes] + 2.5})")),
         label("MONTES URALES · URSS", None, 540, 290, size=50), bg="dossier", tr="wipe"),
    # 5b January 1959 (closer on the pin)
    shot("Enero", *dossier(art("uralMap(t, {route: [0, 0.1], pin: 0})")), label("ENERO · 1959", "1959", 540, 1560, size=64),
         bg="dossier", tr="cut", cam=(1.35, 1.45), focus=(500, 760)),
    # 6 ten hikers set off on skis towards a remote mountain (they march right through the snowy forest)
    shot("Diez", *night(*[x for i, (bx, c, h) in enumerate(((60, "#4a5a6a", "#3f6f8a"), (260, "#6a4a3a", "#8a5a3a"), (460, "#3f5a4a", "#5a7a3a"),
                                                             (660, "#5a4a6a", "#6a4a7a"), (860, "#7a6a4a", "#c9a24a")))
                          for x in hiker(bx, 1640 - 10 * (i % 2), 0.95, "determined", body=c, hat=h, flip=True, ch=[("Diez", dict(x=bx + 260, pose="walk"))])],
                        dark=0.72, snow=0.5),
         label("10 EXCURSIONISTAS", "excursionistas", 540, 290, size=56), bg="snowForest", tr="cut", move=("pan", 160)),
    # 7 one of them gets ill and turns back (the others go on, small, in the back)
    shot("Uno", *night(*hiker(250, 1500, 0.55, "flat", body="#3f5a4a", hat="#5a7a3a", flip=True), *hiker(130, 1500, 0.55, "flat", flip=True),
                       *hiker(640, 1660, 1.5, "worried", body="#6a4a3a", hat="#8a5a3a", lookAt=(200, 1300), ch=[("vuelve", dict(x=-250, pose="walk"))]),
                       dark=0.72, snow=0.5),
         bg="snowForest", tr="cut"),
    # 8 he'll be the only one who survives (alone, walking away into the snow)
    shot("Será", *night(*hiker(760, 1560, 0.7, "worried", body="#6a4a3a", hat="#8a5a3a", ch=[("Será", dict(x=300, pose="walk"))]),
                        art("fogBand(1380, 25, {op: 0.3, h: 260})"), dark=0.7, snow=0.8),
         label("EL ÚNICO SOBREVIVIENTE", "sobreviva", 540, 300, size=52), bg="snowSlope", tr="cut", move="pull"),
    # 9 the other nine go on, led by Igor Dyatlov (close on the leader, the group behind)
    shot("Los", *night(*hiker(250, 1500, 0.6, "determined", body="#3f5a4a", hat="#5a7a3a", flip=True), *hiker(860, 1500, 0.6, "flat", flip=True),
                       *dyatlov(540, 1700, 1.9, "determined", flip=True, lookAt=(950, 900)), dark=0.74),
         label("ÍGOR DIÁTLOV · 23 AÑOS", "Ígor", 540, 300, size=52), bg="snowForest", tr="cut", move="push"),
    # 10 February 1st: they pitch the tent on a bare slope (it pops up, lantern lit)
    shot("El", *night(art("tent1959(330, 1560, 0.8*k, t, {lit: 0.8, snow: 0.1})", at="carpa"),
                      art("light(520, 1430, 650, '#ffd27a', {k: 0.85, flicker: 0.4, glow: 0.35})", at="carpa", sfx=None),
                      *dyatlov(160, 1680, 1.2, "determined", flip=True, lookAt=(500, 1400)), *hiker(930, 1690, 1.2, "flat", lookAt=(600, 1400)), dark=0.82),
         label("1 DE FEBRERO", "febrero", 540, 300, size=58), bg="snowSlope", tr="wipe"),
    # 11 ...on a bare slope (wide: the little lit tent alone under the moon)
    shot("ladera", *night(art("tent1959(390, 1500, 0.4, t, {lit: 1, snow: 0.3})"), art("light(500, 1440, 420, '#ffd27a', {k: 0.9, flicker: 0.4, glow: 0.4})"), dark=0.8),
         bg="snowSlope", tr="cut", move="pull"),
    # 12 the locals call it the Dead Mountain (the dome under the moon)
    shot("Los", *night(art("tent1959(390, 1500, 0.4, t, {lit: 1, snow: 0.3})"), art("light(500, 1440, 380, '#ffd27a', {k: 0.85, flicker: 0.4})"),
                       art("fogBand(1250, 20, {op: 0.25, h: 220})"), dark=0.8),
         label("«MONTAÑA MUERTA»", "Montaña", 540, 300, size=62), bg="snowSlope", tr="cut", cam=(1.25, 1.35), focus=(560, 1150)),
    # 13 that night, something makes them run out (the lantern dies, the tent is slashed, they flee downhill)
    shot("Esa", *night(art("tent1959(520, 1520, 0.65, t, {lit: 1 - prog(t, A, A + 0.3), cut: prog(t, A + 0.2, A + 0.8), snow: 0.4})", at="algo", sfx=None),
                       art("tent1959(520, 1520, 0.65, t, {lit: 1, snow: 0.4})", out="algo"),
                       *[x for i, bx in enumerate((560, 680, 800)) for x in hiker(bx, 1650 + 15 * i, 0.85, "worried", body=("#4a5a6a", "#3f5a4a", "#5a4a6a")[i],
                                                                                   hat=("#3f6f8a", "#5a7a3a", "#6a4a7a")[i], ch=[("salir", dict(x=-320 + 110 * i, pose="run"))])],
                       dark=0.82),
         shake("algo", amp=8), bg="snowSlope", tr="cut"),
    # 14 25 days later the rescuers find the tent (grey daylight: collapsed under snow)
    shot("Veinticinco", *day(art("tent1959(600, 1500, 0.6, t, {sag: 1, snow: 1})"),
                             *[x for i, bx in enumerate((60, 200)) for x in hiker(bx, 1660 - 20 * i, 1.0, "determined", body="#6b6f78", hat="#3a3a44", flip=True,
                                                                                  ch=[("encuentran", dict(x=bx + 230, pose="walk"))])]),
         label("26 DE FEBRERO", None, 540, 290, size=58), bg="snowSlope", tr="wipe", move=("pan", 120)),
    # 15 it's cut... from the inside (close on the red-edged slits)
    shot("Está", *day(art("redClue(tent1959(260, 1560, 0.95, t, {cut: 0.34 + 0.66 * prog(t, T.cut[Está] + 0.3, T.cut[Está] + 1.4), sag: 0.6, snow: 0.9}), {x: 529, y: 1395, r: 220})")),
         label("DESDE ADENTRO", "adentro", 540, 300, size=60), shake("adentro", amp=8), bg="snowSlope", tr="cut", cam=(1.45, 1.55), focus=(560, 1360)),
    # 16 inside: the boots and the coats left behind (light through the slits)
    shot("Adentro#2", art("tentSlits(t, 1)"), art("valenki(260, 1620, 0.75, -8)"), art("valenki(350, 1630, 0.75, 6, '#6a5a4a')"),
         art("valenki(740, 1600, 0.7, -4, '#4e463e')", at="botas"), art("valenki(820, 1610, 0.7, 10, '#4e463e')", at="botas+0.1"),
         art("parkaPile(560, 1690, 1.0*k)", at="abrigos"), art("parkaPile(330, 1460, 0.8*k, '#6a4a3a')", at="abrigos+0.15"),
         art("light(880, 760, 900, '#cfe0ff', {k: 0.95, glow: 0.2, spill: 0.7, spillAt: [-300, 600]})"), art("light(540, 1500, 900, '#dfe9ff', {k: 0.55})"), art("darkness(0.74)"),
         label("BOTAS Y ABRIGOS", "botas", 540, 290, size=56), bg="tentInside", tr="cut", move="push"),
    # 17 outside: prints of feet without boots, going down towards the forest
    shot("Afuera", *day(art("footprints(300, 1690, 830, 1470, prog(t, T.cut[Afuera], T.cut[Afuera] + 2.2), {n: 10, s0: 1, s1: 0.4})"),
                        art("pineSnow(900, 1465, 0.32, '#36506c') + pineSnow(980, 1470, 0.38, '#36506c') + pineSnow(1060, 1462, 0.3, '#36506c')")),
         label("HACIA EL BOSQUE", "bosque", 540, 290, size=56), bg="snowSlope", tr="cut", move="push"),
    # 18 a kilometre and a half later (the forest edge)
    shot("Kilómetro", *day(art("footprints(380, 1700, 560, 1520, 1, {n: 6, s0: 0.8, s1: 0.45})"), dark=0.5),
         label("1,5 KM", None, 540, 300, size=86), bg="snowForest", tr="cut", move="push"),
    # 19 under a pine, the remains of a fire (smoke)
    shot("pino", *day(art("pineSnow(540, 1560, 2.1, '#36506c')"), art("campfire(540, 1620, 1.05, t, {smoke: 1})"), dark=0.5),
         label("RESTOS DE UNA FOGATA", "fogata", 540, 290, size=54), bg="snowForest", tr="cut", move="pull"),
    # 20 and there, the first bodies, almost unclothed (off-screen: the rescuers look down, shocked)
    shot("Y", *day(art("pineSnow(540, 1520, 1.7, '#36506c')"), art("campfire(540, 1600, 0.8, t, {smoke: 0.6})"),
                   *hiker(230, 1680, 1.3, "worried", body="#6b6f78", hat="#3a3a44", flip=True, lookAt=(540, 1760)),
                   *hiker(850, 1690, 1.3, "worried", body="#5f646e", hat="#4a3a2a", lookAt=(540, 1760), ch=[("cuerpos", dict(pose="scared"))]), dark=0.52),
         label("LOS PRIMEROS CUERPOS", "cuerpos", 540, 290, size=52), bg="snowForest", tr="cut"),
    # 20b ...almost unclothed (closer: the shocked rescuer)
    shot("casi", *day(art("pineSnow(540, 1520, 1.7, '#36506c')"), *hiker(850, 1690, 1.3, "worried", body="#5f646e", hat="#4a3a2a", lookAt=(540, 1760)), dark=0.52),
         label("CASI SIN ROPA", "ropa", 540, 290, size=56), bg="snowForest", tr="cut", cam=(1.4, 1.5), focus=(780, 1350)),
    # 21 re-hook: but that wasn't the worst (dark forest, fog, the host reacts small, lit by his phone)
    shot("Pero", *night(art("fogBand(1300, 30, {op: 0.35, h: 300})"), *host(180, 1720, 0.9, "worried", lookAt=(600, 900)), dark=0.86, snow=0.7),
         bg="snowForest", tr="cut", move="push"),
    # 22 in May, when the snow melts (spring light in the forest)
    shot("En", *day(*[x for i, bx in enumerate((300, 760)) for x in hiker(bx, 1660, 1.1, "flat", body=("#6b6f78", "#5f646e")[i], hat="#3a3a44", flip=i == 0, lookAt=(540, 1600))],
                    art("light(760, 300, 1300, '#fff2c4', {k: 0.8, glow: 0.2})"), dark=0.45, snow=0.0),
         label("4 DE MAYO", "mayo", 540, 290, size=60), bg="snowForest", tr="wipe", move=("pan", 100)),
    # 23 the last four appear (four case photos pop on the file)
    shot("aparecen", *dossier(*[art(f"photoFrame({x}, {y}, 0.62*k, {a}, 1)", at=f"últimos+{0.15 * i:.2f}") for i, (x, y, a) in
                                enumerate(((290, 780, -6), (790, 760, 5), (300, 1250, 4), (780, 1270, -5)))]),
         label("LOS ÚLTIMOS CUATRO", "cuatro", 540, 290, size=54), bg="dossier", tr="cut"),
    # 24 in a ravine, under four metres of snow (depth marks)
    shot("Estaban", *day(art("heightMark(140, 1120, 640, '#ffd27a')"), art("heightMark(140, 1640, 640, '#ffd27a')", at="metros"),
                         art("fogBand(1400, 20, {op: 0.25, h: 200})"), dark=0.5),
         label("4 METROS DE NIEVE", "metros", 540, 1380, size=60), label("BARRANCO", None, 540, 290, size=56), bg="snowForest", tr="cut", move="push"),
    # 25 broken ribs and skulls (x-ray, fractures marked)
    shot("Tenían", *dossier(art("ribXray(540, 1000, 1.15, t, {crack: prog(t, T.cut[Tenían] + 1.0, T.cut[Tenían] + 1.8)})"), k=1),
         label("COSTILLAS ROTAS", "rotos", 540, 290, size=56), bg="dossier", tr="cut", move="push"),
    # 26 ...like in a car crash (a test car hits a barrier)
    shot("choque", art("crashCar(470, 1580, 1.15, t, {drive: prog(t, T.cut[choque], T.cut[choque] + 0.55), crush: prog(t, T.cut[choque] + 0.55, T.cut[choque] + 0.8)})"),
         art("''", at="choque+0.55", sfx="crack()"), art("light(540, 300, 1300, '#fff2c4', {cone: [90, 90], spill: 0.7, glow: 0.3})"), art("darkness(0.7)"),
         label("COMO UN CHOQUE DE AUTO", "auto", 540, 290, size=50), shake("auto", amp=10), bg="bunker", tr="cut"),
    # 27 but no wounds on the outside (the x-ray, question)
    shot("Pero", *dossier(art("ribXray(540, 1000, 1.15, t, {crack: 1})"), k=1),
         label("SIN HERIDAS POR FUERA", "heridas", 540, 290, size=52), bg="dossier", tr="cut", cam=(1.15, 1.2), focus=(540, 980)),
    # 28 and traces of radiation on some clothes (Geiger counter over a coat)
    shot("Y", *dossier(art("parkaPile(470, 1560, 1.3)"), art("geiger(520, 980, 1.15, t, {level: 0.12 + 0.75 * prog(t, A, A + 0.6)})", at="radiación", sfx="geiger(1.6, 26)"),
                       art("geiger(520, 980, 1.15, t, {level: 0.12})", out="radiación"), art("''", at="prendas", sfx="geiger(1.2, 6)")),
         label("RADIACIÓN", "radiación", 540, 290, size=62), bg="dossier", tr="cut", move="push"),
    # 29 the case was closed: "a compelling natural force"
    shot("El", *dossier(art("fileFolder(540, 960, 1.3, -3, {title: 'CASO 1959'})")), stamp("CERRADO", "cerró", x=540, y=760, col=INKC, ang=-8),
         bg="dossier", tr="cut", move="push"),
    # 29b "a compelling natural force" (closer on the closed file)
    shot("fuerza", *dossier(art("fileFolder(540, 960, 1.3, -3, {title: 'CASO 1959'})")), stamp("CERRADO", None, x=540, y=760, col=INKC, ang=-8),
         label("«FUERZA NATURAL IRRESISTIBLE»", "fuerza", 540, 1380, size=44), bg="dossier", tr="cut", cam=(1.12, 1.2), focus=(540, 1000)),
    # 30 2020: Russian prosecutors: an avalanche
    shot("En", *dossier(art("fileFolder(540, 960, 1.3, -3, {title: 'CASO 1959'})")), label("2020", None, 330, 290, size=64),
         label("FISCALÍA RUSA", "fiscalía", 540, 1400, size=56), bg="dossier", tr="wipe"),
    shot("fue", *dossier(art("newsClip(540, 960, 1.15*k, -3, 'AVALANCHA', 'FISCALÍA · 2020')", at="avalancha", reveal=(540, 900)),
                         art("fileFolder(540, 960, 1.3, -3, {title: 'CASO 1959'})", out="avalancha")),
         bg="dossier", tr="cut", move="push"),
    # 31 many didn't believe it: the slope looked too gentle (diagram with the angle)
    shot("Muchos", *slope("angle: 1"), label("¿AVALANCHA AQUÍ?", "ladera", 540, 300, size=58), bg="#16263d", tr="cut", move="push"),
    # 32 2021: two scientists in Switzerland (lit by the monitor)
    shot("En", *lab(*scientist(200, 1660, 1.25, "curious", flip=True, lookAt=(540, 1080)), *scientist(880, 1660, 1.25, "determined", body="#7a5a4a", hair="#6a4a30", lookAt=(540, 1080)), code=1),
         label("SUIZA · 2021", None, 540, 290, size=58), bg="#121826", tr="wipe"),
    # 33 they asked Disney for the code that animated the snow of... (the simulation on screen)
    shot("Le", *lab(code=1), art("''", at="código", sfx="tick()"), label("EL CÓDIGO DE LA NIEVE", "código", 540, 290, size=52),
         bg="#121826", tr="cut", cam=(1.25, 1.4), focus=(540, 1080)),
    # 34 TWIST: ...Frozen (silence beat, the red clapperboard snaps, zoom)
    shot("Frozen", art("snowFall(1.2)"), art("redClue(clapper(540, 1000, 1.4*k, t, {open: 1 - prog(t, A + 0.25, A + 0.4)}), {x: 540, y: 980, r: 330})", at="Frozen", reveal=(540, 1000)),
         art("light(540, 1000, 1000, '#ffd27a', {k: 0.95, glow: 0.35})"), art("darkness(0.85)"), art("''", at="Frozen+0.38", sfx="clack()"),
         hush("Frozen"), shake("Frozen", amp=12), bg="#121826", tr="zoom", focus=(540, 1000), move="pull"),
    # 35 mixed with old car crash tests (1970s)
    shot("Lo", art("crashCar(470, 1580, 1.15, t, {drive: prog(t, T.cut[Lo] + 0.6, T.cut[Lo] + 1.2), crush: prog(t, T.cut[Lo] + 1.2, T.cut[Lo] + 1.45)})"),
         art("''", at="Lo+1.2", sfx="crack()"), art("light(540, 300, 1300, '#fff2c4', {cone: [90, 90], spill: 0.7, glow: 0.3})"), art("darkness(0.7)"),
         label("PRUEBAS DE CHOQUE · AÑOS 70", "pruebas", 540, 290, size=46), bg="bunker", tr="cut"),
    # 36 ...and recreated that night (the snow slab simulation)
    shot("recrearon", *lab(sim="t - T.cut[recrearon]"), label("SIMULACIÓN", "recrearon", 540, 290, size=58),
         bg="#121826", tr="cut", cam=(1.3, 1.45), focus=(540, 1080)),
    # 37 to pitch the tent they had dug a cut into the slope
    shot("Para", *slope(), art("light(420, 1230, 420, '#ffd27a', {k: 0.6, glow: 0.3})", at="corte", sfx=None),
         label("EL CORTE", "corte", 540, 300, size=60), bg="#16263d", tr="wipe", move="push"),
    # 38 for hours the wind kept piling snow above it
    shot("Durante", *slope("load: prog(t, T.cut[Durante], T.cut[Durante] + 2.6), wind: 1"), art("''", at="Durante", sfx="wind(3.0)"),
         label("VIENTO", "viento", 540, 300, size=60), bg="#16263d", tr="cut"),
    # 39 in the middle of the night, a block of hard snow broke loose (crack, it slides onto the tent)
    shot("Y", art("slopeSection(540, 1150, 0.95, t, {sleepers: 1, load: 1})", out="dura"),
         art("slopeSection(540, 1150, 0.95, t, {sleepers: 1, load: 1, crack: prog(t, A, A + 0.6)})", at="dura", out="desprendió", sfx="crack()"),
         art("slopeSection(540, 1150, 0.95, t, {sleepers: 1, load: 1, crack: 1, slide: prog(t, A, A + 0.8)})", at="desprendió", sfx=None),
         *blueprint(),
         label("UN BLOQUE DE NIEVE", "bloque", 540, 300, size=56), shake("desprendió", amp=12), bg="#16263d", tr="cut"),
    # 40 small... but able to break bones (close on the crushed tent)
    shot("Pequeño", *slope("load: 1, crack: 1, slide: 1"), label("CAPAZ DE ROMPER HUESOS", "huesos", 540, 300, size=50),
         bg="#16263d", tr="cut", cam=(1.6, 1.7), focus=(430, 1230)),
    # 41 terrified, they cut the tent (inside: the knife slits open, moonlight pours in)
    shot("Aterrados", art("tentSlits(t, prog(t, T.cut[Aterrados] + 0.4, T.cut[Aterrados] + 1.6))"),
         *hiker(360, 1700, 1.3, "worried", body="#4a5a6a", lookAt=(860, 800), ch=[("cortaron", dict(pose="scared"))]),
         *hiker(160, 1730, 1.1, "worried", body="#3f5a4a", hat="#5a7a3a", flip=True, lookAt=(860, 800)),
         art("''", at="cortaron", sfx="rip(0.5)"), art("''", at="cortaron+0.4", sfx="rip(0.45)"), art("''", at="cortaron+0.8", sfx="rip(0.5)"),
         art("light(540, 560, 900, '#ffd27a', {k: 0.85, flicker: 0.5, glow: 0.3})"), art("light(860, 780, 700, '#cfe0ff', {k: 0.8 * prog(t, T.cut[Aterrados] + 0.4, T.cut[Aterrados] + 1.6)})"),
         art("darkness(0.82)"), bg="tentInside", tr="cut"),
    # 42 ...and fled towards the forest (night, running downhill in socks)
    shot("escaparon", *night(art("tent1959(700, 1480, 0.45, t, {cut: 1, snow: 0.4})"),
                             *[x for i, bx in enumerate((640, 780, 920)) for x in hiker(bx, 1660 + 12 * i, 0.9, "worried", body=("#4a5a6a", "#3f5a4a", "#5a4a6a")[i],
                                                                                         hat=("#3f6f8a", "#5a7a3a", "#6a4a7a")[i], ch=[("escaparon", dict(x=-260 + 120 * i, pose="run"))])],
                             dark=0.8, snow=1.0),
         bg="snowSlope", tr="cut", move=("pan", -140)),
    # 43 the cold did the rest (the fire under the pine dies out, the dark closes in)
    shot("El#2", art("pineSnow(540, 1540, 1.9, '#36506c')"),
         art("campfire(540, 1610, 1.0, t, {lit: 1 - prog(t, T.cut[El#2] + 0.3, T.cut[El#2] + 1.8), smoke: prog(t, T.cut[El#2] + 1.2, T.cut[El#2] + 2)})"),
         art("light(540, 1540, 800, '#ffb347', {flicker: 1, k: 1 - prog(t, T.cut[El#2] + 0.3, T.cut[El#2] + 1.8), glow: 0.4})"),
         art("snowFall(1.4)"), art(MOON_FILL.replace("k: 0.95", "k: 0.6")), art("darkness(0.86)"), art("''", at="frío", sfx="wind(2.0)"),
         bg="snowForest", tr="cut", move="push"),
    # 44 loop: a block of snow. That's why... (hard cut back to the hook frame: the video ends here)
    shot("Un", *night(art(HOOK_TENT), art(HOOK_PRINTS), dark=0.82), bg="snowSlope", tr="match", focus=(540, 1400), move="push"),
]

# T.cut[anchor] -> T.cutN (shot index by its anchor word), so inserting shots never breaks the timing references
_IDX = {}
for _i, _sh in enumerate(SHOTS):
    _IDX.setdefault(_sh["at"], _i)
for _sh in SHOTS:
    for _it in _sh["items"]:
        if _it.get("kind") == "art":
            _it["code"] = __import__("re").sub(r"T\.cut\[([^\]]+)\]", lambda m: f"T.cut{_IDX[m.group(1)]}", _it["code"])
