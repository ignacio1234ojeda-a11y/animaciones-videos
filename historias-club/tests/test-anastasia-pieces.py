# still.py test sheet for the Anastasia / Anna Anderson pieces (numeric anchors, no voice)
STYLE = dict(cel=1, grain=1, boil=1, vignette=0.8)
END = 10
SKIN_A, HAIR_A, GOWN = "#e6c4a0", "#4a3424", "#c9ccd2"
HOSP = "light(540, 250, 1350, '#dfefff', {cone: [90, 100], spill: 0.65, spillK: 0.9, flicker: 0.15})"
STREET_LIGHT = "light(790, 532, 1350, '#ffd27a', {cone: [100, 60], spill: 0.7, spillK: 0.95, spillAt: [-200, 700], glow: 0.3})"
BULB = "light(540, 300, 1300, '#ffd27a', {cone: [90, 95], spill: 0.6, spillK: 0.85, flicker: 0.5})"
ROOM_LIGHT = "light(380, 1180, 1150, '#ffb347', {flicker: 1, spill: 0.75, spillK: 0.95, spillAt: [140, 250], glow: 0.35})"
MOONROOM = "light(700, 520, 1300, '#9fc3ff', {spill: 0.7, spillK: 0.92, spillAt: [-240, 820], glow: 0.22})"
FOREST_MOON = "light(760, 330, 1400, '#9fc3ff', {spill: 0.7, spillK: 0.92, spillAt: [-220, 900], glow: 0.25})"
ANA = "{hair: '#8a6440', dress: '#f2efe6', pearls: 1, cap: 'ANASTASIA · 1914'}"
def anna(x, y, sc, expr="flat", dress="#4a4258", hat=False, hair=HAIR_A, crown=False, **kw):
    it = [guy(x=x, y=y, sc=sc, expr=expr, body=dress, legs="#3a3240", skin=SKIN_A, **kw), art(f"dressSkirt({x}, {y}, {sc}, '{dress}')"), art(f"longHair({x}, {y}, {sc}, '{hair}')")]
    if hat: it.append(art(f"clocheHat({x}, {y}, {sc}, '#3a2a3a')"))
    if crown: it.append(art(f"crown({x}, {round(y - 392 * sc, 1)}, {round(0.85 * sc, 3)})"))
    return it
D = [art("light(540, 760, 1350, '#ffd27a', {k: 1, glow: 0.25})"), art("darkness(0.8)")]
SHOTS = [
    shot(0, *D, art(f"portraitPhoto(290, 900, 0.95, -5, {ANA})"), art("portraitPhoto(760, 960, 0.95, 5, {cap: 'BERLÍN · 1920', scar: 1})"), label("¿LA MISMA MUJER?", None, 540, 300, size=66), bg="dossier"),
    shot(1, art("woodTable(540, 1700, 0.9)"), *anna(560, 1720, 1.9, "smug", pose="hips", crown=True, rim=("#ffb347", 380, 1180)), art("urn(760, 1440, 0.6)"), art("lantern(380, 1300, 0.6, t)"), art(ROOM_LIGHT), art(MOONROOM), art("darkness(0.82)"), bg="nightRoom"),
    shot(2, *officer(330, 1700, 1.45, "worried", uniform="#2c3a5a", cap="#1f2a44", flip=True), *anna(700, 1700, 1.45, "worried", dress="#5a5a6a", hat=True), art("fogBand(1300, 16, {})"), art(STREET_LIGHT), art("darkness(0.8)"), bg="canal"),
    shot(3, *D, art("familyPhoto(540, 880, 1.3, -3, {cap: 'LOS ROMÁNOV', ring: 5})"), bg="dossier"),
    shot(4, *D, art("dnaGel(540, 880, 1.12, {cmp: 2, match: 1, p: 1})"), bg="dossier"),
    shot(5, *D, art("dnaGel(540, 880, 1.12, {cmp: 0, p: 1, no: 1})"), art("portraitPhoto(780, 1300, 0.5, 4, {scarf: '#7a6a5a', dress: '#5a5048', scar: 1})"), bg="dossier"),
    shot(6, art("redClue(sampleJar(540, 1500, 1.5, {red: 1}))"), art("hospitalBed(800, 1480, 0.75, t, {})"), art(HOSP), art("darkness(0.8)"), bg="hospital"),
    shot(7, art("woodTable(540, 1720, 0.85)"), *[art(f"grenade({x}, 1440, 0.42, {a})") for x, a in ((300, 82), (430, 96), (610, 86), (760, 100))], art(BULB), art("darkness(0.84)"), bg="bunker"),
    shot(8, art("digPit(540, 1520, 1.0, {box: 1})"), art("lantern(260, 1500, 0.7, t)"), art("light(260, 1420, 1100, '#ffb347', {flicker: 1, spill: 0.8, spillK: 0.95, spillAt: [260, 60], glow: 0.35})"), art(FOREST_MOON), art("darkness(0.82)"), bg="forest"),
    shot(9, art("desk1940(1400, {depth: 130})"), art("deskLamp(790, 1335, 1.1)"), art("light(790, 1175, 1100, '#ffb347', {cone: [95, 120], flicker: 1, spill: 0.7, spillK: 0.95, spillAt: [-220, -300], glow: 0.38, cut: 1415})"), art("darkness(0.86)"), bg="office1927"),
]
