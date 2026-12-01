# Historias Club #5 — "Cicerón": el mayordomo que espió para Hitler… y cobró con billetes falsos (Operación Bernhard).
# Facts checked 2026-12-01 (Wikipedia "Elyesa Bazna" and "Operation Bernhard"; CIA "Footnote to Cicero"): Elyesa Bazna, valet of
# the British ambassador in Ankara (Sir Hughe Knatchbull-Hugessen) from 1943; locksmithing skills, copied the key of the
# document box/safe, photographed papers while the ambassador slept, bathed or played the piano; approached the German embassy
# on 26 October 1943; asked £20,000 for two rolls of film; code name Cicero; passed Moscow / Tehran / Cairo conference material
# and a document naming Overlord; paid £300,000 in total, about half in Operation Bernhard counterfeits; stopped early 1944,
# left the embassy without trouble, identified only after the war. Operation Bernhard: blocks 18/19 of Sachsenhausen (near
# Berlin), ~140 prisoners, £132.6 million (low estimate) of forged pounds. After the war Bazna tried to build a hotel, the Bank
# of England found his notes were mostly counterfeit, he served prison time for using them, asked the West German government to
# reimburse him and was never paid; later night watchman in Munich (from 1960), died there on 21 December 1970.
# Demand: TikTok @curiocidades5 "¡Los prisioneros que crearon dinero británico falso perfecto!" (Operación Bernhard) 1.1M views,
# 44x the creator's median, 2026-11-06 (vidIQ TikTok/IG outliers, es).
# Render: cd engine && python3 make.py ../historias-club/specs/cicero.py --video cicero
SCRIPT = [
    "Hitler le pagó trescientas mil libras a un *mayordomo*.",
    "Es 1943, en Ankara, *Turquía*.",
    "Elyesa Bazna es el mayordomo del embajador *británico*.",
    "Le sirve el café, le plancha los trajes… y nadie lo *mira*.",
    "Pero Bazna sabe algo que nadie sospecha: abrir *cerraduras*.",
    "Copia la llave de la caja donde el embajador guarda sus *secretos*.",
    "Y mientras el embajador duerme… o toca el *piano*…",
    "Bazna fotografía sus documentos, uno por *uno*.",
    "En octubre, golpea la puerta de la embajada *alemana*.",
    "Pide veinte mil libras por dos rollos de *película*.",
    "Los alemanes pagan… y le ponen un nombre en clave: *Cicerón*.",
    "Durante meses, Cicerón les vende los secretos de los *aliados*.",
    "Lo que se habló en las cumbres de *Teherán* y El Cairo.",
    "Y hasta el nombre clave del Día D: *Overlord*.",
    "En total, cobra trescientas mil *libras*.",
    "En 1944 deja la embajada… y nadie lo *descubre*.",
    "Parece el espía *perfecto*.",
    "Pero esa fortuna escondía un *secreto*.",
    "Cerca de Berlín, en el campo de concentración de *Sachsenhausen*…",
    "unos ciento cuarenta prisioneros trabajan en una imprenta *secreta*.",
    "Los nazis los obligan a falsificar libras *británicas*.",
    "Imprimen más de ciento treinta *millones*.",
    "¿Y adivina con qué le pagaron a *Cicerón*?",
    "Gran parte de su fortuna… era *falsa*.",
    "Cuando termina la guerra, Bazna quiere construir un *hotel*.",
    "Pero el banco revisa sus libras… y casi todas son *falsas*.",
    "Hasta termina *preso* por usarlas.",
    "Le reclama a Alemania lo que le deben. Nunca le *pagan*.",
    "Termina como vigilante nocturno en Múnich, donde muere en *1970*.",
    "El hombre que engañó a los británicos… fue engañado por los *nazis*.",
    "Y en Múnich, nadie sabía que a ese *viejo*…",
]
VOICE, LANG = "gemini:Orus", "es"
MUSIC, CAPTIONS_STYLE = "noir", "historias"
STYLE = dict(cel=1, grain=1, boil=1, vignette=0.8)

