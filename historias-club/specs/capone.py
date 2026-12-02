# Historias Club #7 — La caída de Al Capone: no fue Eliot Ness, fue un cuaderno, su contador y un agente infiltrado.
# Facts checked 2026-12-02 (Wikipedia "Frank J. Wilson"; The Mob Museum "Michael Malone"; Encyclopedia.com "Al Capone Trial: 1931"):
# 1927 Supreme Court (US v. Sullivan): illegal income is taxable. Fall 1930: IRS agent Frank J. Wilson, working late, finds a
# ledger of a big gambling operation with the entry "Frank paid $17,500 for Al"; 3+ weeks comparing handwriting (voter registers,
# bank deposits, bail bonds) -> the bookkeeper, found working at a Miami dog track, agrees to testify. Michael Malone, undercover as
# "Mike Lepito", room 724 of the Lexington Hotel next to Capone's bodyguard, nearly two years (1929-31); overheard the US$25,000
# bounty on Wilson and others (five New York gunmen, sent away after the warning) and the plan to bribe the jury -> the judge
# (James H. Wilkerson) swapped the jury panel with another trial's on the first day. Judge rejected the ~2.5-year plea deal.
# Trial Oct 6-24, 1931; on day 4 Malone and another agent disarmed the bodyguard (concealed gun). Guilty -> 11 years; Atlanta,
# then Alcatraz; released 1939 with advanced syphilis; died 1947 (born 1899), aged 48.
# Demand: "la caída de Al Capone por impuestos y un traidor" 3.4M views TikTok, animated (vidIQ outliers, 2026-12-01, README);
# TikTok @revistacelebra "Al Capone fue a la cárcel por evadir impuestos" + TikTok search page "irs al capone".
# Render: cd engine && python3 make.py ../historias-club/specs/capone.py --video capone
SCRIPT = [
    "Eliot Ness no atrapó a *Al Capone*.",
    "Todos saben que cayó por no pagar *impuestos*.",
    "Lo que casi nadie sabe: lo hundió un *cuaderno*… y un espía en su propio hotel.",
    "Chicago, *1930*. Capone es el dueño de la ciudad.",
    "Su truco: nunca firma *nada*. Nada está a su nombre.",
    "Y sin papeles, no hay *pruebas*.",
    "Pero en 1927, la Corte Suprema dijo: el dinero ilegal también paga *impuestos*.",
    "El caso le toca a *Frank Wilson*, agente de impuestos.",
    "Una noche, revisando archivos *olvidados*…",
    "encuentra un *cuaderno* incautado en un casino ilegal.",
    "Una línea dice: «Frank pagó diecisiete mil quinientos dólares… por *Al*».",
    "¿Y quién lo *escribió*?",
    "Wilson compara esa letra con miles de *firmas*.",
    "Coincide con la letra del *contador* de Capone.",
    "Lo encuentra en Miami, en una carrera de *perros*.",
    "Y lo convence de *declarar* contra Capone.",
    "Pero Wilson tenía otra carta *escondida*.",
    "Un agente, *Mike Malone*, se hace pasar por gánster…",
    "y alquila la habitación *724* del hotel de Capone.",
    "Justo al lado de su *guardaespaldas*.",
    "Durante casi dos años, escucha *todo*.",
    "Así descubre que Capone puso precio a la cabeza de *Wilson*.",
    "Malone avisa a tiempo… y los pistoleros se *van*.",
    "Octubre de *1931*. Empieza el juicio.",
    "Capone está tranquilo: sus hombres están comprando al *jurado*.",
    "Y Malone también escuchó *eso*.",
    "El primer día, el juez cambia el jurado *entero*… por el de otro juicio.",
    "Los sobornos no sirven para *nada*.",
    "Al cuarto día, su guardaespaldas entra con un *arma* escondida.",
    "Lo desarma su vecino de la habitación *724*.",
    "Capone es *culpable*: once años de prisión.",
    "Termina en *Alcatraz*… y muere enfermo en 1947.",
    "Por eso, aunque las películas digan otra cosa…",
]
VOICE, LANG = "gemini:Orus", "es"
MUSIC, CAPTIONS_STYLE = "noir", "historias"
STYLE = dict(cel=1, grain=1, boil=1, vignette=0.8)

