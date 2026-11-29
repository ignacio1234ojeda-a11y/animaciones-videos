# Historias Club style test frame (no voice): spy in a dark 1941 office, lit only by a desk lamp,
# red telegram on the desk, the spy's shadow on the wall.
# Render: cd engine && python3 still.py ../historias-club/tests/test-office-1941.py ../historias-club/tests/test-office-1941.png 1.2
STYLE = dict(cel=1, grain=1, boil=1)
END = 4
LAMP = (790, 1175)          # bulb of the desk lamp: deskLamp(790, 1335, 1.1) -> y 1335 - 146*1.1
SHOTS = [
    shot(0,
         *spy(450, 1437, 1.9, "smug", flip=True, lookAt=(610, 1345), rim=("#ffd27a", *LAMP), cast=(*LAMP, 1.55)),
         art("desk1940(1400, {depth: 130})"),
         art("folderStack(190, 1335, 0.9)"),
         art("redClue(telegram(610, 1345, 0.8, -8))"),
         art("ashtray(860, 1362, 0.8, t)"),
         art("deskLamp(790, 1335, 1.1)"),
         art("light(790, 1175, 1100, '#ffb347', {cone: [95, 120], flicker: 1, spill: 0.7, spillK: 0.95, spillAt: [-220, -300], glow: 0.38, cut: 1415})"),
         art("darkness(0.88)"), art("vignette(0.8)"),
         art("dustMotes(740, 1060, 200)"),
         bg="office1940", move="push"),
]
