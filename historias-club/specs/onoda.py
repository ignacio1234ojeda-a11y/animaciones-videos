# Historias Club #14 — Hiroo Onoda: el soldado que siguió en guerra 29 años de más… y el chico que buscaba al Yeti.
# Facts checked 2026-12-06 (Wikipedia/Wikiwand "Hiroo Onoda", Wikipedia "Norio Suzuki (explorer)", Cooperativa.cl obituary 2014):
# Onoda (b. 19-03-1922), Japanese army intelligence officer trained for guerrilla warfare, sent to Lubang Island (Philippines) on
# 26-12-1944 with orders never to surrender (memoir: "whatever happens, we'll come back for you"). US forces landed Feb 1945; he hid in
# the mountains/jungle with three soldiers (Akatsu, Shimada, Kozuka). Oct 1945: first leaflet "the war ended" -> judged Allied
# propaganda ("they would not be fired on if the war had ended"); end of 1945: leaflets with Gen. Yamashita's surrender order, studied
# and judged fake. Akatsu left Sept 1949 (surrendered 1950). Feb 1952: letters and family photos dropped -> judged a trick. Shimada
# killed 7-05-1954 (shootout with a Philippine army unit); Kozuka killed 19-10-1972 by police; Onoda alone. The group allegedly
# killed up to 30 islanders. Feb 1974: Norio Suzuki (Japanese traveller) went looking for "Lieutenant Onoda, a panda and the
# Abominable Snowman, in that order", found him; Onoda would not give up without an order from his commander. Suzuki went back with
# photos; his former commander Major Yoshimi Taniguchi (by then a bookseller) flew to Lubang and relieved him (March 1974). Onoda
# surrendered on 10-03-1974 with his sword, a working Arisaka rifle, 500 rounds and grenades; Marcos pardoned him (11-03-1974).
# Suzuki died in an avalanche in the Himalayas in Nov 1986 while searching for the yeti. Onoda died 16-01-2014 (91).
# Demand: TikToks in Spanish (@golden_anecdotes "Hiroo Onoda, el soldado que no se enteró que había terminado la segunda guerra
# mundial...", @condestactical "Hiro Onoda, el militar japonés que se negó a rendirse") + TikTok topic pages ("Hiro Onada",
# "Hiroo Onoda Now 2024", "Japanese soldier fought for 30 years meme" x4) + Spanish press; vidIQ out of credits.
# Render: cd engine && python3 make.py ../historias-club/specs/onoda.py --video onoda
SCRIPT = [
    "Este soldado siguió en guerra *29* años de más.",
    "Eso lo sabe medio *mundo*.",
    "Pero no lo encontró un ejército: lo encontró un chico que buscaba al *Yeti*.",
    "Diciembre de *1944*. El teniente Hiroo Onoda llega a una isla de Filipinas.",
    "Sus jefes le ordenan no rendirse *nunca*.",
    "Y le prometen: «Vamos a volver por *ti*».",
    "Llegan los *estadounidenses*. Onoda se esconde en la selva con tres soldados.",
    "En octubre cae del cielo un *papel*: «La guerra terminó».",
    "Ellos creen que es una *trampa*.",
    "Si la guerra terminó, ¿por qué todavía les *disparan*?",
    "Después cae una orden de *rendición*.",
    "La estudian, y deciden que es *falsa*.",
    "En *1949*, uno de los tres se escapa.",
    "En 1952 les tiran cartas y fotos de sus *familias*.",
    "Onoda cree que es un truco del *enemigo*.",
    "Y acá la historia se pone *oscura*.",
    "Su grupo ataca a los *campesinos* de la isla.",
    "Se les atribuyen unas *treinta* muertes.",
    "Mueren sus dos compañeros. En *1972*, Onoda queda solo.",
    "En Japón ya hay trenes bala. Él sigue con su *rifle*.",
    "En *1974* llega a la isla un mochilero japonés: Norio Suzuki.",
    "Tiene una lista: Onoda, un oso panda y el *Yeti*. En ese orden.",
    "Y lo *encuentra*.",
    "Pero Onoda no se rinde: solo obedece a su *comandante*.",
    "Suzuki vuelve a Japón con fotos como *prueba*.",
    "Encuentran al mayor *Taniguchi*: ahora vende libros.",
    "En marzo, Taniguchi viaja a la isla y le lee la *orden*.",
    "Onoda entrega su espada, su rifle y quinientas *balas*.",
    "El presidente de Filipinas lo *perdona*.",
    "¿Y Suzuki? Murió en 1986, en una avalancha del *Himalaya*.",
    "Estaba buscando al *Yeti*.",
    "Nunca lo encontró. Pero antes encontró al hombre que nadie pudo *encontrar*.",
]
VOICE, LANG = "gemini:Orus", "es"
MUSIC, CAPTIONS_STYLE = "tension", "historias"
STYLE = dict(cel=1, grain=1, boil=1, vignette=0.8)

