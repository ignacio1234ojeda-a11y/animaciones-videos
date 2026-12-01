# Historias Club #4 — Victor Lustig, el hombre que vendió la Torre Eiffel… y estafó a Al Capone.
# Facts checked 2026-12-01 (Smithsonian "The Smoothest Con Man That Ever Lived"; Forbes Argentina / Ámbito): born in
# Austria-Hungary 1890; Paris ~1925, read a newspaper story about the rusting, costly Eiffel Tower; posed as Deputy Director
# of the Ministère des Postes et Télégraphes; Hôtel de Crillon; scrap-metal dealers; André Poisson paid for the tower plus a
# bribe; within an hour Lustig was on his way back to Austria; Poisson too ashamed to report it; Lustig returned to Paris to
# try again, police got wind, he fled to the US. Capone gave him $50,000 (double in two months); Lustig kept it in a safe,
# returned it saying the deal failed; Capone, impressed by his "honesty", gave him $5,000. May 1935 arrested with $51,000 in
# counterfeit bills; escaped the day before his trial from the Federal Detention Headquarters (NY) on a bedsheet rope posing
# as a window washer; caught a month later; 20 years in Alcatraz; NYT 1949: "Dead Since 1947" (brother told a court).
# Demand: TikTok @datzorvix "¿Sabías que el hombre que vendió la Torre Eiffel intentó venderla otra vez?" 1.1M views
# (9.8x the creator's median), 2026-11-14 (vidIQ TikTok/IG outliers, es).
# Render: cd engine && python3 make.py ../historias-club/specs/lustig.py --video lustig
SCRIPT = [
    "Este hombre vendió la *Torre Eiffel*.",
    "Sí, esa historia quizás ya la conoces.",
    "Lo que casi nadie sabe… es que también estafó a *Al Capone*.",
    "Y encima, Capone le *pagó*.",
    "París, 1925. Victor Lustig lee una noticia en el *diario*.",
    "La torre se está oxidando… y mantenerla cuesta una *fortuna*.",
    "Y a Lustig se le ocurre una idea *imposible*.",
    "Se hace pasar por subdirector del Ministerio de *Correos*.",
    "Cita en secreto a los mayores chatarreros de *París*.",
    "Les dice que el gobierno va a vender la torre como *chatarra*.",
    "Un comerciante, André Poisson, muerde el *anzuelo*.",
    "Le paga la torre… y además, un *soborno*.",
    "Una hora después, Lustig huye a *Austria*.",
    "¿Y Poisson? Le da tanta vergüenza… que nunca lo *denuncia*.",
    "Entonces Lustig vuelve… a venderla *otra vez*.",
    "Pero la policía se entera, y Lustig escapa a *Estados Unidos*.",
    "Ahí se le ocurre algo más *loco*.",
    "Se sienta frente al mafioso más temido: *Al Capone*.",
    "Le pide cincuenta mil dólares. Promete devolverle el *doble*.",
    "Capone acepta. Lustig guarda la plata en una *caja fuerte*…",
    "y no hace absolutamente *nada*.",
    "Dos meses después, se la devuelve: «El negocio salió *mal*.»",
    "Capone queda tan impresionado con su *honestidad*…",
    "que le regala cinco mil *dólares*.",
    "Ese era el plan: que Capone *confiara* en él.",
    "En 1935 lo atrapan con cincuenta y un mil dólares *falsos*.",
    "Un día antes del juicio, escapa por la ventana con una soga de *sábanas*.",
    "Y baja fingiendo ser un *limpiavidrios*.",
    "Lo atrapan un mes después. Veinte años en *Alcatraz*.",
    "Muere preso en 1947… y el mundo se entera dos años *después*.",
    "Para todos, era solo un preso más.",
    "Pero ese preso…",
]
VOICE, LANG = "gemini:Orus", "es"
MUSIC, CAPTIONS_STYLE = "noir", "historias"
STYLE = dict(cel=1, grain=1, boil=1, vignette=0.8)

