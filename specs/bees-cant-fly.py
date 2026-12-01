# Bumblebees "shouldn't be able to fly"? (myth short, engine v4, 2026-12-01)
SCRIPT = [
    "You heard bees shouldn't be able to fly?",
    "Nope!",
    "That math from nineteen thirty-four treated bee wings like airplane wings.",
    "But real bee wings flap about two hundred times every second.",
    "And they sweep back and forth, twisting, like tiny helicopter blades.",
    "That spins a mini tornado over each wing, which sucks the bee upward.",
    "Slow motion cameras and a giant robot wing proved it.",
    "Bees were never the problem. The math just couldn't fly.",
]
MUSIC = "upbeat"
STYLE = dict(boil=1)

def flowers(xs, cols, sc=0.9):
    return [art(f"flower({x}, 1500, {sc}, t, '{c}')") for x, c in zip(xs, cols)]

SHOTS = [
    # 0 hook: fat bee hovering over a flower meadow, captain stares through his spyglass
    shot(0,
         *flowers([150, 420, 960], ["#ff8ac0", "#ffffff", "#c58aff"]),
         art("bumbleBee(640 + 40*Math.sin(t*1.3), 760, 1.25, t, {mood:'happy'})"),
         captain(300, 1640, 1.45, "curious", glass=True, lookAt=(640, 760), ch=[("fly", dict(expr="confused", pose="shrug"))]),
         label("BEES CAN'T FLY?", None, y=230),
         bg="day", move=("push", 1.06), focus=(560, 900)),
    # 1 Nope: bee loops around happily
    shot("Nope",
         *flowers([200, 880], ["#ffd23f", "#ff8ac0"], 1.0),
         art("bumbleBee(540 + 260*Math.cos(t*2.4), 820 + 160*Math.sin(t*2.4), 1.0, t, {mood:'smug', flip: Math.sin(t*2.4) > 0})"),
         stamp("NOPE!", "Nope", y=430, col="#e8413a"),
         captain(820, 1650, 1.2, "smug", pose="hips", lookAt=(540, 820)),
         shake("Nope"),
         bg="day", tr="cut"),
    # 2 the 1934 math on a chalkboard
    shot("math",
         art("chalkboard(540, 760, 1.25*k, ['LIFT  <  WEIGHT', 'BEE = AIRPLANE?', '=  NO FLIGHT'], 0)", at="math"),
         label("1934", "nineteen", y=230, size=110, col="#ffd23f"),
         art("bumbleBee(840, 1250, 0.7, t, {mood:'worried', wing:'stiff', hover:0.4})", at="treated"),
         captain(260, 1660, 1.3, "confused", pose="think", lookAt=(540, 760)),
         bg="paper", tr="wipe", move="push", focus=(540, 900)),
    # 3 airplane wings comparison
    shot("airplane",
         art("propPlane(540 + 30*Math.sin(t), 620, 1.05*k, t, {stiff:1})", at="airplane"),
         art("bumbleBee(540, 1180, 1.05*k, t, {mood:'worried', wing:'stiff'})", at="wings"),
         label("STIFF WINGS?", "wings", y=230, col="#8fd3ff"),
         pop("=", "wings", x=540, y=920, size=150, col="#fff", sfx="pop", hit=None),
         bg="space", tr="zoom"),
    # 4 two hundred flaps a second
    shot("real",
         art("bumbleBee(560, 820, 1.7, t, {mood:'happy'})"),
         art("stopwatch(200, 1290, 120, t, T.cut4 + 0.5, 1)", at="flap"),
         count("two", 200, "every", x=640, y=1190, fmt="{} FLAPS", size=110),
         label("PER SECOND!", "second", y=1360, col="#6cd46a", size=80),
         label("REAL BEE WINGS", "real", y=230, col="#ffd23f"),
         bg="#bfe6ff", tr="whip", move="push", focus=(560, 820)),
    # 5 sweep back and forth, twisting
    shot("sweep",
         art("bumbleBee(540, 860, 1.6, t, {mood:'smug', wing:'sweep', hover:0.3})"),
         art("arrowCurve(470, 720, 230, 200, 340, '#ff8a3d')", at="back"),
         art("arrowCurve(470, 720, 280, 340, 200, '#8fd3ff')", at="forth"),
         label("BACK, FORTH + TWIST", "sweep", y=230, col="#ff8a3d"),
         pop("HELICOPTER!", "helicopter", x=540, y=1380, size=100, col="#ffd23f", sfx="pop", hit=None),
         bg="studio", tr="wipe"),
    # 6 mini tornado lifts the bee
    shot("spins",
         art("bumbleBee(520, 880 - 160*eo(prog(t, T.cut6 + 1.2, T.cut6 + 3.2)), 1.35, t, {mood:'happy'})"),
         art("vortexSwirl(470, 640 - 160*eo(prog(t, T.cut6 + 1.2, T.cut6 + 3.2)), 1.5*k, t)", at="tornado"),
         label("MINI TORNADO", "tornado", y=230, col="#8fd3ff"),
         pop("LIFT!", "upward", x=840, y=1250, size=130, col="#6cd46a"),
         sparkle("upward", x=520, y=700),
         bg="#1d2a4a", tr="zoom", move="push", focus=(520, 760)),
    # 7 slow motion cameras
    shot("Slow",
         art("spyCamera(330, 1050, 1.6*k, -8)", at="Slow"),
         art("bumbleBee(780, 760, 1.0, t*0.15, {mood:'surprised', wing:'sweep', hover:0.2})"),
         label("SLOW MOTION", "Slow", y=230, col="#ffd23f"),
         captain(860, 1660, 1.15, "surprised", lookAt=(780, 760)),
         bg="studio", tr="cut"),
    # 8 giant robot wing
    shot("robot",
         art("robotWing(540, 1500, 1.15*k, t, {swirl: 1})", at="robot"),
         label("GIANT ROBOT WING", "robot", y=230, col="#8fd3ff"),
         check("proved", ok=True, x=900, y=520),
         bg="#2b3550", tr="whip", move="push", focus=(540, 1000)),
    # 9 punchline: the math falls out of the sky
    shot("Bees",
         *flowers([160, 920], ["#ff8ac0", "#ffd23f"], 0.95),
         art("bumbleBee(380 + 60*Math.sin(t*2), 600, 1.0, t, {mood:'smug'})"),
         art("chalkboard(720, 820 + 1300*Math.pow(prog(t, T.END - 1.6, T.END - 0.4), 2), 0.7, ['LIFT < WEIGHT'], 1)"),
         captain(300, 1650, 1.25, "laugh", pose="point", lookAt=(720, 900)),
         label("THE MATH CAN'T FLY", "math", y=230),
         bg="day", tr="wipe"),
]
