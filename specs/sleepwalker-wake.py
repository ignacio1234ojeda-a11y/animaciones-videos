# Could you hurt a sleepwalker by waking them? (myth short, body, engine v4, 2026-12-05 evening)
SCRIPT = [
    "Could you hurt a sleepwalker by waking them?",
    "Nope!",
    "No heart attack. No coma. No shock.",
    "They're just in deep sleep, so they wake up groggy.",
    "The real danger is letting them wander: stairs, windows, even the stove.",
    "Nearly one in three adults has sleepwalked at least once.",
    "The myth? Old folks believed your soul wandered off at night.",
    "Worst case? They wake up... and you're the creepy one staring at them.",
]
MUSIC = "spooky"
STYLE = dict(boil=1)
PJ = "#7fa7d9"

def walker(x, y, sc, expr="flat", pose="pointR", ch=(), z=True):
    items = [guy(x=x, y=y, sc=sc, expr=expr, talk=False, pose=pose, ch=list(ch), body=PJ, legs=PJ),
             art(f"nightcap({x}, {y}, {sc}, '#5b7fd1', t)")]
    if z:
        items.append(art(f"zzz({x + 90*sc}, {y - 470*sc}, {sc}, t)"))
    return items

SHOTS = [
    # 0 hook: sleepwalker shuffling at night, captain reaching to wake him
    shot(0,
         *walker(720, 1640, 1.3, "flat", "pointR"),
         captain(270, 1660, 1.25, "worried", pose="pointR", lookAt=(720, 1100),
                 ch=[("waking", dict(expr="surprised", pose="scared"))]),
         label("WAKE A SLEEPWALKER?", None, y=230),
         art("stars4(t, 22, 7, 5)"),
         bg="night", move=("push", 1.07), focus=(540, 1150)),
    # 1 Nope
    shot("Nope",
         captain(540, 1650, 1.6, "smug", pose="hips", ch=[("Nope", dict(pose="shrug"))]),
         stamp("NOPE!", "Nope", y=520, col="#e8413a"),
         shake("Nope"),
         bg="#dfe8ff", tr="cut"),
    # 2 no heart attack / coma / shock
    shot("heart",
         art("cartoonHeart(250, 560, 0.75*k, t, {mood:'happy', arms:1})", at="heart"),
         label("HEART ATTACK", "heart", x=590, y=560, col="#ff8fa0", size=60),
         check("heart", False, x=970, y=560, sc=0.7),
         art("hospitalBed(250, 1060, 0.38*k, t)", at="coma"),
         label("COMA", "coma", x=620, y=900, col="#bfe0ff", size=80),
         check("coma", False, x=900, y=900, sc=0.7),
         art("strike(250, 1080, 250, 1320, t, times(T.cut2 + 1.6, 2, 0.3))", at="shock"),
         label("SHOCK", "shock", x=620, y=1240, col="#ffd23f", size=80),
         check("shock", False, x=900, y=1240, sc=0.7),
         bg="#1d2a44", tr="zoom"),
    # 3 deep sleep -> wakes up groggy
    shot("just",
         *walker(720, 1650, 1.35, "flat", "pointR",
                 ch=[("groggy", dict(expr="confused", pose="shrug"))]),
         captain(270, 1660, 1.2, "curious", pose="pointR", lookAt=(720, 1100),
                 ch=[("wake", dict(expr="laugh", pose="wave"))]),
         label("DEEP SLEEP", "deep", y=230, col="#9fc4ff"),
         pop("HUH?", "groggy", x=760, y=700, size=110, col="#ffd23f"),
         label("GROGGY, NOT HURT", "groggy", y=360, col="#5dffa0", size=64),
         bg="night", tr="whip", move="push", focus=(600, 1150)),
    # 4 the real danger: stairs, windows, stove
    shot("real",
         art("staircase(60, 1480, 1.0*k, 5, 1)", at="stairs"),
         art("window_(560, 760, 1.1*k, 0)", at="windows"),
         art("stovetop(870, 1500, 0.9*k, t, 1)", at="stove"),
         *walker(520, 1640, 1.1, "flat", "walk",
                 ch=[("stairs", dict(x=380, pose="walk")), ("stove", dict(pose="pointR"))]),
         label("REAL DANGER", "real", y=230, col="#ff6b6b"),
         pop("!", "stairs", x=200, y=1180, size=150, col="#ff6b6b"),
         pop("!", "windows", x=560, y=520, size=150, col="#ff6b6b"),
         pop("!", "stove", x=900, y=980, size=150, col="#ff6b6b"),
         bg="night", tr="wipe"),
    # 5 one in three adults
    shot("Nearly",
         guy(x=230, y=1620, sc=1.0, expr="smug", talk=False, pose="hips"),
         *walker(540, 1620, 1.0, "flat", "pointR"),
         guy(x=850, y=1620, sc=1.0, expr="curious", talk=False, pose="rest", body="#e26fa0"),
         label("1 IN 3 ADULTS", "one", y=300, col="#ffd23f", size=100),
         label("HAS SLEEPWALKED", "sleepwalked", y=460, col="#fff", size=64),
         sparkle("one", 540, 900),
         bg="day", tr="zoom", move="push", focus=(540, 1200)),
    # 6 origin: the soul wanders off at night
    shot("myth",
         *walker(380, 1650, 1.3, "flat", "pointR", z=False),
         art("soulGhost(420 + 360*clamp((t - T.cut6 - 1.2)*0.6), 1100 - 380*clamp((t - T.cut6 - 1.2)*0.6), 0.9*k, t, {mood:'happy', wave:1})", at="soul"),
         label("OLD BELIEF", "myth", y=300, col="#7a4a26"),
         art("speechBubble(760, 520, 1.0*k, 'Bye, body!', 360)", at="wandered"),
         bg="paper", tr="whip"),
    # 7 punchline: they wake up and you're the creepy one
    shot("Worst",
         *walker(690, 1650, 1.2, "flat", "pointR",
                 ch=[("up", dict(expr="surprised", pose="scared", lookAt=(280, 1100)))]),
         captain(280, 1660, 1.25, "flat", pose="rest", glass=True, lookAt=(760, 1100),
                 ch=[("creepy", dict(expr="smug", pose="wave"))]),
         stamp("CREEPY", "creepy", y=520, col="#b48aff"),
         label("WORST CASE?", "Worst", y=230, col="#ffd23f"),
         bg="night", tr="cut", move=("push", 1.08), focus=(500, 1150)),
]