CREAM, INKC, RED = "#f2efe6", "#2a2420", "#d7263d"
SUIT, SKIN, HAT, TIE = "#3b4252", "#e3cbb0", "#6b6f7a", "#c9a24a"
BOSS, BOSS_SKIN, BOSS_HAT = "#2a2530", "#d9b99a", "#bdb6a4"
BAR = "light(540, 330, 1300, '#ffb347', {cone: [90, 70], spill: 0.55, spillK: 0.8, flicker: 0.3})"
LAMP = "light(240, 700, 1050, '#ffd27a', {cone: [90, 80], spill: 0.65, spillK: 0.9, flicker: 0.3, glow: 0.3})"
MOON = "light(720, 650, 1250, '#9fc3ff', {k: 0.8, glow: 0.2})"
ROOM = "light(540, 620, 1250, '#ffb347', {spill: 0.6, spillK: 0.9, flicker: 0.3, glow: 0.3})"
CELL = "light(540, 300, 1300, '#ffd27a', {cone: [90, 95], spill: 0.6, spillK: 0.85, flicker: 0.5})"
TOWER = "eiffelTower(720, 1560, 0.95, {lit: 0.6})"


def lustig(x, y, sc, expr="smug", hat=True, **kw):
    """Victor Lustig: grey suit, gold tie, grey fedora tilted (the dapper con man)"""
    it = [guy(x=x, y=y, sc=sc, expr=expr, body=SUIT, legs=SUIT, skin=SKIN, **kw), art(f"suitTie({x}, {y}, {sc}, '{SUIT}', '{TIE}')")]
    it.append(art(f"fedora({x}, {y}, {sc}, '{HAT}')") if hat else art(f"slickHair({x}, {y}, {sc}, '#2a2420')"))
    return it


def capone(x, y, sc, expr="smug", **kw):
    """Al Capone: big, dark suit, light fedora and a cigar (his one trait)"""
    return [guy(x=x, y=y, sc=sc, expr=expr, body=BOSS, legs=BOSS, skin=BOSS_SKIN, **kw),
            art(f"suitTie({x}, {y}, {sc}, '{BOSS}', '#5a5a66')"), art(f"fedora({x}, {y}, {sc}, '{BOSS_HAT}')"), art(f"cigar({x}, {y}, {sc})")]


def thug(x, y, sc, expr="flat", **kw):
    return [guy(x=x, y=y, sc=sc, expr=expr, body="#26272f", legs="#26272f", skin="#d9c3a6", **kw),
            art(f"suitTie({x}, {y}, {sc}, '#26272f', '#1a1a20')"), art(f"fedora({x}, {y}, {sc}, '#1c1c24')")]


def poisson(x, y, sc, expr="curious", **kw):
    """André Poisson, scrap dealer: brown suit, round glasses"""
    return [guy(x=x, y=y, sc=sc, expr=expr, body="#6b5a4a", legs="#3a3f48", skin="#ecd6bd", **kw),
            art(f"suitTie({x}, {y}, {sc}, '#6b5a4a', '#3a3f48')"), art(f"slickHair({x}, {y}, {sc}, '#8a8a8a')"), art(f"glassesRound({x}, {y}, {sc})")]


def dealer(x, y, sc, body, expr="curious", **kw):
    return [guy(x=x, y=y, sc=sc, expr=expr, body=body, legs="#2f333d", skin="#e6cfb4", **kw),
            art(f"suitTie({x}, {y}, {sc}, '{body}', '#2a2a33')"), art(f"slickHair({x}, {y}, {sc}, '#4a3a2a')")]


def cop(x, y, sc, expr="determined", **kw):
    return officer(x, y, sc, expr, uniform="#2a3550", cap="#1f2840", **kw)


def paris(*extra, dark=0.82):
    return [art(TOWER), art("bgFloor(1560, '#1c2233', '#262d40')"), art("lampPost(170, 1640, 1.0)"), *extra,
            art(MOON), art(LAMP), art(f"darkness({dark})"), art("fogBand(1450, 18)")]


def bar(*extra, dark=0.86):
    return [*extra, art(BAR), art(f"darkness({dark})"), art("dustMotes(540, 760, 220)")]


