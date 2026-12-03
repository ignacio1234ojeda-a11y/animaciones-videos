# Historias Club #9 — Frank Abagnale: el estafador de "Atrápame si puedes"… y la estafa que era su propia historia.
# Facts checked 2026-12-03 (Wikipedia "Frank Abagnale", citing Alan C. Logan "The Greatest Hoax on Earth" 2020, NY State
# Archives, USA Today 2002, FBI spokesperson): born 27 Apr 1948, New York; claimed (book 1980, with Stan Redding) that between
# 16 and 21 he posed as a Pan Am pilot, a supervising pediatrician in a Georgia hospital (Cobb General), a lawyer in Louisiana
# and a BYU professor, cashed >$2.5 million in bad cheques, was caught in France and later worked for the FBI. Spielberg film
# Dec 2002 (DiCaprio, Tom Hanks). Logan: NY State Archives show him as inmate #25367 at Great Meadow from 26 Jul 1965 to
# 24 Dec 1968, the years of the claimed frauds; hospital administrators said no such overnight shift existed; no Louisiana
# bar record and no payroll trace. Federal Pan Am cheque case: ten forged cheques, < $1,500 (10 years in 1971). Real: posed as
# a TWA pilot in Baton Rouge, arrested 14 Feb 1969; France: arrested Montpellier Sept 1969, ~3 months in Perpignan.
# USA Today 2002: "I impersonated a doctor for a few days, I was a lawyer for a few days." FBI: he lectured at the academy
# "from time to time". He called Logan's book "not worthy of a comment"; 2022: denied lying, not responsible for the book,
# film or musical. Cameo: he plays the French police officer who arrests DiCaprio in the film.
# Demand: TikTok in Spanish on the film/real story (discover page "atrapame si puedes" lang=es, @cinefiloboliviano) + Spanish
# press 2026 (iProfesional "Frank Abagnale: la historia que inspiró Atrápame si puedes", Espinof "el mayor engaño...").
# Render: cd engine && python3 make.py ../historias-club/specs/abagnale.py --video abagnale
SCRIPT = [
    "El estafador más famoso del mundo… nos *estafó* a todos.",
    "Seguro viste la película: *Atrápame* si puedes.",
    "DiCaprio es Frank Abagnale, que se escapa de casa a los *dieciséis*.",
    "Se hace pasar por piloto de *Pan Am* y vuela gratis.",
    "Después es *médico* en un hospital de Georgia.",
    "Después, *abogado* en Luisiana.",
    "Cobra cheques falsos por dos millones y medio de *dólares*.",
    "Lo atrapan en Francia… y termina trabajando para el *FBI*.",
    "Todo salió de su propio *libro*.",
    "Y en 2002, *Spielberg* lo llevó al cine.",
    "Pero en 2020, un investigador buscó los *registros* reales.",
    "En Georgia, el hospital dijo que ese turno ni siquiera *existía*.",
    "En Luisiana, no hay rastro de él como *abogado*.",
    "Pero eso no era lo peor.",
    "En los archivos de Nueva York apareció una *ficha*.",
    "*Recluso* número veinticinco mil trescientos sesenta y siete.",
    "Desde julio de 1965 hasta la Nochebuena de *1968*.",
    "Justo cuando decía estar volando por el *mundo*.",
    "Según esa ficha, no estaba en un avión… estaba en una *celda*.",
    "¿Y los millones?",
    "Su caso federal: diez cheques… menos de mil quinientos *dólares*.",
    "Algo sí fue real: en 1969 fingió ser piloto de *TWA*… y lo arrestaron.",
    "Y estuvo preso en Francia… unos tres *meses*.",
    "En 2002 admitió que fue médico y abogado solo unos *días*.",
    "Y el FBI dice que solo daba charlas, de vez en *cuando*.",
    "¿Y Abagnale? Dice que nunca mintió… y que la película no es *culpa* suya.",
    "Ah, y el policía francés que arresta a DiCaprio…",
    "es el verdadero Frank *Abagnale*.",
    "Su mejor estafa no fue un cheque. Fue su *historia*.",
    "Por eso hoy se dice que…",
]
VOICE, LANG = "gemini:Orus", "es"
MUSIC, CAPTIONS_STYLE = "noir", "historias"
STYLE = dict(cel=1, grain=1, boil=1, vignette=0.8)

