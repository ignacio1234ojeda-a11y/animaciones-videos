# Historias Club #11 — El robo de la Mona Lisa (1911): la pintura no era famosa… hasta que la robaron.
# Facts checked 2026-12-04 (Wikipedia "Vincenzo Peruggia", History.com "The heist that made the Mona Lisa famous", Smithsonian):
# Monday 21 Aug 1911 (Louvre closed), Vincenzo Peruggia, Italian, ex Louvre worker who had helped build the painting's glass case,
# came in at ~7 am in a white workman's smock, lifted it off its four iron pegs in the Salon Carré, took off the case and frame in a
# service stairway; a plumber, thinking he was an employee, unlocked the service door for him. Nobody noticed until the next day,
# when the painter Louis Béroud came to paint it (guards thought it was being photographed). The Louvre closed for a week; crowds
# came to stare at the empty space. Poet Guillaume Apollinaire was arrested, Picasso questioned. Peruggia's thumbprint was on the
# glass and his prints were in police files from a 1909 arrest, but nobody compared them. A detective questioned him at his room
# and wrote his report leaning on the table under which the painting was hidden. Kept it 2+ years; Dec 1913 he wrote to Florence
# art dealer Alfredo Geri signing "Leonardo"; Uffizi director Giovanni Poggi authenticated it; arrested at his hotel. Said he did it to
# return it to Italy. Sentence: 1 year 15 days, served 7 months. Back in the Louvre in Jan 1914 as the world's most famous painting.
# Demand: viral TikTok "the Mona Lisa was stolen" (2023 hoax, millions of views) + Spanish press on the 1911 theft after the
# Oct 2025 Louvre jewel heist (BBC Mundo, National Geographic en español, El Debate, Pauta 2026, Caretas "115 años").
# Render: cd engine && python3 make.py ../historias-club/specs/monalisa.py --video monalisa
SCRIPT = [
    "La Mona Lisa no era famosa… hasta que alguien la *robó*.",
    "Todos saben que la pintó *Leonardo*.",
    "Casi nadie sabe dónde estuvo *escondida*.",
    "París, *1911*. Es lunes y el Louvre está cerrado.",
    "Un hombre con bata blanca entra al *museo*.",
    "Es Vincenzo *Peruggia*, un italiano que trabajó ahí.",
    "Hasta ayudó a instalarle la *vitrina*.",
    "Descuelga el cuadro de cuatro *ganchos*.",
    "En una escalera, le saca el *marco*.",
    "Pero la puerta de salida está *cerrada*.",
    "Un plomero lo ve de blanco, cree que es empleado… y le *abre*.",
    "Y sale a la *calle* con la Mona Lisa.",
    "Nadie lo nota hasta el día *siguiente*.",
    "Un pintor llega a copiarla y encuentra los ganchos *vacíos*.",
    "Los guardias creen que la están *fotografiando*.",
    "Pero no: la Mona Lisa *desapareció*.",
    "El Louvre cierra una *semana*.",
    "Al reabrir, miles hacen fila… para ver una pared *vacía*.",
    "Arrestan hasta al poeta *Apollinaire*.",
    "E interrogan a un pintor joven: Pablo *Picasso*.",
    "Pero el ladrón dejó su *huella* en el vidrio.",
    "Y esa huella estaba en los archivos *policiales*.",
    "Pero nadie la *comparó*.",
    "Un detective va a su habitación a *interrogarlo*.",
    "Le cree… y escribe su informe apoyado en una *mesa*.",
    "Debajo de esa mesa estaba escondida la Mona *Lisa*.",
    "La guarda así más de dos *años*.",
    "En 1913 le escribe a un comerciante de *Florencia*.",
    "Firma: *Leonardo*.",
    "El director de los Uffizi la revisa: es *verdadera*.",
    "Lo arrestan en su *hotel*.",
    "Dice que la robó para devolverla a *Italia*.",
    "Le dan un año y quince días. Cumple siete *meses*.",
    "Y la Mona Lisa vuelve al Louvre como la pintura más famosa del *mundo*.",
    "La próxima vez que veas esa *sonrisa*, recuerda esto.",
]
VOICE, LANG = "gemini:Orus", "es"
MUSIC, CAPTIONS_STYLE = "noir", "historias"
STYLE = dict(cel=1, grain=1, boil=1, vignette=0.8)

