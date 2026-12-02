# Historias Club #6 — D. B. Cooper, el secuestrador que saltó de un avión y se esfumó (y ni siquiera se llamaba así).
# Facts checked 2026-12-02 (Wikipedia "D. B. Cooper"): 24 Nov 1971, Northwest Orient Flight 305, Boeing 727, Portland -> Seattle;
# one-way ticket paid in cash as "Dan Cooper"; seat 18-E, last row; bourbon and 7-Up; note to a flight attendant who put it
# away unread (thought it was a phone number) -> "Miss, I have a bomb"; briefcase: battery, wires, two rows of four red cylinders;
# demanded US$200,000 + four parachutes; ransom = 10,000 $20 bills, serial numbers photographed (microfilm) by the FBI; passengers
# released in Seattle; took off for Mexico City (refuel in Reno), low (<10,000 ft) and slow, unpressurised; aft airstair lowered
# in flight; ~8:13 pm the tail pitched up (the jump); landed in Reno 11:02 pm with him gone; left a black clip-on tie with a
# gold/mother-of-pearl tie clip; never found; Feb 1980 an 8-year-old boy found ~US$5,800 in rotting $20 bills on the Columbia
# River bank (Tena/Tina Bar), serials matched; no other bill ever surfaced; "D. B." = a reporter's deadline error; Boeing 727s got
# the "Cooper vane" that locks the airstair in flight; FBI suspended the active investigation in July 2016.
# Demand: TikTok @abc.es "Dan Cooper ... único secuestro de avión sin resolver" + TikTok topic page "D B Cooper"; fits the rising
# TikTok search "historias sin resolver" (vidIQ had no credits on 2026-12-02, so no outlier numbers).
# Render: cd engine && python3 make.py ../historias-club/specs/cooper.py --video cooper
SCRIPT = [
    "Secuestró un avión, saltó con el dinero… y se *esfumó*.",
    "Seguro escuchaste hablar de *D. B. Cooper*.",
    "Pero ese ni siquiera era su *nombre*.",
    "Portland, Estados Unidos. 24 de noviembre de *1971*.",
    "Un hombre de traje oscuro compra un pasaje en *efectivo*.",
    "Nombre: *Dan Cooper*. Se sienta en la última fila.",
    "Pide un bourbon. Parece un pasajero más.",
    "Entonces le pasa una *nota* a la azafata.",
    "Ella la guarda sin leerla.",
    "Él insiste: «Señorita, lea esa nota. Tengo una *bomba*».",
    "Abre el maletín: cables, una batería… y ocho cilindros *rojos*.",
    "Pide doscientos mil dólares y cuatro *paracaídas*.",
    "En Seattle, le entregan todo.",
    "Pero antes, el FBI fotografía cada *billete*.",
    "Cooper libera a los pasajeros… y el avión despega rumbo a *México*.",
    "Ordena volar bajo y lento.",
    "Cooper baja la escalera trasera… en pleno *vuelo*.",
    "Afuera: lluvia, viento helado y un bosque *negro*.",
    "A las ocho y trece, la cola del avión se *sacude*.",
    "Nadie lo vio saltar.",
    "Cuando el avión aterriza, la cabina está *vacía*.",
    "Solo queda su corbata negra con un *alfiler*.",
    "El FBI lo busca por años. Ni cuerpo, ni *paracaídas*.",
    "Y de los diez mil billetes… no aparece *ninguno*.",
    "Hasta *1980*.",
    "Un niño de ocho años juega en la orilla de un río.",
    "Rastrilla la arena… y aparecen billetes *podridos*.",
    "Casi *seis mil* dólares. Son de Cooper.",
    "El resto nunca apareció.",
    "¿Y el nombre?",
    "Él había dicho Dan Cooper. Pero un periodista apurado escribió *D. B.*",
    "Un simple *error*… que se volvió leyenda.",
    "Desde entonces, los Boeing 727 llevan una traba en esa escalera:",
    "la *aleta Cooper*.",
    "En 2016, el FBI dejó de *buscarlo*.",
    "Y hasta hoy, nadie sabe quién era el hombre que…",
]
VOICE, LANG = "gemini:Orus", "es"
MUSIC, CAPTIONS_STYLE = "tension", "historias"
STYLE = dict(cel=1, grain=1, boil=1, vignette=0.8)