CREAM, INKC = "#f2efe6", "#2a2420"
BOSS, BOSS_SKIN, BOSS_HAT = "#2a2530", "#d9b99a", "#bdb6a4"
WIL = "#4a5160"
BAR = "light(540, 330, 1300, '#ffb347', {cone: [90, 70], spill: 0.55, spillK: 0.8, flicker: 0.3})"
OFFICE_LIGHT = "light(790, 1175, 1100, '#ffb347', {cone: [95, 120], flicker: 1, spill: 0.7, spillK: 0.95, spillAt: [-220, -300], glow: 0.38, cut: 1415})"
STREET = "light(790, 532, 1150, '#ffd27a', {cone: [90, 85], spill: 0.65, spillK: 0.9, flicker: 0.3, glow: 0.3})"
COURT = "light(540, 330, 1400, '#ffd27a', {cone: [90, 95], spill: 0.62, spillK: 0.88, flicker: 0.2, glow: 0.28})"
HALL = "light(540, 540, 1200, '#ffd27a', {spill: 0.65, spillK: 0.9, flicker: 0.3, glow: 0.3})"
CELL = "light(540, 300, 1300, '#ffd27a', {cone: [90, 95], spill: 0.6, spillK: 0.85, flicker: 0.5})"
TRACK = "light(540, 260, 1450, '#dfefff', {cone: [90, 110], spill: 0.6, spillK: 0.85, glow: 0.25})"
LEDGER = "redClue(ledger(790, 1560, 0.5, -10))"


def capone(x, y, sc, expr="smug", **kw):
    """Al Capone: big, dark suit, light fedora and a cigar (his one trait, same as in Lustig)"""
    return [guy(x=x, y=y, sc=sc, expr=expr, body=BOSS, legs=BOSS, skin=BOSS_SKIN, **kw),
            art(f"suitTie({x}, {y}, {sc}, '{BOSS}', '#5a5a66')"), art(f"fedora({x}, {y}, {sc}, '{BOSS_HAT}')"), art(f"cigar({x}, {y}, {sc})")]


def thug(x, y, sc, expr="flat", **kw):
    return [guy(x=x, y=y, sc=sc, expr=expr, body="#26272f", legs="#26272f", skin="#d9c3a6", **kw),
            art(f"suitTie({x}, {y}, {sc}, '#26272f', '#1a1a20')"), art(f"fedora({x}, {y}, {sc}, '#1c1c24')")]


def guard(x, y, sc, expr="flat", **kw):
    """the bodyguard: bigger, black fedora, grey suit"""
    return [guy(x=x, y=y, sc=sc, expr=expr, body="#3a3840", legs="#3a3840", skin="#cfb294", **kw),
            art(f"suitTie({x}, {y}, {sc}, '#3a3840', '#1a1a20')"), art(f"fedora({x}, {y}, {sc}, '#16161c')")]


def wilson(x, y, sc, expr="determined", **kw):
    """Frank Wilson, tax agent: grey-blue suit, round glasses"""
    return [guy(x=x, y=y, sc=sc, expr=expr, body=WIL, legs=WIL, skin="#e6cfb4", **kw),
            art(f"suitTie({x}, {y}, {sc}, '{WIL}', '#2a3550')"), art(f"slickHair({x}, {y}, {sc}, '#3a2a22')"), art(f"glassesRound({x}, {y}, {sc})")]


def malone(x, y, sc, expr="smug", gang=True, **kw):
    """Mike Malone: moustache; undercover = pinstripe-dark suit + fedora"""
    body = "#2e2a36" if gang else "#3e4656"
    it = [guy(x=x, y=y, sc=sc, expr=expr, body=body, legs=body, skin="#dcbf9e", **kw),
          art(f"suitTie({x}, {y}, {sc}, '{body}', '{'#6a2a2a' if gang else '#2a3550'}')"), art(f"moustache({x}, {y}, {sc})")]
    it.append(art(f"fedora({x}, {y}, {sc}, '#22222a')") if gang else art(f"slickHair({x}, {y}, {sc}, '#2a2018')"))
    return it


def clerk(x, y, sc, expr="worried", **kw):
    """Capone's bookkeeper: thin, beige, bow tie, round glasses (nervous)"""
    return [guy(x=x, y=y, sc=sc, expr=expr, body="#8a7a5a", legs="#3a3f48", skin="#ecd6bd", **kw),
            art(f"bowTie({x}, {y}, {sc})"), art(f"slickHair({x}, {y}, {sc}, '#6a5a4a')"), art(f"glassesRound({x}, {y}, {sc})")]


