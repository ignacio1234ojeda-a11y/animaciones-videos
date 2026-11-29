# Historias Club engine test clip (NOT for publishing): Spanish voice, captions, noir music, lighting, host, silence beat.
# Render: cd engine && python3 make.py ../historias-club/tests/test-clip-engine.py --video hc-test
SCRIPT = [
    "¿Sabías que este hombre engañó a *Hitler*?",
    "Es 1941, en Lisboa. Un espía escribe informes secretos.",
    "Dice que está en Londres… pero nunca pisó *Inglaterra*.",
    "Y los alemanes le creían todo.",
    "Seguí a Historias Club.",
]
VOICE, LANG = "gemini:Orus", "es"   # Gemini TTS (user key in ~/.config/hc/google_key, never in the repo)
MUSIC, CAPTIONS_STYLE = "noir", "historias"
STYLE = dict(cel=1, grain=1, boil=1, vignette=0.8)
LAMP = (790, 1175)
SHOTS = [
    shot(0,
         *spy(450, 1437, 1.9, "smug", flip=True, lookAt=(610, 1345), rim=("#ffd27a", *LAMP), cast=(*LAMP, 1.55),
              ch=[("hombre", dict(lookAt=(540, 700)))]),
         art("desk1940(1400, {depth: 130})"), art("folderStack(190, 1335, 0.9)"),
         art("redClue(telegram(610, 1345, 0.8, -8))"), art("ashtray(860, 1362, 0.8, t)"), art("deskLamp(790, 1335, 1.1)"),
         art("light(790, 1175, 1100, '#ffb347', {cone: [95, 120], flicker: 1, spill: 0.7, spillK: 0.95, spillAt: [-220, -300], glow: 0.38, cut: 1415})"),
         art("darkness(0.88)"), art("dustMotes(740, 1060, 200)"),
         label("¿Engañó a Hitler?", None, 540, 300, size=70),
         bg="office1940", move="push"),
    shot("1941",
         *spy(560, 1640, 1.7, "flat", rim=("#ffd27a", 790, 532), cast=(790, 532, 1.1), ch=[("espía", dict(lookAt=(900, 900)))]),
         art("light(790, 532, 1300, '#ffd27a', {cone: [90, 80], spill: 0.62, spillK: 0.85, flicker: 0.6})"), art("rainStreaks(1.2)"),
         label("LISBOA · 1941", None, 330, 250, size=52),
         bg="street", tr="wipe", move=("pan", 160)),
    shot("Dice",
         *spy(540, 1430, 1.8, "smug", lookAt=(540, 330), ch=[("pero", dict(expr="flat"))]),
         art("light(540, 330, 1250, '#ffb347', {cone: [90, 95], spill: 0.7, spillK: 0.9})"), art("dustMotes(540, 700, 200)"),
         stamp("FALSO", "nunca", x=600, y=560),
         bg="bar", tr="cut", move="push"),
    shot("Y",
         *spy(520, 1540, 1.8, "smug", rim=("#ffd27a", 540, 300), cast=(540, 300, 1.25)),
         art("light(540, 300, 1400, '#ffd27a', {sway: {amp: 70, t0: T.cut3 + 0.6}, flicker: 1, spill: 0.7})"),
         hush("alemanes"), shake("alemanes", amp=10),
         bg="bunker", tr="cut", move="pull"),
    shot("Seguí",
         *host(540, 1650, 1.6, "smug", pose="wave", lookAt=(540, 900)),
         art("light(700, 520, 900, '#9fc3ff', {cone: [115, 70], k: 0.8, spill: 0.4})"),
         bg="nightRoom", tr="whip"),
]
