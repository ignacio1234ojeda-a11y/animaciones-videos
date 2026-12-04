# Historias Club #10 — La fuga de Alcatraz (1962)… y la carta que llegó cincuenta años después.
# Facts checked 2026-12-04 (History.com "Alcatraz escape: new evidence", CBS News / Time 2018 on the 2013 letter, La Nación 2022):
# night of 11-12 June 1962, Frank Morris and brothers John and Clarence Anglin (bank robbers) left Alcatraz; officially no one had
# escaped before. Months of chipping the concrete around the air vents under their sinks with sharpened spoons and an improvised
# drill made from a vacuum-cleaner motor; holes hidden with painted cardboard grilles; dummy heads of soap, toilet paper and real
# hair from the barbershop left in their beds; raft and life vests from 50+ raincoats, inflated with a concertina; up a utility
# shaft to the roof and down to the water. Allen West could not get his grille out in time and stayed. The heads were found at the
# morning count (one fell to the floor). Paddle pieces and a packet of Anglin family photos turned up near Angel Island; bodies never
# found. FBI: drowned in the cold water (case closed 1979); Alcatraz closed in 1963. 2013: a letter signed "John Anglin" reached
# the SFPD Richmond station: "I escaped from Alcatraz in June 1962... I'm 83 years old... I have cancer. Yes we all made it that
# night but barely!" - offered to surrender for at most a year in jail plus medical care. FBI lab (fingerprints, DNA,
# handwriting): inconclusive. 2015 HISTORY special: alleged photo of the brothers in Brazil, 1975 (never confirmed). US Marshals
# case still open; they would be 95-100 today. Inmate numbers: Morris AZ-1441, J. Anglin AZ-1476, C. Anglin AZ-1485.
# Demand: Spanish TikToks on the real 1962 escape (@noticias.ilustradas animated "La fuga de ALCATRAZ (1962)" parts 1-2, reposted
# by @cineclublatam; @eventosquemarcaron "La fuga de Alcatraz en 1962 #historiareal") + Spanish press on the letter (BBC Mundo,
# Telemundo, La Nación "las 3 incógnitas... 60 años después").
# Render: cd engine && python3 make.py ../historias-club/specs/alcatraz.py --video alcatraz
SCRIPT = [
    "Cincuenta años después, llegó una carta firmada por un fugitivo de *Alcatraz*.",
    "Todos conocen la fuga por la *película*.",
    "Casi nadie conoce esta *carta*.",
    "Junio de *1962*. La isla de Alcatraz.",
    "Oficialmente, nadie había logrado *escapar*.",
    "Tres ladrones de bancos: Frank *Morris* y los hermanos Anglin.",
    "Durante meses, raspan la pared con *cucharas* afiladas.",
    "Y arman un taladro con un motor de *aspiradora*.",
    "Tapan los agujeros con rejillas de *cartón*.",
    "Pero el truco está en sus *camas*.",
    "Fabrican cabezas con jabón, papel higiénico y *pelo* de verdad.",
    "Con cincuenta *impermeables*, cosen una balsa.",
    "Y la inflan con un *acordeón*.",
    "La noche del 11 de junio, dejan las cabezas en la *almohada*.",
    "Trepan hasta el *techo*, y bajan al agua.",
    "Un cuarto preso, Allen *West*, no llega: su rejilla no sale.",
    "A la mañana, un guardia toca una cabeza… y se cae al *piso*.",
    "Cerca de otra isla aparecen un remo y un paquete con *fotos*.",
    "De ellos, *nada*.",
    "El FBI concluye: se *ahogaron*.",
    "Un año después, Alcatraz *cierra*.",
    "Y en *2013*, llega una carta a la policía de San Francisco.",
    "«Mi nombre es John *Anglin*. Escapé de Alcatraz en 1962».",
    "«Tengo ochenta y tres años y *cáncer*».",
    "«Sí, todos lo *logramos* esa noche… pero apenas».",
    "Pide un trato: un año de cárcel y un *médico*.",
    "El FBI analiza huellas, ADN y *letra*.",
    "Resultado: *inconcluso*.",
    "Hay hasta una foto de 1975, en *Brasil*, que nunca se confirmó.",
    "El caso sigue *abierto*. Hoy tendrían más de noventa años.",
    "Y todavía nadie sabe quién escribió esa *carta*.",
]
VOICE, LANG = "gemini:Orus", "es"
MUSIC, CAPTIONS_STYLE = "tension", "historias"
STYLE = dict(cel=1, grain=1, boil=1, vignette=0.8)