CREAM, INKC = "#f2efe6", "#2a2420"
NAVY, FR_SKIN, FR_HAIR = "#1d2a4a", "#ecd6bd", "#3a2a1e"
SUIT, OLD_SUIT = "#3a3f4e", "#2c2f3a"
AGENT, AGENT_TIE = "#2c3446", "#3e5a7a"
GEND = "#1f2a44"
HOOK_CHECK = "redClue(bankCheck(735, 1330, 0.4, -14, {red: 1, amount: '$ 2.500'}), {r: 150})"
CABIN_LIGHT = "light({lx}, 600, 1200, '#ffd27a', {{cone: [90, 75], spill: 0.65, spillK: 0.9, glow: 0.3, flicker: 0.12, k: {k}}})"
OFFICE_LIGHT = "light(790, 1175, 1100, '#ffb347', {cone: [95, 120], flicker: 1, spill: 0.7, spillK: 0.95, spillAt: [-220, -300], glow: 0.38, cut: 1415})"
STREET = "light(790, 532, 1150, '#ffd27a', {cone: [90, 85], spill: 0.65, spillK: 0.9, flicker: 0.3, glow: 0.3})"
COURT = "light(540, 330, 1400, '#ffd27a', {cone: [90, 95], spill: 0.62, spillK: 0.88, flicker: 0.2, glow: 0.28})"
HOSP = "light(540, 250, 1350, '#dfefff', {cone: [90, 100], spill: 0.65, spillK: 0.9, flicker: 0.15})"
ARCH = "light(540, 300, 1350, '#ffd27a', {cone: [90, 100], spill: 0.62, spillK: 0.9, flicker: 0.4, glow: 0.3})"
MOONCELL = "light(780, 430, 1250, '#9fc3ff', {cone: [118, 70], spill: 0.7, spillK: 0.92, spillAt: [-240, 820], glow: 0.25})"
SCREEN = "light(540, 600, 1250, '#eef3ff', {k: 0.95, glow: 0.22, flicker: 0.08})"


def frank(x, y, sc, expr="smug", look="pilot", **kw):
    """Frank Abagnale (cartoon): slick dark hair + confident grin (his one trait); outfits = the roles he claimed"""
    hair = art(f"slickHair({x}, {y}, {sc}, '{FR_HAIR}')")
    if look == "pilot":
        return [guy(x=x, y=y, sc=sc, expr=expr, body=NAVY, legs=NAVY, skin=FR_SKIN, **kw), art(f"pilotJacket({x}, {y}, {sc}, '{NAVY}')"),
                hair, art(f"pilotCap({x}, {y}, {sc}, '{NAVY}')")]
    if look == "doctor":
        return [guy(x=x, y=y, sc=sc, expr=expr, body="#f4f3ee", legs="#3a3f48", skin=FR_SKIN, **kw), art(f"labCoat({x}, {y}, {sc})"), hair]
    if look == "suit":
        return [guy(x=x, y=y, sc=sc, expr=expr, body=SUIT, legs=SUIT, skin=FR_SKIN, **kw), art(f"suitTie({x}, {y}, {sc}, '{SUIT}', '#3e5a7a')"), hair]
    if look == "inmate":
        return [guy(x=x, y=y, sc=sc, expr=expr, body="#8a8f96", legs="#7a7f86", skin=FR_SKIN, **kw), hair]
    if look == "old":   # Abagnale today: grey hair, dark suit
        return [guy(x=x, y=y, sc=sc, expr=expr, body=OLD_SUIT, legs=OLD_SUIT, skin="#e8cfb6", **kw),
                art(f"suitTie({x}, {y}, {sc}, '{OLD_SUIT}', '#3e5a7a')"), art(f"slickHair({x}, {y}, {sc}, '#cfcfcf')")]
    if look == "gendarme":   # Abagnale's cameo: the French policeman (grey hair under the kepi)
        return [guy(x=x, y=y, sc=sc, expr=expr, body=GEND, legs=GEND, skin="#e8cfb6", **kw), art(f"suitTie({x}, {y}, {sc}, '{GEND}', '#16161c')"),
                art(f"slickHair({x}, {y}, {sc}, '#cfcfcf')"), art(f"kepi({x}, {y}, {sc}, '{GEND}')")]
    raise ValueError(look)


