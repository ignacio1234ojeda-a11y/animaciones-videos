# Historias Club #1 — Garbo (Juan/Joan Pujol García), el español que engañó a Hitler.
# Facts checked 2026-11-29 (MI5, Wikipedia, English Heritage, History.com): 27 fictional sub-agents paid by Germany,
# pension to a fictional widow, Iron Cross (July 1944) + MBE, death faked (malaria, Angola, 1949), found in Venezuela 1984.
# Render: cd engine && python3 make.py ../historias-club/specs/garbo.py --video garbo
SCRIPT = [
    "Este hombre engañó a *Hitler*… y Hitler le dio una medalla.",
    "Esta historia es real, y el final te va a volar la cabeza.",
    "España, 1941. Joan Pujol García odia a los *nazis*.",
    "Quiere espiar para los británicos, así que se ofrece.",
    "Le dicen que no. Insiste. Y otra vez: *no*.",
    "Entonces tiene una idea loca.",
    "Se ofrece a los *alemanes*… para traicionarlos desde adentro.",
    "Y lo aceptan. Su misión: espiar en Londres.",
    "Pero Joan nunca pisa *Londres*.",
    "Se queda en Lisboa, con una guía turística, mapas y revistas viejas.",
    "Y con eso inventa informes que suenan *reales*.",
    "Pero eso no era lo peor.",
    "Inventa una red de *veintisiete* espías.",
    "Ninguno existe. Y los alemanes les pagan el sueldo a todos.",
    "Cuando uno de esos espías falsos *muere*…",
    "Alemania le paga una pensión a su viuda.",
    "Una viuda que tampoco *existe*.",
    "Los británicos descubren el truco… y lo contratan.",
    "Lo bautizan *Garbo*, como la actriz: nadie actúa mejor que él.",
    "Y entonces llega el *Día* D.",
    "Junio de 1944. Garbo jura que Normandía es una trampa.",
    "Que el ataque de verdad va a ser en *Calais*.",
    "Y los alemanes le creen.",
    "Miles de soldados esperan en Calais… un ataque que nunca llega.",
    "Y acá viene lo increíble.",
    "Alemania le da la *Cruz* de Hierro.",
    "Y el rey de Inglaterra, otra *medalla*.",
    "Condecorado por los dos bandos de la misma guerra.",
    "Después, finge su propia muerte en *África*… y desaparece.",
    "Treinta y cinco años más tarde, lo encuentran vivo en *Venezuela*.",
    "Porque el hombre que engañó a Hitler… también engañó a la *muerte*.",
    "Seguí a Historias Club.",
]
VOICE, LANG = "gemini:Orus", "es"
MUSIC, CAPTIONS_STYLE = "noir", "historias"
STYLE = dict(cel=1, grain=1, boil=1, vignette=0.8)

COAT, CREAM, RED = "#7a6448", "#f2efe6", "#d7263d"
BRIT, BRIT_CAP = "#8a7a55", "#6e6244"          # British officer (khaki)
GER, GER_CAP = "#5d6352", "#4a5044"            # German officer (grey-green, no insignia)
LAMP = (790, 1175)
OFFICE_LIGHT = "light(790, 1175, 1100, '#ffb347', {cone: [95, 120], flicker: 1, spill: 0.7, spillK: 0.95, spillAt: [-220, -300], glow: 0.38, cut: 1415})"
RED_MEDAL = "{col: '#d7263d', ribbon: ['#2a2420', '#8a7a55']}"
BLUE_MEDAL = "{col: '#c9ccd4', ribbon: ['#3e5a7a', '#c9a24a']}"


def pujol(x=450, y=1437, sc=1.9, expr="smug", light=LAMP, cast=1.55, **kw):
    kw.setdefault("flip", True)
    return spy(x, y, sc, expr, coat=COAT, moustache=True, rim=("#ffd27a", *light), cast=(*light, cast) if cast else None, **kw)