CREAM, INKC = "#f2efe6", "#2a2420"
INMATE, INMATE_LEGS = "#7f97b0", "#4b5a72"
GUARD, GUARD_CAP = "#2c3a5a", "#22304a"
OFFICE_LIGHT = "light(790, 1175, 1100, '#ffb347', {cone: [95, 120], flicker: 1, spill: 0.7, spillK: 0.95, spillAt: [-220, -300], glow: 0.38, cut: 1415})"
MOONCELL = "light(780, 430, 1250, '#9fc3ff', {cone: [118, 70], spill: 0.7, spillK: 0.92, spillAt: [-240, 820], glow: 0.25})"
BAYMOON = "light(800, 300, 1400, '#9fc3ff', {spill: 0.62, spillK: 0.9, spillAt: [-260, 760], glow: 0.25})"
FLASH = "light(1000, 560, 1500, '#fff2c4', {cone: [150 + 22 * Math.sin(t * 1.6), 26], k: 0.85, glow: 0.2})"
CINEMA = "light(540, 600, 1250, '#eef3ff', {k: 0.95, glow: 0.22, flicker: 0.08})"
LETTER_LINES = "['Mi nombre es John Anglin.', 'Escapé de Alcatraz', 'en junio de 1962.', 'Tengo 83 años y cáncer.', 'Sí, todos lo logramos', 'esa noche, pero apenas.']"


def letter(x, y, sc, ang=-4, write="1"):
    return f"redClue(handLetter({x}, {y}, {sc}, {ang}, {{red: 1, head: '2013', lines: {LETTER_LINES}, n: 3, write: {write}, sign: 'J. Anglin'}}))"


def con(x, y, sc, expr="flat", hair="#2a2018", skin="#e6c9a8", **kw):
    """an Alcatraz inmate: blue chambray shirt, denim trousers, slick hair (one trait each: hair colour)"""
    return [guy(x=x, y=y, sc=sc, expr=expr, body=INMATE, legs=INMATE_LEGS, skin=skin, **kw), art(f"slickHair({x}, {y}, {sc}, '{hair}')")]


def morris(x, y, sc, expr="smug", **kw):
    return con(x, y, sc, expr, hair="#241a12", **kw)


def john(x, y, sc, expr="flat", **kw):
    return con(x, y, sc, expr, hair="#8a6438", **kw)


def clarence(x, y, sc, expr="flat", **kw):
    return con(x, y, sc, expr, hair="#5a3a22", skin="#e0bf9c", **kw)


def west(x, y, sc, expr="worried", **kw):
    return con(x, y, sc, expr, hair="#a08a64", skin="#e8cdb0", **kw)


def guard(x, y, sc, expr="flat", **kw):
    return officer(x, y, sc, expr, uniform=GUARD, cap=GUARD_CAP, **kw)


def writer(x, y, sc, expr="flat", **kw):
    """the man who signed the letter: hat brim over the eyes (nobody knows who he is)"""
    return spy(x, y, sc, expr, coat="#3e3e46", hat="#24242c", skin="#e2c4a6", **kw)


def office(*extra, dark=0.88):
    return [*extra, art("desk1940(1400, {depth: 130})"), art("folderStack(190, 1335, 0.9)"), art("deskLamp(790, 1335, 1.1)"),
            art(OFFICE_LIGHT), art(f"darkness({dark})"), art("dustMotes(740, 1060, 200)")]


def cell(*extra, dark=0.82, bars=False, front=(), light=MOONCELL):
    return [*extra, *([art("prisonBars(120, 540, 840, 1160)")] if bars else []), *front, art(light), art(f"darkness({dark})")]


