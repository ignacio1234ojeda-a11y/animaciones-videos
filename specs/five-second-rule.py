# Myth short: the five-second rule (engine v4)
SCRIPT = [
    "Is your dropped food safe for five seconds?",
    "Nope!",
    "Scientists at Rutgers dropped food over two thousand five hundred times.",
    "Germs jumped on in less than one second.",
    "Juicy watermelon grabbed the most.",
    "Dry gummy candy grabbed the least.",
    "And the biggest surprise? Carpet passed fewer germs than tile.",
    "So next time you drop a cookie... aim for the rug.",
]
MUSIC = "upbeat"
STYLE = dict(boil=1)

SHOTS = [
    # 0 hook: cookie drops onto a kitchen tile floor, stopwatch starts, captain lunges
    shot(0,
         art("floorPatch(-20, 1380, 1120, 420, 'tile')"),
         art("cookie(560, fallY(t, 0.15, 1470, 900, 0.5), 0.9)"),
         art("stopwatch(830, 720, 120, t, 0.7, 1)"),
         captain(220, 1560, 0.95, "surprised", lookAt=(560, 1450),
                 ch=[("seconds", dict(pose="point", expr="determined"))]),
         label("5-SECOND RULE?", None, y=230, size=96),
         bg="#fff0e0", move=("push", 1.08), focus=(540, 1300)),
    # 1 Nope: germs swarm the cookie
    shot("Nope",
         art("floorPatch(-20, 1420, 1120, 380, 'tile')"),
         art("cookie(640, 1480, 0.85)"),
         art("germJump(640, 1560, 640, 1440, t, T.cut1 + 0.2, 7, 90, 0.75, 3, 0.8)"),
         captain(260, 1560, 1.3, "smug", pose="hips"),
         stamp("NOPE", "Nope", y=480),
         bg="#ffe2ad", tr="zoom", move="push", focus=(540, 1250)),
    # 2 Rutgers lab: four floors, food raining down, drop counter
    shot("Scientists",
         art("floorPatch(60, 1040, 450, 300, 'tile') + floorPatch(570, 1040, 450, 300, 'wood') + floorPatch(60, 1380, 450, 300, 'steel') + floorPatch(570, 1380, 450, 300, 'carpet')"),
         art("breadSlice(285, fallY(t, T.cut2 + 0.6, 1190, 900, 0.5), 0.6) + watermelonSlice(795, fallY(t, T.cut2 + 1.0, 1250, 900, 0.5), 0.55) + gummyBear(285, fallY(t, T.cut2 + 1.4, 1620, 900, 0.5), 0.6, '#e8413a') + breadSlice(795, fallY(t, T.cut2 + 1.8, 1530, 900, 0.5), 0.6, 1)"),
         label("RUTGERS STUDY", "Rutgers", y=230, col="#5fb8ec"),
         count("dropped", 2560, "times", x=540, y=560, fmt="{} DROPS", size=110),
         bg="studio", tr="wipe", focus=(540, 1250)),
    # 3 germs jump in under a second
    shot("Germs",
         art("floorPatch(-20, 1300, 1120, 500, 'tile')"),
         art("breadSlice(540, 1370, 1.1)"),
         art("germJump(540, 1600, 540, 1330, t, T.cut3 + 0.3, 10, 120, 0.85, 11, 0.7)"),
         art("stopwatch(820, 720, 130, t, T.cut3 + 0.2, 1)"),
         label("< 1 SECOND!", "less", y=230, col="#ff8a3d", size=100),
         shake("second", amp=12),
         bg="#e8f6ff", tr="zoom", move=("push", 1.1), focus=(540, 1250)),
    # 4 watermelon: most germs
    shot("Juicy",
         art("watermelonSlice(540, 1420, 1.6)"),
         art("germJump(540, 1700, 540, 1210, t, T.cut4 + 0.2, 16, 150, 0.7, 21, 1.1)"),
         label("MOST GERMS", "most", y=230, col="#e8413a", size=100),
         captain(170, 1720, 0.7, "surprised", lookAt=(540, 1250)),
         bg="#fff6dc", tr="whip", move="push", focus=(540, 1200)),
    # 5 gummy candy: the least
    shot("Dry",
         art("gummyBear(540, 1560, 1.6, '#7ee07a')"),
         art("germJump(540, 1680, 560, 1300, t, T.cut5 + 0.3, 1, 30, 0.8, 5, 0.2)"),
         label("FEWEST GERMS", "least", y=230, col="#7ee07a", size=100),
         check("least", True, x=850, y=560),
         captain(910, 1720, 0.7, "laugh", lookAt=(540, 1300)),
         bg="#f0e8ff", tr="wipe", focus=(540, 1200)),
    # 6 carpet vs tile surprise
    shot("biggest",
         art("floorPatch(40, 1120, 480, 520, 'carpet') + floorPatch(560, 1120, 480, 520, 'tile')"),
         art("germJump(280, 1520, 280, 1300, t, T.cut6 + 1.6, 2, 70, 0.7, 9, 0.4) + germJump(800, 1520, 800, 1340, t, T.cut6 + 1.6, 9, 150, 0.7, 13, 0.8)"),
         label("CARPET", "Carpet", x=280, y=1040, col="#ff8a3d", size=60),
         label("TILE", "tile", x=800, y=1040, col="#5fb8ec", size=60),
         label("BIGGEST SURPRISE?", "biggest", y=230, size=90),
         pop("FEWER!", "fewer", x=290, y=820, size=100, col="#7ee07a"),
         bg="#fff0f4", tr="zoom", focus=(540, 1100)),
    # 7 punchline: captain drops a cookie and aims for the rug
    shot("next",
         art("floorPatch(-20, 1500, 1120, 300, 'tile') + floorPatch(560, 1510, 460, 200, 'carpet')"),
         art("cookie(790, fallY(t, T.cut7 + 1.6, 1560, 800, 0.6), 0.6)"),
         captain(330, 1600, 1.2, "flat", lookAt=(790, 1500),
                 ch=[("cookie", dict(pose="pointR", expr="surprised")), ("rug", dict(pose="celebrate"))]),
         label("AIM FOR THE RUG", "aim", y=230, col="#ff8a3d", size=96),
         bg="#fff0e0", tr="whip", move=("push", 1.1), focus=(540, 1250)),
]