def gendarme(x, y, sc, expr="flat", **kw):
    return [guy(x=x, y=y, sc=sc, expr=expr, body=GEND, legs=GEND, skin="#e6cfb4", **kw), art(f"suitTie({x}, {y}, {sc}, '{GEND}', '#16161c')"),
            art(f"slickHair({x}, {y}, {sc}, '#4a3a2a')"), art(f"kepi({x}, {y}, {sc}, '{GEND}')")]


def agent(x, y, sc, expr="flat", **kw):
    return [guy(x=x, y=y, sc=sc, expr=expr, body=AGENT, legs=AGENT, skin="#e6cfb4", **kw),
            art(f"suitTie({x}, {y}, {sc}, '{AGENT}', '{AGENT_TIE}')"), art(f"slickHair({x}, {y}, {sc}, '#6a4a30')")]


def cop(x, y, sc, expr="flat", **kw):
    return officer(x, y, sc, expr, uniform="#2c3a5a", cap="#22304a", **kw)


def researcher(x, y, sc, expr="curious", **kw):
    """the investigator (no name needed): cardigan, glasses"""
    return [guy(x=x, y=y, sc=sc, expr=expr, body="#6a5a4a", legs="#3a3f48", skin="#ecd6bd", **kw),
            art(f"slickHair({x}, {y}, {sc}, '#8a7a6a')"), art(f"glassesRound({x}, {y}, {sc})")]


def patient(x=640, y=1610, sc=1.0):
    return art(f"hospitalBed({x}, {y}, {sc}, t, {{awake: 0}})")


def cabin(*extra, dark=0.84, k=1.0, lx=540):
    return [*extra, art(CABIN_LIGHT.format(lx=lx, k=k)), art(f"darkness({dark})")]


def street(*extra, dark=0.84):
    return [*extra, art(STREET), art(f"darkness({dark})"), art("rainStreaks(1)")]


def office(*extra, lamp=1.0, dark=0.88):
    return [*extra, art("desk1940(1400, {depth: 130})"), art("folderStack(190, 1335, 0.9)"), art("deskLamp(790, 1335, 1.1)"),
            art(OFFICE_LIGHT.replace("flicker: 1", f"flicker: 1, k: {lamp}")), art(f"darkness({dark})"), art("dustMotes(740, 1060, 200)")]


def court(*extra, dark=0.84):
    return [*extra, art(COURT), art(f"darkness({dark})"), art("dustMotes(540, 700, 240)")]


def ward(*extra, dark=0.8):
    return [*extra, art(HOSP), art(f"darkness({dark})")]


def archive(*extra, dark=0.84):
    return [*extra, art(ARCH), art(f"darkness({dark})"), art("dustMotes(540, 760, 240)")]


def cell(*extra, dark=0.82, bars=True):
    return [*extra, *([art("prisonBars(120, 540, 840, 1160)")] if bars else []), art(MOONCELL), art(f"darkness({dark})")]


def cinema(*extra, dark=0.8, sky="screenSky(t)"):
    return [art(sky), *extra, art(SCREEN), art(f"darkness({dark})")]


def dossier(*extra, k=0.95):
    return [art(f"light(540, 760, 1350, '#ffd27a', {{k: {k}, glow: 0.25}})"), art("darkness(0.8)"), *extra]


CARD = "inmateCard(540, 940, 1.1, -3, {{hi: {hi}}})"
JET_SCREEN = "jet727(560, 600, 0.42, t)"