def bay(*extra, dark=0.8, isl=(560, 1020, 1.3), lit="0.45", beam=True):
    it = []
    if isl:
        x, y, sc = isl
        it.append(art(f"alcatraz({x}, {y}, {sc}, t, {{lit: {lit}}})"))
        if beam:
            it.append(art(f"light({x - 240 * sc:.0f}, {y - 352 * sc:.0f}, 1500, '#fff2c4', {{cone: [(t * 55 + 140) % 360, 16], k: 0.85, glow: 0.18}})"))
    return [*it, *extra, art(BAYMOON), art(f"darkness({dark})"), art("fogBand(1080, 18)")]


def dossier(*extra, k=0.95):
    return [art(f"light(540, 760, 1350, '#ffd27a', {{k: {k}, glow: 0.25}})"), art("darkness(0.8)"), *extra]


def cinema(*extra, dark=0.8, sky="screenSky(t)"):
    return [art(sky), *extra, art(CINEMA), art(f"darkness({dark})")]


def raft_scene(exprs=("worried", "determined", "worried"), isl=(860, 960, 0.42), dark=0.78, y=1430, rim=True):
    r = dict(rim=("#9fc3ff", 800, 300)) if rim else {}
    return bay(art(f"raft(540, {y}, 1.1, t, {{part: 'back'}})"),
               *morris(300, y + 130, 1.0, exprs[0], lookAt=(540, 700), **r), *john(540, y + 120, 1.0, exprs[1], lookAt=(700, 700), **r),
               *clarence(780, y + 130, 1.0, exprs[2], lookAt=(900, 700), **r),
               art(f"raft(540, {y}, 1.1, t, {{part: 'front'}})"), isl=isl, dark=dark)


BED = "dummyBed(540, 1600, 1.05, t, {{fall: {f}}})"
CARDS = [("MORRIS, FRANK", "AZ-1441", "1960", 250, 930, -8), ("ANGLIN, JOHN", "AZ-1476", "1960", 830, 930, 8), ("ANGLIN, CLARENCE", "AZ-1485", "1961", 540, 960, 2)]


def cards(k="1"):
    return [art(f"inmateCard({x}, {y}, 0.62*{k}, {a}, {{head: 'ALCATRAZ', sub: 'PENITENCIARÍA FEDERAL', num: '{num}', name: '{nm}', place: 'ALCATRAZ', in: '{yr}', out: 'PRÓFUGO'}})")
            for nm, num, yr, x, y, a in CARDS]


