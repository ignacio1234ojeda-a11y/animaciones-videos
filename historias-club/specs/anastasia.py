# Historias Club #12 — Anna Anderson: la mujer que juró ser Anastasia Románov durante más de 60 años.
# Facts checked 2026-12-05 (Wikipedia "Anna Anderson", History.com "Anastasia arrives in the United States"):
# Romanov family shot in a basement in Yekaterinburg, July 1918; rumours that Anastasia survived. 27 Feb 1920: a police sergeant
# pulls a young woman out of the Landwehr Canal in Berlin; no papers, refuses to say who she is -> Dalldorf asylum as "Fräulein
# Unbekannt". In 1922 a fellow patient (Clara Peuthert) says she is a Russian grand duchess; she then claims to be Anastasia. Scars on
# her head and body; her story: a soldier rescued her wounded that night. Many émigrés believe her. 1925: the Tsar's sister Olga visits
# and later denies it (so does the tutor Gilliard). 1927: Ernst Ludwig of Hesse (Anastasia's uncle) hires detective Martin Knopf ->
# she is Franziska Schanzkowska, a Polish factory worker missing from her Berlin lodgings since early 1920; in WWI a grenade fell from
# her hand in a munitions factory and exploded, injuring her head (declared insane Sep 1916). May 1927 her brother Felix: "strong
# resemblance"; she and her supporters deny it. 1928 New York: booked into a hotel as "Mrs. Anderson" -> Anna Anderson. Lawsuits
# 1938-1970 (longest in German history), ended "neither established nor refuted". Died 12 Feb 1984 (Charlottesville, Virginia),
# cremated the same day. 1979 bowel surgery at Martha Jefferson Hospital: tissue kept. 1994 mtDNA: no match with the Romanov remains /
# Prince Philip; match with Karl Maucher (Schanzkowska's family). 2007: remains of Alexei and the last daughter found -> none survived.
# Demand: TikTok topic page "La historia de Anastasia Romanov" (es) + Spanish TikToks (@la_memoria_historica "Anastasia Románov: mito
# y realidad", @dradyanabunny "¿Quién fue Anna Anderson?") + Noticias Caracol "lo más trinado" piece on the myth.
# Render: cd engine && python3 make.py ../historias-club/specs/anastasia.py --video anastasia
SCRIPT = [
    "Durante sesenta años, esta mujer juró ser una princesa *asesinada*.",
    "Seguro viste la película *Anastasia*.",
    "Casi nadie sabe quién era ella *realmente*.",
    "Rusia, julio de *1918*.",
    "Fusilan al zar y a su familia en un *sótano*.",
    "Pero corre un rumor: Anastasia *sobrevivió*.",
    "Berlín, *1920*. Sacan a una joven de un canal.",
    "No dice su nombre y la internan como «la *Desconocida*».",
    "Otra paciente jura que es una princesa *rusa*.",
    "Y ella dice: soy *Anastasia*.",
    "Tiene cicatrices en la *cabeza*.",
    "Y dice que un soldado la salvó esa *noche*.",
    "Mucha gente le *cree*.",
    "Pero su tía la visita y dice que no es *ella*.",
    "Y acá todo se da *vuelta*.",
    "En 1927, un tío de Anastasia contrata a un *detective*.",
    "Y el detective le pone nombre: Franziska *Schanzkowska*.",
    "Una obrera polaca, desaparecida en *1920*.",
    "En la guerra, una granada le explotó en la fábrica y la hirió en la *cabeza*.",
    "Hasta su hermano la ve y dice que es muy *parecida*.",
    "Ella lo niega, y sus seguidores *también*.",
    "En Nueva York se registra en un hotel como señora *Anderson*.",
    "Su caso dura treinta y dos años en los tribunales *alemanes*.",
    "Y en 1970, los jueces dicen: ni sí, ni *no*.",
    "Muere en 1984 y la creman ese mismo *día*.",
    "Su secreto parecía *perdido*.",
    "Pero en 1979 la operaron, y el hospital guardó una *muestra*.",
    "En 1994, comparan su ADN con el de los *Románov*.",
    "No *coincide*.",
    "Coincide con la familia de Franziska *Schanzkowska*.",
    "El detective tenía razón desde *1927*.",
    "En 2007 aparecen los dos hijos que *faltaban*.",
    "Anastasia nunca salió de ese *sótano*.",
    "Y aun así, ella nunca dejó de *jurarlo*.",
]
VOICE, LANG = "gemini:Orus", "es"
MUSIC, CAPTIONS_STYLE = "tension", "historias"
STYLE = dict(cel=1, grain=1, boil=1, vignette=0.8)

