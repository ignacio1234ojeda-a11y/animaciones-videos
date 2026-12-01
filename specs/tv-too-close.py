# TV too close ruins your eyes? (myth short, engine v4, 2026-12-01)
SCRIPT = [
    "Does sitting close to the TV ruin your eyes?",
    "Nope!",
    "Eye doctors say it causes zero lasting damage.",
    "Kids sit close because young eyes focus up close easily.",
    "Others sit close because they're already nearsighted. The TV didn't do it.",
    "Worst case? Tired, dry eyes. Just blink more.",
    "So why did Mom yell? In nineteen sixty-seven, some color TVs leaked X-rays.",
    "So technically, Mom was right... fifty-nine years ago.",
]
MUSIC = "upbeat"
STYLE = dict(boil=1)

def mom(x, y, sc, expr="flat", pose="hips", ch=()):
    return [guy(x=x, y=y, sc=sc, expr=expr, talk=False, pose=pose, ch=list(ch), body="#e26fa0", legs="#5b4a8a"),
            art(f"longHair({x}, {y}, {sc}, '#6b3a22')")]

SHOTS = [
    # 0 hook: captain nose-to-screen with a 60s TV
    shot(0,
         art("sofa(250, 1560, 0.9)"),
         art("retroTV(740, 1560, 1.25, t, {screen:'cartoon'})"),
         captain(470, 1640, 1.5, "laugh", lookAt=(760, 1100), ch=[("ruin", dict(expr="worried"))]),
         label("TOO CLOSE TO THE TV?", None, y=230),
         pop("RUINED EYES?", "ruin", x=540, y=520, size=100, col="#ff6b6b", sfx="pop", hit=None),
         bg="#ffe2ad", move=("push", 1.06), focus=(600, 1200)),
    # 1 Nope
    shot("Nope",
         art("retroTV(540, 1500, 1.2, t, {screen:'cartoon'})"),
         stamp("NOPE!", "Nope", y=560, col="#e8413a"),
         captain(860, 1650, 1.25, "smug", pose="hips", lookAt=(540, 1100)),
         shake("Nope"),
         bg="#ffd796", tr="cut"),
    # 2 eye doctors
    shot("Eye",
         art("eyeChart(330, 560, 1.15*k, {hi: Math.floor((t - T.cut2) * 3) % 7})", at="Eye"),
         captain(800, 1620, 1.45, "determined", pose="pointL", glass=True, lookAt=(330, 900)),
         label("EYE DOCTORS SAY:", "doctors", y=230, col="#8fd3ff"),
         pop("0 DAMAGE", "zero", x=540, y=1380, size=110, col="#6cd46a"),
         check("lasting", ok=True, x=820, y=520),
         bg="studio", move="push", focus=(540, 900)),
    # 3 kids sit close
    shot("Kids",
         art("retroTV(800, 1560, 1.2, t, {screen:'cartoon'})"),
         guy(420, 1640, 1.05, "laugh", talk=False, body="#ffb400", legs="#3b5bdb", lookAt=(800, 1100)),
         guy(260, 1640, 1.05, "curious", talk=False, body="#4fc3a1", legs="#7a4a2a", lookAt=(800, 1100),
             ch=[("close", dict(x=600, expr="laugh"))]),
         label("KIDS LOVE IT CLOSE", "Kids", y=230),
         bg="#ffe2ad", tr="wipe"),
    # 4 young eyes focus
    shot("young",
         art("bigEye(540, 880, 2.6*k, 1, 0.3*Math.sin(t*3))", at="young"),
         art("magnifier(820, 1250, 1.3*k, 25)", at="focus"),
         label("SUPER-ZOOM EYES", "focus", y=230, col="#8fd3ff"),
         pop("EASY!", "easily", x=300, y=1350, size=110, col="#6cd46a"),
         bg="space", tr="zoom", move="push", focus=(540, 880)),
    # 5 nearsighted already
    shot("Others",
         art("sofa(270, 1560, 1.0)"),
         art("retroTV(860, 1560, 1.05, t, {screen:'static'})"),
         guy(600, 1640, 1.15, "confused", talk=False, body="#7c5cff", legs="#2b3a67", lookAt=(860, 1150),
             ch=[("nearsighted", dict(expr="laugh"))]),
         art("glassesRound(600, 1640, 1.15)"),
         label("ALREADY NEARSIGHTED", "nearsighted", y=230, col="#ffb86b"),
         bg="#ffe2ad", tr="whip"),
    # 6 the TV didn't do it
    shot("TV",
         art("retroTV(540, 1500, 1.4, t, {screen:'cartoon', glow:1})"),
         stamp("INNOCENT", "didn't", y=470, col="#2fa84f", ang=-6),
         captain(210, 1660, 1.1, "smug", pose="shrug", lookAt=(540, 1100)),
         bg="#cfe9ff", tr="cut", move="pull"),
    # 7 tired dry eyes + blink
    shot("Worst",
         art("bigEye(540, 860, 2.5, (t > T.cut7 + 2.1 && (t - T.cut7 - 2.1) % 0.8 < 0.16) ? 0.05 : 0.75 + 0.25*clamp((t - T.cut7 - 2.1)*2), 0, 0.6 - 0.6*clamp((t - T.cut7 - 2.1)*2))"),
         art("drop(780, 1120 + 40*Math.sin(t*4), 34, '#8fd3ff')", at="dry"),
         label("TIRED + DRY", "Tired", y=230, col="#ff8a8a"),
         label("JUST BLINK!", "blink", y=1380, col="#6cd46a", size=90),
         bg="#2b3550", tr="zoom"),
    # 8 mom yells
    shot("why",
         *mom(320, 1640, 1.5, "angry", "pointR"),
         captain(800, 1660, 1.15, "scared", pose="scared", lookAt=(320, 1100)),
         pop("BACK UP!", "yell", x=380, y=560, size=110, col="#ff6b6b"),
         label("WHY THE YELLING?", "why", y=230),
         bg="#ffe2ad", tr="whip"),
    # 9 1967 X-rays
    shot("nineteen",
         art("retroTV(540, 1560, 1.45, t, {screen:'xray', xray: clamp((t - T.cut9 - 1.6) * 1.5), shake: clamp((t - T.cut9 - 1.6) * 1.5)})"),
         label("1967", "nineteen", y=330, size=130, col="#ffd23f"),
         label("COLOR TVs LEAKED X-RAYS", "leaked", y=500, col="#7dff6a", size=58),
         stamp("RECALLED!", "Xrays+0.3", y=1640, col="#e8413a"),
         bg="#14241a", tr="zoom", move="push", focus=(540, 1100)),
    # 10 punchline
    shot("technically",
         *mom(380, 1640, 1.45, "smug", "celebrate"),
         captain(820, 1660, 1.2, "flat", pose="shrug", lookAt=(380, 1100)),
         label("MOM WAS RIGHT...", "right", y=260),
         stamp("IN 1967", "fifty", y=560, col="#e8413a"),
         bg="#ffd796", tr="wipe"),
]