CREAM, INKC = "#f2efe6", "#2a2420"
SUIT, SKIN = "#23252e", "#e3cbb0"
AGENT, AGENT_TIE = "#2c3446", "#3e5a7a"
CREW = "#3f6f8a"
STORM_FILL = "light(540, 760, 1500, '#9fc3ff', {k: 0.95, glow: 0.18})"


def cooper(x, y, sc, expr="smug", **kw):
    """Cooper: dark suit, black tie, slicked hair, dark glasses (his one trait)"""
    return [guy(x=x, y=y, sc=sc, expr=expr, body=SUIT, legs=SUIT, skin=SKIN, **kw),
            art(f"suitTie({x}, {y}, {sc}, '{SUIT}', '#16161c')"), art(f"slickHair({x}, {y}, {sc}, '#2a2420')"), art(f"sunglasses({x}, {y}, {sc})")]


def crew(x, y, sc, expr="flat", **kw):
    """the flight attendant (no name: private person)"""
    return [guy(x=x, y=y, sc=sc, expr=expr, body=CREW, legs=CREW, skin="#ecd6bd", **kw), art(f"longHair({x}, {y}, {sc}, '#6a4630')")]


def agent(x, y, sc, expr="flat", **kw):
    return [guy(x=x, y=y, sc=sc, expr=expr, body=AGENT, legs=AGENT, skin="#e6cfb4", **kw),
            art(f"suitTie({x}, {y}, {sc}, '{AGENT}', '{AGENT_TIE}')"), art(f"slickHair({x}, {y}, {sc}, '#6a4a30')")]


def reporter(x, y, sc, expr="flat", **kw):
    return [guy(x=x, y=y, sc=sc, expr=expr, body="#6b5a4a", legs="#3a3f48", skin="#ecd6bd", **kw),
            art(f"slickHair({x}, {y}, {sc}, '#c9a46a')"), art(f"glassesRound({x}, {y}, {sc})")]


def passenger(x, y, sc, body, expr="flat", hair="#3a2a22", **kw):
    return [guy(x=x, y=y, sc=sc, expr=expr, body=body, legs="#3a3f48", skin="#e6cfb4", **kw), art(f"slickHair({x}, {y}, {sc}, '{hair}')")]


def cabin(*extra, dark=0.84, k=1.0, lx=540):
    """bg cabin: warm reading light down the aisle + darkness"""
    return [*extra, art(f"light({lx}, 600, 1200, '#ffd27a', {{cone: [90, 75], spill: 0.65, spillK: 0.9, glow: 0.3, flicker: 0.12, k: {k}}})"),
            art(f"darkness({dark})")]


def seated(x=540, y=1640, sc=1.5, expr="smug", **kw):
    """Cooper sitting in the last row: his seat behind him, two seat backs in front hide his body"""
    return [art(f"planeSeat({x}, {y + 40}, {sc * 0.8})"), *cooper(x, y, sc, expr, **kw),
            art(f"planeSeat({x - 170}, 1960, 1.05, {{back: 1}})"), art(f"planeSeat({x + 170}, 1960, 1.05, {{back: 1}})")]


def storm(*extra, dark=0.7, rain=1.2):
    return [*extra, art(f"rainStreaks({rain})"), art(STORM_FILL), art(f"darkness({dark})")]


def dossier(*extra, k=0.95):
    return [art(f"light(540, 760, 1350, '#ffd27a', {{k: {k}, glow: 0.25}})"), art("darkness(0.8)"), *extra]


def forest(*extra, dark=0.84):
    return [*extra, art("fogBand(1380, 30, {op: 0.2})"), art("rainStreaks(1)"), art("light(760, 330, 1300, '#9fc3ff', {k: 0.8})"), art(f"darkness({dark})")]


JET = "jet727(540, 900, 0.95, t, {gear: 0})"
CASE = "redClue(bombCase(290, 1580, 0.7))"