INKC = "#2a2420"
SKIN_A, HAIR_A, GOWN = "#e6c4a0", "#4a3424", "#c9ccd2"
HOSP = "light(540, 250, 1350, '#dfefff', {cone: [90, 100], spill: 0.65, spillK: 0.9, flicker: 0.15})"
BULB = "light(540, 300, 1300, '#ffd27a', {cone: [90, 95], spill: 0.6, spillK: 0.85, flicker: 0.5})"
STREET_LIGHT = "light(790, 532, 1350, '#ffd27a', {cone: [100, 60], spill: 0.7, spillK: 0.95, spillAt: [-200, 700], glow: 0.3})"
OFFICE_LIGHT = "light(790, 1175, 1100, '#ffb347', {cone: [95, 120], flicker: 1, spill: 0.7, spillK: 0.95, spillAt: [-220, -300], glow: 0.38, cut: 1415})"
ROOM_LIGHT = "light(380, 1180, 1150, '#ffb347', {flicker: 1, spill: 0.75, spillK: 0.95, spillAt: [140, 250], glow: 0.35})"
MOONROOM = "light(700, 520, 1300, '#9fc3ff', {spill: 0.7, spillK: 0.92, spillAt: [-240, 820], glow: 0.22})"
FOREST_MOON = "light(760, 330, 1400, '#9fc3ff', {spill: 0.7, spillK: 0.92, spillAt: [-220, 900], glow: 0.25})"
HALL = "light(540, 540, 1250, '#ffd27a', {spill: 0.68, spillK: 0.92, flicker: 0.3, glow: 0.3})"
COURT = "light(540, 330, 1400, '#ffd27a', {cone: [90, 95], spill: 0.62, spillK: 0.88, flicker: 0.2, glow: 0.28})"
BAR = "light(540, 330, 1300, '#ffb347', {cone: [90, 70], spill: 0.6, spillK: 0.85, flicker: 0.3, glow: 0.3})"
SCREEN = "light(540, 600, 1250, '#eef3ff', {k: 0.95, glow: 0.22, flicker: 0.08})"
ANA = "{hair: '#8a6440', dress: '#f2efe6', pearls: 1, cap: 'ANASTASIA · 1914'}"
FRANZ = "scarf: '#7a6a5a', dress: '#5a5048'"


def anna(x, y, sc, expr="flat", dress="#4a4258", hat=False, hair=HAIR_A, crown=None, **kw):
    """Anna Anderson: long dark hair, 1920s dress (gown in the asylum); clocheHat outside; crown=anchor -> a crown pops on her head"""
    it = [guy(x=x, y=y, sc=sc, expr=expr, body=dress, legs="#3a3240", skin=SKIN_A, **kw), art(f"dressSkirt({x}, {y}, {sc}, '{dress}')"),
          art(f"longHair({x}, {y}, {sc}, '{hair}')")]
    if hat: it.append(art(f"clocheHat({x}, {y}, {sc}, '#3a2a3a')"))
    if crown: it.append(art(f"crown({x}, {round(y - 392 * sc, 1)}, {round(0.85 * sc, 3)})", at=crown))
    return it


def woman(x, y, sc, expr="flat", dress="#2e2a3a", hair="#6a4a30", hat=None, **kw):
    it = [guy(x=x, y=y, sc=sc, expr=expr, body=dress, legs="#2a2a33", skin="#e2c4a6", **kw), art(f"dressSkirt({x}, {y}, {sc}, '{dress}')"),
          art(f"longHair({x}, {y}, {sc}, '{hair}')")]
    if hat: it.append(art(f"clocheHat({x}, {y}, {sc}, '{hat}')"))
    return it


