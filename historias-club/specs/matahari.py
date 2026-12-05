# Historias Club #13 — Mata Hari: la espía más famosa de la historia… y quién la entregó.
# Facts checked 2026-12-05 (History.com "The exotic dancer who became WWI's most notorious spy", Chemins de mémoire (French
# Ministry of the Armed Forces) "Mata Hari", BBC Mundo via Prensa Libre (2017 document release), Wikipedia "Georges Ladoux"):
# Margaretha Zelle, Dutch, moved to Paris 1903, exotic dancer from 1905 who claimed to have been raised as a temple dancer in the East.
# In WWI a German consul (Kroemer) offered her 20,000 francs -> agent "H 21". Captain Georges Ladoux (French counter-espionage) offered
# her a mission for a promised million francs (never paid). In Spain/Madrid she met the German major/attaché Arnold (von) Kalle, who sent
# messages to Berlin about agent H-21 (addresses, bank details, her maid's name) in a code the French had cracked; the French wireless
# station on the Eiffel Tower intercepted them; per BBC/historians the Germans knew the code was broken. Arrested 13 Feb 1917 (hôtel
# Élysée Palace, Paris). Trial from 24 Jul 1917; most evidence circumstantial; the military tribunal took less than an hour to convict.
# Shot at dawn 15 Oct 1917, Vincennes, 12-soldier squad; refused a blindfold; supposedly blew a kiss. Prosecutor Mornet later: "il n'y
# avait pas de quoi fouetter un chat" (no big deal / not enough to whip a cat). Ladoux was later arrested as a double agent himself
# (cleared). Her head was kept at the Paris anatomy museum and found missing at an inventory (~2000). France released the files in 2017.
# Demand: YouTube Short "Mata Hari: La espía más famosa de la historia - Curiosidades Históricas #Shorts" (Mira la Historia, a multi-language
# shorts series) + recurring Spanish press (Canal26 2025 and 2026-09, La Nación, Billiken, BBC Mundo); vidIQ out of credits.
# Render: cd engine && python3 make.py ../historias-club/specs/matahari.py --video matahari
SCRIPT = [
    "La espía más famosa de la historia… quizás nunca espió *nada*.",
    "Seguro escuchaste su nombre: Mata *Hari*.",
    "Lo que casi nadie sabe es quién la *entregó*.",
    "París, *1905*. Una bailarina enloquece a la ciudad.",
    "Dice que aprendió danzas sagradas en un templo de *Oriente*.",
    "Mentira: es holandesa y se llama *Margaretha*.",
    "En plena guerra, un cónsul alemán le ofrece veinte mil *francos*.",
    "Ella acepta. Ahora es una espía alemana con nombre en *código*.",
    "Pero en París, un capitán francés le hace otra *oferta*.",
    "Espiar para Francia, por un millón de *francos*.",
    "Ella también acepta. Ahora juega para los dos *bandos*.",
    "Febrero de *1917*. La policía entra a su hotel en París.",
    "La arrestan por *espía*.",
    "En el juicio, casi todas las pruebas son *sospechas*.",
    "Y aun así, el tribunal tarda menos de una hora en *condenarla*.",
    "Octubre de *1917*. Doce soldados la esperan al amanecer.",
    "Ella rechaza la *venda*.",
    "Y según la leyenda, les tira un *beso*.",
    "Pero la verdadera traición había empezado meses antes, en *Madrid*.",
    "Allí conoce a un oficial *alemán*.",
    "Él le escribe a Berlín con todos los datos de su *espía*.",
    "Pero usa un código que Francia ya había *descifrado*.",
    "Desde la Torre Eiffel, los franceses leen cada *palabra*.",
    "Y según varios historiadores, los alemanes lo *sabían*.",
    "O sea: sus propios jefes la habrían *entregado*.",
    "Años después, el fiscal admitió que no había pruebas ni para castigar a un *gato*.",
    "Y el capitán que la reclutó para Francia también fue arrestado, acusado de doble *agente*.",
    "Su cabeza se guardó en un museo de anatomía de *París*.",
    "Y un día, simplemente *desapareció*.",
    "Hoy todos la recuerdan como la espía más famosa de la *historia*.",
]
VOICE, LANG = "gemini:Orus", "es"
MUSIC, CAPTIONS_STYLE = "noir", "historias"
STYLE = dict(cel=1, grain=1, boil=1, vignette=0.8)