SHOTS = [
    # 0 hook: Cooper in the aisle, dark glasses; the open red bomb case at his feet; the question from frame 1
    shot(0, *cabin(*cooper(600, 1600, 1.7, "smug", lookAt=(540, 760), rim=("#ffd27a", 540, 600)), art(CASE),
                 art("light(290, 1420, 520, '#ffd27a', {k: 0.7, glow: 0.2})"), dark=0.85),
         label("¿QUIÉN ERA ESTE HOMBRE?", None, 540, 290, size=58), bg="cabin", move="push"),
    # 1 jumped with the money... and vanished (727 in the storm, a parachute drops away into the dark)
    shot("saltó", *storm(art("jet727(640, 640, 0.85, t, {stair: 1})"),
                         art("parachute(300 - 60 * (t - T.cut[saltó]), 1050 + 190 * (t - T.cut[saltó]), 0.5, t, {op: 1 - prog(t, T.cut[saltó] + 1.4, T.cut[saltó] + 2.6)})"),
                         art("fogBand(1500, 40, {op: 0.3, h: 320})"), art("strike(900, -100, 820, 300, t, [T.cut[saltó] + 0.4])")),
         bg="stormSky", tr="cut", move="pull"),
    # 2 you've heard of D. B. Cooper (the FBI poster)
    shot("Seguro", *dossier(art("wantedPoster(540, 930, 1.25*k, -3)", reveal=(540, 930))), bg="dossier", tr="cut", move="push"),
    # 3 ...but that wasn't even his name (close on the name, stamp)
    shot("Pero", *dossier(art("wantedPoster(540, 930, 1.25, -3)")), stamp("¿NOMBRE?", "nombre", x=540, y=1240, col=INKC, ang=-8),
         bg="dossier", tr="cut", cam=(1.2, 1.28), focus=(540, 1100)),
    # 4 Portland, 1971: the jet waiting on the wet tarmac at night
    shot("Portland", art("jet727(560, 1380, 0.95, t, {gear: 1})"), art("''", at="Portland+0.2", sfx="engine(2.0)"),
         *storm(dark=0.72, rain=1), label("PORTLAND · EE. UU.", None, 540, 280, size=54), bg="night", tr="wipe", move=("pan", 140)),
    # 4b 24 November 1971
    shot("noviembre", art("jet727(560, 1380, 0.95, t, {gear: 1})"), *storm(dark=0.72, rain=1),
         label("24 DE NOVIEMBRE · 1971", None, 540, 280, size=50), bg="night", tr="cut", cam=(1.35, 1.45), focus=(640, 1330)),
    # 5 a man in a dark suit walks in from the rain
    shot("hombre", *cooper(150, 1640, 1.6, "flat", flip=True, cast=(790, 520, 1.3), ch=[("traje", dict(x=560, pose="walk"))]),
         art("rainStreaks(1.2)"), art("light(790, 520, 1150, '#ffd27a', {cone: [90, 80], spill: 0.6, flicker: 0.4})"), art("darkness(0.86)"),
         bg="street", tr="cut", move=("pan", 120)),
    # 6 buys a ticket in cash
    shot("compra", *dossier(art("planeTicket(540, 880, 1.3*k, -4)", reveal=(540, 880)), art("cashStack(540, 1330, 0.8, {n: 3})", at="efectivo")),
         label("EN EFECTIVO", "efectivo", 540, 280, size=54), bg="dossier", tr="cut", move="push"),
    # 7 Name: Dan Cooper (close on the name field)
    shot("Nombre", *dossier(art("planeTicket(540, 880, 1.3, -4)")), sparkle("Cooper", 420, 880, 0.8),
         bg="dossier", tr="cut", cam=(1.6, 1.7), focus=(400, 880)),
    # 8 sits in the last row (seat 18E)
    shot("sienta", *cabin(*seated()), label("ÚLTIMA FILA · 18E", "última", 540, 280, size=52), bg="cabin", tr="cut", move="push"),
    # 9 orders a bourbon (the glass on the armrest, close)
    shot("Pide", *cabin(*seated(expr="smug", lookAt=(800, 1450)), art("lowball(800, 1440, 1.1)"), dark=0.82),
         bg="cabin", tr="cut", cam=(1.35, 1.42), focus=(650, 1250)),
    # 10 looks like just another passenger (wider: passengers in front, he blends in at the back)
    shot("Parece", *cabin(*cooper(540, 1300, 0.9, "flat"), *passenger(300, 1640, 1.45, "#5a6a4a", "flat", lookAt=(300, 900)),
                          *passenger(800, 1660, 1.5, "#7a5a6a", "flat", hair="#8a6a40", lookAt=(800, 900)), dark=0.82),
         bg="cabin", tr="cut", move="pull"),
    # 11 then he hands a note to the flight attendant
    shot("Entonces", *cabin(*seated(x=700, sc=1.45, lookAt=(300, 1150)), *crew(280, 1660, 1.6, "flat", lookAt=(700, 1200)),
                            art("telegram(470, 1250 - 40 * prog(t, A, A + 0.5), 0.55, -10, {col: '#f2efe6', head: 'NOTA', flat: 1})", at="nota"), dark=0.82, lx=500),
         bg="cabin", tr="cut"),
    # 12 she puts it away unread (thinks it's a phone number)
    shot("Ella", *cabin(*crew(420, 1650, 1.7, "smug", lookAt=(900, 900), ch=[("leerla", dict(x=200, pose="walk"))]), dark=0.82, lx=420),
         bg="cabin", tr="cut", move=("pan", -100)),
    # 13 he insists, leaning in: "Miss, read that note"
    shot("insiste", *cabin(*seated(expr="flat", lookAt=(200, 1300))), bg="cabin", tr="cut", cam=(1.55, 1.65), focus=(540, 1180)),
    # 14 "I have a bomb" (she freezes)
    shot("Tengo", *cabin(*crew(540, 1650, 1.8, "worried", lookAt=(800, 1200), ch=[("bomba", dict(pose="scared"))]), dark=0.82),
         pop("¡BOMBA!", "bomba", x=540, y=600, size=110, col=CREAM), shake("bomba", amp=12), bg="cabin", tr="cut", move="push"),
    # 15 he opens the case: wires, a battery...
    shot("Abre", *cabin(art("bombCase(540, 1450, 1.35, {open: prog(t, T.cut[Abre], T.cut[Abre] + 0.6)})"), dark=0.8),
         bg="cabin", tr="cut", focus=(540, 1250), move="push"),
    # 16 ...and eight red cylinders (the red clue)
    shot("ocho", *cabin(art("redClue(bombCase(540, 1450, 1.35))"), dark=0.8), label("8 CILINDROS", "cilindros", 540, 300, size=56),
         bg="cabin", tr="cut", cam=(1.6, 1.75), focus=(440, 1290)),
    # 17 demands 200,000 dollars
    shot("Pide", *dossier(art("moneyBag(540, 1300, 1.3*k)", reveal=(540, 1100))), label("US$ 200.000", "doscientos", 540, 520, size=100, col=INKC),
         bg="dossier", tr="cut", move="push"),
    # 18 ...and four parachutes
    shot("cuatro", *dossier(*[art(f"parachute({x}, 1150, 0.75*k, t, {{pack: 1, col: '#8a8a62'}})", at=f"cuatro+{0.15 * i:.2f}") for i, x in enumerate((210, 430, 650, 870))]),
         label("4 PARACAÍDAS", "paracaídas", 540, 520, size=80, col=INKC), bg="dossier", tr="cut"),
    # 19 in Seattle they hand him everything (an agent walks the bag to the rear stair)
    shot("Seattle", art("jet727(620, 1380, 1.1, t, {gear: 1, stair: 1, lit: 1})"),
         *agent(760, 1660, 1.2, "flat", ch=[("todo", dict(x=380, pose="walk"))]), art("moneyBag(700 - 330 * prog(t, A + 0.3, A + 1.9), 1600, 0.45)", at="Seattle", sfx=None),
         *storm(dark=0.74, rain=1), label("SEATTLE", None, 540, 280, size=58), bg="night", tr="wipe"),
    # 20 but first, the FBI photographs every bill
    shot("Pero", *dossier(art("cashStack(540, 1250, 1.2, {n: 6})"), art("spyCamera(540, 820, 1.3)"),
                          art("filmRoll(560, 1500, 0.9, 0, 320)", at="billete"),
                          art("light(540, 820, 1300, '#ffffff', {k: 0.9 * (1 - prog(t, A, A + 0.25)), glow: 0.5})", at="fotografía")),
         label("FBI · CADA NÚMERO DE SERIE", "fotografía", 540, 280, size=44), bg="dossier", tr="cut", move="push"),
    # 21 Cooper lets the passengers go (they walk off down the stair)
    shot("Cooper", art("jet727(620, 1380, 1.1, t, {gear: 1, stair: 1})"),
         *[guy(x=330 - 30 * i, y=1640, sc=0.7, expr="worried", body=c, legs="#3a3f48", ch=[("pasajeros", dict(x=-300 - 90 * i, pose="run"))])
           for i, c in enumerate(("#5a6a4a", "#7a5a6a", "#8a7a5a"))],
         *storm(dark=0.74, rain=1), label("36 PASAJEROS LIBRES", "libera", 540, 280, size=50), bg="night", tr="cut"),
    # 22 ...and the jet takes off again, heading to Mexico
    shot("despega", *storm(art("jet727(540 + 120 * (t - T.cut[despega]), 1000 - 60 * (t - T.cut[despega]), 0.9, t)"),
                           art("''", at="despega", sfx="engine(2.5)")),
         label("RUMBO A MÉXICO", "México", 540, 280, size=56), bg="stormSky", tr="cut", move=("pan", 160)),
    # 23 orders: fly low and slow (just above the trees)
    shot("Ordena", *storm(art("jet727(540, 1240, 0.9, t)"), dark=0.72), label("BAJO Y LENTO", "bajo", 540, 280, size=58),
         bg="stormSky", tr="cut", cam=(1.15, 1.25), focus=(540, 1300), move=("pan", -120)),
    # 24 Cooper walks to the rear door (it opens on the night, rain blowing in)
    shot("Cooper", *cabin(art("aftDoor(prog(t, T.cut[pleno] - 1.2, T.cut[pleno] - 0.3), t)"),
                          *cooper(540, 1640, 1.5, "flat", lookAt=(540, 900), ch=[("escalera", dict(y=1500, pose="walk"))]), dark=0.86),
         art("fogBand(1000, 120, {op: 0.25, h: 200})"), bg="cabin", tr="cut", move="push"),
    # 25 ...in mid-flight: the airstair drops under the tail
    shot("pleno", *storm(art("jet727(880, 900, 1.05, t, {stair: prog(t, T.cut[pleno], T.cut[pleno] + 1)})"), dark=0.66),
         bg="stormSky", tr="cut", cam=(1.25, 1.35), focus=(500, 1000)),
    # 26 outside: rain, freezing wind...
    shot("Afuera", *storm(art("jet727(700, 700, 0.75, t, {stair: 1})"), art("strike(200, -100, 300, 600, t, [T.cut[Afuera] + 0.5])"), rain=2, dark=0.7),
         bg="stormSky", tr="cut", move="pull"),
    # 27 ...and a black forest below
    shot("bosque", *forest(art("strike(700, -100, 620, 500, t, [T.cut[bosque] + 0.3])")), bg="forest", tr="cut", move=("pan", 150)),
    # 28 8:13 pm: the tail jolts
    shot("ocho", *storm(art("jet727(540, 900, 1.0, t, {stair: 1, jolt: Math.max(0, 1 - Math.abs(t - A - 1.6) * 3)})", at="ocho", sfx=None), dark=0.7),
         label("8:13 PM", None, 330, 280, size=64), shake("sacude", amp=14), bg="stormSky", tr="cut", move="push"),
    # 29 nobody saw him jump (a tiny parachute in the lightning)
    shot("Nadie", *storm(art("parachute(560, 700 + 120 * (t - T.cut[Nadie]), 0.75, t)"), art("strike(900, -100, 860, 400, t, [T.cut[Nadie] + 0.4])"), dark=0.74),
         art("fogBand(1450, 40, {op: 0.3, h: 300})"), bg="stormSky", tr="cut"),
    # 30 when the plane lands, the cabin is...
    shot("Cuando", art("jet727(540, 1380, 0.95, t, {gear: 1, stair: 1})"), *storm(dark=0.72, rain=0.8),
         label("RENO · 11:02 PM", None, 540, 280, size=54), bg="night", tr="wipe"),
    # 31 ...empty (the aisle, door open, nobody)
    shot("cabina", *cabin(art("aftDoor(1, t)"), dark=0.84, k=0.85), stamp("VACÍA", "vacía", x=540, y=600, col=CREAM),
         bg="cabin", tr="cut", move="push"),
    # 32 only his black tie with a tie clip
    shot("Solo", *dossier(art("redClue(clipTie(540, 960, 1.4*k, -8))", reveal=(540, 900))), label("LA CORBATA", None, 540, 280, size=54),
         bg="dossier", tr="cut", move="push"),
    # 33 the FBI searches for years (flashlights in the woods)
    shot("FBI", *agent(300, 1640, 1.4, "determined", flip=True, lookAt=(800, 1500)), *agent(780, 1660, 1.4, "worried", lookAt=(300, 1500)),
         art("light(380, 1200, 900, '#fff2c4', {cone: [20, 30], spill: 0.4})"), art("light(700, 1220, 900, '#fff2c4', {cone: [160, 30], spill: 0.4})"),
         *forest(dark=0.86), label("BÚSQUEDA DEL FBI", None, 540, 280, size=54), bg="forest", tr="wipe", move=("pan", 120)),
    # 34 no body, no parachute
    shot("Ni", *forest(dark=0.82), label("SIN CUERPO", "cuerpo", 540, 640, size=70), label("SIN PARACAÍDAS", "paracaídas", 540, 820, size=70), bg="forest", tr="cut", move="push"),
    # 35 and of the 10,000 bills, not one turns up
    shot("diez", *dossier(art("cashStack(540, 1250, 1.2, {n: 6})"), art("filmRoll(560, 1500, 0.9, 0, 320)")),
         label("10.000 BILLETES", "diez", 540, 280, size=58), stamp("NINGUNO", "ninguno", x=540, y=760, col=INKC), bg="dossier", tr="cut"),
    # 36 until 1980 (the river bank on a grey day)
    shot("Hasta", label("1980", "Hasta", 540, 520, size=150, col="#1c2430"), bg="riverBank", tr="wipe", move="push"),
    # 37 an 8-year-old boy plays on the river bank
    shot("niño", guy(x=540, y=1620, sc=1.0, expr="curious", body="#e0b23a", legs="#2b4a7a", skin="#ecd6bd", lookAt=(300, 1600)),
         art("slickHair(540, 1620, 1.0, '#8a6a40')"), label("RÍO COLUMBIA", None, 540, 280, size=56, col="#2a3550"), bg="riverBank", tr="cut", move=("pan", 100)),
    # 38 he rakes the sand...
    shot("Rastrilla", guy(x=640, y=1620, sc=1.1, expr="curious", body="#e0b23a", legs="#2b4a7a", skin="#ecd6bd", lookAt=(420, 1650)),
         art("slickHair(640, 1620, 1.1, '#8a6a40')"), art("rake(450, 1660, 1.0, 32 + 8 * Math.sin(t * 5))"), bg="riverBank", tr="cut", cam=(1.2, 1.3), focus=(560, 1400)),
    # 39 ...and rotting bills appear
    shot("aparecen", art("rottenBills(540, 1100, 1.4*k)", at="billetes", reveal=(540, 1060)), bg="riverBank", tr="cut", cam=(1.1, 1.2), focus=(540, 1100)),
    # 40 almost 6,000 dollars: Cooper's
    shot("Casi", art("rottenBills(540, 1100, 1.4)"), label("US$ 5.800", "seis", 540, 560, size=110, col="#1c2430"),
         label("SON DE COOPER", "Son", 540, 1420, size=64, col="#1c2430"), bg="riverBank", tr="cut", move="push"),
    # 41 the rest never turned up (the river at night, fog)
    shot("resto", art("fogBand(1100, 30, {op: 0.35, h: 300})"), art("light(760, 300, 1300, '#9fc3ff', {k: 0.75})"), art("darkness(0.78)"),
         label("+ US$ 190.000 PERDIDOS", None, 540, 280, size=48), bg="riverBank", tr="cut", move="pull"),
    # 42 and the name? (the poster again; the host reacts, small, lit by his phone)
    shot("nombre", *dossier(art("wantedPoster(600, 900, 1.15, 3)")), *host(180, 1720, 0.9, "confused", lookAt=(600, 900)), bg="dossier", tr="cut"),
    # 43 he had said Dan Cooper
    shot("había", *cabin(*seated(expr="smug", lookAt=(540, 700))), label("«DAN COOPER»", "Dan", 540, 290, size=62), bg="cabin", tr="cut", cam=(1.3, 1.38), focus=(540, 1200)),
    # 44 but a reporter in a hurry (night newsroom, typewriter)
    shot("Pero", *reporter(330, 1440, 1.8, "determined", flip=True, lookAt=(700, 1250)), art("desk1940(1400, {depth: 130})"),
         art("typewriter(720, 1360, 1.2, t)"), art("deskLamp(930, 1335, 1)"),
         art("light(930, 1175, 1100, '#ffb347', {cone: [95, 110], spill: 0.7, spillK: 0.95, spillAt: [-300, -250], cut: 1415})"), art("darkness(0.86)"),
         art("''", at="apurado", sfx="tick()"), art("''", at="apurado+0.25", sfx="tick()"), art("''", at="apurado+0.5", sfx="tick()"), label("REDACCIÓN · 1971", None, 540, 280, size=50), bg="office1940", tr="cut"),
    # 45 ...wrote "D. B." (the notepad, the error circled in red)
    shot("escribió", *dossier(art("notepad(540, 960, 1.2*k, -3, ['DAN COOPER', 'D. B. COOPER'], {circle: 1, circleW: 4})", reveal=(540, 960))),
         bg="dossier", tr="cut", move="push"),
    # 46 TWIST: a simple error (silence beat, stamp, zoom)
    shot("simple", *dossier(art("notepad(540, 960, 1.2, -3, ['DAN COOPER', 'D. B. COOPER'], {circle: 1, circleW: 4})"),
                            art("newsClip(250, 1450, 0.55, -10, 'COOPER', '1971')", at="leyenda"), art("newsClip(830, 1460, 0.55, 8, 'COOPER', '1972')", at="leyenda+0.2")),
         hush("error"), stamp("ERROR", "error", x=560, y=640, col=INKC, ang=-10), shake("error", amp=12), bg="dossier", tr="zoom", focus=(540, 960), move="pull"),
    # 47 since then, 727s carry a lock on that stair
    shot("Desde", *storm(art("jet727(600, 960, 1.0, t, {stair: 0})"), dark=0.66, rain=0.8), label("BOEING 727", None, 540, 280, size=58),
         bg="stormSky", tr="wipe", move="push"),
    # 48 the "Cooper vane" (close on the hinge: the red vane)
    shot("traba", *storm(art("jet727(900, 960, 1.0, t, {stair: 0, vane: 1})"), dark=0.6, rain=0.8),
         label("ALETA COOPER", "aleta", 540, 420, size=60), bg="stormSky", tr="cut", cam=(1.6, 1.75), focus=(548, 1010)),
    # 49 2016: the FBI stops looking
    shot("2016", *dossier(art("fileFolder(540, 960, 1.3, -3, {title: 'CASO COOPER'})")), label("2016", None, 330, 280, size=64),
         label("CASO SUSPENDIDO", "buscarlo", 540, 1340, size=60, col=INKC), shake("buscarlo", amp=8), bg="dossier", tr="wipe", move="push"),
    # 50 to this day nobody knows... (the parachute disappears in the fog)
    shot("hasta", *storm(art("parachute(540, 760 + 90 * (t - T.cut[hasta]), 0.7, t, {op: 1 - prog(t, T.cut[hasta] + 0.8, T.cut[hasta] + 2)})"),
                         art("fogBand(1100, 40, {op: 0.35, h: 360})"), dark=0.76), bg="stormSky", tr="cut"),
    # 51 loop: ...who the man was who... (hard cut back to the hook frame: the video ends here)
    shot("quién", *cabin(*cooper(600, 1600, 1.7, "smug", lookAt=(540, 760), rim=("#ffd27a", 540, 600)), art(CASE),
                 art("light(290, 1420, 520, '#ffd27a', {k: 0.7, glow: 0.2})"), dark=0.85),
         bg="cabin", tr="match", focus=(600, 1150), move="push"),
]

# T.cut[anchor] -> T.cutN (shot index by its anchor word), so inserting shots never breaks the timing references
_IDX = {}
for _i, _sh in enumerate(SHOTS):
    _IDX.setdefault(_sh["at"], _i)
for _sh in SHOTS:
    for _it in _sh["items"]:
        if _it.get("kind") == "art":
            _it["code"] = __import__("re").sub(r"T\.cut\[([^\]]+)\]", lambda m: f"T.cut{_IDX[m.group(1)]}", _it["code"])
