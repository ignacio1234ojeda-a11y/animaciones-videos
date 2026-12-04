# still.py test sheet for the Mona Lisa pieces (numeric anchors, no voice)
STYLE = dict(cel=1, grain=1, boil=1, vignette=0.8)
END = 8
SMOCK, SKIN = "#f2f0ea", "#e2c09a"
LOUVRE_LIGHT = "light(540, 240, 1450, '#ffd9a0', {cone: [90, 70], spill: 0.75, spillK: 0.95, spillAt: [0, 520], glow: 0.3})"
STAIRS_LIGHT = "light(300, 560, 1250, '#ffb347', {flicker: 1, spill: 0.75, spillK: 0.95, spillAt: [220, 520], glow: 0.35})"
ROOM_LIGHT = "light(430, 1080, 1100, '#ffb347', {flicker: 1, spill: 0.75, spillK: 0.95, spillAt: [0, 200], glow: 0.35})"
def peru(x, y, sc, expr="smug", smock=True, **kw):
    it = [guy(x=x, y=y, sc=sc, expr=expr, body=SMOCK if smock else "#5a4a3a", legs="#3a3a44", skin=SKIN, **kw), art(f"slickHair({x}, {y}, {sc}, '#1e1610')"), art(f"moustache({x}, {y}, {sc})")]
    if smock: it.append(art(f"workSmock({x}, {y}, {sc})"))
    return it
SHOTS = [
    shot(0, art("monaLisa(540, 700, 1.0, {pegs: 1, glass: 1})"), *peru(820, 1700, 1.4, "smug", lookAt=(540, 700)), art(LOUVRE_LIGHT), art("darkness(0.82)"),
         label("¿POR QUÉ ES TAN FAMOSA?", None, 540, 290, size=56), bg="louvre"),
    shot(1, art("monaLisa(820, 1300, 0.55, {frame: 0, ang: -70})"), art("monaLisa(330, 1230, 0.6, {frameOnly: 1, ang: 8})"), *peru(560, 1720, 1.4, "worried", lookAt=(330, 1230)),
         art(STAIRS_LIGHT), art("darkness(0.84)"), bg="stairs"),
    shot(2, art("redClue(woodTrunk(430, 1560, 0.9, {open: 1, show: 1}))"), art("woodTable(430, 1600, 1.0)"), *spy(820, 1700, 1.5, "flat", coat="#5a5048", hat="#2a2a30", lookAt=(430, 1270)),
         art("lantern(330, 1180, 0.6, t)"), art(ROOM_LIGHT), art("darkness(0.84)"), bg="nightRoom"),
    shot(3, art("printCard(540, 900, 1.15, -3, {hi: 1})"), art("light(540, 760, 1350, '#ffd27a', {k: 0.95, glow: 0.25})"), art("darkness(0.8)"), bg="dossier"),
    shot(4, art("monaLisa(540, 700, 1.0, {empty: 1})"), *[guy(x=160 + i * 190, y=1720, sc=1.0, expr="surprised", body=c, legs="#2a2a33", lookAt=(540, 700), skin="#e2c4a6") for i, c in enumerate(("#5a4a6a", "#3e5a7a", "#6a5040", "#4a5a4a", "#5a3a3a"))],
         guy(x=860, y=1500, sc=1.2, expr="surprised", body="#4a4a5a", lookAt=(540, 700)), art("beret(860, 1500, 1.2, '#2a2a3a')"), art(LOUVRE_LIGHT), art("darkness(0.8)"), bg="louvre"),
    shot(5, guy(x=540, y=1500, sc=1.8, expr="flat", body="#f2f0ea", legs="#2a2a33", skin="#e0bf9c"), art("sailorStripes(540, 1500, 1.8)"), art("slickHair(540, 1500, 1.8, '#121014')"),
         art("desk1940(1400, {depth: 130})"), art("deskLamp(790, 1335, 1.1)"),
         art("light(790, 1175, 1100, '#ffb347', {cone: [95, 120], flicker: 1, spill: 0.7, spillK: 0.95, spillAt: [-220, -300], glow: 0.38, cut: 1415})"), art("darkness(0.86)"),
         label("PABLO PICASSO", None, 540, 280, size=60), bg="office1940"),
    shot(6, *peru(520, 1720, 1.5, "smug", smock=False, lookAt=(900, 900)), art("fedora(520, 1720, 1.5, '#2a2a30')"), art("monaLisa(700, 1420, 0.42, {frame: 0, ang: 4})"),
         art("light(790, 532, 1300, '#ffd27a', {cone: [100, 60], spill: 0.7, spillK: 0.95, spillAt: [-200, 700], glow: 0.3})"), art("darkness(0.82)"), bg="street"),
    shot(7, guy(x=360, y=1437, sc=1.7, expr="surprised", body="#2c2c36", skin="#e6c9a8", lookAt=(620, 1240)), art("suitTie(360, 1437, 1.7)"), art("glassesRound(360, 1437, 1.7)"),
         art("monaLisa(640, 1230, 0.42, {frame: 0, ang: -4})"), art("magnifier(690, 1160, 1.0, -25)"), art("desk1940(1400, {depth: 130})"),
         art("light(790, 1175, 1100, '#ffb347', {cone: [95, 120], flicker: 1, spill: 0.7, spillK: 0.95, spillAt: [-220, -300], glow: 0.38, cut: 1415})"), art("darkness(0.86)"),
         label("FLORENCIA · 1913", None, 540, 280, size=56), bg="office1913"),
]