CREAM, INKC = "#f2efe6", "#2a2420"
SMOCK, SKIN = "#f2f0ea", "#e2c09a"
GUARD, KEPI = "#2c3a5a", "#1f2a44"
LOUVRE_LIGHT = "light(540, 240, 1450, '#ffd9a0', {cone: [90, 70], spill: 0.75, spillK: 0.95, spillAt: [0, 520], glow: 0.3})"
STAIRS_LIGHT = "light(300, 560, 1250, '#ffb347', {flicker: 1, spill: 0.75, spillK: 0.95, spillAt: [220, 520], glow: 0.35})"
ROOM_LIGHT = "light(330, 1150, 1150, '#ffb347', {flicker: 1, spill: 0.75, spillK: 0.95, spillAt: [120, 250], glow: 0.35})"
MOONROOM = "light(700, 520, 1300, '#9fc3ff', {spill: 0.7, spillK: 0.92, spillAt: [-240, 820], glow: 0.22})"
OFFICE_LIGHT = "light(790, 1175, 1100, '#ffb347', {cone: [95, 120], flicker: 1, spill: 0.7, spillK: 0.95, spillAt: [-220, -300], glow: 0.38, cut: 1415})"
STREET_LIGHT = "light(790, 532, 1350, '#ffd27a', {cone: [100, 60], spill: 0.7, spillK: 0.95, spillAt: [-200, 700], glow: 0.3})"
MOONCELL = "light(780, 430, 1250, '#9fc3ff', {cone: [118, 70], spill: 0.7, spillK: 0.92, spillAt: [-240, 820], glow: 0.25})"


def peru(x, y, sc, expr="smug", smock=True, hat=False, **kw):
    """Vincenzo Peruggia: thin moustache, slick dark hair; white workman's smock at the Louvre, brown jacket later"""
    it = [guy(x=x, y=y, sc=sc, expr=expr, body=SMOCK if smock else "#5a4a3a", legs="#3a3a44", skin=SKIN, **kw),
          art(f"slickHair({x}, {y}, {sc}, '#1e1610')"), art(f"moustache({x}, {y}, {sc})")]
    if smock: it.append(art(f"workSmock({x}, {y}, {sc})"))
    if hat: it.append(art(f"fedora({x}, {y}, {sc}, '#2a2a30')"))
    return it


def plumber(x, y, sc, expr="flat", **kw):
    return [guy(x=x, y=y, sc=sc, expr=expr, body="#3e5a7a", legs="#2e4560", skin="#e6c8a4", **kw), art(f"knitHat({x}, {y}, {sc}, '#6a5040')")]


def guard(x, y, sc, expr="flat", **kw):
    """Louvre guard: dark-blue uniform + French kepi"""
    return [guy(x=x, y=y, sc=sc, expr=expr, body=GUARD, legs=GUARD, skin="#e0c9ad", **kw), art(f"uniformTunic({x}, {y}, {sc}, '{GUARD}')"),
            art(f"kepi({x}, {y}, {sc}, '{KEPI}')")]


def painter(x, y, sc, expr="curious", **kw):
    return [guy(x=x, y=y, sc=sc, expr=expr, body="#5a4a6a", legs="#2a2a33", skin="#e6c8a4", **kw), art(f"beret({x}, {y}, {sc}, '#2a2a3a')")]


def detective(x, y, sc, expr="flat", **kw):
    return spy(x, y, sc, expr, coat="#5a5048", hat="#2a2a30", skin="#e2c4a6", **kw)


def apollinaire(x, y, sc, expr="worried", **kw):
    return [guy(x=x, y=y, sc=sc, expr=expr, body="#3a3a44", legs="#2a2a33", skin="#e8cdb0", **kw), art(f"suitTie({x}, {y}, {sc}, '#3a3a44')"),
            art(f"slickHair({x}, {y}, {sc}, '#3a2a1e')")]