INKC = "#2a2420"
UNI, UNI_D, SKIN_J = "#7d7347", "#5e5836", "#e0c09a"
MOON = "light(760, 330, 1450, '#dfe9ff', {spill: 0.72, spillK: 0.92, spillAt: [-220, 900], glow: 0.28})"
SNOWMOON = "light(800, 330, 1400, '#dfe9ff', {spill: 0.75, spillK: 0.92, spillAt: [-300, 1000], glow: 0.3})"
BULB = "light(540, 300, 1300, '#ffd27a', {cone: [90, 95], spill: 0.62, spillK: 0.88, flicker: 0.4, glow: 0.3})"
CITY = "light(540, 600, 1400, '#cfd8ff', {spill: 0.7, spillK: 0.9, glow: 0.2})"


def fire(x, y):
    return f"light({x}, {y - 60}, 1150, '#ffb347', {{flicker: 1, spill: 0.75, spillK: 0.95, spillAt: [0, -250], glow: 0.4}})"


def onoda(x, y, sc, expr="determined", rifle=True, cap=UNI, **kw):
    """Lt. Hiroo Onoda: khaki uniform, field cap with neck flaps (his trait), rifle on the shoulder"""
    it = [guy(x=x, y=y, sc=sc, expr=expr, body=UNI, legs=UNI_D, skin=SKIN_J, **kw), art(f"uniformTunic({x}, {y}, {sc}, '{UNI}')"),
          art(f"fieldCap({x}, {y}, {sc}, '{cap}')")]
    if rifle: it.append(art(f"slungRifle({x}, {y}, {sc})"))
    return it


def mate(x, y, sc, expr="worried", col="#6e6a44", **kw):
    """one of his three soldiers (no rifle, a slightly different khaki)"""
    return [guy(x=x, y=y, sc=sc, expr=expr, body=col, legs=UNI_D, skin="#dcbc96", **kw), art(f"fieldCap({x}, {y}, {sc}, '{col}')")]


def major(x, y, sc, expr="determined", **kw):
    """Major Taniguchi in 1944: officer uniform, peaked cap, moustache"""
    return [*officer(x, y, sc, expr, uniform=UNI, cap="#5e5836", skin=SKIN_J, **kw), art(f"moustache({x}, {y}, {sc})")]


def tani(x, y, sc, expr="flat", **kw):
    """Taniguchi in 1974: bookseller, grey hair, round glasses, suit"""
    return [guy(x=x, y=y, sc=sc, expr=expr, body="#3a3a44", legs="#2a2a33", skin=SKIN_J, **kw), art(f"suitTie({x}, {y}, {sc}, '#3a3a44')"),
            art(f"slickHair({x}, {y}, {sc}, '#cfcfd4')"), art(f"glassesRound({x}, {y}, {sc})"), art(f"moustache({x}, {y}, {sc}, '#bdbdc4')")]


def suzuki(x, y, sc, expr="laugh", **kw):
    """Norio Suzuki: young traveller, shaggy 70s hair, denim jacket, backpack straps"""
    return [guy(x=x, y=y, sc=sc, expr=expr, body="#3f6f8a", legs="#2b3a67", skin="#e6c49e", **kw), art(f"shaggyHair({x}, {y}, {sc})"),
            art(f"packStraps({x}, {y}, {sc})"), art(f"stubble({x}, {y}, {sc}, 0.8)")]


