# Historias Club: the 5 new backgrounds, each lit by ONE light + the vignette (style check, no voice).
# Render: cd engine && for t in 0.6 1.6 2.6 3.6 4.6; do python3 still.py ../historias-club/tests/test-backgrounds.py /tmp/bg-$t.png $t; done
STYLE = dict(cel=1, grain=1, boil=1, vignette=0.8)
END = 6
SHOTS = [
    shot(0, *host(330, 1700, 1.1, "worried", lookAt=(170, 1050)),
         art("light(700, 520, 1050, '#9fc3ff', {k: 0.85, spill: 0})"), art("eyesInDark(150, 1060, 1.2)"),
         bg="nightRoom", tr="cut"),
    shot(1, *spy(560, 1600, 1.6, "worried", lookAt=(760, 330)),
         art("light(760, 330, 1300, '#9fc3ff', {k: 0.8})"), art("fogBand(1430, 25)"),
         bg="forest", tr="cut"),
    shot(2, *spy(640, 1640, 1.7, "flat", rim=("#ffd27a", 790, 532), cast=(790, 532, 1.1)),
         art("light(790, 532, 1300, '#ffd27a', {cone: [90, 80], spill: 0.62, spillK: 0.85, flicker: 0.6})"), art("rainStreaks(1.2)"),
         bg="street", tr="cut"),
    shot(3, *spy(540, 1430, 1.8, "smug", lookAt=(540, 330)),
         art("light(540, 330, 1250, '#ffb347', {cone: [90, 95], spill: 0.7, spillK: 0.9})"), art("dustMotes(540, 700, 200)"),
         bg="bar", tr="cut"),
    shot(4, *spy(520, 1620, 1.8, "worried", rim=("#ffd27a", 540, 300), cast=(540, 300, 1.25)),
         art("light(540, 300, 1250, '#ffd27a', {sway: 60, flicker: 1, spill: 0.7})"),
         bg="bunker", tr="cut"),
]