def picasso(x, y, sc, expr="flat", **kw):
    return [guy(x=x, y=y, sc=sc, expr=expr, body="#f2f0ea", legs="#2a2a33", skin="#e0bf9c", **kw), art(f"sailorStripes({x}, {y}, {sc})"),
            art(f"slickHair({x}, {y}, {sc}, '#121014')")]


def poggi(x, y, sc, expr="surprised", **kw):
    return [guy(x=x, y=y, sc=sc, expr=expr, body="#2c2c36", skin="#e6c9a8", **kw), art(f"suitTie({x}, {y}, {sc})"), art(f"glassesRound({x}, {y}, {sc})")]


def geri(x, y, sc, expr="curious", **kw):
    return [guy(x=x, y=y, sc=sc, expr=expr, body="#4a3a30", skin="#e2c4a6", **kw), art(f"bowTie({x}, {y}, {sc}, '#4a3a30')"), art(f"moustache({x}, {y}, {sc})")]


def officer_it(x, y, sc, expr="flat", **kw):
    return officer(x, y, sc, expr, uniform="#3a3f4a", cap="#2c3038", **kw)


def louvre(*extra, dark=0.8, ml="monaLisa(540, 700, 1.0, {pegs: 1, glass: 1})"):
    return [*([art(ml)] if ml else []), *extra, art(LOUVRE_LIGHT), art(f"darkness({dark})")]


def stairs(*extra, dark=0.84):
    return [*extra, art(STAIRS_LIGHT), art(f"darkness({dark})")]


def room(*extra, dark=0.85, trunk="woodTrunk(430, 1560, 0.9)", table=True, lamp=True):
    return [*([art(trunk)] if trunk else []), *([art("woodTable(430, 1600, 1.0)")] if table else []), *extra,
            *([art("lantern(330, 1190, 0.6, t)")] if lamp else []), art(ROOM_LIGHT), art(MOONROOM), art(f"darkness({dark})")]


def office(*extra, dark=0.86):
    return [*extra, art("desk1940(1400, {depth: 130})"), art("deskLamp(790, 1335, 1.1)"), art(OFFICE_LIGHT), art(f"darkness({dark})"), art("dustMotes(740, 1060, 200)")]


def dossier(*extra, k=0.95):
    return [art(f"light(540, 760, 1350, '#ffd27a', {{k: {k}, glow: 0.25}})"), art("darkness(0.8)"), *extra]


def cell(*extra, dark=0.8):
    return [art("prisonBars(120, 540, 840, 1160)"), *extra, art(MOONCELL), art(f"darkness({dark})")]


GLASS = "`<g transform=\"translate(540 900) rotate(-3)\"><rect x=\"-300\" y=\"-400\" width=\"600\" height=\"800\" fill=\"#cfe3ef\" opacity=\"0.35\" stroke=\"#1c1c22\" stroke-width=\"8\"/><path d=\"M-240,-300 L-60,-380 M-250,-160 L40,-380 M150,360 L280,250\" stroke=\"#ffffff\" stroke-width=\"14\" opacity=\"0.45\" stroke-linecap=\"round\"/></g>`"
CROWD = [(150, "#5a4a6a"), (300, "#3e5a7a"), (450, "#6a5040"), (620, "#4a5a4a"), (780, "#5a3a3a"), (930, "#4a4a5a")]


def crowd(y=1720, sc=0.95, expr="surprised", walk=None):
    out = []
    for i, (x, c) in enumerate(CROWD):
        ch = [(walk, dict(x=x, pose="walk"))] if walk else []
        out.append(guy(x=x + (420 if walk else 0), y=y + (i % 2) * 30, sc=sc, expr=expr, body=c, legs="#2a2a33", skin=("#e2c4a6", "#e8cdb0", "#d9b48e")[i % 3],
                       lookAt=(540, 700), ch=ch))
    return out


