# Will your cat always land on its feet? (TRUE myth short, animal, engine v4, 2026-12-06 evening)
SCRIPT = [
    "Will your cat always land on its feet?",
    "Yep! Almost always.",
    "In eighteen ninety-four, a camera filmed a cat flipping midair.",
    "Its bendy spine twists the front half first, then the back.",
    "Kittens start learning it at just three weeks old.",
    "In nineteen eighty-seven, vets studied one hundred thirty-two cats that fell from high-rises.",
    "Ninety percent survived. Some spread out like furry parachutes.",
    "Just don't test it. Your cat already judges you enough.",
]
MUSIC = "upbeat"
STYLE = dict(boil=1)

SHOTS = [
    # 0 hook: upside-down cat falling past a building, worried captain looking up
    shot(0,
         art("skyscraper(900, 1480, 1.0)"),
         captain(250, 1680, 1.15, "worried", pose="scared", lookAt=(560, 800)),
         art("catChar(600, 900 + 40*Math.sin(t*3), 0.95, t, {rot: 180 + 14*Math.sin(t*4), mood:'surprised'})"),
         label("ALWAYS ON ITS FEET?", None, y=230, size=64),
         bg="day", move=("push", 1.06), focus=(560, 900)),
    # 1 Yep: lands upright
    shot("Yep",
         captain(260, 1680, 1.2, "laugh", pose="cheer", lookAt=(680, 1300)),
         art("catChar(680, fallY(t, T.cut1 + 0.35, 1480, 700, 0.45), 1.0, t, {rotF: 180*clamp(1 - (t - T.cut1)*3.2), rotB: 180*clamp(1 - (t - T.cut1 - 0.1)*3.2), mood: t - T.cut1 > 0.5 ? 'smug' : 'surprised'})"),
         stamp("YEP!", "Yep", y=470, col="#2fbf5a"),
         shake("Yep+0.4"),
         label("ALMOST ALWAYS", "Almost", y=230, col="#ffd23f"),
         bg="#dff7e4", tr="cut"),
    # 2 1894 camera film strip
    shot("eighteen",
         label("1894", "eighteen", y=230, col="#ffd796", size=90),
         art("filmRoll(230, 700, 1.1*k, -12)", at="camera"),
         art("catFilm(540, 1080, 1.0, t, clamp((t - T.cut2 - 1.0)*0.9))", at="camera", reveal=(540, 1080)),
         captain(820, 1690, 0.95, "surprised", pose="pointL", glass=True, lookAt=(540, 1080)),
         label("FLIPS IN MIDAIR", "flipping", y=1350, col="#ffffff", size=56),
         bg="#3a2c24", tr="wipe"),
    # 3 spine twist: front half first, then the back
    shot("Its",
         art("catChar(560, 1080, 1.35, t, {rotF: 180*clamp(1 - (t - T.cut3 - 0.9)*1.6), rotB: 180*clamp(1 - (t - T.cut3 - 2.1)*1.6), mood:'surprised'})"),
         art("twistArrow(730, 880, 190, t, '#ffd23f', 1)", at="front"),
         art("twistArrow(380, 900, 170, t, '#7fe0ff', -1)", at="back"),
         label("BENDY SPINE", "spine", y=230, col="#ffd23f"),
         pop("1. FRONT", "front", x=780, y=1500, size=80, col="#ffd23f"),
         pop("2. BACK", "back", x=300, y=1500, size=80, col="#7fe0ff"),
         bg="#1f3550", tr="zoom", move="push", focus=(560, 900)),
    # 4 kittens at three weeks
    shot("Kittens",
         art("sofa(330, 1480, 0.8)"),
         art("catChar(560 + 160*clamp((t - T.cut4 - 0.6)*1.4), fallY(t, T.cut4 + 1.3, 1480, 420, 0.7), 0.6, t, {kitten:1, col:'#bfbfcf', rot: 360*clamp((t - T.cut4 - 0.6)*1.4), mood:'happy'})"),
         count("three", 3, "old", x=600, y=640, fmt="{} WEEKS", size=130, col="#ff8fc0"),
         captain(170, 1690, 0.9, "laugh", pose="celebrate", lookAt=(700, 1300)),
         label("KITTENS LEARN FAST", "Kittens", y=230, col="#ff4fa0"),
         bg="#ffe9c7", tr="whip"),
    # 5 1987 vets study of high-rise falls
    shot("nineteen",
         art("skyscraper(330, 1480, 1.0)"),
         art("skyscraper(760, 1480, 0.85)"),
         art("catChar(560, 500 + ((t - T.cut5)*520) % 900, 0.42, t, {rot: 180 - 60*((t - T.cut5)%1.73), mood:'surprised'})"),
         label("1987 STUDY", "nineteen", y=230, col="#ffd23f", size=80),
         count("one", 132, "cats", x=560, y=470, fmt="{} CATS", size=120, col="#ffffff"),
         label("FELL FROM HIGH-RISES", "fell", y=1350, col="#ff8a3d", size=60),
         bg="day", tr="whip", move=("pan", 120)),
    # 6 ninety percent survived
    shot("Ninety",
         count("Ninety", 90, "percent", x=540, y=620, fmt="{}%", size=230, col="#2fbf5a"),
         label("SURVIVED", "Ninety+0.6", y=820, col="#2fbf5a", size=90),
         check("Ninety+0.6", True, x=880, y=560, sc=1.0),
         art("catChar(250, 1560, 0.55*k, t, {mood:'smug'})", at="Ninety+0.2"),
         art("catChar(560, 1560, 0.55*k, t, {mood:'happy', col:'#3a3a44'})", at="Ninety+0.4"),
         art("catChar(860, 1560, 0.55*k, t, {mood:'smug', col:'#f6f1e6'})", at="Ninety+0.6"),
         bg="#dff7e4", tr="zoom"),
    # 7 furry parachute
    shot("Some",
         art("catChar(540 + 40*Math.sin(t*1.6), 760 + (t - T.cut7)*170, 1.15, t, {spread: 1, mood:'calm', rot: 6*Math.sin(t*2)})"),
         label("FURRY PARACHUTE", "parachutes", y=230, col="#ffd23f"),
         art("speedLines(560, 1500, 1.2, t)"),
         bg="day", tr="wipe", move="pull", focus=(540, 900)),
    # 8 punchline: don't test it, cat judges you
    shot("Just",
         art("sofa(720, 1500, 0.85)"),
         art("catChar(720, 1330, 0.9, t, {sit:1, mood:'smug', flip:1})"),
         captain(220, 1690, 1.2, "worried", pose="hips", lookAt=(720, 1000),
                 ch=[("judges", dict(expr="confused", pose="shrug"))]),
         stamp("DON'T!", "test", y=470, col="#e8413a"),
         label("JUDGING YOU", "judges", y=230, col="#ffd23f"),
         bg="#ffd6e4", tr="whip"),
]