CREAM, INKC, RED = "#f2efe6", "#2a2420", "#d7263d"
VALET, VSKIN, NOTE, BAND = "#ece6d8", "#c9a27e", "#f1ede2", "#c9b48a"
LAMP_ART = "light(790, 1175, 1100, '#ffb347', {cone: [95, 120], flicker: 1, spill: 0.7, spillK: 0.95, spillAt: [-220, -300], glow: 0.38, cut: 1415})"
ROOM = "light(540, 560, 1250, '#ffb347', {spill: 0.6, spillK: 0.9, flicker: 0.3, glow: 0.3})"
MOON = "light(700, 520, 1150, '#9fc3ff', {k: 0.85, spill: 0.55, spillK: 0.8, glow: 0.2})"
STREET = "light(790, 532, 1150, '#ffd27a', {cone: [90, 85], spill: 0.65, spillK: 0.9, spillAt: [-260, 520], flicker: 0.2})"
BULB = "light(540, 300, 1300, '#ffd27a', {cone: [90, 95], spill: 0.6, spillK: 0.85, flicker: 0.5})"


def pounds(x, y, sc, n=4, red=False, **kw):
    code = f"cashStack({x}, {y}, {sc}, {{n: {n}, col: '{NOTE}', band: '{BAND}', sym: '£'}})"
    return art(f"redClue({code})" if red else code, **kw)


def bazna(x, y, sc, expr="smug", **kw):
    """Elyesa Bazna, 'Cicero': white valet jacket, bow tie, slick black hair, moustache"""
    return [guy(x=x, y=y, sc=sc, expr=expr, body=VALET, legs="#1e1f26", skin=VSKIN, **kw),
            art(f"bowTie({x}, {y}, {sc}, '{VALET}')"), art(f"slickHair({x}, {y}, {sc}, '#1c1a1e')"), art(f"moustache({x}, {y}, {sc}, '#1c1a1e')")]


def oldBazna(x, y, sc, expr="flat", **kw):
    """Bazna in Munich: night watchman, navy coat and cap, grey moustache"""
    return [guy(x=x, y=y, sc=sc, expr=expr, body="#2a3550", legs="#1e1f26", skin=VSKIN, **kw),
            art(f"officerCap({x}, {y}, {sc}, '#1f2840')"), art(f"moustache({x}, {y}, {sc}, '#cfcfcf')")]


def ambassador(x, y, sc, expr="flat", **kw):
    """the British ambassador: dark suit, grey hair and moustache"""
    return [guy(x=x, y=y, sc=sc, expr=expr, body="#2f3440", legs="#2f3440", skin="#ecd6bd", **kw),
            art(f"suitTie({x}, {y}, {sc}, '#2f3440', '#2a3a5a')"), art(f"slickHair({x}, {y}, {sc}, '#cfcfcf')"), art(f"moustache({x}, {y}, {sc}, '#cfcfcf')")]


def attache(x, y, sc, expr="smug", **kw):
    return spy(x, y, sc, expr, coat="#4a4f45", hat="#22232a", glasses=True, **kw)


def prisoner(x, y, sc, expr="worried", **kw):
    return [guy(x=x, y=y, sc=sc, expr=expr, body="#55606f", legs="#3a404a", skin="#d8c4ae", **kw)]


def guard(x, y, sc, expr="flat", **kw):
    return officer(x, y, sc, expr, uniform="#4a4f45", cap="#3a3f37", **kw)


def clerk(x, y, sc, expr="curious", **kw):
    return [guy(x=x, y=y, sc=sc, expr=expr, body="#3b3f4a", legs="#3b3f4a", skin="#ecd6bd", **kw),
            art(f"suitTie({x}, {y}, {sc}, '#3b3f4a', '#2a2a33')"), art(f"slickHair({x}, {y}, {sc}, '#4a3a2a')"), art(f"glassesRound({x}, {y}, {sc})")]


def office(chars=(), props=(), dark=0.88):
    """night office: characters behind the desk, props on it, the green desk lamp is the only light"""
    return [*chars, art("desk1940(1400, {depth: 130})"), *props, art("deskLamp(790, 1335, 1.1)"), art(LAMP_ART), art(f"darkness({dark})")]


def room(*extra, dark=0.84):
    return [art("bgFloor(1560, '#2a2420', '#352c26')"), *extra, art(ROOM), art(f"darkness({dark})")]