INKC = "#2a2420"
SKIN_M, HAIR_M, DRESS_M = "#d9b08c", "#1a1410", "#1f6f6a"
STAGE = "light(540, 140, 1500, '#ffd27a', {cone: [90, 40], spill: 0.75, spillK: 0.95, spillAt: [0, 1000], glow: 0.35, flicker: 0.2})"
OFFICE_LIGHT = "light(790, 1175, 1100, '#ffb347', {cone: [95, 120], flicker: 1, spill: 0.7, spillK: 0.95, spillAt: [-220, -300], glow: 0.38, cut: 1415})"
STREET_LIGHT = "light(790, 520, 1350, '#ffd27a', {cone: [100, 60], spill: 0.7, spillK: 0.95, spillAt: [-200, 700], glow: 0.3})"
HALL = "light(540, 540, 1250, '#ffd27a', {spill: 0.68, spillK: 0.92, flicker: 0.3, glow: 0.3})"
COURT = "light(540, 330, 1400, '#ffd27a', {cone: [90, 95], spill: 0.62, spillK: 0.88, flicker: 0.2, glow: 0.28})"
BAR = "light(540, 330, 1300, '#ffb347', {cone: [90, 70], spill: 0.6, spillK: 0.85, flicker: 0.3, glow: 0.3})"
SCREEN = "light(540, 600, 1250, '#eef3ff', {k: 0.95, glow: 0.22, flicker: 0.08})"
CELL = "light(780, 430, 1300, '#9fc3ff', {spill: 0.72, spillK: 0.92, spillAt: [-260, 820], glow: 0.25})"
ARCHIVE = "light(540, 300, 1300, '#ffd27a', {cone: [90, 95], spill: 0.62, spillK: 0.88, flicker: 0.4, glow: 0.3})"
DAWN = "light(540, 300, 1450, '#cfd8ff', {spill: 0.72, spillK: 0.92, spillAt: [0, 1050], glow: 0.25})"
NIGHT_SKY = "light(540, 700, 1400, '#9fc3ff', {spill: 0.7, spillK: 0.9, spillAt: [0, 400], glow: 0.3})"


def mata(x, y, sc, expr="smug", dress=DRESS_M, **kw):
    """Mata Hari: long black hair, teal dress, the gold dancer's headdress (her one trait)"""
    return [guy(x=x, y=y, sc=sc, expr=expr, body=dress, legs="#2a2230", skin=SKIN_M, **kw), art(f"dressSkirt({x}, {y}, {sc}, '{dress}')"),
            art(f"longHair({x}, {y}, {sc}, '{HAIR_M}')"), art(f"headJewel({x}, {y}, {sc})")]


def consul(x, y, sc, expr="smug", **kw):
    """the German consul who recruits her: grey coat, fedora, moustache"""
    return spy(x, y, sc, expr, coat="#4a4a52", hat="#2a2a30", skin="#e2c4a6", moustache=True, **kw)


def captain(x, y, sc, expr="flat", **kw):
    """Captain Ladoux (French counter-espionage): blue uniform, moustache"""
    return [*officer(x, y, sc, expr, uniform="#3a4a7a", cap="#2a3560", **kw), art(f"moustache({x}, {y}, {sc})")]


def kalle(x, y, sc, expr="smug", **kw):
    """the German officer in Madrid: grey-green uniform, moustache"""
    return [*officer(x, y, sc, expr, uniform="#5d6352", cap="#4a5044", **kw), art(f"moustache({x}, {y}, {sc}, '#3a2a20')")]


def police(x, y, sc, expr="flat", **kw):
    return officer(x, y, sc, expr, uniform="#2c3a5a", cap="#1f2a44", **kw)


def judge(x, y, sc, expr="flat", **kw):
    return [guy(x=x, y=y, sc=sc, expr=expr, body="#1c1c22", skin="#e6c8a4", **kw), art(f"moustache({x}, {y}, {sc}, '#8a8a90')")]


CROWD = [(150, "#5a4a6a"), (330, "#3e5a7a"), (750, "#6a5040"), (930, "#4a5a4a")]