def franz(x, y, sc, expr="flat", **kw):
    """Franziska Schanzkowska in the munitions factory: work dress + knit cap"""
    return [guy(x=x, y=y, sc=sc, expr=expr, body="#5a5048", legs="#3a3240", skin=SKIN_A, **kw), art(f"dressSkirt({x}, {y}, {sc}, '#5a5048')"),
            art(f"longHair({x}, {y}, {sc}, '{HAIR_A}')"), art(f"knitHat({x}, {y}, {sc}, '#7a6a5a')")]


def police(x, y, sc, expr="flat", **kw):
    return officer(x, y, sc, expr, uniform="#2c3a5a", cap="#1f2a44", **kw)


def soldier(x, y, sc, expr="determined", **kw):
    return officer(x, y, sc, expr, uniform="#5d6352", cap="#4a5044", **kw)


def uncle(x, y, sc, expr="worried", **kw):
    """Grand Duke of Hesse (Anastasia's uncle): dark suit, grey hair and moustache"""
    return [guy(x=x, y=y, sc=sc, expr=expr, body="#2c2c36", skin="#e6c8a4", **kw), art(f"suitTie({x}, {y}, {sc})"),
            art(f"slickHair({x}, {y}, {sc}, '#9a9aa2')"), art(f"moustache({x}, {y}, {sc}, '#8a8a90')")]


def detective(x, y, sc, expr="flat", **kw):
    return spy(x, y, sc, expr, coat="#5a5048", hat="#2a2a30", skin="#e2c4a6", **kw)


def brother(x, y, sc, expr="curious", **kw):
    return [guy(x=x, y=y, sc=sc, expr=expr, body="#5a4a3a", legs="#2a2a33", skin="#e2c4a6", **kw), art(f"knitHat({x}, {y}, {sc}, '#6a5040')"),
            art(f"moustache({x}, {y}, {sc})")]


def doctor(x, y, sc, expr="flat", **kw):
    return [guy(x=x, y=y, sc=sc, expr=expr, body="#f2f0ea", legs="#3a3a44", skin="#e6c8a4", **kw), art(f"labCoat({x}, {y}, {sc})"),
            art(f"glassesRound({x}, {y}, {sc})")]


CROWD = [(150, "#5a4a6a"), (300, "#3e5a7a"), (780, "#6a5040"), (930, "#4a5a4a")]


def crowd(y=1760, sc=0.9, expr="surprised", look=(540, 1000)):
    return [guy(x=x, y=y + (i % 2) * 30, sc=sc, expr=expr, body=c, legs="#2a2a33", skin=("#e2c4a6", "#e8cdb0", "#d9b48e")[i % 3], lookAt=look)
            for i, (x, c) in enumerate(CROWD)]


def dossier(*extra, k=0.95):
    return [art(f"light(540, 760, 1350, '#ffd27a', {{k: {k}, glow: 0.25}})"), art("darkness(0.8)"), *extra]


def hosp(*extra, dark=0.8):
    return [*extra, art(HOSP), art(f"darkness({dark})")]


def office(*extra, dark=0.86, sway=False):
    lt = OFFICE_LIGHT.replace("flicker: 1", "flicker: 1, sway: {amp: 9, t0: T.cut[acá] + 0.9, decay: 1.2, hz: 0.9}") if sway else OFFICE_LIGHT
    return [*extra, art("desk1940(1400, {depth: 130})"), art("deskLamp(790, 1335, 1.1)"), art(lt), art(f"darkness({dark})"), art("dustMotes(740, 1060, 200)")]


def room(*extra, dark=0.85):
    return [art("woodTable(540, 1700, 0.9)"), *extra, art("lantern(380, 1300, 0.6, t)"), art(ROOM_LIGHT), art(MOONROOM), art(f"darkness({dark})")]


def bunker(*extra, dark=0.84, lt=BULB):
    return [*extra, art(lt), art(f"darkness({dark})")]