SHOTS = [
    # 0 hook: Frank the "pilot" in the airliner aisle, the red cheque in his hand, the question from frame 1
    shot(0, *cabin(*frank(470, 1600, 1.8, "smug", lookAt=(540, 760), rim=("#ffd27a", 540, 600)), art(HOOK_CHECK)),
         label("¿NOS ESTAFÓ A TODOS?", None, 540, 290, size=58), bg="cabin", move="push"),
    # 0b ...nos estafó a todos (close on the grin and the red cheque)
    shot("nos", *cabin(*frank(470, 1600, 1.8, "smug", lookAt=(540, 900)), art(HOOK_CHECK)),
         bg="cabin", tr="cut", cam=(1.45, 1.55), focus=(580, 1200)),
    # 1 you surely saw the film (cinema, the title on the screen)
    shot("Seguro", *cinema(sky="screenSky(t, {title: 'ATRÁPAME SI PUEDES', sub: '2002', size: 52})"),
         bg="cinema", tr="wipe", move="push", focus=(540, 700)),
    # 2 DiCaprio is Frank Abagnale (the cartoon Frank on the screen)
    shot("DiCaprio", *cinema(*frank(540, 890, 0.75, "smug", look="suit", lookAt=(540, 1400))),
         label("FRANK ABAGNALE", None, 540, 250, size=52), bg="cinema", tr="cut", cam=(1.25, 1.32), focus=(540, 700)),
    # 2b who runs away from home at sixteen (night street, a suitcase)
    shot("escapa", *street(*frank(160, 1640, 1.6, "worried", look="suit", flip=True, ch=[("casa", dict(x=620, pose="walk"))]),
         art("bombCase(250, 1560, 0.5)")), label("16 AÑOS", "dieciséis", 300, 260, size=60),
         bg="street", tr="cut", move=("pan", 120)),
    # 3 he poses as a Pan Am pilot (walks down the aisle in uniform)
    shot("hace", *cabin(*frank(540, 1700, 1.7, "smug", lookAt=(540, 900), ch=[("piloto", dict(expr="smug", lookAt=(900, 1000)))])),
         label("PILOTO DE PAN AM", "piloto", 540, 280, size=54), bg="cabin", tr="cut", move="push"),
    # 3b ...and flies for free (the jet over the clouds at dusk)
    shot("vuela", art("jet727(560, 980, 1.0, t)"), art("light(540, 760, 1500, '#ffd27a', {k: 0.95, glow: 0.2})"), art("darkness(0.62)"),
         label("GRATIS", "gratis", 540, 320, size=70), bg="stormSky", tr="wipe", move=("pan", -160)),
    # 4 then he is a doctor in a Georgia hospital
    shot("Después", *ward(art("ivPole(860, 1600, 1)"), patient(660, 1620, 1.0), *frank(250, 1660, 1.55, "smug", look="doctor", lookAt=(600, 1300), flip=True)),
         label("MÉDICO · GEORGIA", "médico", 540, 270, size=54), bg="hospital", tr="cut", move="push"),
    # 5 then a lawyer in Louisiana (courtroom)
    shot("abogado", *court(art("judgeBench(540, 1560, 1.0)"), *frank(540, 1700, 1.8, "smug", look="suit", lookAt=(540, 1000))),
         label("ABOGADO · LUISIANA", None, 540, 270, size=52), bg="courtroom", tr="cut", cam=(1.1, 1.18), focus=(540, 1150)),
    # 6 he cashes forged cheques for two and a half million dollars
    shot("Cobra", *dossier(art("bankCheck(470, 820, 0.9*k, -8, {amount: '$ 1.200'})", reveal=(470, 820)),
                           art("bankCheck(600, 1010, 0.9*k, 5, {amount: '$ 860', num: '0523'})", at="falsos"),
                           art("bankCheck(500, 1210, 0.9*k, -3, {amount: '$ 2.100', num: '0611'})", at="millones")),
         label("US$ 2.500.000", "dos", 540, 330, size=80, col=INKC), bg="dossier", tr="cut", move="push"),
    # 7 they catch him in France (a gendarme grabs the pilot)
    shot("atrapan", *street(*gendarme(300, 1640, 1.6, "determined", flip=True, ch=[("Francia", dict(x=470, pose="point"))]),
                            *frank(760, 1640, 1.6, "surprised", lookAt=(300, 1100))),
         label("FRANCIA", "Francia", 540, 280, size=60), bg="street", tr="cut", move="push"),
    # 7b ...and ends up working for the FBI (agent's office)
    shot("termina", *office(*agent(700, 1437, 1.8, "flat", lookAt=(300, 1000)), *frank(270, 1700, 1.9, "smug", look="suit", flip=True, lookAt=(700, 900))),
         art("badge(540, 620, 0.7*k, -6, 'FBI')", at="FBI", reveal=(540, 620)), bg="office1940", tr="cut"),
    # 8 it all came from his own book (1980)
    shot("Todo", *dossier(art("memoirBook(540, 940, 1.2*k, -5, 'ATRÁPAME')", reveal=(540, 940))),
         label("SU LIBRO · 1980", "libro", 540, 1330, size=54, col=INKC), bg="dossier", tr="wipe", move="push"),
    # 9 and in 2002 Spielberg took it to the cinema (red clapper)
    shot("2002", *dossier(art("redClue(clapper(540, 960, 1.3*k, t, {open: 1 - prog(t, T.cut[2002] + 1.2, T.cut[2002] + 1.45), title: 'ATRÁPAME', sub: '2002', take: 'CINE'}))",
                              reveal=(540, 960))), art("''", at="cine", sfx="clack"), label("SPIELBERG", "Spielberg", 540, 1320, size=60, col=INKC),
         bg="dossier", tr="cut", move="push"),
    # 10 but in 2020 a researcher went to the real records (archive, bare bulb)
    shot("2020", *archive(*researcher(540, 1660, 1.7, "curious", lookAt=(860, 900), ch=[("buscó", dict(lookAt=(200, 1000)))])),
         label("2020", None, 300, 260, size=64), bg="archive", tr="wipe", move=("pan", 140)),
    # 10b ...the real records (a box comes off the shelf)
    shot("registros", *archive(art("archiveBox(540, 1500, 1.5*k, -3, 'REGISTROS')", reveal=(540, 1300)), dark=0.82),
         bg="archive", tr="cut", move="push", focus=(540, 1300)),
    # 11 Georgia: the hospital said that night shift never existed (empty ward)
    shot("Georgia", *ward(art("ivPole(860, 1600, 1)"), art("hospitalBed(560, 1610, 1.0, t, {awake: 0})"), dark=0.86),
         label("HOSPITAL · GEORGIA", None, 540, 270, size=52), bg="hospital", tr="cut", move="push"),
    shot("turno", *dossier(art("typedSheet(540, 940, 1.2, -3, {head: 'TURNO DE NOCHE', sub: 'PEDIATRÍA', bars: 7, gap: 3})")),
         label("NO EXISTÍA", "existía", 540, 1380, size=64, col=INKC), shake("existía", amp=6), bg="dossier", tr="cut", move="push"),
    # 12 Louisiana: no trace of him as a lawyer
    shot("Luisiana", *dossier(art("typedSheet(540, 940, 1.2, 2, {head: 'ABOGADOS', sub: 'LUISIANA', bars: 8, gap: 4})"),
                              art("magnifier(700, 1110, 1.1, -25)")),
         stamp("NO FIGURA", "abogado", x=540, y=1350, col=INKC, ang=-8), bg="dossier", tr="cut", move="push"),
    # 13 re-hook: the host reacts in the dark archive
    shot("Pero", *archive(*host(200, 1720, 0.95, "worried", lookAt=(600, 1100)), dark=0.88), bg="archive", tr="cut"),
    # 14 in the New York archives a card turned up
    shot("archivos", *archive(art("fileCabinet(800, 1480, 1.3)"), *researcher(420, 1660, 1.7, "curious", flip=True, lookAt=(800, 1100))),
         label("ARCHIVOS · NUEVA YORK", None, 540, 270, size=48), bg="archive", tr="cut", move="push"),
    shot("apareció", *dossier(art("redClue(" + CARD.format(hi=0).replace("1.1,", "1.1*k,") + ")", reveal=(540, 940))),
         bg="dossier", tr="cut", move="push", focus=(540, 940)),
    # 15 inmate number 25367 (close on the mugshot and the number)
    shot("Recluso", *dossier(art("redClue(" + CARD.format(hi=0) + ")")), label("N.º 25367", "número", 540, 1460, size=70, col=INKC),
         bg="dossier", tr="cut", cam=(1.45, 1.5), focus=(420, 760)),
    # 16 from July 1965 to Christmas Eve 1968 (the red ring around the dates)
    shot("Desde", *dossier(art("redClue(" + CARD.format(hi="prog(t, T.cut[Desde] + 0.3, T.cut[Desde] + 1.8)") + ")")),
         bg="dossier", tr="cut", cam=(1.3, 1.36), focus=(640, 1140)),
    shot("Nochebuena", *cell(art("calendarPage(820, 760, 0.9*k, '24', 'DIC 1968', '#3e5a7a', 6)", reveal=(820, 760)),
                            *frank(430, 1660, 1.6, "flat", look="inmate", lookAt=(820, 760)), bars=False),
         label("1965 → 1968", None, 330, 260, size=56), bg="cell", tr="wipe", move="push"),
    # 17 exactly when he claimed to be flying around the world (the film: the jet on the screen)
    shot("Justo", *cinema(art(JET_SCREEN)), label("¿VOLANDO?", "volando", 540, 250, size=60),
         bg="cinema", tr="cut", move="push", focus=(540, 650)),
    # 18 according to that card he wasn't on a plane...
    shot("Según", *cabin(*frank(540, 1700, 1.7, "smug", lookAt=(540, 900)), k=0.85), bg="cabin", tr="cut", cam=(1.2, 1.3), focus=(540, 1200)),
    # 18b TWIST ...he was in a cell (silence beat, zoom, behind bars)
    shot("estaba#2", *cell(*frank(540, 1680, 1.75, "flat", look="inmate", lookAt=(540, 900))), hush("celda"), shake("celda", amp=10),
         label("GREAT MEADOW · NUEVA YORK", "celda", 540, 270, size=42), bg="cell", tr="zoom", focus=(540, 1150), move="pull"),
    # 19 and the millions? (the stack of cheques)
    shot("millones", *dossier(art("bankCheck(540, 900, 1.1, -6, {amount: '$ ???'})")), label("US$ 2.500.000", None, 540, 330, size=78, col=INKC),
         bg="dossier", tr="cut", move="push"),
    # 20 his federal case: ten cheques, under 1,500 dollars
    shot("caso", *dossier(*[art(f"bankCheck({300 + (i % 2) * 480}, {560 + (i // 2) * 210}, 0.62*k, {(-6, 5, -3, 7, -8, 2, -5, 6, -2, 4)[i]}, {{amount: '$ 1{i}0', num: '07{i}0'}})",
                                at=f"cheques+{0.12 * i:.2f}") for i in range(10)]),
         label("10 CHEQUES", "diez", 540, 300, size=60, col=INKC), label("MENOS DE US$ 1.500", "menos", 540, 1600, size=56, col=INKC),
         bg="dossier", tr="cut"),
    # 21 something was real: 1969, he played a TWA pilot... (Baton Rouge street)
    shot("Algo", *street(*frank(540, 1660, 1.7, "smug", lookAt=(790, 700))), label("BATON ROUGE · 1969", "1969", 540, 270, size=50),
         bg="street", tr="wipe", move="push"),
    # 21a ...he played a TWA pilot (close: cap and grin)
    shot("fingió", *street(*frank(540, 1660, 1.7, "smug", lookAt=(300, 1000))), label("PILOTO DE TWA", "TWA", 540, 270, size=56),
         bg="street", tr="cut", cam=(1.4, 1.48), focus=(540, 1150)),
    # 21b ...and got arrested
    shot("arrestaron", *street(*cop(250, 1660, 1.6, "determined", flip=True, ch=[("arrestaron", dict(x=380, pose="walk"))]),
                               *frank(720, 1660, 1.6, "surprised", lookAt=(300, 1100))),
         stamp("ARRESTADO", "arrestaron+0.3", x=540, y=600, col=CREAM, ang=-8), bg="street", tr="cut"),
    # 22 prison in France: about three months
    shot("preso", *cell(*frank(540, 1680, 1.7, "worried", look="inmate", lookAt=(780, 500))),
         label("FRANCIA · 3 MESES", "meses", 540, 270, size=52), bg="cell", tr="cut", move="push"),
    # 23 in 2002 he admitted: doctor and lawyer only for a few days
    shot("2002#1", *dossier(art("newsClip(540, 940, 1.3*k, -4, 'ENTREVISTA', '2002')", reveal=(540, 940))),
         label("«SOLO UNOS DÍAS»", "días", 540, 1380, size=58, col=INKC), bg="dossier", tr="wipe", move="push"),
    # 24 the FBI says he only gave talks, now and then
    shot("FBI", *office(*agent(450, 1437, 1.9, "flat", flip=True, lookAt=(700, 1300), ch=[("charlas", dict(pose="shrug"))])),
         label("FBI: «DE VEZ EN CUANDO»", "charlas", 540, 270, size=46), bg="office1940", tr="cut"),
    # 25 and Abagnale? he says he never lied (today: grey hair, spotlight)
    shot("Abagnale", *court(*frank(540, 1660, 1.8, "smug", look="old", lookAt=(540, 900), ch=[("mintió", dict(expr="flat"))]), dark=0.86),
         label("«NUNCA MENTÍ»", "mintió", 540, 270, size=58), bg="courtroom", tr="cut", move="push"),
    shot("película", *court(*frank(540, 1660, 1.8, "smug", look="old", lookAt=(540, 900), ch=[("culpa", dict(pose="shrug"))]), dark=0.86),
         bg="courtroom", tr="cut", cam=(1.4, 1.48), focus=(540, 1150)),
    # 26 oh, and the French policeman who arrests DiCaprio... (the film on the screen)
    shot("policía", *cinema(*frank(330, 890, 0.75, "determined", look="gendarme", flip=True), *frank(700, 890, 0.75, "surprised", look="pilot", lookAt=(330, 600)),
                            sky="screenSky(t, {night: 1})"),
         bg="cinema", tr="wipe", move="push", focus=(540, 650)),
    # 27 ...is the real Frank Abagnale (zoom on the gendarme: grey hair under the kepi)
    shot("verdadero", *cinema(*frank(330, 890, 0.75, "smug", look="gendarme", flip=True), *frank(700, 890, 0.75, "surprised", look="pilot", lookAt=(330, 600)),
                              sky="screenSky(t, {night: 1})"),
         label("FRANK ABAGNALE", "Abagnale", 540, 1060, size=56), sparkle("Abagnale", 330, 600, 0.9),
         bg="cinema", tr="zoom", cam=(1.9, 2.0), focus=(360, 700)),
    # 28 his best con wasn't a cheque...
    shot("mejor", *dossier(art("bankCheck(540, 940, 1.2, -6, {amount: '$ 1.200'})")), stamp("NO", "cheque", x=540, y=1260, col=INKC, ang=-8),
         bg="dossier", tr="cut", move="push"),
    # 28b ...it was his story (the book)
    shot("Fue#2", *dossier(art("memoirBook(540, 940, 1.25*k, -5, 'ATRÁPAME')", reveal=(540, 940))),
         label("SU HISTORIA", "historia", 540, 1340, size=60, col=INKC), bg="dossier", tr="cut", move="push"),
    # 29 loop: back to the hook frame (the video ends here)
    shot("Por", *cabin(*frank(470, 1600, 1.8, "smug", lookAt=(540, 760), rim=("#ffd27a", 540, 600)), art(HOOK_CHECK)),
         bg="cabin", tr="cut", move="push"),
]

# T.cut[anchor] -> T.cutN (shot index by its anchor word), so inserting shots never breaks the timing references
_IDX = {sh["at"]: i for i, sh in enumerate(SHOTS)}
for _sh in SHOTS:
    for _it in _sh["items"]:
        if _it.get("kind") == "art":
            _it["code"] = __import__("re").sub(r"T\.cut\[([^\]]+)\]", lambda m: f"T.cut{_IDX[m.group(1)]}", _it["code"])