def office(*extra, desk_prop="telegram", lamp=1.0, cut=0):
    """Pujol's room at night, one desk lamp (the approved style frame)"""
    props = {"telegram": "telegram(610, 1345, 0.8, -8, {col: '#e9dcc0'})",
             "medal": f"redClue(medal(610, 1290, 0.62, {RED_MEDAL}))",
             "typewriter": f"typewriter(600, 1385, 0.75, t, 1.5 + 2.2 * prog(t, T.cut{cut}, T.cut{cut} + 3))"}
    return [*extra, art("desk1940(1400, {depth: 130})"), art("folderStack(190, 1335, 0.9)"), art(props[desk_prop]),
            art("ashtray(860, 1362, 0.8, t)"), art("deskLamp(790, 1335, 1.1)"),
            art(OFFICE_LIGHT.replace("flicker: 1", f"flicker: 1, k: {lamp}")), art("darkness(0.88)"), art("dustMotes(740, 1060, 200)")]


def bunker_light(t0_sway="T.cut0"):
    return art(f"light(540, 300, 1400, '#ffd27a', {{flicker: 1, spill: 0.7, sway: {{amp: 40, t0: {t0_sway} + 0.4}}}})")


def dossier(*extra, k=0.95):
    return [art(f"light(540, 760, 1350, '#ffd27a', {{k: {k}, glow: 0.25}})"), art("darkness(0.8)"), *extra]