def crowd(y=1800, sc=0.9, expr="surprised", look=(540, 1100)):
    return [guy(x=x, y=y + (i % 2) * 30, sc=sc, expr=expr, body=c, legs="#2a2a33", skin=("#e2c4a6", "#e8cdb0", "#d9b48e")[i % 3], lookAt=look)
            for i, (x, c) in enumerate(CROWD)]


def stage(*extra, dark=0.86):
    return [*extra, art(STAGE), art(f"darkness({dark})")]


def dossier(*extra, k=0.95):
    return [art(f"light(540, 760, 1350, '#ffd27a', {{k: {k}, glow: 0.25}})"), art("darkness(0.8)"), *extra]


def office(*extra, dark=0.86, sway=None, top=()):
    """extra = people behind the desk; top = props drawn ON the desk (after it)"""
    lt = OFFICE_LIGHT.replace("flicker: 1", f"flicker: 1, sway: {{amp: 9, t0: {sway}, decay: 1.2, hz: 0.9}}") if sway else OFFICE_LIGHT
    return [*extra, art("desk1940(1400, {depth: 130})"), *top, art("deskLamp(790, 1335, 1.1)"), art(lt), art(f"darkness({dark})"), art("dustMotes(740, 1060, 200)")]


def lit(lt, *extra, dark=0.8):
    return [*extra, art(lt), art(f"darkness({dark})")]


def blackout(w, o=0.55):
    """off-screen beat: the frame goes black, then one white flash (no violence shown)"""
    return [art("`<rect x='-600' y='-600' width='2280' height='3200' fill='#05070f'/>`", at=f"{w}+{o}", sfx=None),
            art("`<rect x='-600' y='-600' width='2280' height='3200' fill='#ffffff' opacity='${Math.max(0, 1 - (t - A) * 3.5).toFixed(3)}'/>`", at=f"{w}+{o + 0.15:.2f}", sfx=None)]