def jungle(*extra, dark=0.86, leaves=True, lt=MOON):
    return [*extra, *([art("jungleLeaves(t, 5, 7)")] if leaves else []), art(lt), art(f"darkness({dark})")]


def dossier(*extra, k=0.95):
    return [art(f"light(540, 760, 1350, '#ffd27a', {{k: {k}, glow: 0.25}})"), art("darkness(0.8)"), *extra]


def lit(lt, *extra, dark=0.8):
    return [*extra, art(lt), art(f"darkness({dark})")]


def capOnGround(x, y, sc, ang):
    """an empty field cap lying on the ground, centred at (x, y)"""
    return art(f"capProp({x}, {y}, {sc}, {ang}, '#9a8f5a')")


SHOTS = [
    # 0 hook: Onoda in the moonlit jungle, rifle on the shoulder, the question from frame 1
    shot(0, *jungle(*onoda(540, 1560, 1.9, "determined", lookAt=(300, 1100))), label("¿29 AÑOS DE MÁS?", None, 540, 300, size=64),
         bg="jungle", move="push", focus=(540, 1100)),
    # 1 everybody knows it (newspaper)
    shot("Eso", *dossier(art("newsClip(540, 860, 1.15*k, -3, '¡29 AÑOS!', 'ONODA · EN LA SELVA')", reveal=(540, 860))),
         bg="dossier", tr="cut", move="push"),
    # 2 no army found him (soldiers searching the jungle in the fog)
    shot("Pero", art("soldierRow(t, 1640, 12, 0.6)"), art("fogBand(1350, 22, {})"), *jungle(dark=0.84, leaves=False),
         label("NINGÚN EJÉRCITO", "ejército", 540, 300, size=60), bg="jungle", tr="cut", move=("pan", 140)),
    # 3 a young guy looking for the Yeti (snow, a shaggy silhouette with glinting eyes)
    shot("chico", *lit(SNOWMOON, *suzuki(360, 1640, 1.5, "laugh", lookAt=(800, 1100)), art("yeti(800, 1500, 0.9, t, {sil: 1})", at="Yeti", sfx="thud"), dark=0.8),
         label("¿EL YETI?", "Yeti", 540, 300, size=64), bg="snowSlope", tr="cut", move="push", focus=(560, 1150)),
    # 4 December 1944: Japan -> Lubang (map)
    shot("Diciembre", *dossier(art("phMap(t, {arrow: [T.cut[Diciembre] + 0.3, T.cut[Diciembre] + 2.0], ping: T.cut[Diciembre] + 2.1})"), k=1),
         label("DICIEMBRE · 1944", None, 540, 280, size=60), bg="dossier", tr="wipe", move="push", focus=(500, 1000)),
    # 5 Lieutenant Hiroo Onoda
    shot("teniente", *jungle(*onoda(540, 1620, 2.1, "determined", lookAt=(540, 900))), label("TENIENTE HIROO ONODA", "Hiroo", 540, 290, size=54),
         bg="jungle", tr="cut", move="push", focus=(540, 1050)),
    # 6 his superiors order him never to surrender
    shot("Sus", *lit(BULB, *major(320, 1640, 1.5, "determined", pose="pointR", flip=True, lookAt=(760, 1100)), *onoda(780, 1640, 1.5, "determined", lookAt=(320, 1100)), dark=0.84),
         label("«NUNCA TE RINDAS»", "nunca", 540, 290, size=60), bg="bunker", tr="cut", move="push", focus=(540, 1200)),
    # 7 ...and promise: we'll come back for you
    shot("Y", *lit(BULB, *major(540, 1700, 2.0, "smug", lookAt=(540, 900)), dark=0.84),
         label("«VAMOS A VOLVER POR TI»", "volver", 540, 290, size=54), bg="bunker", tr="cut", move="push", focus=(540, 1100)),
    # 8 the Americans arrive (soldiers in the fog, a plane overhead)
    shot("Llegan", art("propPlane(1200 - 420 * (t - T.cut[Llegan]), 520, 0.8, t, {col: '#6a7a8a'})"), art("soldierRow(t, 1660, 14, 0.62, 9)"), art("fogBand(1380, 26, {})"),
         *jungle(dark=0.82, leaves=False), label("FEBRERO · 1945", None, 540, 280, size=60), bg="jungle", tr="wipe", move=("pan", -120)),
    # 9 Onoda hides in the jungle with three soldiers (they walk into the dark)
    shot("Onoda", *jungle(*onoda(760, 1640, 1.3, "determined", ch=[("selva", dict(x=420, pose="walk"))]),
                          *mate(900, 1600, 1.1, "worried", ch=[("selva", dict(x=600, pose="walk"))]),
                          *mate(1000, 1680, 1.2, "worried", col="#66623e", ch=[("selva", dict(x=700, pose="walk"))]),
                          *mate(1120, 1620, 1.05, "worried", col="#74704a", ch=[("selva", dict(x=840, pose="walk"))])),
         label("ONODA + 3 SOLDADOS", "tres", 540, 290, size=56), bg="jungle", tr="cut", move=("pan", -100)),
    # 10 October: paper falls from the sky
    shot("octubre", *jungle(*onoda(540, 1600, 1.5, "surprised", lookAt=(540, 300)), art("leafletRain(t, T.cut[octubre] + 0.3, 20)")),
         label("OCTUBRE · 1945", None, 540, 280, size=60), bg="jungle", tr="wipe", move="push", focus=(540, 1000)),
    # 11 the leaflet: the war is over
    shot("papel", *dossier(art("leaflet(540, 880, 1.35*k, -4, {head: 'AVISO', lines: ['LA GUERRA', 'TERMINÓ', '', '15 DE AGOSTO'], size: 46})", reveal=(540, 880))),
         bg="dossier", tr="cut", move="push"),
    # 12 they think it's a trap
    shot("Ellos", *jungle(*mate(300, 1640, 1.4, "worried", lookAt=(560, 1300)), *onoda(560, 1640, 1.5, "smug", lookAt=(560, 1500)),
                          *mate(820, 1640, 1.4, "worried", col="#66623e", lookAt=(560, 1300)), art("leaflet(560, 1420, 0.3, -10)")),
         stamp("TRAMPA", "trampa", x=540, y=760, col="#2a2420", ang=-8), bg="jungle", tr="cut", move="push", focus=(560, 1200)),
    # 13 if the war is over, why are they still shot at? (off-screen shots: flashes in the leaves)
    shot("Si", *jungle(*onoda(600, 1640, 1.7, "determined", lookAt=(150, 1000), ch=[("disparan", dict(pose="scared"))]),
                       art("muzzleFlash(150, 1000, 1, t, [A, A + 0.5])", at="disparan-0.35", sfx="gunshot(2, 0.5)"),
                       art("light(150, 1000, 900, '#ffd27a', {k: flashK(t, [A, A + 0.5], 0.25), glow: 0.5})", at="disparan-0.35", sfx=None)),
         shake("disparan", amp=10), bg="jungle", tr="cut", move="push", focus=(500, 1150)),
    # 14 then a surrender order falls (general's order)
    shot("Después", *dossier(art("leaflet(540, 880, 1.35*k, 3, {head: 'ORDEN', lines: ['DEPONGAN', 'LAS ARMAS', '', 'GRAL. YAMASHITA'], size: 40})", reveal=(540, 880))),
         label("ORDEN DE RENDICIÓN", "rendición", 540, 1600, size=54, col=INKC), bg="dossier", tr="cut", move="push"),
    # 15 they study it and decide it's fake
    shot("estudian", *dossier(art("leaflet(540, 880, 1.35, 3, {head: 'ORDEN', lines: ['DEPONGAN', 'LAS ARMAS', '', 'GRAL. YAMASHITA'], size: 40})"),
                              art("magnifier(520 + 90 * Math.sin(t * 1.4), 820 + 70 * Math.sin(t * 1.0), 1.1, -25)")),
         stamp("FALSA", "falsa", x=560, y=700, col="#2a2420", ang=-10), bg="dossier", tr="cut", move="push"),
    # 16 1949: one of the three walks away
    shot("1949", *jungle(*onoda(300, 1640, 1.45, "surprised", lookAt=(800, 1300)), *mate(520, 1640, 1.4, "worried", lookAt=(800, 1300)),
                         *mate(700, 1640, 1.4, "flat", col="#74704a", flip=True, ch=[("escapa", dict(x=1150, pose="walk"))])),
         label("1949", None, 540, 280, size=72), bg="jungle", tr="wipe", move=("pan", 80)),
    # 17 1952: letters and family photos
    shot("1952", *dossier(art("handLetter(380, 820, 0.85*k, -6, {n: 6})", reveal=(380, 820)),
                          art("familyPhoto(640, 1100, 0.95*k, 4, {cap: 'FAMILIA ONODA'})", at="fotos", reveal=(640, 1100))),
         label("1952", None, 540, 280, size=72), bg="dossier", tr="wipe", move="push"),
    # 18 Onoda thinks it's an enemy trick (by the fire)
    shot("Onoda", *lit(fire(560, 1600), art("campfire(560, 1640, 1.0, t, {lit: 1})"), *onoda(560, 1560, 1.9, "smug", lookAt=(560, 1500), rifle=False), dark=0.86),
         label("«UN TRUCO»", "truco", 540, 290, size=64), bg="jungle", tr="cut", move="push", focus=(560, 1150)),
    # 19 RE-HOOK: and here the story turns dark (eyes in the dark)
    shot("acá", art("fogBand(1250, 18, {})"), art("eyesInDark(330, 1150, 1.1)"), art("eyesInDark(760, 1250, 1.0, {seed: 7})"), *jungle(dark=0.9),
         shake("oscura", amp=8), bg="jungle", tr="cut", move="pull"),
    # 20 his group attacks the island's farmers (a lit hut; shadows approach; the light goes out — nothing shown)
    shot("Su", art("nipaHut(600, 1540, 1.1, {lit: 1})", out="isla+0.25", sfx=None), art("nipaHut(600, 1540, 1.1, {lit: 0})", at="isla+0.25", sfx=None),
         art("light(600, 1130, 700, '#ffd27a', {glow: 0.3})", at="Su", out="isla+0.25", sfx=None),
         *jungle(*onoda(-60, 1720, 1.4, "flat", flip=True, ch=[("campesinos", dict(x=160, pose="walk"))]), dark=0.86, leaves=False),
         label("LOS CAMPESINOS", "campesinos", 540, 290, size=58), bg="jungle", tr="cut", move="push", focus=(560, 1150)),
    # 21 about thirty deaths are blamed on them
    shot("Se", art("peopleGrid(t, T.cut[Se] + 0.6, 30, {cols: 6, t1: T.cut[Se] + 2.4, x0: 290, y0: 700, dx: 100, dy: 130})"),
         label("UNAS 30 MUERTES", "treinta", 540, 300, size=64), bg="#1e2636", tr="cut", move="push"),
    # 22 his two comrades die (two empty caps by the fire)
    shot("Mueren", *lit(fire(540, 1560), art("campfire(540, 1590, 0.9, t, {lit: 1})"), capOnGround(340, 1560, 1.35, -14), capOnGround(740, 1570, 1.35, 12), dark=0.7),
         label("1954", "Mueren", 300, 290, size=60), label("1972", "compañeros", 780, 290, size=60), bg="jungle", tr="cut", move="push", focus=(540, 1350)),
    # 23 1972: Onoda alone, in the rain
    shot("1972", *jungle(*onoda(540, 1640, 1.9, "flat", lookAt=(540, 1700))), art("rainStreaks(1)"),
         label("SOLO", "solo", 540, 290, size=72), bg="jungle", tr="cut", move="push", focus=(540, 1100)),
    # 24 Japan already has bullet trains
    shot("Japón", art("bulletTrain(1250 - 650 * (t - T.cut[Japón]), 1420, 1.0, t, {lit: 1})", sfx="whoosh"), *lit(CITY, dark=0.66),
         label("JAPÓN · 1972", None, 540, 280, size=60), bg="street", tr="wipe", move="push"),
    # 25 he is still holding his rifle
    shot("Él", *jungle(*onoda(540, 1660, 2.1, "determined", lookAt=(540, 900))), art("rainStreaks(1)"),
         label("SIGUE EN GUERRA", "rifle", 540, 290, size=60), bg="jungle", tr="cut", move="push", focus=(540, 1050)),
    # 26 1974: a Japanese backpacker arrives on the island
    shot("1974", *jungle(*suzuki(-80, 1660, 1.5, "curious", flip=True, ch=[("1974", dict(x=520, pose="walk"))])),
         label("1974", None, 540, 280, size=72), bg="jungle", tr="wipe", move=("pan", 120)),
    # 27 Norio Suzuki
    shot("Norio", *jungle(*suzuki(540, 1640, 2.0, "laugh", lookAt=(540, 900))), label("NORIO SUZUKI", "Norio", 540, 290, size=62),
         bg="jungle", tr="cut", move="push", focus=(540, 1050)),
    # 28 his list: Onoda, a panda, the Yeti
    shot("Tiene", *dossier(art("notepad(540, 880, 1.15*k, -3, ['1. ONODA', '2. UN PANDA', '3. EL YETI'], {size: 52})", reveal=(540, 880))),
         label("SU LISTA", None, 540, 1600, size=60, col=INKC), bg="dossier", tr="cut", move="push"),
    # 28b a panda... and the Yeti, in that order
    shot("panda", *lit(SNOWMOON, art("panda(300, 1640, 0.85, t)", reveal=(300, 1400)), art("yeti(780, 1600, 0.85, t, {sil: 1})", at="Yeti", sfx="thud"), dark=0.78),
         label("EN ESE ORDEN", "orden", 540, 290, size=60), bg="snowForest", tr="cut", move="push", focus=(540, 1250)),
    # 29 and he finds him (Onoda steps out of the dark to Suzuki's campfire)
    shot("encuentra", *lit(fire(720, 1600), art("campfire(720, 1660, 0.9, t, {lit: 1})"), *suzuki(900, 1640, 1.35, "surprised", lookAt=(300, 1200)),
                           *onoda(-120, 1640, 1.4, "determined", flip=True, lookAt=(900, 1200), ch=[("encuentra", dict(x=330, pose="walk"))]), dark=0.86),
         shake("encuentra+0.6", amp=8), bg="jungle", tr="cut", move="push", focus=(560, 1250)),
    # 30 but he won't surrender: only his commander's order
    shot("Pero", *lit(fire(720, 1600), art("campfire(720, 1660, 0.9, t, {lit: 1})"), *suzuki(900, 1640, 1.35, "worried", lookAt=(330, 1200)),
                      *onoda(330, 1640, 1.55, "determined", flip=True, lookAt=(900, 1100)), dark=0.86),
         label("SOLO CON UNA ORDEN", "comandante", 540, 290, size=56), bg="jungle", tr="cut", move="push", focus=(560, 1200)),
    # 31 Suzuki goes back to Japan with photos as proof
    shot("Suzuki", *dossier(art("oldPhoto(560, 900, 1.25*k, 4, {cap: 'LUBANG · 1974'})", reveal=(560, 900)), art("spyCamera(330, 1360, 0.8, -12)")),
         label("LA PRUEBA", "prueba", 540, 1600, size=60, col=INKC), bg="dossier", tr="cut", move="push"),
    # 32 they find Major Taniguchi: now he sells books
    shot("Encuentran", *lit(BULB, *tani(540, 1660, 1.8, "flat", lookAt=(540, 1000)), art("archiveBox(230, 1500, 0.9, -3, 'LIBROS')"), art("archiveBox(860, 1500, 0.9, 3, 'LIBROS')"), dark=0.8),
         label("MAYOR TANIGUCHI", "Taniguchi", 540, 290, size=60), label("AHORA VENDE LIBROS", "libros", 540, 1560, size=54),
         bg="archive", tr="wipe", move="push", focus=(540, 1100)),
    # 33 March 1974: he travels to the island
    shot("marzo", *dossier(art("phMap(t, {arrow: [T.cut[marzo] + 0.1, T.cut[marzo] + 1.0], ping: T.cut[marzo] + 1.05})"), k=1),
         label("MARZO · 1974", None, 540, 280, size=60), bg="dossier", tr="wipe", move="push", focus=(500, 1000)),
    # 34 TWIST: he reads him the order (silence beat, the red paper)
    shot("isla", *jungle(*tani(330, 1640, 1.5, "flat", flip=True, lookAt=(780, 1150)), *onoda(780, 1640, 1.55, "surprised", lookAt=(420, 1300), ch=[("Onoda", dict(expr="flat", lookAt=(540, 1700)))]),
                        art("redClue(leaflet(455, 1390, 0.32, -6, {red: 1, head: 'ORDEN', hs: 60}))"), dark=0.86, leaves=False),
         hush("orden"), shake("orden", amp=10), label("«LA GUERRA TERMINÓ»", "orden+0.3", 540, 290, size=56), bg="jungle", tr="zoom", move="pull", focus=(560, 1250)),
    # 35 he hands over his sword, his rifle and 500 rounds
    shot("espada", *dossier(art("katana(400, 820, 1.1*k, -8)", reveal=(540, 800)), art("rifle(560, 1080, 1.25, 4)", at="rifle", reveal=(560, 1080)),
                           art("bulletRow(260, 1320, 0.9, 7, 90, prog(t, A, A + 0.8))", at="quinientas", sfx="clack")),
         label("500 BALAS", "quinientas", 540, 1600, size=62, col=INKC), bg="dossier", tr="cut", move="push"),
    # 36 the president of the Philippines pardons him
    shot("presidente", *dossier(art("newsClip(540, 860, 1.15*k, 3, 'LIBRE', 'FILIPINAS LO PERDONA')", reveal=(540, 860))),
         bg="dossier", tr="cut", move="push"),
    # 37 and Suzuki? He died in 1986 in an avalanche in the Himalaya
    shot("Suzuki", *lit(SNOWMOON, *suzuki(540, 1660, 1.3, "curious", lookAt=(700, 600)), art("snowFall(1)"),
                        dark=0.72),
         label("HIMALAYA · 1986", None, 540, 280, size=60), bg="snowSlope", tr="wipe", move="push", focus=(540, 1150)),
    # 37b ...an avalanche (a white wall of snow swallows the frame)
    shot("avalancha", *lit(SNOWMOON, *suzuki(540, 1660, 1.5, "surprised", lookAt=(540, 500)), art("snowFall(2.2)"),
                           art("`<rect x='-600' y='-600' width='2280' height='3200' fill='#eef3ff' opacity='${(0.95 * prog(t, A + 0.3, A + 1.1)).toFixed(3)}'/>`", at="avalancha", sfx="wind(1.6)"), dark=0.68),
         label("AVALANCHA", "avalancha", 540, 280, size=62), shake("avalancha+0.4", amp=12), bg="snowSlope", tr="cut", move="push", focus=(540, 1100)),
    # 38 he was looking for the Yeti
    shot("Estaba", *lit(SNOWMOON, art("yeti(560, 1560, 1.1, t, {sil: 1})"), art("snowFall(1.2)"), dark=0.8),
         label("¿EL YETI?", "Yeti", 540, 290, size=64), bg="snowSlope", tr="cut", move="push", focus=(560, 1100)),
    # 39 he never found it (footprints into the snow)
    shot("Nunca", *lit(SNOWMOON, art("footprints(540, 1800, 620, 1260, prog(t, T.cut[Nunca], T.cut[Nunca] + 1.2), {s0: 1.6})"), art("snowFall(0.8)"), dark=0.7),
         bg="snowSlope", tr="cut", move="push", focus=(560, 1300)),
    # 40 loop: ...but first he found the man nobody could find (back to the hook)
    shot("antes", *jungle(*onoda(540, 1560, 1.9, "determined", lookAt=(300, 1100))), bg="jungle", tr="cut", move="push", focus=(540, 1100)),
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