SHOTS = [
    # 0 hook: the Mona Lisa on the gallery wall under the lamp, the question from frame 1
    shot(0, *louvre(), label("¿POR QUÉ ES TAN FAMOSA?", None, 540, 290, size=54), bg="louvre", move="push", focus=(540, 760)),
    # 0b ...until someone stole it: the painting vanishes, four empty pegs
    shot("hasta", *louvre(art("monaLisa(540, 700, 1.0, {pegs: 1, glass: 1})", at="hasta-0.6", out="robó-0.12", sfx=None),
                      art("monaLisa(540, 700, 1.0, {empty: 1})", at="robó-0.12", sfx=None), ml=None),
         stamp("ROBADA", "robó+0.15", x=540, y=720, col="#d7263d", ang=-8), shake("robó", amp=9), bg="louvre", tr="cut", cam=(1.15, 1.2), focus=(540, 720)),
    # 1 everybody knows Leonardo painted it
    shot("Todos", *dossier(art("monaLisa(540, 880, 1.15*k, {})", reveal=(540, 880))), label("LEONARDO DA VINCI", "Leonardo", 540, 1560, size=56, col=INKC),
         bg="dossier", tr="wipe", move="push"),
    # 2 almost nobody knows where it was hidden (a dark room, a table, a trunk under it)
    shot("Casi", *room(dark=0.9, lamp=False), label("¿DÓNDE?", "dónde", 430, 900, size=70), bg="nightRoom", tr="cut", move="push", focus=(430, 1350)),
    # 3 Paris, 1911
    shot("París", art(STREET_LIGHT), art("darkness(0.8)"), label("PARÍS · 1911", None, 330, 250, size=60), bg="street", tr="wipe", move=("pan", 140)),
    # 3b Monday, the Louvre is closed (empty dark gallery)
    shot("Es", *louvre(ml="monaLisa(540, 700, 1.0, {pegs: 1, glass: 1})", dark=0.86), label("LUNES · MUSEO CERRADO", None, 540, 290, size=50),
         bg="louvre", tr="cut", move=("pan", -160), cam=(0.92, 0.95), focus=(540, 900)),
    # 4 a man in a white smock walks in
    shot("Un", *louvre(*peru(80, 1700, 1.35, "flat", lookAt=(540, 700), rim=("#ffd9a0", 540, 240), ch=[("bata", dict(x=760, pose="walk"))]), dark=0.84),
         label("BATA BLANCA", "blanca", 540, 290, size=58), bg="louvre", tr="cut"),
    # 5 Vincenzo Peruggia
    shot("Vincenzo", *louvre(*peru(540, 1720, 1.9, "smug", lookAt=(540, 760), rim=("#ffd9a0", 540, 240)), ml="monaLisa(540, 640, 0.8, {pegs: 1, glass: 1})"),
         label("VINCENZO PERUGGIA", None, 540, 280, size=56), bg="louvre", tr="cut", move="push", focus=(540, 1100)),
    # 5b an Italian who had worked there
    shot("italiano", *louvre(*peru(830, 1700, 1.4, "smug", lookAt=(540, 700), pose="point")), label("EX EMPLEADO DEL LOUVRE", None, 540, 290, size=48),
         bg="louvre", tr="cut", move="push"),
    # 6 he even helped build its glass case (glare sweeping across the glass)
    shot("Hasta", *dossier(art("monaLisa(540, 880, 1.2, {glass: 1})"),
                           art("`<path d=\"M${-200 + 1100 * prog(t, T.cut[Hasta] + 0.3, T.cut[Hasta] + 1.6)},380 l-260,700\" stroke=\"#ffffff\" stroke-width=\"40\" opacity=\"0.35\" stroke-linecap=\"round\"/>`")),
         label("LA VITRINA", "vitrina", 540, 1560, size=60, col=INKC), bg="dossier", tr="cut", move="push"),
    # 7 he lifts it off its four iron pegs
    shot("Descuelga", *louvre(art("monaLisa(540, 700, 1.0, {empty: 1})"),
                              art("monaLisa(540 + 70 * prog(t, T.cut[Descuelga] + 0.3, T.cut[Descuelga] + 1.6), 700 - 40 * prog(t, T.cut[Descuelga] + 0.3, T.cut[Descuelga] + 1.0), 1.0, {glass: 1, ang: 6 * prog(t, T.cut[Descuelga] + 0.8, T.cut[Descuelga] + 1.8)})"),
                              *peru(880, 1700, 1.35, "determined", lookAt=(600, 700), pose="point"), ml=None),
         label("4 GANCHOS", "ganchos", 300, 1130, size=54), bg="louvre", tr="cut", move="push", focus=(600, 900)),
    # 8 on a service stairway he takes off the frame
    shot("En", *stairs(art("monaLisa(300, 1230, 0.6, {ang: 8})", at="escalera-0.8", out="marco-0.1", sfx=None),
                       art("monaLisa(300 - 90 * prog(t, A, A + 0.5), 1230, 0.6, {frameOnly: 1, ang: 8})", at="marco-0.1", sfx=None),
                       art("monaLisa(300 + 420 * prog(t, A, A + 0.7), 1230 + 90 * prog(t, A, A + 0.7), 0.55, {frame: 0, ang: 8 - 76 * prog(t, A, A + 0.7)})", at="marco-0.1", sfx=None),
                       *peru(560, 1720, 1.4, "worried", lookAt=(330, 1230))),
         label("LA ESCALERA", None, 540, 280, size=56), bg="stairs", tr="cut", move="push", focus=(480, 1300)),
    # 9 but the exit door is locked
    shot("Pero", *stairs(art("bgDoor(250, 1480, 1.0, 0)"), art("monaLisa(760, 1360, 0.5, {frame: 0, ang: -4})"),
                         *peru(520, 1720, 1.4, "worried", flip=False, lookAt=(250, 1200), pose="point")),
         label("CERRADA", "cerrada", 540, 280, size=64), shake("cerrada", amp=6), bg="stairs", tr="cut", move="push", focus=(420, 1250)),
    # 10 a plumber comes down the stairs and sees him in white
    shot("Un", *stairs(art("bgDoor(250, 1480, 1.0, 0)"), *peru(470, 1720, 1.35, "worried", lookAt=(900, 1100)),
                       *plumber(1150, 1130, 1.2, "flat", lookAt=(470, 1300), ch=[("plomero", dict(x=850, y=1480, pose="walk"))])),
         label("UN PLOMERO", "plomero", 540, 280, size=58), bg="stairs", tr="cut"),
    # 10b he thinks he is an employee... and opens the door for him
    shot("cree", *stairs(art("bgDoor(250, 1480, 1.0, 0)", at="cree-0.5", out="abre-0.1", sfx=None), art("bgDoor(250, 1480, 1.0, prog(t, A, A + 0.6))", at="abre-0.1", sfx=None),
                         *peru(560, 1720, 1.35, "smug", lookAt=(860, 1100)), *plumber(860, 1720, 1.35, "smug", lookAt=(560, 1100), ch=[("abre", dict(x=420, pose="walk"))])),
         bg="stairs", tr="cut", move="push", focus=(560, 1250)),
    # 11 he walks out into the street with the Mona Lisa
    shot("sale", *peru(520, 1720, 1.5, "smug", smock=False, hat=True, lookAt=(900, 900)), art("monaLisa(700, 1420, 0.42, {frame: 0, ang: 4})"),
         art(STREET_LIGHT), art("darkness(0.82)"), bg="street", tr="cut", move=("pan", 180)),
    # 12 nobody notices until the next day (a guard walks past the empty pegs)
    shot("Nadie", *louvre(*guard(80, 1700, 1.35, "flat", lookAt=(1000, 1100), ch=[("nota", dict(x=880, pose="walk"))]), ml="monaLisa(540, 700, 1.0, {empty: 1})"),
         label("MARTES · 22 DE AGOSTO", "siguiente", 540, 290, size=48), bg="louvre", tr="wipe"),
    # 13 a painter comes to copy it...
    shot("Un", *louvre(*painter(1100, 1700, 1.35, "curious", lookAt=(540, 700), ch=[("pintor", dict(x=780, pose="walk"))]), ml="monaLisa(540, 700, 1.0, {empty: 1})"),
         label("UN PINTOR", "pintor", 540, 290, size=58), bg="louvre", tr="cut"),
    # 13b ...and finds the four pegs empty
    shot("encuentra", *louvre(*painter(690, 1700, 1.6, "surprised", lookAt=(540, 700), ch=[("vacíos", dict(pose="scared"))]), ml="monaLisa(540, 700, 1.0, {empty: 1})"),
         label("VACÍO", "vacíos", 330, 1150, size=64), bg="louvre", tr="cut", move="push", focus=(600, 900)),
    # 14 the guards think it is being photographed (shrug, a camera flash)
    shot("guardias", *louvre(*guard(300, 1700, 1.4, "smug", lookAt=(540, 900), pose="shrug"), *guard(780, 1700, 1.4, "flat", lookAt=(540, 900), pose="shrug", flip=True),
                              art("spyCamera(540, 1180, 1.6, -6)"), art("light(540, 1150, 900, '#ffffff', {k: Math.max(0, 1 - (t - T.cut[guardias] - 1.4) * 4) * (t > T.cut[guardias] + 1.4 ? 1 : 0), glow: 0.4})"),
                              ml="monaLisa(540, 700, 1.0, {empty: 1})"),
         label("¿LA FOTOGRAFÍAN?", None, 540, 290, size=54), bg="louvre", tr="cut", move="push"),
    # 15 but no: the Mona Lisa disappeared (newspaper)
    shot("Pero", *dossier(art("newsClip(540, 880, 1.25*k, -4, '¡ROBADA!', 'LA GIOCONDA · 1911')", reveal=(540, 880))),
         label("DESAPARECIÓ", "desapareció", 540, 1560, size=64, col=INKC), shake("desapareció", amp=8), bg="dossier", tr="cut", move="push"),
    # 16 the Louvre closes for a week
    shot("El", *louvre(ml="monaLisa(540, 700, 1.0, {empty: 1})", dark=0.9), label("CERRADO UNA SEMANA", None, 540, 290, size=52), bg="louvre", tr="wipe", move="pull"),
    # 17 when it reopens, thousands queue...
    shot("Al", *louvre(*crowd(walk="reabrir"), ml="monaLisa(540, 700, 1.0, {empty: 1})", dark=0.78), label("MILES EN FILA", "miles", 540, 290, size=58),
         bg="louvre", tr="cut", move=("pan", -120)),
    # 17b ...to see an empty wall
    shot("para", *louvre(*crowd(y=1760, sc=0.85), ml="monaLisa(540, 700, 1.0, {empty: 1})", dark=0.78), label("UNA PARED VACÍA", "vacía", 540, 1150, size=60),
         bg="louvre", tr="cut", move="push", focus=(540, 800)),
    # 18 they even arrest the poet Apollinaire
    shot("Arrestan", *cell(*apollinaire(540, 1700, 1.6, "worried", lookAt=(540, 900))), label("GUILLAUME APOLLINAIRE", "poeta", 540, 280, size=46),
         bg="cell", tr="cut", move="push"),
    # 19 and they question a young painter: Pablo Picasso
    shot("interrogan", *office(*picasso(330, 1500, 1.7, "flat", lookAt=(620, 1100)), *detective(610, 1500, 1.6, "flat", lookAt=(330, 1100), flip=True)),
         label("PABLO PICASSO", "Pablo", 540, 280, size=60), bg="office1911", tr="cut", move="push"),
    # 20 RE-HOOK: but the thief left his thumbprint on the glass (red)
    shot("Pero", *dossier(art(GLASS), art("redClue(thumbPrint(560, 900, 2.4, {col: '#d7263d', p: prog(t, T.cut[Pero#3] + 0.4, T.cut[Pero#3] + 1.6), ang: -8}))"),
                          art("magnifier(600 + 120 * Math.sin(t * 1.3), 880 + 80 * Math.sin(t * 0.9), 1.1, -25)")),
         label("UNA HUELLA", "huella", 540, 1560, size=64, col=INKC), bg="dossier", tr="zoom", move="push"),
    # 21 and that print was already in the police files
    shot("esa", art("archiveBox(220, 1480, 1.0, 0, 'FICHAS 1909')"), art("archiveBox(860, 1480, 1.0, 0, 'FICHAS 1910')"),
         art("printCard(540, 1000, 0.95*k, -3, {})", reveal=(540, 1000)), art("light(540, 300, 1400, '#fff2c4', {spill: 0.75, spillK: 0.95, spillAt: [0, 650], glow: 0.3})"),
         art("darkness(0.82)"), label("ARCHIVOS DE LA POLICÍA", None, 540, 280, size=48), bg="archive", tr="cut", move="push"),
    # 22 but nobody compared it (red ring on the thumb box)
    shot("Pero", *dossier(art("printCard(540, 900, 1.25, -3, {hi: prog(t, T.cut[Pero#4] + 0.2, T.cut[Pero#4] + 1.1)})")),
         label("NADIE LA COMPARÓ", "comparó", 540, 1560, size=56, col=INKC), bg="dossier", tr="cut", cam=(1.1, 1.18), focus=(480, 1000)),
    # 23 a detective goes to his room to question him
    shot("Un", *room(*detective(150, 1720, 1.35, "flat", lookAt=(860, 1100), ch=[("habitación", dict(x=620, pose="walk"))]),
                     *peru(880, 1720, 1.35, "flat", smock=False, lookAt=(400, 1100), flip=True)),
         label("UN DETECTIVE", "detective", 540, 280, size=56), bg="nightRoom", tr="wipe"),
    # 24 he believes him...
    shot("Le", *room(*detective(560, 1720, 1.45, "flat", lookAt=(860, 1100)), *peru(860, 1720, 1.45, "smug", smock=False, lookAt=(560, 1100), flip=True)),
         bg="nightRoom", tr="cut", move="push", focus=(700, 1250)),
    # 24b ...and writes his report leaning on a table (the notepad on the table top)
    shot("escribe", *room(*detective(620, 1720, 1.5, "flat", lookAt=(420, 1290)), art("notepad(400, 1240, 0.55, -10, ['INFORME', 'V. PERUGGIA', 'NADA RARO'])")),
         bg="nightRoom", tr="cut", move="push", focus=(480, 1300)),
    # 25 TWIST: under that table was the Mona Lisa (silence beat, the trunk opens, red)
    shot("Debajo", art("woodTrunk(540, 1700, 1.4)", at="Debajo-0.6", out="escondida-0.1", sfx=None),
         art("redClue(woodTrunk(540, 1700, 1.4, {open: prog(t, A, A + 0.8), show: 1}))", at="escondida-0.1", sfx=None),
         art("woodTable(540, 1780, 2.0)"), art("light(540, 1300, 1100, '#ffb347', {flicker: 1, spill: 0.8, spillK: 0.97, glow: 0.35})"), art(MOONROOM), art("darkness(0.78)"),
         hush("Debajo"), shake("Lisa", amp=10), label("LA MONA LISA", "Lisa", 540, 300, size=64), bg="nightRoom", tr="zoom", move="pull", focus=(540, 1300)),
    # 26 he keeps it there for more than two years (calendar pages)
    shot("guarda", *room(*[art(f"calendarPage({270 + i * 270}, 820, 0.85*k, '{y}', 'AÑO', '#3e5a7a', {(-6, 2, 7)[i]})", at=f"guarda+{0.25 + 0.45 * i:.2f}") for i, y in enumerate(("1911", "1912", "1913"))]),
         label("MÁS DE 2 AÑOS", "años", 540, 280, size=58), bg="nightRoom", tr="cut", move="push"),
    # 27 in 1913 he writes to an art dealer in Florence
    shot("En", *room(*peru(620, 1720, 1.45, "smug", smock=False, lookAt=(400, 1280)), art("handLetter(400, 1250, 0.3, -8, {n: 5, write: prog(t, T.cut[En#2] + 0.3, T.cut[En#2] + 2.5)})")),
         label("1913", None, 330, 250, size=64), bg="nightRoom", tr="wipe", move="push", focus=(500, 1300)),
    # 27b the dealer in Florence reads it
    shot("comerciante", *office(*geri(420, 1500, 1.7, "curious", lookAt=(640, 1280)), art("handLetter(640, 1290, 0.32, 6, {n: 5, sign: 'Leonardo'})")),
         label("FLORENCIA", "Florencia", 540, 280, size=60), bg="office1913", tr="cut", move="push"),
    # 28 he signs: Leonardo
    shot("Firma", *dossier(art("handLetter(540, 920, 1.15, -3, {n: 7, head: 'Dic. 1913', sign: 'Leonardo', write: prog(t, T.cut[Firma], T.cut[Firma] + 0.8)})")),
         label("«LEONARDO»", "Leonardo", 540, 1580, size=60, col=INKC), bg="dossier", tr="cut", cam=(1.15, 1.25), focus=(540, 1150)),
    # 29 the director of the Uffizi checks it: it's real
    shot("director", *office(*poggi(330, 1500, 1.7, "curious", lookAt=(660, 1240), ch=[("verdadera", dict(expr="surprised"))]),
                             art("monaLisa(680, 1210, 0.5, {frame: 0, ang: -4})"), art("magnifier(700 + 60 * Math.sin(t * 1.6), 1150 + 50 * Math.sin(t * 1.1), 1.0, -25)")),
         label("GALERÍA UFFIZI", None, 540, 280, size=56), stamp("REAL", "verdadera", x=700, y=900, col="#d7263d", ang=-8), bg="office1913", tr="cut", move="push"),
    # 30 they arrest him at his hotel
    shot("arrestan", art("bgDoor(540, 1480, 1.0, 0.6)"), art("doorSign(540, 860, 1.0, 'HOTEL')"), *officer_it(250, 1720, 1.35, "flat", lookAt=(540, 1100)),
         *peru(540, 1720, 1.35, "worried", smock=False), *officer_it(830, 1720, 1.35, "flat", lookAt=(540, 1100), flip=True),
         art("light(540, 540, 1300, '#ffd27a', {spill: 0.75, spillK: 0.95, spillAt: [0, 700], glow: 0.3})"), art("darkness(0.82)"),
         label("FLORENCIA · DIC 1913", None, 540, 280, size=50), bg="hotelHall", tr="cut", move="push"),
    # 31 he says he stole it to bring it back to Italy
    shot("Dice", *peru(540, 1700, 1.8, "smug", smock=False, lookAt=(540, 900), pose="point"),
         art("light(540, 330, 1400, '#ffd27a', {spill: 0.75, spillK: 0.95, spillAt: [0, 800], glow: 0.3})"), art("darkness(0.8)"),
         label("«PARA ITALIA»", "Italia", 540, 280, size=60), bg="courtroom", tr="cut", move="push"),
    # 32 a year and fifteen days (judge, gavel)
    shot("Le", guy(x=540, y=1100, sc=1.3, expr="flat", body="#1c1c22", skin="#e6c8a4", lookAt=(540, 1400)), art("judgeBench(540, 1480, 1.0)"),
         art("gavel(700, 1080, 1.0, -35 * (1 - prog(t, T.cut[Le#2] + 1.3, T.cut[Le#2] + 1.5)))"),
         art("light(540, 330, 1400, '#ffd27a', {spill: 0.75, spillK: 0.95, spillAt: [0, 700], glow: 0.3})"), art("darkness(0.8)"),
         label("1 AÑO Y 15 DÍAS", "año", 540, 280, size=58), shake("días", amp=7), bg="courtroom", tr="cut", move="push"),
    # 32b he serves seven months
    shot("Cumple", *cell(*peru(540, 1700, 1.6, "flat", smock=False, lookAt=(780, 430))), label("7 MESES", "meses", 540, 280, size=64), bg="cell", tr="cut", move="push"),
    # 33 the Mona Lisa goes back to the Louvre (crowd in front of it)
    shot("Y", *louvre(*crowd(y=1760, sc=0.85, expr="laugh"), dark=0.74), label("LOUVRE · 1914", None, 540, 290, size=54), bg="louvre", tr="wipe", move="pull"),
    # 33b ...as the most famous painting in the world
    shot("pintura", *louvre(dark=0.72), label("LA MÁS FAMOSA DEL MUNDO", "famosa", 540, 1180, size=50), bg="louvre", tr="cut", move="push", focus=(540, 760)),
    # 34 loop: close on her smile (the video ends here, back to the hook)
    shot("próxima", *louvre(dark=0.74), bg="louvre", tr="cut", cam=(1.9, 2.05), focus=(540, 620)),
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