SHOTS = [
    # 0 hook: Mata Hari in the spotlight on stage, the question from frame 1
    shot(0, *stage(*mata(540, 1500, 1.7, "smug", pose="hips", lookAt=(540, 1000)), *crowd(look=(540, 1000))),
         label("¿REALMENTE ESPIÓ?", None, 540, 300, size=64), bg="theatre", move="push", focus=(540, 1150)),
    # 0b ...maybe she never spied on anything (a big ? grows over her portrait)
    shot("quizás", *dossier(art(f"portraitPhoto(540, 860, 1.3, -3, {{hair: '{HAIR_M}', dress: '{DRESS_M}', cap: 'H-21', q: prog(t, T.cut[quizás] + 0.4, T.cut[quizás] + 1.2)}})")),
         bg="dossier", tr="cut", move="push"),
    # 1 you surely heard her name: Mata Hari (the film title on a cinema screen)
    shot("Seguro", art("screenSky(t, {title: 'MATA HARI', sub: 'LA ESPÍA', size: 92})"), art(SCREEN), art("darkness(0.8)"),
         bg="cinema", tr="wipe", move="push", focus=(540, 650)),
    # 2 what almost nobody knows is who handed her over (a figure under the street lamp)
    shot("Lo", *lit(STREET_LIGHT, *spy(560, 1640, 1.7, "smug", coat="#3a3a44", hat="#1c1c24", lookAt=(300, 1100), rim=("#ffd27a", 790, 520), cast=(790, 520, 1.4, True))),
         label("¿QUIÉN LA ENTREGÓ?", "entregó", 540, 300, size=58), bg="street", tr="cut", move="push", focus=(560, 1150)),
    # 3 Paris, 1905 (the tower at night)
    shot("París", *lit(NIGHT_SKY, art("eiffelTower(600, 1720, 1.15, {lit: 0.8})"), dark=0.78), label("PARÍS · 1905", None, 330, 250, size=60),
         bg="street", tr="wipe", move=("pan", 120)),
    # 3b a dancer drives the city wild
    shot("Una", *stage(*mata(540, 1500, 1.75, "laugh", pose="cheer", lookAt=(540, 900), ch=[("enloquece", dict(pose="wave")), ("ciudad", dict(pose="cheer"))]),
                       *crowd(expr="laugh", look=(540, 1050))),
         bg="theatre", tr="cut", move="push", focus=(540, 1150)),
    # 4 she says she learned sacred dances in an Eastern temple (a poster)
    shot("Dice", *dossier(art("newsClip(470, 860, 1.15*k, -4, 'MATA HARI', 'DANZAS SAGRADAS · 1905')", reveal=(470, 860)),
                          art("magnifier(560 + 80 * Math.sin(t * 1.3), 820 + 50 * Math.sin(t * 0.9), 1.1, -25)")),
         label("«UN TEMPLO DE ORIENTE»", "templo", 540, 1600, size=50, col=INKC), bg="dossier", tr="cut", move="push"),
    # 5 a lie: she is Dutch, her name is Margaretha
    shot("Mentira", *dossier(art(f"portraitPhoto(540, 860, 1.3, 3, {{hair: '{HAIR_M}', dress: '#4a4a52', cap: 'MARGARETHA ZELLE'}})")),
         stamp("FALSO", "Mentira+0.2", x=560, y=700, col="#2a2420", ang=-10), label("HOLANDESA", "holandesa", 540, 1600, size=60, col=INKC),
         bg="dossier", tr="cut", move="push"),
    # 6 in the middle of the war (soldiers marching in the fog)
    shot("plena", art("soldierRow(t, 1640, 12, 0.6)"), art("fogBand(1350, 22, {})"), *lit(DAWN, dark=0.82),
         label("PRIMERA GUERRA MUNDIAL", None, 540, 280, size=50), bg="forest", tr="wipe", move=("pan", 140)),
    # 6b a German consul offers her 20,000 francs
    shot("cónsul", *office(*consul(300, 1500, 1.6, "smug", lookAt=(760, 1150)), *mata(790, 1500, 1.6, "curious", lookAt=(300, 1150)),
                           top=[art("cashStack(540, 1400, 0.7, {n: 3, sym: 'F'})", at="veinte")]),
         label("20.000 FRANCOS", "veinte", 540, 280, size=60), bg="office1916", tr="cut", move="push", focus=(540, 1150)),
    # 7 she accepts: now she is a German spy with a code name
    shot("Ella", *office(*mata(540, 1500, 1.8, "smug", lookAt=(540, 1000), pose="hips")),
         label("AGENTE H-21", "código", 540, 280, size=64), bg="office1916", tr="cut", move="push", focus=(540, 1100)),
    # 8 but in Paris a French captain makes her another offer
    shot("Pero", *lit(HALL, *mata(540, 1700, 1.7, "curious", lookAt=(200, 1100))), label("PARÍS · 1916", None, 540, 280, size=58),
         bg="hotelHall", tr="wipe", move="push", focus=(540, 1150)),
    # 8b a French captain makes her another offer
    shot("capitán", *lit(HALL, *captain(320, 1660, 1.55, "smug", flip=True, lookAt=(760, 1100)), *mata(780, 1660, 1.55, "curious", lookAt=(320, 1100))),
         label("UN CAPITÁN FRANCÉS", None, 540, 280, size=56), bg="hotelHall", tr="cut", move="push", focus=(540, 1200)),
    # 9 spy for France for a million francs
    shot("Espiar", *dossier(art("cashStack(540, 1180, 1.25*k, {n: 8, sym: 'F'})", reveal=(540, 900)), art("coinRain(t, T.cut[Espiar] + 0.4, 540, 420, 600, 22)")),
         label("1.000.000 FRANCOS", "millón", 540, 1580, size=58, col=INKC), bg="dossier", tr="cut", move="push"),
    # 10 she accepts that too
    shot("Ella", *lit(HALL, *mata(540, 1700, 1.9, "smug", lookAt=(540, 900), pose="hips")), bg="hotelHall", tr="cut", move="push", focus=(540, 1150)),
    # 10b now she plays for both sides
    shot("Ahora", *lit(STREET_LIGHT, *consul(200, 1680, 1.3, "smug", flip=True, lookAt=(540, 1200)), *captain(880, 1680, 1.3, "smug", lookAt=(540, 1200)),
                       *mata(540, 1700, 1.45, "smug", lookAt=(200, 1150), ch=[("dos", dict(lookAt=(880, 1150)))])),
         label("ALEMANIA", None, 230, 300, size=50), label("FRANCIA", "Ahora+0.8", 850, 300, size=50), bg="street", tr="cut", move="push", focus=(540, 1250)),
    # 11 February 1917: the police come into her hotel
    shot("Febrero", art("bgDoor(540, 1480, 1.0, 0)"), art("doorSign(540, 860, 1.0, 'HOTEL')"), *lit(HALL, dark=0.84),
         label("PARÍS · FEBRERO 1917", None, 540, 280, size=54), bg="hotelHall", tr="wipe", move="push", focus=(540, 1150)),
    # 11b the police come into her hotel
    shot("policía", art("bgDoor(540, 1480, 1.0, prog(t, T.cut[policía] + 0.1, T.cut[policía] + 0.9))"), art("doorSign(540, 860, 1.0, 'HOTEL')"),
         *police(100, 1700, 1.4, "determined", flip=True, ch=[("policía", dict(x=330, pose="walk"))]),
         *police(-80, 1700, 1.4, "determined", flip=True, ch=[("policía", dict(x=150, pose="walk"))]), *lit(HALL),
         bg="hotelHall", tr="cut"),
    # 12 she is arrested as a spy
    shot("arrestan", *lit(CELL, *mata(560, 1700, 1.6, "worried", lookAt=(780, 500)), art("prisonBars(60, 300, 960, 1500)")),
         stamp("ESPÍA", "espía", x=560, y=760, col="#e8413a", ang=-8), bg="cell", tr="cut", move="push", focus=(560, 1150)),
    # 13 at the trial almost all the evidence is suspicion
    shot("juicio", *dossier(art("typedSheet(540, 880, 1.1*k, -3, {head: 'JUICIO · JULIO 1917', sub: 'PRUEBAS', lines: ['SECRETOS: ???', 'PLANOS: ???', 'TESTIGOS: ???']})", reveal=(540, 880)),
                            art("magnifier(520 + 90 * Math.sin(t * 1.3), 820 + 60 * Math.sin(t * 0.9), 1.1, -25)")),
         label("SOLO SOSPECHAS", "sospechas", 540, 1600, size=58, col=INKC), bg="dossier", tr="cut", move="push"),
    # 14 still, the court takes less than an hour to convict her (gavel slams)
    shot("aun", *judge(540, 1100, 1.3, "flat", lookAt=(540, 1400)), art("judgeBench(540, 1480, 1.0)"),
         art("gavel(700, 1080, 1.0, -35)", at="aun", out="condenarla-0.15", sfx=None),
         art("gavel(700, 1080, 1.0, -35 * (1 - prog(t, A, A + 0.15)))", at="condenarla-0.15", sfx=None),
         *lit(COURT), label("MENOS DE 1 HORA", "hora", 540, 280, size=62), shake("condenarla", amp=10), bg="courtroom", tr="cut", move="push"),
    # 15 October 1917, dawn at Vincennes
    shot("Octubre", art("fogBand(1380, 14, {})"), *mata(540, 1520, 0.95, "flat", lookAt=(540, 1700)), *lit(DAWN, dark=0.84),
         label("VINCENNES · OCTUBRE 1917", None, 540, 280, size=50), bg="forest", tr="wipe", move="push", focus=(540, 1250)),
    # 15b twelve soldiers wait for her (her point of view)
    shot("Doce", art("soldierRow(t, 1680, 12, 0.66, 7)"), art("fogBand(1250, 18, {})"), *lit(DAWN, dark=0.82),
         label("12 SOLDADOS", "Doce", 540, 280, size=62), bg="forest", tr="cut", move="push", focus=(540, 1350)),
    # 16 she refuses the blindfold
    shot("Ella", *lit(DAWN, *mata(540, 1760, 2.0, "determined", lookAt=(540, 1200)), dark=0.8),
         label("SIN VENDA", "venda", 540, 280, size=64), bg="forest", tr="cut", move="push", focus=(540, 1150)),
    # 17 legend: she blows them a kiss (a heart floats away), then black and one flash (off-screen)
    shot("según", *lit(DAWN, *mata(540, 1760, 2.0, "smug", lookAt=(900, 1000), pose="wave")),
         art("cartoonHeart(640 + 90 * (t - A), 980 - 60 * (t - A), 0.35, t)", at="leyenda", sfx="pop"),
         *blackout("beso", 0.55), shake("beso+0.7", amp=10),
         label("SEGÚN LA LEYENDA", None, 540, 280, size=54), bg="forest", tr="cut", move="push", focus=(540, 1150)),
    # 18 RE-HOOK: the real betrayal had started months before (the lamp swings over the red telegram)
    shot("Pero", *office(sway="T.cut[Pero#2] + 0.8", top=[art("redClue(telegram(520, 1390, 0.85, -6, {head: 'BERLÍN'}))")]), shake("traición", amp=8),
         bg="office1916", tr="zoom", move="pull"),
    # 18b in Madrid (map: Paris -> Madrid)
    shot("meses", *dossier(art("mapInsert(t, {only: ['PARÍS', 'MADRID', 'BERLÍN', 'LONDRES'], arrows: [['PARÍS', 'MADRID', T.cut[meses] + 0.4, T.cut[meses] + 1.4]]})"), k=1),
         label("MADRID · 1916", "Madrid", 540, 280, size=60), bg="dossier", tr="wipe", move="push", focus=(470, 1100)),
    # 19 there she meets a German officer
    shot("Allí", *lit(BAR, *kalle(320, 1660, 1.55, "smug", flip=True, lookAt=(760, 1100)), *mata(780, 1660, 1.55, "smug", lookAt=(320, 1100))),
         label("UN OFICIAL ALEMÁN", "oficial", 540, 280, size=56), bg="bar", tr="cut", move="push", focus=(540, 1200)),
    # 20 he writes to Berlin (typewriter, radio waves)
    shot("Él", *office(*kalle(360, 1500, 1.6, "smug", lookAt=(620, 1300)), top=[art("typewriter(600, 1440, 0.75, t, 3)"), art("radioWaves(700, 1120, t, 1, '#ffd27a')")]),
         label("A BERLÍN", "Berlín", 540, 280, size=62), bg="office1916", tr="cut", move="push"),
    # 20b ...with every detail about his spy (the red telegram: the clue)
    shot("datos", *dossier(art("redClue(telegram(540, 860, 1.6*k, -4, {head: 'BERLÍN', flat: 1}))", reveal=(540, 860))),
         label("«AGENTE H-21»", "espía", 540, 1600, size=58, col=INKC), bg="dossier", tr="cut", move="push"),
    # 21 but he uses a code France had already broken
    shot("Pero", *dossier(art("notepad(540, 880, 1.05*k, -3, ['7XQ 2LM 9FA', '= AGENTE H-21', '= MADRID'])", reveal=(540, 880)),
                          art("magnifier(520 + 70 * Math.sin(t * 1.4), 760 + 50 * Math.sin(t * 1.0), 1.1, -25)")),
         label("CÓDIGO DESCIFRADO", "descifrado", 540, 1600, size=54, col=INKC), bg="dossier", tr="cut", move="push"),
    # 22 from the Eiffel Tower the French read every word (radio)
    shot("Desde", *lit(NIGHT_SKY, art("eiffelTower(540, 1760, 1.2, {lit: 1})"), art("radioWaves(560, 540, t, 1, '#ffd27a')"), art("radioWaves(520, 540, t, -1, '#ffd27a')"), dark=0.78),
         label("TORRE EIFFEL · RADIO", None, 540, 280, size=54), bg="street", tr="wipe", move="push", focus=(540, 800)),
    # 22b ...they read every word
    shot("leen", *office(*captain(360, 1500, 1.6, "surprised", lookAt=(620, 1300)), top=[art("typewriter(600, 1440, 0.75, t, 3)")]),
         label("INTERCEPTADO", "palabra", 540, 280, size=60), bg="office1916", tr="cut", move="push"),
    # 23 according to several historians...
    shot("varios", art("archiveBox(330, 1500, 1.0, -3, 'MATA HARI')"), art("archiveBox(760, 1500, 1.0, 2, '1917')"),
         art("magnifier(560 + 120 * Math.sin(t * 0.9), 1300 + 40 * Math.sin(t * 1.3), 1.2, -25)"), *lit(ARCHIVE),
         label("SEGÚN HISTORIADORES", None, 540, 280, size=54), bg="archive", tr="cut", move="push"),
    # 23b ...the Germans knew
    shot("alemanes", *office(*kalle(330, 1500, 1.6, "smug", lookAt=(700, 1100)), *officer(760, 1500, 1.6, "smug", uniform="#5d6352", cap="#4a5044", lookAt=(330, 1100))),
         label("LO SABÍAN", "sabían", 540, 280, size=64), bg="office1916", tr="cut", move="push", focus=(540, 1150)),
    # 24 TWIST: her own bosses would have handed her over (silence beat, red mount)
    shot("sea", *dossier(art(f"portraitPhoto(540, 880, 1.3, -3, {{hair: '{HAIR_M}', dress: '{DRESS_M}', cap: 'H-21', red: prog(t, T.cut[sea] + 0.6, T.cut[sea] + 1.4)}})")),
         hush("propios"), shake("entregado", amp=10), label("¿LA ENTREGARON?", "entregado", 540, 1600, size=58, col=INKC),
         bg="dossier", tr="zoom", move="pull"),
    # 25 years later the prosecutor admitted...
    shot("Años", *judge(540, 1640, 1.6, "flat", lookAt=(540, 1000)), *lit(COURT),
         label("EL FISCAL · AÑOS DESPUÉS", None, 540, 280, size=50), bg="courtroom", tr="wipe", move="push", focus=(540, 1150)),
    # 25b ...not enough evidence to punish a cat (the case folder opens empty)
    shot("pruebas", *dossier(art("fileFolder(540, 880, 1.2*k, -3, {open: prog(t, T.cut[pruebas] + 0.3, T.cut[pruebas] + 0.9), title: 'PRUEBAS'})", reveal=(540, 880))),
         label("«NI PARA CASTIGAR A UN GATO»", "gato", 540, 1600, size=44, col=INKC), bg="dossier", tr="cut", move="push"),
    # 26 and the captain who recruited her for France...
    shot("capitán", *office(*captain(540, 1500, 1.8, "smug", lookAt=(540, 1000))), label("EL CAPITÁN LADOUX", None, 540, 280, size=56),
         bg="office1916", tr="cut", move="push", focus=(540, 1100)),
    # 26b ...was also arrested, accused of being a double agent
    shot("también", *lit(CELL, *captain(560, 1700, 1.6, "worried", lookAt=(780, 500)), art("prisonBars(60, 300, 960, 1500)")),
         label("ARRESTADO", "arrestado", 540, 280, size=60), bg="cell", tr="cut", move="push", focus=(560, 1150)),
    # 26c ...accused of being a double agent (newspaper)
    shot("acusado", *dossier(art("newsClip(540, 860, 1.15*k, -3, '¿TRAIDOR?', 'LADOUX · DOBLE AGENTE')", reveal=(540, 860))),
         bg="dossier", tr="cut", move="push"),
    # 27 her head was kept in an anatomy museum in Paris (a covered exhibit in a glass case)
    shot("Su", art("glassCase(540, 1560, 1.35, {cloth: 1, tag: 'N.º 1917'})"), *lit(ARCHIVE),
         label("MUSEO DE ANATOMÍA · PARÍS", None, 540, 280, size=46), bg="archive", tr="wipe", move="push", focus=(540, 1000)),
    # 28 and one day it simply vanished (the case is empty)
    shot("día", art("glassCase(540, 1560, 1.35, {cloth: 1 - prog(t, T.cut[día] + 0.7, T.cut[día] + 1.5), tag: 'N.º 1917'})"), art("fogBand(1100, 30, {})"), *lit(ARCHIVE),
         label("DESAPARECIÓ", "desapareció", 540, 280, size=62), bg="archive", tr="cut", move="pull", focus=(540, 1000)),
    # 29 loop: today everyone remembers her as the most famous spy in history (back to the hook)
    shot("Hoy", *stage(*mata(540, 1500, 1.7, "smug", pose="hips", lookAt=(540, 1000)), *crowd(look=(540, 1000))),
         bg="theatre", tr="cut", move="push", focus=(540, 1150)),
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