def judge(x, y, sc, expr="flat", **kw):
    return [guy(x=x, y=y, sc=sc, expr=expr, body="#1c1c26", legs="#1c1c26", skin="#e6cfb4", **kw),
            art(f"monkRobe({x}, {y}, {sc}, '#1c1c26', '#1c1c26')"), art(f"slickHair({x}, {y}, {sc}, '#d8d8d8')"), art(f"glassesRound({x}, {y}, {sc})")]


def bar(*extra, dark=0.86):
    return [*extra, art(BAR), art(f"darkness({dark})"), art("dustMotes(540, 760, 220)")]


def office(*extra, lamp=1.0, dark=0.88):
    return [*extra, art("desk1940(1400, {depth: 130})"), art("folderStack(190, 1335, 0.9)"), art("deskLamp(790, 1335, 1.1)"),
            art(OFFICE_LIGHT.replace("flicker: 1", f"flicker: 1, k: {lamp}")), art(f"darkness({dark})"), art("dustMotes(740, 1060, 200)")]


def street(*extra, dark=0.84):
    return [*extra, art(STREET), art(f"darkness({dark})"), art("rainStreaks(1)")]


def court(*extra, dark=0.84):
    return [*extra, art(COURT), art(f"darkness({dark})"), art("dustMotes(540, 700, 240)")]


def hall(*extra, dark=0.84):
    return [*extra, art(HALL), art(f"darkness({dark})")]


def dossier(*extra, k=0.95):
    return [art(f"light(540, 760, 1350, '#ffd27a', {{k: {k}, glow: 0.25}})"), art("darkness(0.8)"), *extra]


def cell(*extra, dark=0.84, bulb="1"):
    return [*extra, art("prisonBars(120, 540, 840, 1160)"), art(CELL.replace("flicker: 0.5", f"flicker: 0.5, k: {bulb}")), art(f"darkness({dark})")]


def bench(*extra, gav="gavel(800, 990, 0.7, 0)"):
    """judge behind the bench, gavel on the bench top"""
    return [*judge(540, 1190, 1.5, "flat", lookAt=(540, 1300)), art("judgeBench(540, 1560, 1.0)"), art(gav), *extra]


JURY_LIST = "redClue(notepad(540, 930, 1.05, -3, ['JURADO', '1 ✓    2 ✓', '3 ✓    4 ✓', '5 ✓    6 ✓']))"