SHOTS = [
    # 0 hook: the red letter on a police desk under the lamp, the question from frame 1
    shot(0, *office(art(letter(470, 1130, 0.66, -8))), label("¿ESCAPÓ DE ALCATRAZ?", None, 540, 290, size=56),
         bg="police2013", move="push"),
    # 0b ...signed by a fugitive from Alcatraz (the island at night, lighthouse beam)
    shot("fugitivo", *bay(), label("ALCATRAZ", None, 540, 300, size=72), bg="bay", tr="cut", move="push"),
    # 1 everybody knows the escape from the film
    shot("Todos", *cinema(sky="screenSky(t, {title: 'FUGA DE ALCATRAZ', sub: '1979', size: 52})"), bg="cinema", tr="wipe", move="push", focus=(540, 700)),
    # 2 almost nobody knows this letter
    shot("Casi", *dossier(art(letter(540, 960, "1.05*k", -4, "prog(t, T.cut[Casi] + 0.2, T.cut[Casi] + 1.6)"), reveal=(540, 960))),
         label("LA CARTA · 2013", None, 540, 1470, size=56, col=INKC), bg="dossier", tr="cut", move="push"),
    # 3 June 1962, the island
    shot("Junio", *dossier(art("calendarPage(540, 900, 1.5*k, '11', 'JUN 1962', '#3e5a7a', -4)", reveal=(540, 900))),
         label("JUNIO · 1962", None, 540, 1480, size=60, col=INKC), bg="dossier", tr="wipe", move="push"),
    # 3b the island of Alcatraz (wide, the searchlight sweeping)
    shot("isla", *bay(isl=(560, 1060, 1.5)), label("SAN FRANCISCO", None, 330, 250, size=52), bg="bay", tr="cut", move=("pan", 120)),
    # 4 officially nobody had escaped (the guard walks the cellblock with his flashlight)
    shot("Oficialmente", *cell(art(FLASH), front=guard(140, 1700, 1.5, "flat", lookAt=(900, 900), rim=("#fff2c4", 1000, 560), ch=[("nadie", dict(x=640, pose="walk"))]),
                                bars=True, dark=0.78),
         label("0 FUGAS", "escapar", 540, 430, size=76), bg="cell", tr="cut"),
    # 5 three bank robbers
    shot("Tres", *cell(*morris(250, 1690, 1.25, "smug", lookAt=(540, 900)), *john(540, 1700, 1.25, "flat", lookAt=(540, 900)),
                       *clarence(830, 1690, 1.25, "flat", lookAt=(540, 900))),
         label("LADRONES DE BANCOS", None, 540, 280, size=52), bg="cell", tr="cut", move="push"),
    # 5b Frank Morris
    shot("Frank", *cell(*morris(540, 1700, 1.8, "smug", lookAt=(760, 700), rim=("#9fc3ff", 780, 430))),
         label("FRANK MORRIS", None, 540, 280, size=60), bg="cell", tr="cut", move="push"),
    # 5c the Anglin brothers
    shot("hermanos", *cell(*john(330, 1700, 1.6, "flat", lookAt=(750, 1000)), *clarence(760, 1700, 1.6, "smug", lookAt=(330, 1000))),
         label("JOHN Y CLARENCE ANGLIN", None, 540, 280, size=46), bg="cell", tr="cut", move="push"),
    # 6 for months they scrape the wall (the vent under the sink, the hole grows, a spoon scrapes)
    shot("Durante", *cell(art("sinkWall(540, 1180, 1.25, {hole: prog(t, T.cut[Durante], T.cut[Durante] + 3)})"),
                          art("spoon(760 + 18 * Math.sin(t * 13), 1330, 0.9, -55 + 8 * Math.sin(t * 13))"), art("dustMotes(560, 1200, 160)")),
         label("DURANTE MESES", None, 330, 250, size=52), bg="cell", tr="cut", move="push", focus=(540, 1150)),
    # 6b sharpened spoons (evidence)
    shot("cucharas", *dossier(*[art(f"spoon({300 + i * 240}, 1250, 1.3*k, {(-14, 4, 16)[i]})", at=f"cucharas+{0.15 * i:.2f}", reveal=(300 + i * 240, 960) if i == 1 else None)
                                for i in range(3)]),
         label("CUCHARAS AFILADAS", None, 540, 1500, size=54, col=INKC), bg="dossier", tr="cut", move="push"),
    # 7 a drill from a vacuum-cleaner motor
    shot("arman", *cell(art("sinkWall(900, 1200, 1.0, {hole: 0.9})"), art("drill(360, 1210, 1.2, 0, t, {on: 1})")),
         label("MOTOR DE ASPIRADORA", "aspiradora", 540, 280, size=48), bg="cell", tr="cut", move="push", focus=(600, 1200)),
    # 8 they hide the holes with cardboard grilles (a guard's flashlight sweeps past)
    shot("Tapan", *cell(art("sinkWall(540, 1180, 1.25, {hole: 1, card: 1})"), light=FLASH, dark=0.8),
         label("REJILLAS DE CARTÓN", "cartón", 540, 280, size=50), bg="cell", tr="cut", move="push", focus=(540, 1150)),
    # 9 but the trick is in their beds (the bunk, a lump under the blanket)
    shot("Pero", *cell(art(BED.format(f=0))), bg="cell", tr="cut", move="push", focus=(640, 1300)),
    # 10 heads of soap and toilet paper (evidence: the head gets painted)
    shot("Fabrican", *dossier(art("soapBar(270, 740, 0.9*k)", at="jabón"), art("toiletRoll(810, 760, 0.9*k)", at="papel"),
                              art("dummyHead(540, 1120, 1.55, 0, {paint: prog(t, T.cut[Fabrican] + 0.6, T.cut[Fabrican] + 2.4), hair: 0})")),
         label("CABEZAS FALSAS", None, 540, 1520, size=58, col=INKC), bg="dossier", tr="cut", move="push"),
    # 10b ...and real hair
    shot("pelo", *dossier(art("dummyHead(540, 980, 2.0, 0, {hair: prog(t, T.cut[pelo] + 0.05, T.cut[pelo] + 0.8)})")),
         label("PELO DE VERDAD", None, 540, 1420, size=58, col=INKC), bg="dossier", tr="cut", move="push"),
    # 11 fifty raincoats sewn into a raft
    shot("Con", *cell(art("raft(540, 1500, 1.15, t, {water: 0, bob: 0})")), label("50 IMPERMEABLES", None, 540, 280, size=56),
         bg="cell", tr="cut", move="push", focus=(540, 1350)),
    # 12 inflated with an accordion
    shot("inflan", *cell(art("raft(640, 1540, 0.95, t, {water: 0, bob: 0, inflate: 0.25 + 0.75 * prog(t, T.cut[inflan], T.cut[inflan] + 2)})"),
                         art("accordion(330, 1180, 0.85, t, {speed: 7})")),
         label("ACORDEÓN", "acordeón", 330, 900, size=52), bg="cell", tr="cut", move="push"),
    # 13 the night of June 11: the heads on the pillows
    shot("noche", *cell(art(BED.format(f=0))), label("11 DE JUNIO · 1962", None, 540, 280, size=52), bg="cell", tr="wipe", move="push", focus=(640, 1300)),
    # 13b close on the sleeping fake head
    shot("dejan", *cell(art(BED.format(f=0))), bg="cell", tr="cut", cam=(1.75, 1.85), focus=(790, 1240)),
    # 14 up to the roof (three tiny figures on the cellhouse roof, the searchlight sweeping)
    shot("Trepan", *bay(*[g for i, fn in enumerate((morris, john, clarence)) for g in fn(330 + i * 70, 652, 0.24, "worried", rim=("#9fc3ff", 800, 300),
                                                                                       ch=[("techo", dict(x=560 + i * 70, pose="walk"))])],
                        isl=(540, 1196, 1.9), dark=0.76),
         label("EL TECHO", None, 540, 280, size=60), bg="bay", tr="cut", move="push", focus=(540, 800)),
    # 14b ...and down to the water (the raft at night)
    shot("bajan", *raft_scene(), bg="bay", tr="cut", move="push", focus=(540, 1300)),
    # 15 a fourth man, Allen West, doesn't make it
    shot("cuarto", *cell(*west(300, 1700, 1.6, "worried", lookAt=(780, 1180), flip=True), art("sinkWall(780, 1180, 1.05, {hole: 1})")),
         label("ALLEN WEST", None, 540, 280, size=60), bg="cell", tr="cut", move="push"),
    # 15b ...his grille won't come out
    shot("rejilla", *cell(art("sinkWall(540, 1180, 1.25, {hole: 1, stuck: 1})")), label("ATASCADA", "sale", 540, 520, size=72),
         bg="cell", tr="cut"),
    # 16 morning: a guard checks the bed
    shot("mañana", *cell(art(BED.format(f=0)), *guard(170, 1700, 1.5, "flat", flip=True, lookAt=(840, 1240), ch=[("toca", dict(x=300, pose="point"))]),
                         light="light(780, 430, 1350, '#dfe9ff', {cone: [118, 80], spill: 0.75, spillK: 0.95, spillAt: [-240, 820], glow: 0.2})", dark=0.62),
         label("12 DE JUNIO", None, 540, 280, size=56), bg="cell", tr="wipe", move="push"),
    # 16b ...the head falls to the floor
    shot("cabeza", *cell(art(BED.format(f=0), at="cabeza-0.6", out="cae-0.22", sfx=None), art(BED.format(f="prog(t, A + 0.05, A + 0.7)"), at="cae", sfx=None),
                      light="light(780, 430, 1350, '#dfe9ff', {cone: [118, 80], spill: 0.75, spillK: 0.95, spillAt: [-240, 820], glow: 0.2})", dark=0.62),
         stamp("FALSA", "piso+0.2", x=540, y=600, col=CREAM, ang=-8), shake("piso", amp=8), bg="cell", tr="cut", cam=(1.25, 1.3), focus=(760, 1320)),
    # 17 near another island: a paddle and a packet of photos (map: Alcatraz -> Angel Island)
    shot("Cerca", *dossier(art("bayMap(540, 930, 1.05, t, {arrow: prog(t, T.cut[Cerca] + 0.2, T.cut[Cerca] + 1.4), ping: 1})")),
         bg="dossier", tr="wipe", move="push"),
    shot("remo", *dossier(art("paddle(540, 760, 1.3*k, -12)", reveal=(540, 760)), art("photoFrame(400, 1230, 0.75*k, -8, 0)", at="paquete"),
                          art("photoFrame(680, 1250, 0.75*k, 7, 0)", at="paquete+0.15")),
         label("FOTOS DE LA FAMILIA", "fotos", 540, 1580, size=50, col=INKC), bg="dossier", tr="cut", move="push"),
    # 18 of them, nothing (empty black water, fog, the beam sweeping)
    shot("De", *bay(isl=(820, 960, 0.5), dark=0.82), bg="bay", tr="cut", move=("pan", 160)),
    # 19 the FBI concludes: drowned
    shot("FBI", *dossier(art("typedSheet(540, 940, 1.2, -3, {head: 'FBI', sub: 'INFORME FINAL', bars: 8})")),
         label("AHOGADOS", "ahogaron", 540, 1450, size=72, col=INKC), bg="dossier", tr="cut"),
    # 20 a year later Alcatraz closes (the windows go dark one by one)
    shot("año", *bay(isl=(560, 1060, 1.5), lit="0.45 * (1 - prog(t, T.cut[año] + 0.3, T.cut[año] + 1.8))", beam=False, dark=0.84),
         label("1963", None, 330, 250, size=64), bg="bay", tr="wipe", move="pull"),
    # 21 and in 2013 a letter reaches the San Francisco police
    shot("2013", *office(*guard(700, 1437, 1.8, "flat", lookAt=(420, 1250)), art(letter(420, 1200, 0.5, -10))),
         label("SAN FRANCISCO · 2013", None, 540, 270, size=50), bg="police2013", tr="wipe", move="push"),
    # 22 "My name is John Anglin..." (the man who wrote it: hat brim over his eyes)
    shot("nombre", *office(*writer(700, 1437, 1.8, "flat", lookAt=(420, 1250)), art(letter(420, 1200, 0.5, -10, "prog(t, T.cut[nombre], T.cut[nombre] + 3)"))),
         label("«JOHN ANGLIN»", "Anglin", 540, 280, size=58), bg="police2013", tr="cut", cam=(1.05, 1.12)),
    # 22b "...I escaped from Alcatraz in 1962" (John Anglin's inmate card: PRÓFUGO, red ring)
    shot("Escapé", *dossier(art("inmateCard(540, 940, 1.1*k, -3, {head: 'ALCATRAZ', sub: 'PENITENCIARÍA FEDERAL', num: 'AZ-1476', name: 'ANGLIN, JOHN', place: 'ALCATRAZ', in: '1960', out: 'PRÓFUGO', hi: prog(t, T.cut[Escapé] + 0.5, T.cut[Escapé] + 1.8)})",
                                reveal=(540, 940))), bg="dossier", tr="cut", move="push"),
    # 23 "I'm 83 and I have cancer" (close on the lines)
    shot("Tengo", *dossier(art(letter(540, 960, 1.35, -4))), label("83 AÑOS", None, 540, 1530, size=60, col=INKC),
         bg="dossier", tr="cut", cam=(1.25, 1.3), focus=(540, 860)),
    # 24 TWIST "Yes, we all made it that night..." (silence beat, the raft in the fog)
    shot("todos", *raft_scene(exprs=("determined", "determined", "determined"), dark=0.74), hush("logramos"), shake("logramos", amp=10),
         label("«TODOS LO LOGRAMOS»", "logramos", 540, 280, size=52), bg="bay", tr="zoom", move="pull", focus=(540, 1300)),
    # 24b "...but barely" (close on their faces, waves)
    shot("pero", *raft_scene(exprs=("worried", "worried", "worried"), dark=0.76), bg="bay", tr="cut", cam=(1.3, 1.38), focus=(540, 1300)),
    # 25 he asks for a deal: a year in jail and a doctor
    shot("Pide", *office(*writer(700, 1437, 1.8, "flat", lookAt=(420, 1250)), art(letter(420, 1200, 0.5, -10))),
         label("UN TRATO", None, 540, 280, size=56), bg="police2013", tr="cut", move="push"),
    # 25b ...a year in jail and a doctor (an empty cell bunk)
    shot("cárcel", *cell(art("dummyBed(540, 1600, 1.05, t, {head: 0})"), bars=True), label("1 AÑO DE CÁRCEL + MÉDICO", "médico", 540, 280, size=44),
         bg="cell", tr="cut", move="push"),
    # 26 the FBI tests prints, DNA and handwriting (a magnifier sweeps the letter)
    shot("FBI", *dossier(art(letter(540, 900, 1.1, -4)), art("magnifier(560 + 160 * Math.sin(t * 1.4), 900 + 120 * Math.sin(t * 0.9), 1.1, -25)")),
         label("HUELLAS · ADN · LETRA", None, 540, 1530, size=48, col=INKC), bg="dossier", tr="cut", move="push"),
    # 27 result: inconclusive
    shot("Resultado", *dossier(art(letter(540, 900, 1.1, -4))), label("INCONCLUSO", "inconcluso", 540, 1500, size=84, col=INKC),
         shake("inconcluso", amp=8), bg="dossier", tr="cut", cam=(1.1, 1.14)),
    # 28 a photo from 1975, in Brazil, never confirmed
    shot("Hay", *dossier(art("oldPhoto(540, 900, 1.3*k, 3, {cap: 'BRASIL · 1975'})", reveal=(540, 900))), bg="dossier", tr="wipe", move="push"),
    # 28b ...never confirmed (close on the two blurry faces)
    shot("Brasil", *dossier(art("oldPhoto(540, 900, 1.3, 3, {cap: 'BRASIL · 1975', q: prog(t, T.cut[Brasil] + 1.0, T.cut[Brasil] + 1.4)})")),
         label("SIN CONFIRMAR", "confirmó", 540, 1490, size=56, col=INKC), bg="dossier", tr="cut", cam=(1.45, 1.52), focus=(540, 820)),
    # 29 the case is still open (the three inmate cards: PRÓFUGO)
    shot("caso", *dossier(*cards("k")), label("CASO ABIERTO", "abierto", 540, 1480, size=64, col=INKC), bg="dossier", tr="cut"),
    # 29b today they would be over ninety
    shot("Hoy", *dossier(*cards()), label("HOY: +90 AÑOS", None, 540, 1480, size=60, col=INKC), bg="dossier", tr="cut", cam=(1.12, 1.18)),
    # 30 loop: back to the hook frame (the video ends here)
    shot("todavía", *office(art(letter(470, 1130, 0.66, -8))), bg="police2013", tr="cut", move="push"),
]

# T.cut[anchor] -> T.cutN (shot index by its anchor word), so inserting shots never breaks the timing references
_IDX = {sh["at"]: i for i, sh in enumerate(SHOTS)}
for _sh in SHOTS:
    for _it in _sh["items"]:
        if _it.get("kind") == "art":
            _it["code"] = __import__("re").sub(r"T\.cut\[([^\]]+)\]", lambda m: f"T.cut{_IDX[m.group(1)]}", _it["code"])
