# Onoda piece check (still.py, numeric anchors)
STYLE = dict(cel=1, grain=1, boil=1, vignette=0.8)
UNI, UNI_D, SKIN_J = "#7d7347", "#5e5836", "#e0c09a"
MOON = "light(760, 330, 1450, '#dfe9ff', {spill: 0.72, spillK: 0.92, spillAt: [-220, 900], glow: 0.28})"
def onoda(x, y, sc, expr="determined", rifle=True, **kw):
    it = [guy(x=x, y=y, sc=sc, expr=expr, body=UNI, legs=UNI_D, skin=SKIN_J, **kw), art(f"uniformTunic({x}, {y}, {sc}, '{UNI}')"), art(f"fieldCap({x}, {y}, {sc}, '{UNI}')")]
    if rifle: it.append(art(f"slungRifle({x}, {y}, {sc})"))
    return it
def suzuki(x, y, sc, expr="laugh", **kw):
    return [guy(x=x, y=y, sc=sc, expr=expr, body="#3f6f8a", legs="#2b3a67", skin="#e6c49e", **kw), art(f"shaggyHair({x}, {y}, {sc})"), art(f"packStraps({x}, {y}, {sc})")]
SHOTS = [
    shot(0, *onoda(540, 1560, 1.9, "determined", lookAt=(300, 1100)), art("jungleLeaves(t, 5, 7)"), art(MOON), art("darkness(0.86)"),
         label("¿29 AÑOS DE MÁS?", None, 540, 300, size=64), bg="jungle"),
    shot(2, *suzuki(380, 1640, 1.5, "laugh", lookAt=(800, 1100)), art("yeti(800, 1500, 0.9, t, {sil: 1})"), art("light(800, 330, 1400, '#dfe9ff', {spill: 0.75, spillK: 0.92, spillAt: [-300, 1000], glow: 0.3})"), art("darkness(0.8)"), bg="snowSlope"),
    shot(4, art("phMap(t, {arrow: [4.1, 4.6], ping: 4.7})"), art("light(540, 760, 1350, '#ffd27a', {k: 0.95, glow: 0.25})"), art("darkness(0.8)"), bg="dossier"),
    shot(6, art("nipaHut(560, 1560, 1.1, {lit: 1})"), art("leafletRain(t, 5.0, 18)"), art("muzzleFlash(160, 1000, 1, t, [7.95])"), art(MOON), art("darkness(0.84)"), bg="jungle"),
    shot(8, art("leaflet(540, 880, 1.3, -4, {head: 'AVISO', lines: ['LA GUERRA', 'TERMINÓ', '15 DE AGOSTO'], size: 44})"), art("katana(420, 1360, 0.9, -8)"), art("rifle(560, 1500, 1.0, 4)"),
         art("light(540, 760, 1350, '#ffd27a', {k: 0.95, glow: 0.25})"), art("darkness(0.8)"), bg="dossier"),
    shot(10, art("bulletTrain(300, 1300, 0.9, t, {lit: 1})"), art("panda(800, 1700, 0.8, t)"), art("light(540, 600, 1400, '#cfd8ff', {spill: 0.7, glow: 0.2})"), art("darkness(0.7)"), bg="street"),
]
END = 12