SHOTS = [
    # 0 hook: Capone under the bar pendant, the red ledger at his feet, the question from frame 1
    shot(0, *bar(*capone(450, 1620, 1.8, "smug", lookAt=(800, 1500), rim=("#ffd27a", 540, 330)), art(LEDGER)),
         label("¿QUIÉN ATRAPÓ A CAPONE?", None, 540, 290, size=56), bg="bar", move="push"),
    # 1 everybody knows: he fell for taxes (headline)
    shot("Todos", *dossier(art("newsClip(540, 950, 1.3*k, -4, 'IMPUESTOS', 'AL CAPONE · CHICAGO')", reveal=(540, 950))),
         stamp("EVASIÓN", "impuestos", x=560, y=1300, col=INKC, ang=-8), bg="dossier", tr="cut", move="push"),
    # 2 almost nobody knows: a notebook sank him (the red ledger)
    shot("Lo", *dossier(art("redClue(ledger(540, 960, 1.25*k, -4))", reveal=(540, 960))),
         label("UN CUADERNO", "cuaderno", 540, 1360, size=58, col=INKC), bg="dossier", tr="cut", move="push", focus=(540, 960)),
    # 3 ...and a spy in his own hotel (silhouette at a hotel door)
    shot("espía", *hall(art("bgDoor(720, 1480, 1.1, 0, '#6a4630')"), art("doorSign(720, 960, 1.0, '724')"),
                        *malone(400, 1640, 1.7, "smug", lookAt=(760, 1000), cast=(540, 540, 1.3))),
         bg="hotelHall", tr="cut", move="push", focus=(500, 1150)),
    # 4 Chicago 1930: rainy street, two of his men at the door
    shot("Chicago", *street(*thug(300, 1640, 1.5, "flat", flip=True), *thug(560, 1660, 1.55, "smug")),
         label("CHICAGO · 1930", None, 330, 250, size=52), bg="street", tr="wipe", move=("pan", 120)),
    # 5 Capone owns the city (with his men in the bar, cash on the counter)
    shot("Capone", *bar(*thug(220, 1560, 1.4, "flat", flip=True), *thug(860, 1560, 1.4, "flat"), *capone(540, 1660, 1.85, "smug"),
                        art("cashStack(760, 1200, 0.7, {n: 5})")),
         label("AL CAPONE", None, 540, 280, size=60), bg="bar", tr="cut", move="pull"),
    # 6 his trick: he never signs anything (blank signature line)
    shot("Su", *dossier(art("notepad(540, 930, 1.1, -3, ['TITULAR:', '   ???', 'FIRMA:', '   ________'])")),
         stamp("SIN FIRMA", "nada", x=600, y=1260, col=INKC, ang=-10), bg="dossier", tr="cut", move="push"),
    # 7 nothing in his name (smug close, cigar)
    shot("está", *bar(*capone(540, 1660, 1.85, "smug", lookAt=(300, 900))),
         label("NADA A SU NOMBRE", "nombre", 540, 300, size=54), bg="bar", tr="cut", cam=(1.45, 1.55), focus=(540, 1150)),
    # 8 no papers, no proof (the case file opens: empty pages)
    shot("sin", *dossier(art("fileFolder(540, 960, 1.3, -3, {title: 'CASO CAPONE', open: prog(t, T.cut[sin] + 0.3, T.cut[sin] + 0.8)})")),
         label("SIN PRUEBAS", "pruebas", 540, 1340, size=60, col=INKC), bg="dossier", tr="cut", focus=(540, 960)),
    # 9 1927: the Supreme Court (gavel slams on "dijo")
    shot("1927", *dossier(art("gavel(540, 1120, 1.7, 40)", out="dijo"), art("gavel(540, 1120, 1.7, 0)", at="dijo", sfx=None)),
         shake("dijo", amp=7), label("CORTE SUPREMA · 1927", None, 540, 300, size=52), bg="dossier", tr="wipe", move="push"),
    # 10 illegal money also pays taxes
    shot("dinero", *dossier(art("cashStack(540, 1150, 1.5*k, {n: 6})", reveal=(540, 1000))),
         label("DINERO ILEGAL", None, 540, 300, size=56), stamp("IMPUESTOS", "impuestos", x=560, y=760, col=INKC, ang=-8),
         bg="dossier", tr="cut", move="push"),
    # 11 the case goes to Frank Wilson, tax agent
    shot("caso", *office(*wilson(450, 1437, 1.9, "determined", flip=True, lookAt=(700, 1300))),
         label("FRANK WILSON · IMPUESTOS", "Frank", 540, 280, size=46), bg="office1940", tr="cut"),
    # 12 one night, going through forgotten files (he walks to the cabinet)
    shot("Una", *office(*wilson(330, 1640, 1.6, "curious", flip=True, ch=[("revisando", dict(x=600, pose="walk"))]),
                        art("fileCabinet(850, 1500, 1.15)"), lamp=0.85, dark=0.9),
         bg="office1940", tr="cut", move=("pan", 90)),
    # 13 he finds a notebook seized in an illegal casino
    shot("encuentra", *office(*wilson(470, 1640, 1.8, "surprised", flip=True, lookAt=(720, 1260)),
                              art("redClue(ledger(720, 1260, 0.42*k, -12))", at="cuaderno", reveal=(720, 1260))),
         label("CASINO ILEGAL", "casino", 540, 290, size=54), bg="office1940", tr="cut", cam=(1.2, 1.28), focus=(560, 1150)),
    # 14 one line says... (the ledger opens)
    shot("línea", *dossier(art("ledger(540, 960, 1.25, -4, {open: 1})")), bg="dossier", tr="cut", move="push", focus=(540, 930)),
    # 15 ...17,500 dollars for Al (close, the red ring is drawn)
    shot("dólares", *dossier(art("ledger(540, 960, 1.25, -4, {open: 1, circle: prog(t, T.cut[dólares] + 0.2, T.cut[dólares] + 1.3)})")),
         shake("Al", amp=8), bg="dossier", tr="cut", cam=(1.55, 1.65), focus=(540, 930)),
    # 16 and who wrote it? (Wilson thinks)
    shot("quién", *office(*wilson(450, 1437, 1.9, "confused", flip=True, lookAt=(700, 1300), ch=[("escribió", dict(pose="think"))])),
         bg="office1940", tr="cut", cam=(1.3, 1.4), focus=(480, 1050)),
    # 17 he compares the handwriting with thousands of signatures
    shot("compara", *dossier(art("sigCards(t, T.cut[compara] + 0.2, T.cut[compara] + 2.3, {match: 13})")),
         label("MILES DE FIRMAS", "firmas", 540, 300, size=54, col=INKC), bg="dossier", tr="cut", move="push"),
    # 18 it matches Capone's bookkeeper (at his desk, nervous)
    shot("Coincide", *office(*clerk(450, 1437, 1.8, "worried", flip=True, lookAt=(700, 1330))),
         label("EL CONTADOR", "contador", 540, 280, size=56), bg="office1940", tr="cut", move="push"),
    # 19 found in Miami, at a dog track (greyhounds race behind)
    shot("Lo", art("`<rect x='-900' y='1300' width='2900' height='120' fill='#5a4a3a'/><rect x='-900' y='1290' width='2900' height='16' fill='#e8e2d2'/>`"),
         art("greyhound((t * 700) % 2100 - 400, 1420, 0.95, t, {num: '3'})"), art("greyhound((t * 700 + 700) % 2100 - 400, 1430, 0.95, t, {num: '5', ph: 1.3, col: '#b0a48e'})"), art("greyhound((t * 700 + 1400) % 2100 - 400, 1425, 0.95, t, {num: '7', ph: 2.1, col: '#8a8296'})"),
         *clerk(780, 1660, 1.5, "worried", lookAt=(300, 1200)), *wilson(-150, 1660, 1.55, "determined", flip=True, ch=[("Miami", dict(x=300, pose="walk"))]),
         art(TRACK), art("darkness(0.8)"), label("MIAMI", None, 300, 250, size=56), bg="#1b2733", tr="wipe"),
    # 20 ...and convinces him to testify (two-shot at the desk)
    shot("convence", *office(*clerk(700, 1437, 1.7, "worried", lookAt=(300, 1100), ch=[("declarar", dict(expr="determined"))]),
                             *wilson(250, 1700, 1.9, "determined", flip=True, lookAt=(700, 1000))),
         stamp("TESTIGO", "declarar", x=600, y=560, col=CREAM), bg="office1940", tr="cut"),
    # 21 re-hook: the host reacts, Wilson smiles in the dark
    shot("Pero", *office(*wilson(620, 1437, 1.8, "smug", lookAt=(300, 1500)), lamp=0.7, dark=0.9),
         *host(200, 1720, 0.95, "surprised", lookAt=(620, 1100)), bg="office1940", tr="cut", move="push"),
    # 22 an agent, Mike Malone...
    shot("Un", *office(*malone(450, 1437, 1.9, "determined", gang=False, flip=True, lookAt=(700, 1300))),
         label("MIKE MALONE · AGENTE", "Mike", 540, 280, size=48), bg="office1940", tr="cut"),
    # 23 ...poses as a gangster (fedora, under the street lamp)
    shot("pasar", *street(*malone(560, 1640, 1.8, "flat", lookAt=(300, 1000), ch=[("gánster", dict(expr="smug"))])),
         label("ALIAS: MIKE LEPITO", "gánster", 540, 290, size=50), bg="street", tr="zoom", focus=(560, 1150), move="push"),
    # 24 rents room 724 in Capone's hotel (walks to the door)
    shot("alquila", *hall(art("bgDoor(700, 1480, 1.1, 0, '#6a4630')"), art("doorSign(700, 960, 1.0, '724')"),
                          *malone(100, 1640, 1.6, "smug", flip=True, ch=[("alquila", dict(x=420, pose="walk"))])),
         label("HOTEL LEXINGTON", None, 540, 280, size=54), sparkle("724", 700, 960, 0.8), bg="hotelHall", tr="wipe"),
    # 25 right next to his bodyguard (door 726 opens)
    shot("Justo", *hall(art("bgDoor(300, 1480, 1.0, 0, '#6a4630')"), art("doorSign(300, 870, 0.85, '724')"),
                        art("bgDoor(790, 1480, 1.0, prog(t, T.cut[Justo], T.cut[Justo] + 0.5), '#6a4630')"), art("doorSign(790, 870, 0.85, '726')"),
                        *malone(300, 1660, 1.45, "smug", lookAt=(790, 1100)), *guard(790, 1680, 1.6, "flat", lookAt=(300, 1100))),
         label("SU GUARDAESPALDAS", "guardaespaldas", 540, 280, size=52), bg="hotelHall", tr="cut"),
    # 26 for almost two years he hears everything (Capone and his men talk, Malone listens in front)
    shot("Durante", *bar(*thug(170, 1500, 1.15, "flat", flip=True), *capone(400, 1510, 1.25, "smug", flip=True, lookAt=(170, 1100)),
                         *malone(780, 1720, 1.9, "flat", lookAt=(980, 1100), ch=[("escucha", dict(lookAt=(300, 1100)))])),
         label("CASI 2 AÑOS", "años", 330, 260, size=54), bg="bar", tr="cut"),
    # 27 ...everything (close on his eyes, sideways)
    shot("escucha", *bar(*malone(780, 1720, 1.9, "flat", lookAt=(300, 1100))), bg="bar", tr="cut", cam=(1.7, 1.8), focus=(700, 1150)),
    # 28 Capone put a price on Wilson's head
    shot("Así", *bar(*thug(220, 1560, 1.4, "smug", flip=True), *capone(560, 1660, 1.85, "smug", lookAt=(300, 1100)),
                     art("cashStack(800, 1250, 0.7*k, {n: 5})", at="precio")),
         label("US$ 25.000", "precio", 540, 320, size=90), bg="bar", tr="cut", move="push"),
    # 29 ...on Wilson (eyes in the dark window behind him)
    shot("cabeza", *office(*wilson(450, 1437, 1.9, "worried", flip=True, lookAt=(700, 1300), ch=[("Wilson", dict(expr="surprised", lookAt=(790, 600)))]), lamp=0.8),
         art("eyesInDark(790, 600, 1.2)", at="cabeza+0.3"), shake("Wilson", amp=8), bg="office1940", tr="cut", cam=(1.25, 1.35), focus=(560, 1000)),
    # 30 Malone warns him in time (a whisper under the street lamp)
    shot("Malone", *street(*malone(330, 1650, 1.65, "worried", flip=True, lookAt=(760, 1050), pose="think"),
                           *wilson(760, 1650, 1.65, "surprised", lookAt=(330, 1050))),
         bg="street", tr="cut", move="push"),
    # 31 ...and the gunmen leave (three thugs walk out of town)
    shot("pistoleros", *street(*thug(300, 1640, 1.45, "flat", ch=[("pistoleros", dict(x=1500, pose="walk"))]),
                               *thug(520, 1660, 1.5, "flat", ch=[("pistoleros+0.2", dict(x=1700, pose="walk"))]),
                               *thug(740, 1650, 1.45, "flat", ch=[("pistoleros+0.4", dict(x=1900, pose="walk"))])),
         bg="street", tr="cut", move=("pan", 100)),
    # 32 October 1931: the trial starts (courtroom)
    shot("Octubre", *court(*bench(), dark=0.84), label("CHICAGO · OCTUBRE 1931", None, 540, 270, size=46),
         bg="courtroom", tr="wipe", move="push"),
    # 33 Capone is calm (at the defence table)
    shot("Capone", *court(*capone(540, 1437, 1.85, "smug", lookAt=(300, 900)), art("desk1940(1400, {depth: 130})")),
         bg="courtroom", tr="cut", move="push", focus=(540, 1100)),
    # 34 his men are buying the jury (the red jury list + cash)
    shot("hombres", *dossier(art(JURY_LIST), art("cashStack(780, 1330, 0.8*k, {n: 4})", at="comprando")),
         label("LISTA DEL JURADO", None, 540, 300, size=52, col=INKC), bg="dossier", tr="cut", move="push"),
    # 35 and Malone heard that too
    shot("Malone", *hall(*malone(540, 1660, 1.85, "smug", lookAt=(900, 1000))), bg="hotelHall", tr="cut", cam=(1.4, 1.5), focus=(540, 1150)),
    # 36 the first day, the judge...
    shot("primer", *court(*bench(gav="gavel(800, 990, 0.7, 35)")), label("EL JUEZ", "juez", 540, 270, size=56),
         bg="courtroom", tr="cut", cam=(1.25, 1.35), focus=(540, 1050)),
    # 37 TWIST: ...swaps the whole jury (silence, the bribed jurors slide out, a new jury slides in)
    shot("cambia", *court(art("juryBox(540, 1500, 1.0, t, {swap: prog(t, T.cut[cambia] + 0.3, T.cut[cambia] + 1.5)})")),
         hush("cambia"), shake("entero", amp=10), label("OTRO JURADO", "otro", 540, 280, size=58),
         bg="courtroom", tr="zoom", focus=(540, 1250), move="pull"),
    # 38 Capone's face
    shot("otro", *court(*capone(540, 1660, 1.85, "surprised", lookAt=(540, 900))), bg="courtroom", tr="cut", cam=(1.4, 1.5), focus=(540, 1150)),
    # 39 the bribes are worthless
    shot("Los", *dossier(art(JURY_LIST), art("cashStack(780, 1330, 0.8, {n: 4})")),
         stamp("ANULADO", "nada", x=560, y=960, col=INKC, ang=-12), shake("nada", amp=6), bg="dossier", tr="cut", focus=(540, 960)),
    # 40 day 4: the bodyguard walks in, armed
    shot("Al", *court(art("bgDoor(160, 1480, 1.0, 0.6, '#6a4630')"), *guard(160, 1660, 1.6, "flat", flip=True, ch=[("cuarto", dict(x=560, pose="walk"))])),
         label("DÍA 4", None, 300, 260, size=56), stamp("ARMADO", "arma", x=600, y=560, col=CREAM), bg="courtroom", tr="cut"),
    # 41 disarmed by his neighbour from room 724 (badge out)
    shot("Lo", *court(*guard(720, 1670, 1.6, "surprised", lookAt=(300, 1100), ch=[("desarma", dict(pose="scared"))]),
                      *malone(300, 1660, 1.6, "determined", gang=False, flip=True, lookAt=(720, 1100), pose="point"),
                      art("badge(330, 1180, 0.55*k, -8)", at="desarma", reveal=(330, 1180))),
         label("HABITACIÓN 724", "724", 540, 280, size=54), bg="courtroom", tr="cut"),
    # 42 Capone guilty (gavel slam)
    shot("Capone", *court(*bench(gav="gavel(800, 990, 0.7, 0)")), stamp("CULPABLE", "culpable", x=520, y=470),
         shake("culpable", amp=10), bg="courtroom", tr="cut", cam=(1.0, 1.0)),
    # 43 eleven years in prison
    shot("once", art("light(540, 900, 1300, '#9fc3ff', {k: 0.9})"), art("darkness(0.75)"), art("prisonBars(140, 560, 800, 1000)"),
         count("once", 11, "prisión", x=540, y=1060, fmt="{} AÑOS", size=140, col=CREAM), bg="#1b2333", tr="cut"),
    # 44 he ends up in Alcatraz
    shot("Termina", *cell(*capone(540, 1660, 1.85, "worried", lookAt=(540, 900))), label("ALCATRAZ", "Alcatraz", 540, 280, size=60),
         bg="#2a2f3a", tr="wipe", move="push"),
    # 45 ...and dies sick in 1947 (the bulb fades)
    shot("muere", *cell(*capone(540, 1660, 1.85, "flat", lookAt=(540, 1400)), bulb="1 - 0.6 * prog(t, T.cut[muere] + 0.6, T.cut[muere] + 2.4)", dark=0.86),
         label("1899 – 1947", None, 540, 280, size=60), bg="#2a2f3a", tr="cut", cam=(1.2, 1.3), focus=(540, 1150)),
    # 46 loop: "por eso, aunque las películas digan otra cosa..." -> hard cut back to the hook frame (the video ends here)
    shot("Por", *bar(*capone(450, 1620, 1.8, "smug", lookAt=(800, 1500), rim=("#ffd27a", 540, 330)), art(LEDGER)),
         bg="bar", tr="match", focus=(450, 1150), move="push"),
]

# T.cut[anchor] -> T.cutN (shot index by its anchor word), so inserting shots never breaks the timing references
_IDX = {}
for _i, _sh in enumerate(SHOTS):
    _IDX.setdefault(_sh["at"], _i)
for _sh in SHOTS:
    for _it in _sh["items"]:
        if _it.get("kind") == "art":
            _it["code"] = __import__("re").sub(r"T\.cut\[([^\]]+)\]", lambda m: f"T.cut{_IDX[m.group(1)]}", _it["code"])
