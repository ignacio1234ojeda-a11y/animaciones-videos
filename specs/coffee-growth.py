# Myth short: does coffee stunt your growth? (myth format, engine v4)
SCRIPT = [
    "Does coffee really stop kids from growing?",
    "Nope!",
    "One study tracked teens for six years. The coffee drinkers grew just like everyone else.",
    "Caffeine does flush out a tiny bit of calcium. A splash of milk covers it.",
    "So who started the myth? A cereal tycoon.",
    "Over a hundred years ago, Charles Post sold a coffee substitute, and his ads called coffee a nerve poison.",
    "Scary ads. Great sales.",
    "The only thing coffee really stunts... is your sleep.",
]
MUSIC = "upbeat"
STYLE = dict(boil=1)
KID = "{expr:'%s', body:'#ffd23f', legs:'#4fa3e0', t}"

def post_guy(x, y, sc, expr="smug", pose="rest", ch=()):
    return [guy(x=x, y=y, sc=sc, expr=expr, talk=False, pose=pose, ch=list(ch), body="#4a3a2a", legs="#2b2320"),
            art(f"moustache({x},{y},{sc})")]

SHOTS = [
    # 0 hook: kid by a height chart with a giant steaming mug
    shot(0,
         art("heightChart(300, 1640, 1.0)"),
         art("guy_at(420, 1640, 0.95, " + KID % "worried" + ")"),
         art("coffeeMug(640, 1640, 1.05, t, 1)"),
         captain(900, 1720, 0.85, "curious", lookAt=(500, 1200),
                 ch=[("growing", dict(pose="shrug", expr="confused"))]),
         label("COFFEE = SHORT?", None, y=230, size=96),
         bg="#fff0e0", move=("push", 1.08), focus=(540, 1250)),
    # 1 Nope
    shot("Nope",
         captain(420, 1600, 1.6, "smug", pose="hips"),
         art("coffeeMug(800, 1600, 0.9, t, 1)"),
         stamp("NOPE", "Nope", y=480),
         bg="#ffe2ad", tr="zoom", move="push", focus=(540, 1150)),
    # 2 six-year study: both kids grow the same
    shot("One",
         art("calendarPage(820, 620, 0.85*k, 'YEARS', '6', '#4fa3e0', 6)", at="six"),
         art("heightChart(540, 1660, 1.0)"),
         art("guy_at(360, 1660, 0.6 + 0.45*Math.min(1, Math.max(0, (t - T.cut2 - 1.2)/3.0)), " + KID % "laugh" + ") + coffeeMug(170, 1660, 0.55, t, 1)"),
         art("guy_at(720, 1660, 0.6 + 0.45*Math.min(1, Math.max(0, (t - T.cut2 - 1.2)/3.0)), {expr:'laugh', body:'#7ee07a', legs:'#4fa3e0', t})"),
         label("SAME GROWTH", "grew", y=230, col="#7ee07a"),
         check("everyone", True, x=540, y=430),
         bg="day", tr="wipe", focus=(540, 1300)),
    # 3 calcium: tiny loss, milk fixes it
    shot("Caffeine",
         art("bone(540, 900, 1.3, -10, Math.min(1, Math.max(0, (t - T.cut3 - 2.4)/0.8)))"),
         art("milkCarton(820, 1560, 1.1, 0, Math.min(1, Math.max(0, (t - T.cut3 - 2.2)/0.6)))", at="milk"),
         art("coffeeMug(300, 1560, 0.9, t, 1)"),
         pop("-TINY BIT", "tiny", x=540, y=640, size=80, col="#ff8a3d", sfx="pop", hit=None),
         label("CALCIUM", "calcium", y=230),
         sparkle("covers", 540, 900),
         bg="studio", tr="zoom", focus=(540, 1150)),
    # 4 who started it? a cereal tycoon
    shot("So",
         art("cerealBox(540, 1560, 1.3*k, 'FLAKES', '#ffd23f')", at="cereal", sfx="thud", hit=(12, 6)),
         captain(170, 1720, 0.85, "surprised", glass=True, lookAt=(540, 1200)),
         label("WHO STARTED IT?", "who", y=230, col="#ff8a3d"),
         label("A CEREAL TYCOON", "cereal", y=360, size=60),
         bg="#fff0f4", tr="wipe", move="push", focus=(540, 1250)),
    # 5 Charles Post, coffee substitute, scary ads
    shot("Over",
         *post_guy(220, 1720, 1.0, "smug", ch=[("ads", dict(pose="pointR", lookAt=(650, 900)))]),
         art("newspaper(650, 960, 1.1*k, -4, 'COFFEE?', 'A NERVE POISON!')", at="ads", sfx="clack"),
         label("1900s", "hundred", y=230, size=96),
         label("CHARLES POST", "Charles", y=360, col="#ff8a3d", size=60),
         shake("poison", amp=12),
         bg="paper", tr="zoom", move=("pan", 120)),
    # 6 scary ads, great sales
    shot("Scary",
         *post_guy(540, 1640, 1.5, "laugh", pose="cheer"),
         art("coinRain(t, T.cut6 + 0.6, 540, 1700, 700, 26)", at="Great"),
         pop("$$$", "sales", x=540, y=600, size=150, col="#7ee07a"),
         label("SCARY ADS = $$$", "Scary", y=230),
         bg="#ffe2ad", tr="whip", move="push", focus=(540, 1200)),
    # 7 the only thing it stunts: sleep
    shot("only",
         art("wallClock(800, 620, 120, 90, 0, 1)"),
         captain(450, 1620, 1.4, "surprised", ch=[("sleep", dict(expr="worried", pose="scared"))]),
         art("coffeeMug(820, 1620, 0.8, t, 1)"),
         label("...YOUR SLEEP", "sleep", y=230, col="#5fb8ec", size=90),
         bg="night", move=("push", 1.12), focus=(540, 1200)),
]