def dossier(*extra, k=0.95):
    return [art(f"light(540, 760, 1350, '#ffd27a', {{k: {k}, glow: 0.25}})"), art("darkness(0.8)"), *extra]


def corridor(*extra, dark=0.86):
    """dark corridor at night: the ambassador's door, warm light under it, moon from the window"""
    return [art("bgDoor(700, 1480, 1.1, 0, '#4a3a30')"), *extra,
            art("light(700, 1470, 700, '#ffb347', {k: 0.9, spill: 0.4, glow: 0.35, flicker: 0.4})"), art(MOON), art(f"darkness({dark})")]


def street(*extra, dark=0.84):
    return [*extra, art(STREET), art(f"darkness({dark})"), art("fogBand(1450, 18)")]


def camp(*extra, dark=0.86):
    """camp at night: fence, guard tower, sweeping searchlight"""
    return [art("bgFloor(1500, '#1c2230', '#232a3a')"), art("watchTower(820, 1500, 1.0)"), art("barbedWire(1560, -200, 1280, 1.0)"), *extra,
            art("light(820, 740, 1500, '#e8f0ff', {cone: [110 + 30 * Math.sin(t * 1.1), 24], spill: 0.35, glow: 0.35})"),
            art("light(820, 740, 500, '#e8f0ff', {k: 0.6, glow: 0.3})"), art(f"darkness({dark})"), art("fogBand(1400, 14)")]


def press(*extra, dark=0.84, on=1):
    return [art("bgFloor(1560, '#2a2a2e', '#333338')"), art(f"printPress(540, 1520, 1.15, t, {{on: {on}}})"), *extra, art(BULB), art(f"darkness({dark})")]


FLASH = "light(540, 900, 1500, '#ffffff', {{k: Math.max(0, 1 - Math.abs(((t - T.cut[{a}]) % 0.9) - 0.12) * 7), glow: 0.5}})"
HOOK = office(chars=bazna(400, 1437, 1.9, "smug", lookAt=(660, 1300)), props=[pounds(660, 1360, 0.85, 4, red=True)])