SHOTS = [
    # 0 hook: Pujol in the lamp light, the red medal on the desk, the question from frame 1
    shot(0, *office(*pujol(lookAt=(600, 1300), ch=[("Hitler#2", dict(lookAt=(540, 760), expr="smug"))]), desk_prop="medal"),
         label("¿ENGAÑÓ A HITLER?", None, 540, 300, size=64), bg="office1940", move="push"),
    # 1 the medal, close (evidence insert)
    shot("medalla", *dossier(art(f"redClue(medal(540, 980, 1.6*k, {RED_MEDAL}))", at="medalla", reveal=(540, 980))),
         bg="dossier", tr="cut", move="push", focus=(540, 980)),
    # 2 host intro
    shot("Esta", *host(540, 1650, 1.6, "surprised", pose="point", lookAt=(540, 900), ch=[("final", dict(expr="smug", pose="rest"))]),
         art("light(700, 520, 900, '#9fc3ff', {cone: [115, 70], k: 0.8, spill: 0.4})"), bg="nightRoom", tr="whip"),
    # 3 Spain 1941, Pujol walks under the street lamp
    shot("España", *pujol(300, 1640, 1.6, "curious", light=(790, 532), cast=1.1, flip=True,
                          ch=[("Pujol", dict(x=560, pose="walk")), ("nazis", dict(expr="determined", lookAt=(540, 900)))]),
         art("light(790, 532, 1300, '#ffd27a', {cone: [90, 80], spill: 0.62, spillK: 0.85, flicker: 0.6})"), art("rainStreaks(1.0)"),
         label("ESPAÑA · 1941", None, 330, 250, size=52), bg="street", tr="wipe", move=("pan", 140)),
    # 4 offers himself to the British (two-shot at the embassy desk)
    shot("Quiere", *officer(690, 1437, 1.7, "flat", uniform=BRIT, cap=BRIT_CAP, lookAt=(250, 1000)),
         art("desk1940(1400, {depth: 130})"), art("deskLamp(470, 1335, 1.1)"),
         *pujol(230, 1770, 2.0, "curious", light=(470, 1175), cast=None, flip=True, lookAt=(690, 900)),
         art("light(470, 1175, 1150, '#ffb347', {cone: [90, 120], spill: 0.75, spillK: 0.95, spillAt: [0, -300], cut: 1415})"), art("darkness(0.86)"),
         label("EMBAJADA BRITÁNICA", None, 380, 250, size=48), bg="office1940", tr="cut"),
    # 5 "no... no" (close on the officer, cream stamps)
    shot("dicen", *officer(690, 1437, 1.7, "flat", uniform=BRIT, cap=BRIT_CAP, lookAt=(250, 1000), ch=[("no#2", dict(expr="confused"))]),
         art("desk1940(1400, {depth: 130})"), art("deskLamp(470, 1335, 1.1)"),
         *pujol(230, 1770, 2.0, "worried", light=(470, 1175), cast=None, flip=True, lookAt=(690, 900), ch=[("Insiste", dict(expr="determined"))]),
         art("light(470, 1175, 1150, '#ffb347', {cone: [90, 120], spill: 0.75, spillK: 0.95, spillAt: [0, -300], cut: 1415})"), art("darkness(0.86)"),
         stamp("NO", "no", x=760, y=560, col=CREAM), stamp("¡NO!", "no#2", x=470, y=760, col=CREAM, ang=6), shake("no#2", amp=8),
         bg="office1940", tr="cut", cam=(1.15, 1.22), focus=(620, 900)),
    # 6 the crazy idea
    shot("Entonces", *office(*pujol(expr="smug", lookAt=(940, 640))), bg="office1940", tr="match", focus=(450, 900), move="push"),
    # 7 offers himself to the Germans (bunker two-shot)
    shot("alemanes", *officer(740, 1560, 1.7, "flat", uniform=GER, cap=GER_CAP, flip=False, lookAt=(320, 1000)),
         *pujol(320, 1600, 1.7, "curious", light=(540, 300), cast=1.2, flip=True, lookAt=(740, 900)),
         bunker_light("T.cut7"), bg="bunker", tr="cut", move="push"),
    # 8 "...to betray them from inside": close on Pujol's smirk
    shot("traicionarlos", *officer(740, 1560, 1.7, "flat", uniform=GER, cap=GER_CAP, flip=False, lookAt=(320, 1000)),
         *pujol(320, 1600, 1.7, "smug", light=(540, 300), cast=1.2, flip=True, lookAt=(60, 900)),
         bunker_light("T.cut7"), art("darkness(0.9)"), bg="bunker", tr="cut", cam=(1.4, 1.5), focus=(320, 1000)),
    # 9 accepted, mission London
    shot("aceptan", *officer(740, 1560, 1.7, "smug", uniform=GER, cap=GER_CAP, flip=False, lookAt=(320, 1000)),
         *pujol(320, 1600, 1.7, "smug", light=(540, 300), cast=1.2, flip=True, lookAt=(740, 900)),
         bunker_light("T.cut7"), stamp("SÍ", "aceptan+0.1", x=540, y=560, col=CREAM),
         label("MISIÓN: LONDRES", "misión", 540, 330, size=56), bg="bunker", tr="cut"),
    # 10 map: he never goes to London, he goes to Lisbon
    shot("Pero", *dossier(art("mapInsert(t, {arrows: [['MADRID', 'LISBOA', T.cut10 + 0.2, T.cut10 + 1.0]], cross: ['LONDRES', T.cut10 + 1.3]})")),
         bg="dossier", tr="wipe"),
    # 11 the tourist guide, maps and old magazines
    shot("Lisboa", *dossier(art("book(540, 760, 0.95*k, '#3e5a7a', 'globe')", at="guía"), art("framedMap(300, 1180, 0.9*k)", at="mapas"),
                            art("newsClip(760, 1230, 0.62*k, 6, 'REVISTA', '1941')", at="revistas")),
         label("LISBOA · 1941", None, 330, 250, size=52), bg="dossier", tr="cut", move="push"),
    # 12 he invents reports that sound real (typewriter)
    shot("inventa", *office(*pujol(expr="smug", lookAt=(600, 1300)), desk_prop="typewriter", cut=12), bg="office1940", tr="cut", move="push"),
    # 13 re-hook: host reacts, small, bottom-left, lit by his phone
    shot("Pero", *office(*pujol(expr="smug", lookAt=(600, 1300)), desk_prop="typewriter", lamp=0.7, cut=12),
         *host(200, 1720, 0.95, "surprised", lookAt=(450, 900)), bg="office1940", tr="cut"),
    # 14 27 fake spies
    shot("Inventa", art("light(540, 880, 1150, '#ffd27a', {k: 0.95})"), art("darkness(0.85)"), art("spyGrid(t, T.cut14 + 0.1, 27, 0)"),
         count("veintisiete", 27, "espías", x=540, y=470, size=150, col=CREAM), bg="#3a4a66", tr="zoom", focus=(540, 900)),
    # 15 none exists, and Germany pays them all
    shot("Ninguno", art("light(540, 880, 1150, '#ffd27a', {k: 0.95})"), art("darkness(0.85)"),
         art("spyGrid(t, T.cut15 - 5, 27, 0.55 * clamp((t - T.cut15) / 0.6))"), art("coinRain(t, A, 540, 1460, 760, 40)", at="pagan"),
         label("NO EXISTEN", None, 540, 300, size=60), bg="#3a4a66", tr="cut"),
    # 16 one of the fake spies "dies"
    shot("Cuando", art("tombstone(540, 1480, 1.25, 'RIP', -3)"), shake("muere", amp=6),
         art("light(760, 330, 1350, '#9fc3ff', {k: 0.9})"), art("fogBand(1400, 25)"), bg="forest", tr="wipe", move="push"),
    # 17 Germany pays a pension to his widow
    shot("Alemania", *officer(540, 1560, 1.8, "flat", uniform=GER, cap=GER_CAP, lookAt=(540, 1350)),
         art("telegram(540, 1420, 0.9*k, 4, {col: '#e9dcc0', head: 'PENSIÓN'})", at="pensión"),
         bunker_light("T.cut17"), label("PENSIÓN PARA LA VIUDA", "pensión", 540, 300, size=46), bg="bunker", tr="cut"),
    # 18 a widow that doesn't exist either
    shot("viuda#2", *dossier(art("photoFrame(540, 930, 1.5, 4, 0)"), art("photoFrame(540, 930, 1.5, 4, k)", at="tampoco")), stamp("FALSA", "existe", x=560, y=1330, col="#2a2420", ang=-10),
         bg="dossier", tr="cut", move="push", focus=(540, 930)),
    # 19 the British find out, and hire him (London 1942)
    shot("británicos", *officer(690, 1437, 1.7, "surprised", uniform=BRIT, cap=BRIT_CAP, lookAt=(250, 1000), ch=[("contratan", dict(expr="smug"))]),
         art("desk1940(1400, {depth: 130})"), art("deskLamp(470, 1335, 1.1)"),
         *pujol(230, 1770, 2.0, "smug", light=(470, 1175), cast=None, flip=True, lookAt=(690, 900)),
         art("light(470, 1175, 1150, '#ffb347', {cone: [90, 120], spill: 0.75, spillK: 0.95, spillAt: [0, -300], cut: 1415})"), art("darkness(0.86)"),
         label("LONDRES · 1942", None, 330, 250, size=52), bg="office1940", tr="wipe"),
    # 20 codename Garbo: the best actor (spotlight)
    shot("bautizan", *pujol(540, 1430, 1.8, "smug", light=(540, 330), cast=None, pose="hips", lookAt=(540, 900),
                            ch=[("actriz", dict(lookAt=(900, 700))), ("nadie", dict(lookAt=(540, 900)))]),
         art("light(540, 330, 1300, '#ffb347', {cone: [90, 60], spill: 0.5, spillK: 0.7})"), art("dustMotes(540, 700, 220)"),
         label("AGENTE GARBO", "Garbo", 540, 300, size=64), bg="bar", tr="zoom", focus=(540, 900), move="push"),
    # 21 D-Day
    shot("entonces", *dossier(art("mapInsert(t, {arrows: [['LONDRES', 'NORMANDÍA', T.cut21 + 0.5, T.cut21 + 1.6]]})")),
         label("DÍA D · 6 JUNIO 1944", "Día", 540, 300, size=50), shake("Día+0.4", amp=8), bg="dossier", tr="zoom", focus=(540, 900)),
    # 22 June 1944: Garbo swears Normandy is a trap (radio at night)
    shot("Junio", *office(*pujol(expr="determined", lookAt=(600, 1300), ch=[("Normandía", dict(expr="smug", lookAt=(940, 640)))]), desk_prop="telegram"), art("radioWaves(600, 1290, t, 1, '#f2efe6')"),
         label("JUNIO 1944", None, 330, 250, size=52), bg="office1940", tr="cut", move="push"),
    # 23 the real attack will be at Calais
    shot("ataque", *dossier(art("mapInsert(t, {trap: ['NORMANDÍA', T.cut23 + 0.1]})"), art("mapArrow(t, 'LONDRES', 'CALAIS', A, A + 0.8)", at="Calais")),
         bg="dossier", tr="cut", move="push"),
    # 24 and the Germans believe him
    shot("creen", *officer(540, 1560, 1.8, "smug", uniform=GER, cap=GER_CAP, lookAt=(540, 1350)),
         art("telegram(540, 1420, 0.9, -4, {col: '#e9dcc0'})"), bunker_light("T.cut24"), bg="bunker", tr="cut", move="push"),
    # 25 thousands of soldiers wait at Calais for an attack that never comes
    shot("Miles", art("soldierRow(t, 1500, 14, 0.78, 4)"), art("light(760, 330, 1350, '#9fc3ff', {k: 0.9})"),
         art("light(540, 1250, 800, '#9fc3ff', {k: 0.75, glow: 0.15})"), art("fogBand(1380, 30)"),
         art("wallClock(860, 520, 90, -(t - T.cut25) * 400, 0, 1)"), label("CALAIS", None, 300, 250, size=56),
         bg="forest", tr="wipe", move=("pan", 160)),
    # 26 host: "and here comes the incredible part" (the music cuts right after)
    shot("acá", *host(540, 1650, 1.5, "worried", lookAt=(540, 900), ch=[("increíble", dict(expr="surprised"))]),
         art("light(700, 520, 800, '#9fc3ff', {cone: [115, 70], k: 0.7, spill: 0.35})"), bg="nightRoom", tr="cut"),
    # 27 TWIST: Germany gives him the Iron Cross (silence beat, zoom, red medal)
    shot("Alemania", hush("Alemania"), *dossier(art(f"redClue(medal(540, 950, 1.5*k, {RED_MEDAL}))", at="Alemania", reveal=(540, 950))),
         label("ALEMANIA", "Alemania", 540, 300, size=60), shake("Cruz", amp=10), bg="dossier", tr="zoom", focus=(540, 950), move="push"),
    # 28 ...and the King of England another one
    shot("rey", *dossier(art(f"redClue(medal(320, 980, 1.1, {RED_MEDAL}))"), art(f"medal(760, 980, 1.1*k, {BLUE_MEDAL})", at="otra", reveal=(760, 980))),
         label("ALEMANIA", None, 320, 1330, size=40), label("REINO UNIDO", "otra", 760, 1330, size=40), bg="dossier", tr="cut"),
    # 29 decorated by both sides (pull-out, both medals on his coat)
    shot("Condecorado", *pujol(540, 1600, 2.0, "smug", light=(540, 330), cast=None, flip=False, lookAt=(540, 900)),
         art(f"redClue(medal(478, 1330, 0.4, {RED_MEDAL}))"), art(f"medal(602, 1330, 0.4, {BLUE_MEDAL})"),
         art("light(540, 330, 1350, '#ffb347', {cone: [90, 70], spill: 0.6, spillK: 0.8})"), art("dustMotes(540, 760, 220)"),
         label("LOS DOS BANDOS", None, 540, 300, size=60), bg="bar", tr="cut", move="pull"),
    # 30 faked his death in Africa and disappeared (the light dies)
    shot("Después", *dossier(art("newsClip(540, 950, 1.3*k, -4, 'MUERTO', 'ÁFRICA · 1949')", at="muerte"), k="0.95 - 0.55 * prog(t, T.cut31 - 1.0, T.cut31)"),
         bg="dossier", tr="wipe", move="push"),
    # 31 found alive in Venezuela, 35 years later
    shot("Treinta", *pujol(560, 1640, 1.7, "curious", light=(790, 532), cast=1.1, flip=False, beard=True, glasses=True, nohat=True,
                           ch=[("vivo", dict(expr="smug", lookAt=(540, 900)))]),
         art("light(790, 532, 1300, '#ffd27a', {cone: [90, 80], spill: 0.62, spillK: 0.85})"),
         label("VENEZUELA · 1984", None, 350, 250, size=52), bg="street", tr="wipe", move="push"),
    # 32 loop: back to the opening frame
    shot("Porque", *office(*pujol(lookAt=(600, 1300), ch=[("muerte", dict(lookAt=(540, 760)))]), desk_prop="medal"),
         bg="office1940", tr="match", focus=(450, 900), move="pull"),
    # 33 host outro
    shot("Seguí", *host(540, 1650, 1.6, "smug", pose="wave", lookAt=(540, 900)),
         art("light(700, 520, 900, '#9fc3ff', {cone: [115, 70], k: 0.8, spill: 0.4})"), bg="nightRoom", tr="whip"),
]