TABLE_LIGHT = "light(540, 1150, 1150, '#ffd27a', {spill: 0.8, spillK: 0.95, flicker: 0.5, glow: 0.3})"


def canal(*extra, dark=0.8):
    return [*extra, art("fogBand(1300, 16, {})"), art(STREET_LIGHT), art(f"darkness({dark})")]


def gel(o):
    return dossier(art(f"dnaGel(540, 880, 1.12, {o})"), k=1)


def flash(a, x=540, y=1250):
    return art(f"light({x}, {y}, 1700, '#ffffff', {{k: Math.max(0, 1 - (t - A) * 3.2), glow: 0.6}})", at=a, sfx=None)


SHOTS = [
    # 0 hook: Anastasia's 1914 portrait next to Anna's — the question from frame 1
    shot(0, *dossier(art(f"portraitPhoto(290, 900, 0.95, -5, {ANA})"), art("portraitPhoto(760, 960, 0.95, 5, {cap: 'BERLÍN · 1920'})")),
         label("¿LA MISMA MUJER?", None, 540, 300, size=66), bg="dossier", move="push", focus=(540, 930)),
    # 0b this woman swore she was a princess (a crown pops on her head)
    shot("esta", *room(*anna(560, 1720, 1.9, "smug", lookAt=(540, 900), pose="hips", rim=("#ffb347", 380, 1180), crown="princesa"), dark=0.82),
         bg="nightRoom", tr="cut", move="push", focus=(560, 1150)),
    # 1 you surely saw the film Anastasia
    shot("Seguro", art("screenSky(t, {title: 'ANASTASIA', sub: 'LA PELÍCULA', size: 84})"), art(SCREEN), art("darkness(0.8)"),
         bg="cinema", tr="wipe", move="push", focus=(540, 650)),
    # 2 almost nobody knows who she really was (a big ? grows over her face)
    shot("Casi", *dossier(art("portraitPhoto(540, 860, 1.3, -3, {q: prog(t, T.cut[Casi] + 0.5, T.cut[Casi] + 1.3)})")),
         label("¿QUIÉN ERA?", "sabe", 540, 1560, size=64, col=INKC), bg="dossier", tr="cut", move="push"),
    # 3 Russia, July 1918: the family portrait
    shot("Rusia", *dossier(art("familyPhoto(540, 880, 1.3*k, -3, {cap: 'LOS ROMÁNOV'})", reveal=(540, 880))),
         label("RUSIA · JULIO 1918", None, 540, 300, size=58), bg="dossier", tr="wipe", move="push"),
    # 4 the Tsar and his family are shot in a basement (door closes, flash on the wall — off-screen)
    shot("Fusilan", *bunker(art("bgDoor(540, 1480, 1.0, 0.55 * (1 - prog(t, T.cut[Fusilan] + 0.2, T.cut[Fusilan] + 1.0)))"), flash("sótano", 540, 1100)),
         label("EKATERIMBURGO", None, 540, 300, size=56), shake("sótano", amp=10), bg="bunker", tr="cut", move="push", focus=(540, 1150)),
    # 5 but a rumour spreads: Anastasia survived
    shot("Pero", *dossier(art("newsClip(450, 860, 1.15*k, -4, '¿VIVE?', 'RUMORES · 1918')", reveal=(450, 860)),
                          art(f"portraitPhoto(760, 1060, 0.55, 8, {ANA})", at="rumor")),
         label("¿SOBREVIVIÓ?", "sobrevivió", 540, 1580, size=62, col=INKC), bg="dossier", tr="cut", move="push"),
    # 6 Berlin, 1920 (the canal at night)
    shot("Berlín", *canal(), label("BERLÍN · 1920", None, 330, 250, size=60), bg="canal", tr="wipe", move=("pan", 140)),
    # 6b a policeman pulls a young woman out of the canal (she shivers)
    shot("Sacan", *canal(*police(330, 1700, 1.45, "worried", flip=True, lookAt=(700, 1200)),
                         *anna(700, 1700, 1.45, "worried", dress="#5a5a6a", lookAt=(330, 1200), pose="scared")),
         bg="canal", tr="cut", move="push", focus=(520, 1250)),
    # 7 she won't say her name (police sheet full of ???)
    shot("No", *dossier(art("typedSheet(540, 880, 1.1*k, -3, {head: 'POLICÍA · BERLÍN', sub: 'FEBRERO 1920', lines: ['NOMBRE: ???', 'PAPELES: NO', 'ORIGEN: ???']})", reveal=(540, 880)),
                        art("magnifier(520 + 90 * Math.sin(t * 1.3), 760 + 60 * Math.sin(t * 0.9), 1.1, -25)")),
         bg="dossier", tr="cut", move="push"),
    # 7b the asylum: «Miss Unknown»
    shot("internan", *hosp(art("hospitalBed(800, 1480, 0.75, t, {})"), *anna(450, 1720, 1.7, "flat", dress=GOWN, lookAt=(900, 1500))),
         label("«SEÑORITA DESCONOCIDA»", "Desconocida", 540, 280, size=46), bg="hospital", tr="cut", move="push", focus=(450, 1200)),
    # 8 another patient swears she is a Russian princess (crown pops on Anna)
    shot("Otra", *hosp(*woman(270, 1720, 1.45, "surprised", dress=GOWN, hair="#9a7a54", flip=True, lookAt=(780, 1100), pose="point"),
                       *anna(780, 1720, 1.45, "surprised", dress=GOWN, lookAt=(270, 1100), crown="princesa", ch=[("princesa", dict(expr="smug"))])),
         label("«ES UNA PRINCESA»", "princesa", 540, 280, size=56), bg="hospital", tr="cut"),
    # 9 and she says: I am Anastasia
    shot("ella", *hosp(*anna(540, 1740, 2.0, "smug", dress=GOWN, lookAt=(540, 900)), dark=0.78),
         label("«SOY ANASTASIA»", "Anastasia", 540, 280, size=60), bg="hospital", tr="cut", move="push", focus=(540, 1100)),
    # 10 she has scars on her head (the marks appear on her photo, magnifier)
    shot("Tiene", *dossier(art("portraitPhoto(540, 860, 1.3, -3, {scar: prog(t, T.cut[Tiene] + 0.3, T.cut[Tiene] + 1.0)})"),
                           art("magnifier(620 + 30 * Math.sin(t * 1.6), 700 + 20 * Math.sin(t * 1.1), 1.0, -25)")),
         label("CICATRICES", "cicatrices", 540, 1560, size=64, col=INKC), bg="dossier", tr="cut", cam=(1.1, 1.18), focus=(560, 760)),
    # 11 she says a soldier saved her that night (her story: walking out of the woods)
    shot("dice", *soldier(120, 1700, 1.35, ch=[("dice", dict(x=430, pose="walk"))]),
         *anna(300, 1700, 1.3, "worried", dress="#e8e2d6", hair="#8a6440", ch=[("dice", dict(x=650, pose="walk"))]),
         art("fogBand(1350, 18, {})"), art(FOREST_MOON), art("darkness(0.8)"), label("SEGÚN ELLA · 1918", None, 540, 280, size=54),
         bg="forest", tr="wipe", move=("pan", 160)),
    # 12 many people believe her
    shot("Mucha", *anna(540, 1640, 1.5, "smug", lookAt=(540, 1000)), *crowd(look=(540, 1150)), art(HALL), art("darkness(0.8)"),
         label("MUCHOS LE CREEN", "cree", 540, 280, size=58), bg="hotelHall", tr="cut", move="push", focus=(540, 1200)),
    # 13 her aunt visits her (Anna ill in bed)
    shot("Pero", *hosp(art("hospitalBed(640, 1480, 0.9, t, {hair: 1})"), *woman(120, 1720, 1.4, "curious", hat="#3a2a3a", flip=True, lookAt=(500, 1200),
                                                                                 ch=[("visita", dict(x=260, pose="walk"))])),
         label("SU TÍA · 1925", "tía", 540, 280, size=58), bg="hospital", tr="cut", focus=(480, 1200)),
    # 13b ...and says it is not her
    shot("dice", *hosp(*woman(540, 1740, 2.0, "worried", hat="#3a2a3a", lookAt=(900, 1300)), dark=0.78),
         stamp("NO", "ella", x=560, y=740, col="#f2efe6", ang=-8), bg="hospital", tr="cut", move="push", focus=(540, 1100)),
    # 14 RE-HOOK: and here everything turns (the lamp swings over the case folder)
    shot("acá", *office(art("fileFolder(560, 1290, 0.5, -6, {title: 'ANASTASIA'})"), sway=True), shake("vuelta", amp=8),
         bg="office1927", tr="zoom", move="pull"),
    # 15 1927: Anastasia's uncle...
    shot("En", *office(*uncle(330, 1500, 1.7, "worried", lookAt=(700, 1200))), label("EL TÍO DE ANASTASIA · 1927", None, 540, 280, size=46),
         bg="office1927", tr="cut", move="push"),
    # 15b ...hires a detective
    shot("contrata", *office(*uncle(300, 1500, 1.6, "worried", lookAt=(760, 1150)), *detective(1150, 1500, 1.6, "flat", lookAt=(300, 1150), ch=[("contrata", dict(x=760, pose="walk"))])),
         label("UN DETECTIVE", "detective", 540, 280, size=58), bg="office1927", tr="cut", move="push", focus=(540, 1150)),
    # 16 the detective gives her a name: Franziska Schanzkowska (his report opens)
    shot("el", *dossier(art("fileFolder(540, 880, 1.2*k, -3, {open: prog(t, T.cut[el] + 0.3, T.cut[el] + 0.9), title: 'INFORME · 1927'})", reveal=(540, 880)),
                        art(f"portraitPhoto(700, 870, 0.62, 4, {{{FRANZ}}})", at="Franziska")),
         label("FRANZISKA SCHANZKOWSKA", "Franziska", 540, 1560, size=48, col=INKC), bg="dossier", tr="cut", move="push"),
    # 17 a Polish factory worker, missing since 1920
    shot("Una", *dossier(art(f"portraitPhoto(540, 860, 1.3*k, 3, {{{FRANZ}, cap: 'OBRERA POLACA'}})", reveal=(540, 860))),
         label("DESAPARECIDA · 1920", "desaparecida", 540, 1580, size=54, col=INKC), bg="dossier", tr="cut", move="push"),
    # 18 in the war, a grenade factory (1916)
    shot("guerra", *bunker(*franz(540, 1520, 1.45, "flat", lookAt=(540, 1400)), art("woodTable(540, 1640, 0.85)"),
                           *[art(f"grenade({x}, 1360, 0.5, {a})") for x, a in ((290, 82), (440, 96), (620, 86), (780, 100))], lt=TABLE_LIGHT, dark=0.8),
         label("FÁBRICA DE GRANADAS · 1916", None, 540, 280, size=46), bg="bunker", tr="wipe", move="push", focus=(540, 1300)),
    # 18b one exploded (white flash, smoke)
    shot("explotó", *bunker(*franz(540, 1520, 1.45, "surprised", lookAt=(540, 1400), pose="scared"), art("woodTable(540, 1640, 0.85)"),
                            art("fogBand(1250, 40, {})"), flash("explotó", 540, 1350), lt=TABLE_LIGHT, dark=0.8),
         shake("explotó", amp=12), bg="bunker", tr="cut", cam=(1.15, 1.25), focus=(540, 1250)),
    # 18c and wounded her head (the same scars on Franziska's photo)
    shot("hirió", *dossier(art(f"portraitPhoto(540, 860, 1.3, 3, {{{FRANZ}, scar: prog(t, T.cut[hirió] + 0.3, T.cut[hirió] + 1.0)}})")),
         label("HERIDA EN LA CABEZA", "cabeza", 540, 1580, size=54, col=INKC), bg="dossier", tr="cut", cam=(1.1, 1.18), focus=(560, 760)),
    # 19 even her brother sees her: «very much alike»
    shot("Hasta", *brother(300, 1640, 1.5, "curious", flip=True, lookAt=(780, 1100), ch=[("parecida", dict(expr="surprised"))]),
         *anna(780, 1640, 1.5, "flat", hat=True, lookAt=(300, 1100)), art(BAR), art("darkness(0.8)"),
         label("SU HERMANO · 1927", "hermano", 540, 280, size=56), bg="bar", tr="cut", move="push", focus=(540, 1200)),
    # 20 she denies it, and so do her followers
    shot("Ella", *anna(540, 1640, 1.6, "smug", lookAt=(540, 900)), *crowd(expr="flat", look=(540, 900)), art(HALL), art("darkness(0.8)"),
         label("LO NIEGA", "niega", 540, 280, size=64), bg="hotelHall", tr="cut", move="push", focus=(540, 1200)),
    # 21 New York, 1928: a hotel
    shot("Nueva", art("bgDoor(540, 1480, 1.0, 0.4)"), art("doorSign(540, 860, 1.0, 'HOTEL')"),
         *anna(100, 1700, 1.4, "smug", hat=True, ch=[("Nueva", dict(x=400, pose="walk"))]), art(HALL), art("darkness(0.8)"),
         label("NUEVA YORK · 1928", None, 540, 280, size=56), bg="hotelHall", tr="wipe"),
    # 21b she signs the register as «Mrs. Anderson»
    shot("hotel", *dossier(art("notepad(540, 880, 1.05*k, -3, ['HOTEL · 1928', 'HUÉSPED:', 'Sra. ANDERSON'])", reveal=(540, 880))),
         label("ANNA ANDERSON", "Anderson", 540, 1560, size=60, col=INKC), bg="dossier", tr="cut", move="push"),
    # 22 her case lasts 32 years in German courts (calendar pages)
    shot("Su", art("judgeBench(540, 1480, 1.0)"), *[art(f"calendarPage({270 + i * 270}, 820, 0.85*k, '{y}', 'JUICIO', '#3e5a7a', {(-6, 2, 7)[i]})", at=f"Su+{0.25 + 0.5 * i:.2f}") for i, y in enumerate(("1938", "1955", "1970"))],
         art(COURT), art("darkness(0.8)"), label("32 AÑOS", "años", 540, 280, size=64), bg="courtroom", tr="cut", move="push"),
    # 23 1970: the judges say neither yes nor no
    shot("1970", guy(x=540, y=1100, sc=1.3, expr="confused", body="#1c1c22", skin="#e6c8a4", lookAt=(540, 1400)), art("judgeBench(540, 1480, 1.0)"),
         art("gavel(700, 1080, 1.0, -35 * (1 - prog(t, T.cut[1970] + 1.8, T.cut[1970] + 2.0)))"), art(COURT), art("darkness(0.8)"),
         label("NI SÍ, NI NO", "ni", 540, 280, size=64), bg="courtroom", tr="cut", move="push"),
    # 24 she dies in 1984 (her photo by a lantern)
    shot("Muere", *room(art("portraitPhoto(640, 1280, 0.42, 4, {cap: 'ANNA'})")), label("VIRGINIA · 1984", None, 540, 280, size=58),
         bg="nightRoom", tr="wipe", move="push", focus=(560, 1300)),
    # 24b cremated the same day (an urn appears)
    shot("creman", *room(art("portraitPhoto(700, 1280, 0.42, 4, {cap: 'ANNA'})"), art("urn(470, 1440, 0.7)", at="creman+0.3")),
         label("EL MISMO DÍA", "mismo", 540, 280, size=58), bg="nightRoom", tr="cut", move="push", focus=(560, 1300)),
    # 25 her secret seemed lost (the photo fades into the fog)
    shot("secreto", *dossier(art("portraitPhoto(540, 860, 1.25, -3, {fade: prog(t, T.cut[secreto] + 0.2, T.cut[secreto] + 1.6)})"), art("fogBand(900, 30, {})")),
         bg="dossier", tr="cut", move="pull"),
    # 26 but in 1979 she had surgery (Virginia hospital)
    shot("Pero", *hosp(art("hospitalBed(560, 1480, 0.9, t, {})"), art("heartMonitor(880, 1180, 0.8, t)"), *doctor(180, 1720, 1.35, "flat", flip=True, lookAt=(500, 1200))),
         label("VIRGINIA · 1979", None, 540, 280, size=58), bg="hospital", tr="wipe", focus=(500, 1200)),
    # 26b and the hospital kept a sample (red = the clue)
    shot("hospital", *hosp(art("woodTable(540, 1720, 0.8)"), art("redClue(sampleJar(540, 1490, 1.6, {red: 1}))"), dark=0.8),
         label("UNA MUESTRA", "muestra", 540, 280, size=60), bg="hospital", tr="cut", move="push", focus=(540, 1200)),
    # 27 1994: DNA
    shot("1994", *hosp(*doctor(330, 1720, 1.5, "curious", flip=True, lookAt=(760, 1300)), art("woodTable(780, 1720, 0.6)"), art("redClue(sampleJar(780, 1544, 0.8, {red: 1, sub: '1994'}))"),
                       art("magnifier(780 + 40 * Math.sin(t * 1.4), 1330 + 30 * Math.sin(t * 1.1), 1.0, -25)")),
         label("ADN · 1994", None, 540, 280, size=60), bg="hospital", tr="wipe", move="push"),
    # 27b compare it with the Romanovs (lines grow toward the Romanov lane)
    shot("ADN", *gel("{cmp: 0, p: prog(t, T.cut[ADN] + 0.3, T.cut[ADN] + 1.6)}"), bg="dossier", tr="cut", move="push"),
    # 28 it does not match (X)
    shot("No", *gel("{cmp: 0, p: 1, no: prog(t, T.cut[No#2] + 0.1, T.cut[No#2] + 0.4)}"),
         label("NO COINCIDE", "coincide", 540, 1640, size=60, col=INKC), bg="dossier", tr="cut", cam=(1.08, 1.12), focus=(400, 900)),
    # 29 TWIST: it matches Franziska Schanzkowska's family (silence beat, red lines)
    shot("familia", *gel("{cmp: 2, match: 1, p: prog(t, T.cut[familia] + 0.5, T.cut[familia] + 1.4)}"), hush("Franziska"), shake("Schanzkowska", amp=10),
         label("FRANZISKA SCHANZKOWSKA", "Franziska", 540, 1640, size=48, col=INKC), bg="dossier", tr="zoom", move="pull", focus=(620, 900)),
    # 30 the detective was right since 1927
    shot("detective", *office(*detective(540, 1500, 1.7, "smug", lookAt=(540, 1000)), art("fileFolder(820, 1300, 0.45, 6, {title: 'F. S.'})")),
         label("TENÍA RAZÓN · 1927", "razón", 540, 280, size=56), bg="office1927", tr="cut", move="push"),
    # 31 2007: the two missing children are found (a dig in the woods)
    shot("2007", art("digPit(560, 1500, 1.2, {box: prog(t, T.cut[2007] + 0.6, T.cut[2007] + 1.8)})"), art("lantern(260, 1500, 0.7, t)"),
         art("light(260, 1420, 1100, '#ffb347', {flicker: 1, spill: 0.8, spillK: 0.95, spillAt: [260, 60], glow: 0.35})"), art(FOREST_MOON), art("darkness(0.82)"),
         label("2007 · LOS QUE FALTABAN", None, 540, 280, size=50), bg="forest", tr="wipe", move="push", focus=(540, 1400)),
    # 32 Anastasia never left that basement (the family photo, her face circled, fading)
    shot("Anastasia", *bunker(art("familyPhoto(540, 1000, 1.3, -3, {ring: 5, fade: prog(t, T.cut[Anastasia] + 1.2, T.cut[Anastasia] + 2.6)})"), dark=0.82),
         bg="bunker", tr="cut", move="pull", focus=(540, 1000)),
    # 33 loop: and yet she never stopped swearing it (back to the hook)
    shot("aun", *room(*anna(560, 1720, 1.9, "smug", lookAt=(540, 900), pose="hips", rim=("#ffb347", 380, 1180)), dark=0.82),
         bg="nightRoom", tr="cut", move="push", focus=(560, 1150)),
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