SHOTS = [
    # 0 hook: the valet beside a red-glowing pile of pounds, the question from frame 1
    shot(0, *HOOK, label("¿£300.000 A UN MAYORDOMO?", None, 540, 290, size=46), bg="office1940", move="push"),
    # 1 the money (stack of pounds)
    shot("libras", *dossier(pounds(540, 1300, 1.35, 8, reveal=(540, 1100))), label("£300.000", "libras", 540, 640, size=110, col=INKC),
         bg="dossier", tr="cut", move="push"),
    # 2 ...to a butler (close on his face)
    shot("mayordomo", *office(chars=bazna(400, 1437, 1.9, "smug", lookAt=(980, 900))), label("UN MAYORDOMO", None, 540, 290, size=58),
         bg="office1940", tr="cut", cam=(1.45, 1.55), focus=(420, 1000)),
    # 3 Ankara, 1943 (map)
    shot("1943", *dossier(art("mapEast(t, {only: ['ANKARA', 'ESTAMBUL', 'BERLÍN'], ping: [['ANKARA', T.cut[1943] + 0.4]]})")),
         label("ANKARA · 1943", None, 540, 300, size=58, col=INKC), bg="dossier", tr="wipe", move="push", focus=(576, 962)),
    # 4 Elyesa Bazna (full figure in the embassy)
    shot("Elyesa", *room(*bazna(540, 1640, 1.8, "smug", lookAt=(540, 900))), label("ELYESA BAZNA", "Elyesa", 540, 280, size=58),
         bg="office1940", tr="cut", move="push"),
    # 5 the British ambassador (behind his desk, reading)
    shot("embajador", *office(chars=ambassador(470, 1437, 1.9, "flat", lookAt=(640, 1340)), props=[art("telegram(640, 1345, 0.8, -8, {col: '#e9dcc0', head: 'CONFIDENCIAL'})")]),
         label("EMBAJADOR BRITÁNICO", "británico", 540, 280, size=50), bg="office1940", tr="cut", move="push"),
    # 6 he serves the coffee, presses the suits (the valet walks in, the ambassador never looks up)
    shot("Le", *office(chars=[*ambassador(640, 1437, 1.7, "flat", lookAt=(700, 1350)),
                             *bazna(-120, 1437, 1.7, "smug", flip=True, ch=[("Le+0.1", dict(x=300, pose="walk")), ("plancha", dict(pose="rest"))])]),
         bg="office1940", tr="cut"),
    # 7 ...and nobody looks at him (close, eyes sideways)
    shot("nadie", *office(chars=bazna(400, 1437, 1.9, "flat", lookAt=(1000, 1100))), bg="office1940", tr="cut", cam=(1.5, 1.6), focus=(410, 980)),
    # 8 but he knows something nobody suspects (corridor at night, a sly look)
    shot("Pero", *corridor(*bazna(330, 1640, 1.7, "smug", lookAt=(980, 1000), ch=[("sospecha", dict(pose="think"))])), label("UN SECRETO", "sospecha", 540, 280, size=58),
         bg="nightRoom", tr="cut", move="push"),
    # 9 ...open locks (the safe dial, sparkle)
    shot("abrir", *room(art("wallSafe(540, 1560, 1.5, {open: 0})")), sparkle("cerraduras", 540, 1250, 0.9),
         bg="office1940", tr="cut", cam=(1.3, 1.4), focus=(540, 1250)),
    # 10 he copies the key (wax mould, the key lifts)
    shot("Copia", *dossier(art("keyMold(540, 1050, 1.3, prog(t, T.cut[Copia] + 0.3, T.cut[Copia] + 1.3))")),
         label("LA LLAVE", "llave", 540, 300, size=64, col=INKC), bg="dossier", tr="cut", move="push"),
    # 11 the safe where the ambassador keeps his secrets (opens, the folder inside)
    shot("donde", *room(art("wallSafe(540, 1560, 1.5, {open: prog(t, T.cut[donde] + 0.4, T.cut[donde] + 1.2), cash: 0})"),
                        art("fileFolder(540, 1270, 0.62, -3, {title: 'SECRETO'})", at="guarda")),
         bg="office1940", tr="cut", move="push", focus=(540, 1250)),
    # 12 while the ambassador sleeps (the closed door, Zzz)
    shot("mientras", *corridor(*bazna(-100, 1640, 1.6, "smug", flip=True, ch=[("mientras+0.1", dict(x=300, pose="walk")), ("duerme", dict(pose="rest", lookAt=(700, 1100)))])),
         pop("Zzz", "duerme", x=760, y=820, size=110, col=CREAM, sfx="pop"), bg="nightRoom", tr="cut"),
    # 13 ...or plays the piano (music notes drift from the door)
    shot("toca", *corridor(art("musicNotes(700, 1150, 1.3, t, '#ffd27a')"), *bazna(300, 1640, 1.6, "smug", lookAt=(700, 1000))),
         bg="nightRoom", tr="cut", cam=(1.2, 1.3), focus=(500, 1150)),
    # 14 Bazna photographs the papers, one by one (camera flashes)
    shot("Bazna", *dossier(art("telegram(380, 960, 1.0, -8, {col: '#e9dcc0', head: 'SECRETO', flat: 1})"),
                           art("telegram(700, 1180, 1.0, 6, {col: '#e9dcc0', head: 'SECRETO', flat: 1})", at="documentos"),
                           art("telegram(420, 1320, 1.0, 4, {col: '#e9dcc0', head: 'SECRETO', flat: 1})", at="uno"),
                           art("spyCamera(560, 700, 1.3, -6)")),
         art(FLASH.format(a="Bazna")), art("''", at="Bazna+0.12", sfx="lever_click()"), art("''", at="documentos", sfx="lever_click()"),
         art("''", at="uno", sfx="lever_click()"), bg="dossier", tr="cut", move="push"),
    # 15 October: he knocks on the German embassy door
    shot("En", *street(art("bgDoor(700, 1480, 1.1, 0, '#3a3a48')"), art("doorSign(700, 820, 1.1, 'EMBAJADA')"),
                      *bazna(380, 1640, 1.6, "smug", flip=True, lookAt=(700, 1000), ch=[("golpea", dict(pose="point"))])),
         art("''", at="golpea", sfx="knock(0.9)"), art("''", at="puerta", sfx="knock(1.0)"),
         label("EMBAJADA ALEMANA", "alemana", 540, 280, size=56), bg="street", tr="wipe", move="push"),
    # 16 asks £20,000 for two rolls of film
    shot("Pide", *dossier(art("filmRoll(420, 950, 1.3, -6)"), art("filmRoll(460, 1250, 1.3, 4)", at="dos")),
         label("£20.000", "veinte", 540, 560, size=110, col=INKC), bg="dossier", tr="cut", move="push"),
    # 17 the Germans pay (the attaché slides the pounds across)
    shot("Los", *office(chars=[*attache(760, 1437, 1.7, "smug", lookAt=(500, 1300)), *bazna(290, 1437, 1.7, "smug", flip=True, lookAt=(560, 1330))],
                        props=[pounds(540, 1370, 0.6, 2, at="pagan")]),
         bg="office1940", tr="cut"),
    # 18 code name: CICERO (stamp on the file)
    shot("nombre", *dossier(art("fileFolder(540, 980, 1.3*k, -3, {title: 'NOMBRE EN CLAVE'})", reveal=(540, 980))),
         stamp("CICERÓN", "Cicerón", x=560, y=1150, col=INKC, ang=-10), shake("Cicerón", amp=7), bg="dossier", tr="cut", move="push"),
    # 19 for months he sells the Allies' secrets (film goes Ankara -> Berlin)
    shot("Durante", *dossier(art("mapEast(t, {only: ['ANKARA', 'BERLÍN'], arrows: [['ANKARA', 'BERLÍN', T.cut[Durante] + 0.3, T.cut[Durante] + 1.6]]})")),
         label("SECRETOS ALIADOS", "secretos", 540, 300, size=58, col=INKC), bg="dossier", tr="wipe"),
    # 20 Tehran and Cairo summits
    shot("que", *dossier(art("mapEast(t, {only: ['ANKARA', 'TEHERÁN', 'EL CAIRO'], ping: [['TEHERÁN', T.cut[que] + 0.9], ['EL CAIRO', T.cut[que] + 1.6]]})")),
         label("CUMBRES SECRETAS", None, 540, 300, size=58, col=INKC), bg="dossier", tr="cut", move="push"),
    # 21 even D-Day's code name: OVERLORD
    shot("hasta", *dossier(art("fileFolder(540, 980, 1.3*k, -3, {title: 'OVERLORD'})", reveal=(540, 980))),
         label("DÍA D", "Día", 540, 640, size=96, col=INKC), shake("Overlord", amp=8), bg="dossier", tr="cut", move="push"),
    # 22 in total he collects £300,000 (the pile grows on the desk)
    shot("total", *office(chars=bazna(380, 1437, 1.8, "laugh", lookAt=(660, 1300)),
                          props=[art(f"cashStack(660, 1360, 0.85, {{n: 1 + Math.floor(7 * prog(t, T.cut[total] + 0.3, T.cut[total] + 1.8)), col: '{NOTE}', band: '{BAND}', sym: '£'}})")]),
         label("£300.000", "trescientas", 540, 290, size=96), bg="office1940", tr="cut", move="push"),
    # 23 1944: he leaves the embassy, nobody finds out
    shot("1944", *street(*bazna(420, 1640, 1.6, "smug", flip=True, ch=[("deja", dict(x=830, pose="walk"))])),
         label("1944", None, 540, 280, size=72), stamp("NADIE LO SABE", "descubre", x=540, y=520, col=CREAM, ang=-8), bg="street", tr="wipe"),
    # 24 the perfect spy (smug close-up, sparkle)
    shot("Parece", *office(chars=bazna(420, 1437, 1.9, "smug", lookAt=(980, 1000))), sparkle("perfecto", 560, 820, 1.0),
         label("¿EL ESPÍA PERFECTO?", None, 540, 280, size=56), bg="office1940", tr="cut", cam=(1.35, 1.45), focus=(430, 1050)),
    # 25 re-hook: but that fortune hid a secret (the pounds in the dark, the host reacts)
    shot("esa", *office(props=[pounds(600, 1360, 0.9, 5)], dark=0.9), *host(190, 1730, 0.9, "worried", lookAt=(600, 1200)),
         label("UN SECRETO", "secreto", 540, 290, size=60), bg="office1940", tr="cut", move="push", focus=(600, 1200)),
    # 26 near Berlin, Sachsenhausen camp (fence, tower, searchlight)
    shot("Cerca", *camp(), label("CERCA DE BERLÍN", None, 540, 280, size=56), label("SACHSENHAUSEN", "Sachsenhausen", 540, 380, size=56),
         bg="#121826", tr="wipe", move=("pan", -120)),
    # 27 ~140 prisoners at a secret press
    shot("unos", *press(*prisoner(190, 1700, 1.3, "worried", flip=True, lookAt=(540, 1300)), *prisoner(890, 1700, 1.3, "worried", lookAt=(540, 1300))),
         label("140 PRISIONEROS", "prisioneros", 540, 280, size=58), bg="bunker", tr="cut", move="push"),
    # 28 the Nazis force them to forge British pounds (a guard looms)
    shot("nazis", *press(*prisoner(250, 1700, 1.2, "worried", flip=True, lookAt=(540, 1300)), *guard(860, 1720, 1.5, "flat", lookAt=(300, 1200))),
         label("OPERACIÓN BERNHARD", None, 540, 280, size=54), bg="bunker", tr="cut"),
    # 29 ...forge pounds (the note under the bulb, magnifier)
    shot("falsificar", *dossier(art("poundNote(540, 980, 1.35*k, -4)", reveal=(540, 980)), art("magnifier(720, 1180, 1.1, -30)", at="libras")),
         bg="dossier", tr="cut", move="push", focus=(540, 1000)),
    # 30 they print over 130 million (notes pile up)
    shot("Imprimen", *dossier(art("poundNote(380, 820, 0.8*k, -12)", at="Imprimen+0.1"), art("poundNote(700, 960, 0.8*k, 9, {seed: 7})", at="Imprimen+0.5"),
                              art("poundNote(420, 1180, 0.8*k, 5, {seed: 13})", at="ciento"), art("poundNote(680, 1320, 0.8*k, -7, {seed: 21})", at="treinta")),
         label("£130.000.000", "millones", 540, 560, size=96, col=INKC), shake("millones", amp=8), bg="dossier", tr="cut"),
    # 31 guess what they paid Cicero with (he counts his money, the host worries)
    shot("adivina", *office(chars=bazna(420, 1437, 1.8, "smug", lookAt=(660, 1330)), props=[pounds(660, 1360, 0.8, 5)]),
         *host(170, 1740, 0.8, "worried", lookAt=(500, 1100)), bg="office1940", tr="cut", move="push"),
    # 32 TWIST: a big part of his fortune was FAKE (silence, red note, pull-out)
    shot("Gran", *office(chars=bazna(380, 1437, 1.8, "smug", lookAt=(680, 1250), ch=[("falsa", dict(expr="surprised", pose="scared"))]),
                         props=[art("redClue(poundNote(680, 1250, 0.75, -8))")]),
         hush("falsa"), stamp("FALSA", "falsa", x=640, y=560, col=RED, ang=-10), shake("falsa", amp=10),
         bg="office1940", tr="zoom", focus=(560, 1150), move="pull"),
    # 33 when the war ends...
    shot("Cuando", *dossier(art("newsClip(540, 950, 1.3*k, -4, 'PAZ', '1945')", reveal=(540, 950))),
         bg="dossier", tr="wipe", move="push"),
    # 34 ...he wants to build a hotel (blueprint draws in)
    shot("quiere", *dossier(art("buildingSketch(540, 1330, 1.05, 'HOTEL', prog(t, T.cut[quiere] + 0.1, T.cut[quiere] + 1.4))")),
         bg="dossier", tr="cut", move="push"),
    # 35 but the bank checks his pounds (clerk with a magnifier)
    shot("banco", *office(chars=clerk(470, 1437, 1.9, "curious", lookAt=(660, 1340), ch=[("revisa", dict(expr="confused"))]),
                          props=[art("poundNote(660, 1350, 0.45, -6)"), art("magnifier(690, 1240, 0.7, -20)")]),
         label("EL BANCO", None, 540, 280, size=60), bg="office1940", tr="cut", move="push"),
    # 36 ...almost all FAKE
    shot("casi", *dossier(pounds(540, 1300, 1.3, 8)), stamp("FALSAS", "falsas", x=560, y=760, col=INKC, ang=-10),
         shake("falsas", amp=7), bg="dossier", tr="cut", move="push"),
    # 37 he even goes to prison for using them
    shot("Hasta", *room(*bazna(540, 1640, 1.7, "worried", lookAt=(540, 900)), art("prisonBars(120, 540, 840, 1160)"), dark=0.86),
         label("PRESO", "preso", 540, 280, size=66), shake("preso", amp=6), bg="bunker", tr="wipe", move="push"),
    # 38 he claims his money from Germany (letter)
    shot("reclama", *dossier(art("telegram(540, 960, 1.5, -3, {col: '#e9dcc0', head: 'RECLAMO', flat: 1})", reveal=(540, 960))),
         label("A: ALEMANIA", "Alemania", 540, 300, size=60, col=INKC), bg="dossier", tr="cut", move="push"),
    # 39 ...never paid
    shot("Nunca", *dossier(art("telegram(540, 960, 1.5, -3, {col: '#e9dcc0', head: 'RECLAMO', flat: 1})")),
         stamp("SIN PAGO", "pagan", x=560, y=1150, col=INKC, ang=-12), shake("pagan", amp=7), bg="dossier", tr="cut", cam=(1.1, 1.2)),
    # 40 Munich, night watchman (flashlight sweeps the empty street)
    shot("Termina", *oldBazna(420, 1660, 1.6, "flat", flip=True, lookAt=(900, 1300)),
         art("light(500, 1180, 1150, '#fff0c0', {cone: [20 + 18 * Math.sin(t * 1.6), 32], spill: 0.45, glow: 0.3})"), *street(dark=0.86),
         label("MÚNICH", "Múnich", 540, 280, size=62), bg="street", tr="wipe", move=("pan", 100)),
    # 41 ...where he dies in 1970 (the street lamp fades)
    shot("donde", *oldBazna(700, 1660, 1.3, "worried", ch=[("donde+0.2", dict(x=1150, pose="walk"))]),
         art("light(790, 532, 1150, '#ffd27a', {cone: [90, 85], spill: 0.65, spillK: 0.9, spillAt: [-260, 520], k: 1 - 0.6 * prog(t, T.cut[donde] + 0.6, T.cut[El])})"),
         art("darkness(0.86)"), label("1970", "1970", 540, 300, size=80), bg="street", tr="cut", move="push"),
    # 42 the man who fooled the British (young Bazna with the camera, callback)
    shot("El", *office(chars=bazna(400, 1437, 1.8, "smug", lookAt=(660, 1250)), props=[art("spyCamera(660, 1290, 0.8, -8)")]),
         art(FLASH.format(a="El")), bg="office1940", tr="cut", move="push"),
    # 43 ...was fooled by the Nazis (old watchman, the red note)
    shot("fue", *street(*oldBazna(380, 1660, 1.6, "worried", lookAt=(720, 1200)), art("redClue(poundNote(720, 1200, 0.6, 8))")),
         stamp("ENGAÑADO", "nazis", x=560, y=520, col=CREAM, ang=-8), shake("nazis", amp=8), bg="street", tr="cut", move="push"),
    # 44 and in Munich nobody knew that this old man...
    shot("Múnich", *street(*oldBazna(540, 1660, 1.8, "flat", lookAt=(540, 900))), bg="street", tr="cut", cam=(1.35, 1.45), focus=(540, 1100)),
    # 45 loop: hard cut back to the hook frame (the video ends here)
    shot("viejo", *HOOK, bg="office1940", tr="match", focus=(420, 1150), move="push"),
]

# T.cut[anchor] -> T.cutN (shot index by its anchor word), so inserting shots never breaks the timing references
_IDX = {sh["at"]: i for i, sh in enumerate(SHOTS)}
for _sh in SHOTS:
    for _it in _sh["items"]:
        if _it.get("kind") == "art":
            _it["code"] = __import__("re").sub(r"T\.cut\[([^\]]+)\]", lambda m: f"T.cut{_IDX[m.group(1)]}", _it["code"])