def dossier(*extra, k=0.95):
    return [art(f"light(540, 760, 1350, '#ffd27a', {{k: {k}, glow: 0.25}})"), art("darkness(0.8)"), *extra]


def room(*extra, dark=0.84):
    return [art("bgFloor(1560, '#2a2420', '#352c26')"), *extra, art(ROOM), art(f"darkness({dark})")]


def cell(*extra, dark=0.84, bulb="1"):
    return [*extra, art("prisonBars(120, 540, 840, 1160)"), art(CELL.replace("flicker: 0.5", f"flicker: 0.5, k: {bulb}")), art(f"darkness({dark})")]


SEA = "`<rect x='-500' y='1380' width='2100' height='700' fill='#0e1828'/><path d='M-500,1380 L1600,1380' stroke='#2a3a58' stroke-width='6'/>`"
HOOK = [*lustig(420, 1660, 1.7, "smug", lookAt=(720, 900))]

SHOTS = [
    # 0 hook: Lustig in front of the tower at night, the question from frame 1, red "VENDIDA" on the tower
    shot(0, *paris(*HOOK), label("¿VENDIÓ LA TORRE EIFFEL?", None, 540, 280, size=58), bg="#16203a", move="push"),
    # 0b the tower, stamped SOLD in red
    shot("Eiffel", art("eiffelTower(540, 1700, 1.25, {lit: 0.6})"), art(MOON.replace("720, 650", "540, 900")), art("darkness(0.8)"),
         stamp("VENDIDA", "Eiffel", x=560, y=1000, col=RED, ang=-10), shake("Eiffel", amp=6), bg="#16203a", tr="cut", move="push", focus=(540, 1000)),
    # 1 you may know the story (host shrugs, lit by his phone)
    shot("historia", art("eiffelTower(760, 1600, 0.8)"), art(MOON), art("darkness(0.9)"),
         *host(260, 1720, 1.1, "smug", lookAt=(760, 900), ch=[("conoces", dict(pose="shrug"))]), bg="#16203a", tr="cut"),
    # 2 almost nobody knows he also conned Al Capone (Capone in the bar light)
    shot("nadie", *dossier(art("fileFolder(540, 960, 1.3*k, -3, {title: 'SECRETO'})", reveal=(540, 960))), bg="dossier", tr="cut", move="push"),
    shot("estafó", *bar(*capone(560, 1640, 1.9, "flat", lookAt=(540, 900))), label("AL CAPONE", "Capone", 540, 280, size=60),
         bg="bar", tr="cut", move="push"),
    # 3 and Capone paid him (cash slides onto the table)
    shot("encima", *dossier(art("cashStack(540, 1200, 1.4*k, {n: 6})", at="pagó", reveal=(540, 1050))),
         label("¿LE PAGÓ?", "pagó", 540, 300, size=64, col=INKC), bg="dossier", tr="cut", move="push"),
    # 4 Paris, 1925 (wide street, the tower)
    shot("París", *paris(*lustig(430, 1660, 1.7, "flat", lookAt=(540, 1400))), label("PARÍS · 1925", None, 330, 250, size=54), label("VICTOR LUSTIG", "Victor", 540, 380, size=52),
         bg="#16203a", tr="wipe", move=("pan", 120)),
    # 6 reads a news story (newspaper insert)
    shot("noticia", *dossier(art("newsClip(540, 950, 1.3*k, -4, 'TORRE EIFFEL', 'PARÍS · 1925')", reveal=(540, 950))),
         bg="dossier", tr="cut", move="push"),
    # 7 the tower is rusting (close on the tower, rust spreads)
    shot("torre", art("eiffelTower(540, 1700, 1.25, {rust: prog(t, T.cut[torre] + 0.2, T.cut[torre] + 1.6), lit: 0.5})"),
         art(MOON.replace("720, 650", "540, 900")), art("darkness(0.8)"), label("SE OXIDA", "oxidando", 540, 280, size=60),
         bg="#16203a", tr="cut", move="push", focus=(540, 1000)),
    # 8 ...and keeping it costs a fortune
    shot("mantenerla", *dossier(art("coinRain(t, A, 540, 1400, 700, 36)", at="cuesta")),
         label("UNA FORTUNA", "fortuna", 540, 760, size=90, col=INKC), bg="dossier", tr="cut"),
    # 9 Lustig gets an impossible idea
    shot("ocurre", *paris(*lustig(430, 1660, 1.7, "smug", lookAt=(720, 800)), dark=0.85), sparkle("idea", 470, 1130, 0.8),
         bg="#16203a", tr="cut", cam=(1.6, 1.7), focus=(430, 1150)),
    # 10 poses as deputy director of the Post Ministry (fake papers)
    shot("subdirector", *dossier(art("telegram(540, 930, 1.55, -3, {col: '#e9dcc0', head: 'CORREOS', flat: 1})")),
         label("SUBDIRECTOR", None, 540, 300, size=60, col=INKC), stamp("FALSO", "Correos", x=700, y=1100, col=INKC, ang=-12),
         bg="dossier", tr="cut", move="push"),
    # 11 secret meeting with the biggest scrap dealers in a luxury hotel
    shot("Cita", *bar(*dealer(200, 1660, 1.35, "#4a5a4a", "curious", flip=True, lookAt=(540, 1000)),
                     *dealer(880, 1660, 1.35, "#5a4a5a", "curious", lookAt=(540, 1000)),
                     *lustig(540, 1600, 1.6, "smug", lookAt=(540, 1500))),
         label("HOTEL DE CRILLON", None, 540, 280, size=54), bg="bar", tr="wipe", move="push"),
    # 12 the government is going to sell the tower... (Lustig leans in, secret)
    shot("Les", *bar(*lustig(540, 1600, 1.6, "smug", lookAt=(200, 1100), pose="point")),
         label("SECRETO", None, 540, 300, size=56), bg="bar", tr="cut", cam=(1.35, 1.45), focus=(540, 1100)),
    # 13 ...as scrap (stamp on the tower drawing)
    shot("vender", *dossier(art("eiffelTower(540, 1400, 0.72, {col: '#7a6a5a'})")),
         stamp("CHATARRA", "chatarra", x=560, y=980, col=INKC, ang=-12), shake("chatarra", amp=6), bg="dossier", tr="cut", move="push"),
    # 14 a dealer, André Poisson, takes the bait
    shot("comerciante", *bar(*poisson(540, 1640, 1.8, "curious", lookAt=(540, 900), ch=[("anzuelo", dict(expr="laugh"))])),
         label("ANDRÉ POISSON", "André", 540, 280, size=56), bg="bar", tr="cut", move="push"),
    # 15 he pays for the tower...
    shot("Le", *dossier(art("cashStack(540, 1250, 1.3*k, {n: 6})", reveal=(540, 1100))),
         stamp("PAGADO", "torre", x=560, y=700, col=INKC, ang=-8), bg="dossier", tr="cut"),
    # 16 ...plus a bribe
    shot("además", *dossier(art("cashStack(540, 1250, 1.3, {n: 6})"), art("cashStack(540, 900, 0.9*k, {n: 2})", at="soborno", reveal=(540, 850))),
         label("+ SOBORNO", "soborno", 540, 400, size=70, col=INKC), bg="dossier", tr="cut", cam=(1.15, 1.2), focus=(540, 1000)),
    # 17 an hour later he flees to Austria (map)
    shot("hora", *dossier(art("mapInsert(t, {only: ['PARÍS', 'AUSTRIA'], arrows: [['PARÍS', 'AUSTRIA', T.cut[hora] + 0.4, T.cut[hora] + 1.8]]})")),
         label("1 HORA DESPUÉS", None, 540, 300, size=54), bg="dossier", tr="wipe"),
    # 18 Poisson is so ashamed (alone in the dark bar)
    shot("Poisson", *bar(*poisson(540, 1640, 1.8, "worried", lookAt=(540, 1500), ch=[("vergüenza", dict(expr="cry"))]), dark=0.88),
         bg="bar", tr="cut", cam=(1.3, 1.4), focus=(540, 1150)),
    # 19 ...he never reports it (walks away from the police door)
    shot("nunca", art("bgDoor(700, 1480, 1.1, 0, '#3a3a48')"), art("doorSign(700, 820, 1.1, 'POLICÍA')"),
         *poisson(560, 1660, 1.5, "worried", ch=[("nunca+0.3", dict(x=-200, pose="walk"))]),
         art("light(700, 420, 1150, '#ffd27a', {cone: [90, 70], spill: 0.6, spillK: 0.8})"), art("darkness(0.84)"),
         stamp("SIN DENUNCIA", "denuncia", x=540, y=420, col=CREAM, ang=-8), bg="#26324a", tr="cut"),
    # 20 Lustig comes back to sell it again
    shot("vuelve", *paris(*lustig(-150, 1660, 1.7, "smug", flip=True, ch=[("vuelve", dict(x=430, pose="walk"))])),
         label("OTRA VEZ", "otra", 540, 280, size=64), bg="#16203a", tr="wipe", move="push"),
    # 21 but the police find out (flashlight sweeps)
    shot("policía", *cop(300, 1660, 1.6, "determined", flip=True, lookAt=(900, 1200)),
         art("light(380, 1180, 1200, '#fff0c0', {cone: [5 + 20 * Math.sin(t * 2.2), 36], spill: 0.4, glow: 0.3})"),
         art("light(790, 520, 1000, '#ffd27a', {cone: [90, 80], spill: 0.6, spillK: 0.85, k: 0.8})"), art("darkness(0.84)"),
         shake("entera", amp=7), bg="street", tr="cut"),
    # 22 he escapes to the United States (ship at night)
    shot("escapa", art(SEA), art("sailShip(540, 1390, 1.5, t)"), art(MOON.replace("720, 650", "540, 800")), art("darkness(0.78)"),
         art("fogBand(1400, 24)"), label("ESTADOS UNIDOS", "Estados", 540, 280, size=56), bg="#152038", tr="wipe", move=("pan", -120)),
    # 23 re-hook: something even crazier (Lustig in the dark, the host reacts)
    shot("Ahí", *bar(*lustig(600, 1620, 1.7, "smug", lookAt=(980, 900)), dark=0.9), *host(190, 1730, 0.9, "worried", lookAt=(600, 1100)),
         bg="bar", tr="cut", move="push", focus=(600, 1150)),
    # 24 he sits down in front of the most feared mobster (two-shot, table)
    shot("sienta", *thug(820, 1500, 1.2, "flat"), *capone(700, 1640, 1.8, "flat", lookAt=(250, 1100)),
         *lustig(240, 1780, 1.9, "smug", flip=True, lookAt=(700, 1000)), *bar(dark=0.86),
         bg="bar", tr="cut", move="push"),
    # 25 Al Capone (close, cigar smoke)
    shot("Capone", *bar(*capone(560, 1640, 1.9, "smug", lookAt=(300, 1000))), label("AL CAPONE", None, 540, 280, size=60),
         bg="bar", tr="cut", cam=(1.45, 1.55), focus=(560, 1120)),
    # 26 asks for 50,000 dollars
    shot("pide", *dossier(art("cashStack(540, 1250, 1.2*k, {n: 8})", reveal=(540, 1050))),
         label("US$ 50.000", "cincuenta", 540, 620, size=100, col=INKC), bg="dossier", tr="cut", move="push"),
    # 27 promises to double it
    shot("Promete", *bar(*lustig(540, 1640, 1.8, "smug", lookAt=(540, 900), pose="point")),
         pop("x2", "doble", x=780, y=760, size=150, col=CREAM), bg="bar", tr="cut", cam=(1.2, 1.3), focus=(540, 1150)),
    # 28 Capone agrees
    shot("acepta", *bar(*capone(560, 1640, 1.9, "smug", lookAt=(300, 1300), ch=[("acepta", dict(pose="hips"))])),
         bg="bar", tr="cut", move="push"),
    # 29 Lustig locks the money in a safe
    shot("guarda", *room(art("wallSafe(540, 1560, 1.5, {open: 1 - prog(t, T.cut[guarda] + 1.2, T.cut[guarda] + 1.9)})")),
         label("CAJA FUERTE", "caja", 540, 280, size=56), bg="office1940", tr="cut", move="push", focus=(540, 1200)),
    # 30 ...and does absolutely nothing
    shot("absolutamente", *room(art("wallSafe(830, 1560, 0.9, {open: 0})"), *lustig(380, 1660, 1.7, "smug", lookAt=(830, 1300), pose="think")),
         stamp("NADA", "nada", x=560, y=520, col=CREAM, ang=-10), bg="office1940", tr="cut"),
    # 31 two months later
    shot("Dos", *dossier(art("calendarPage(540, 950, 1.6*k, '2', 'MESES', '#5a4a3a')", reveal=(540, 950))),
         bg="dossier", tr="wipe", move="push"),
    # 32 he gives it back: "the deal went wrong"
    shot("devuelve", *capone(760, 1640, 1.7, "flat", lookAt=(300, 1100), ch=[("mal", dict(expr="confused"))]),
         *lustig(300, 1660, 1.7, "worried", flip=True, lookAt=(760, 1000), ch=[("negocio", dict(pose="shrug"))]),
         art("cashStack(530, 1560, 0.8, {n: 6})"), *bar(dark=0.86), bg="bar", tr="cut"),
    # 33 Capone is so impressed by his honesty
    shot("impresionado", *bar(*capone(560, 1640, 1.9, "surprised", lookAt=(300, 1000), ch=[("honestidad", dict(expr="smug"))])),
         label("¿HONESTO?", "honestidad", 540, 280, size=64), hush("cinco"),
         bg="bar", tr="cut", cam=(1.4, 1.5), focus=(560, 1120)),
    # 34 TWIST: ...that he gives him 5,000 dollars (the red cash)
    shot("regala", *bar(*capone(760, 1640, 1.7, "smug", lookAt=(400, 1300), ch=[("cinco", dict(pose="hips"))]),
                       art("redClue(cashStack(380, 1520, 1.3*k, {n: 4}))", at="cinco", reveal=(380, 1380)),
                       art("coinRain(t, A, 400, 1600, 500, 24)", at="cinco"), dark=0.82),
         label("US$ 5.000", "cinco", 540, 300, size=96), shake("cinco", amp=10),
         bg="bar", tr="zoom", focus=(540, 1100), move="pull"),
    # 35 that was the plan all along
    shot("Ese", *bar(*lustig(540, 1640, 1.8, "smug", lookAt=(980, 1000))), label("EL PLAN", None, 540, 280, size=60),
         bg="bar", tr="cut", cam=(1.45, 1.55), focus=(540, 1130)),
    # 36 1935: caught with $51,000 in fake bills
    shot("1935", *cop(260, 1660, 1.5, "determined", flip=True, lookAt=(700, 1200)), *cop(820, 1660, 1.5, "determined", lookAt=(500, 1200)),
         *lustig(540, 1680, 1.6, "surprised", lookAt=(540, 900)),
         art("light(790, 520, 1150, '#ffd27a', {cone: [90, 90], spill: 0.65, spillK: 0.9, spillAt: [-250, 500]})"), art("darkness(0.84)"),
         label("NUEVA YORK · 1935", None, 540, 280, size=54), bg="street", tr="wipe", move="push"),
    shot("cincuenta", *dossier(art("cashStack(540, 1300, 1.3*k, {n: 8, col: '#9ab08a'})", reveal=(540, 1100))),
         stamp("FALSOS", "falsos", x=560, y=760, col=INKC, ang=-10),
         shake("falsos", amp=7), bg="dossier", tr="wipe", move="push"),
    # 37 the day before the trial (the detention building at night)
    shot("día", art("window_(300, 760, 1.2, 0)"), art("window_(780, 760, 1.2, 1)"), art("window_(300, 1250, 1.2, 0)"),
         art("light(780, 760, 900, '#ffd27a', {k: 0.9, flicker: 0.3})"), art("darkness(0.86)"),
         label("UN DÍA ANTES DEL JUICIO", None, 540, 280, size=46), bg="#2a2f3c", tr="wipe", move="push"),
    # 38 ...out the window on a bedsheet rope
    shot("ventana", art("window_(780, 760, 1.2, 1)"), art("window_(300, 1250, 1.2, 0)"),
         art("sheetRope(780, 900, 1100 * prog(t, T.cut[ventana] + 0.3, T.cut[ventana] + 1.6) + 1, t)"),
         art("light(780, 760, 900, '#ffd27a', {k: 0.9, flicker: 0.3})"), art(MOON), art("darkness(0.84)"),
         bg="#2a2f3c", tr="cut", move="pull", focus=(780, 1100)),
    # 39 ...pretending to be a window washer
    shot("fingiendo", art("window_(780, 760, 1.2, 1)"), art("sheetRope(780, 900, 1100, t)"), art("bucket(250, 1600, 0.9, 0.6, t)"),
         *lustig(500, 1660, 1.7, "smug", hat=False, lookAt=(780, 800), ch=[("limpiavidrios", dict(pose="wave"))]),
         art("light(780, 760, 1000, '#ffd27a', {k: 0.9, flicker: 0.3, spill: 0.6, spillAt: [-260, 600]})"), art("darkness(0.82)"),
         label("LIMPIAVIDRIOS", "limpiavidrios", 540, 280, size=58), bg="#2a2f3c", tr="cut"),
    # 40 caught a month later (flashlight on him)
    shot("atrapan", *lustig(560, 1660, 1.7, "surprised", hat=False, lookAt=(200, 1200), pose="scared"),
         art("light(120, 1150, 1250, '#fff0c0', {cone: [0, 34], spill: 0.5, glow: 0.35})"), art("darkness(0.9)"),
         stamp("CAPTURADO", "mes", x=560, y=520, col=CREAM, ang=-8), shake("mes", amp=8), bg="street", tr="cut"),
    # 41 twenty years in Alcatraz (behind bars)
    shot("Veinte", *cell(*lustig(540, 1640, 1.7, "worried", hat=False, lookAt=(540, 900))),
         label("ALCATRAZ · 20 AÑOS", "Alcatraz", 540, 280, size=54), shake("Alcatraz", amp=6), bg="bunker", tr="wipe", move="push"),
    # 42 dies in prison in 1947 (empty cell, the bulb dims)
    shot("Muere", *cell(bulb="0.95 - 0.55 * prog(t, T.cut[Muere] + 0.4, T.cut[mundo])", dark=0.86),
         label("1947", None, 540, 300, size=72), bg="bunker", tr="wipe", move="push"),
    # 43 ...the world finds out two years later
    shot("mundo", *dossier(art("newsClip(540, 950, 1.3*k, -4, 'MUERTO', 'DESDE 1947 · NY 1949')", reveal=(540, 950))),
         bg="dossier", tr="cut", move="push"),
    # 44 to everyone he was just another prisoner
    shot("todos", *cell(*lustig(540, 1640, 1.7, "flat", hat=False, lookAt=(540, 1500)), dark=0.86),
         bg="bunker", tr="cut", cam=(1.3, 1.4), focus=(540, 1150)),
    # 45 loop: "but that prisoner..." -> hard cut back to the hook frame (the video ends here)
    shot("ese", *paris(*HOOK), bg="#16203a", tr="match", focus=(420, 1150), move="push"),
]

# T.cut[anchor] -> T.cutN (shot index by its anchor word), so inserting shots never breaks the timing references
_IDX = {sh["at"]: i for i, sh in enumerate(SHOTS)}
for _sh in SHOTS:
    for _it in _sh["items"]:
        if _it.get("kind") == "art":
            _it["code"] = __import__("re").sub(r"T\.cut\[([^\]]+)\]", lambda m: f"T.cut{_IDX[m.group(1)]}", _it["code"])
