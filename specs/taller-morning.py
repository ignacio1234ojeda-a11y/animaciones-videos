# Are you taller in the morning? (TRUE myth short, body, engine v4, 2026-12-02)
SCRIPT = [
    "Are you taller in the morning?",
    "Yep!",
    "Your spine has twenty-three squishy discs, like little jelly cushions.",
    "All day, gravity squeezes water out of them.",
    "By bedtime, you're about one centimeter shorter.",
    "Lie down to sleep, and the discs soak the water back up.",
    "And astronauts? With no gravity, they grow up to two inches taller!",
    "So want to be taller? Measure yourself before breakfast.",
]
MUSIC = "upbeat"
STYLE = dict(boil=1)

# captain sc 1.7 at y 1560: head top ~ 1560 - 430*1.7 = 829
SHOTS = [
    # 0 hook: captain by a height chart at sunrise, marker at his head
    shot(0,
         art("heightChart(820, 1560, 1.0)"),
         captain(540, 1560, 1.7, "curious", lookAt=(820, 800), ch=[("morning", dict(expr="surprised", pose="ears"))]),
         art("heightMark(420, 830, 470, '#2fa84f', '7 AM')"),
         label("TALLER IN THE MORNING?", None, y=230),
         bg="day", move=("push", 1.05), focus=(600, 1100)),
    # 1 Yep
    shot("Yep",
         captain(540, 1600, 1.6, "laugh", pose="celebrate"),
         stamp("YEP!", "Yep", y=520, col="#2fa84f"),
         shake("Yep"),
         bg="#ffe9a8", tr="cut"),
    # 2 spine discs
    shot("spine",
         art("spineStack(470, 1620, 1.3*k, t, {n:6, face:1})", at="spine"),
         count("twenty", 23, "squishy", x=540, y=560, fmt="{} DISCS", size=90, col="#8fd3ff"),
         pop("JELLY!", "jelly", x=840, y=800, size=100, col="#7fc8f0", sfx="pop", hit=None),
         captain(880, 1660, 0.95, "smug", pose="pointL", lookAt=(470, 1200)),
         label("YOUR SPINE", "spine", y=230, col="#8fd3ff"),
         bg="#1d2a44", tr="zoom", move="push", focus=(470, 1150)),
    # 3 gravity squeezes
    shot("All",
         art("spineStack(540, 1620, 1.45, t, {n:7, face:1, squash: clamp((t - T.cut3) * 0.6), drip: clamp((t - T.cut3 - 0.4) * 2)})"),
         art("wallClock(860, 560, 110, t*400, 0, 1.0*k)", at="day"),
         pop("GRAVITY", "gravity", x=420, y=560, size=120, col="#ff8a3d", sfx="boom"),
         art("`<path d='M200,700 L200,820 M170,790 L200,830 L230,790 M640,700 L640,820 M610,790 L640,830 L670,790' stroke='#ff8a3d' stroke-width='14' fill='none' stroke-linecap='round'/>`", at="squeezes"),
         label("SQUEEZED ALL DAY", "squeezes", y=230, col="#ffb86b"),
         bg="#1d2a44", tr="whip"),
    # 4 bedtime shorter
    shot("By",
         art("heightChart(820, 1560, 1.0)"),
         captain(540, 1560, 1.7, "worried", pose="shrug", lookAt=(820, 800)),
         art("heightMark(420, 830, 470, '#2fa84f', '7 AM')"),
         art("heightMark(420, 830 + 60*clamp((t - T.cut4 - 0.8)*1.5), 470, '#e8413a', '11 PM')", at="bedtime"),
         pop("-1 CM", "centimeter", x=300, y=560, size=120, col="#ff6b6b"),
         label("BY BEDTIME...", "bedtime", y=230),
         bg="night", tr="wipe"),
    # 5 sleep refill
    shot("Lie",
         art("futonSleeper(400, 1450, 1.15, t)"),
         art("spineStack(860, 1500, 0.75*k, t, {n:5, face:1, squash: 0.9 - 0.9*clamp((t - T.cut5 - 1.0)*0.7), drip: -1})", at="discs"),
         pop("Zzz", "sleep", x=260, y=1050, size=100, col="#fff", sfx="pop", hit=None),
         label("DISCS REFILL!", "soak", y=230, col="#8fd3ff"),
         sparkle("back", 860, 1200),
         bg="night", tr="zoom", move="push", focus=(600, 1300)),
    # 6 astronauts
    shot("astronauts",
         captain(420, 1500, 1.5, "laugh", pose="jump", ch=[("grow", dict(pose="cheer"))]),
         art("spaceHelmet(420, 1500, 1.5)"),
         art("spineStack(860, 1560, 0.8*k, t, {n:5, squash: -0.5*clamp((t - T.cut6 - 1.0))})", at="grow"),
         label("NO GRAVITY", "gravity", y=230, col="#8fd3ff"),
         count("two", 2, "inches", x=540, y=500, fmt="+{} INCHES", size=110, col="#6cd46a"),
         bg="space", tr="whip", move="pull"),
    # 7 punchline: measure at breakfast
    shot("want",
         art("heightChart(820, 1560, 1.0)"),
         captain(540, 1560, 1.7, "smug", pose="hips", lookAt=(820, 800), ch=[("breakfast", dict(pose="celebrate"))]),
         art("heightMark(420, 830, 470, '#2fa84f', 'TALL')", at="Measure"),
         art("coffeeMug(170, 1640, 0.7, t)"),
         art("cerealBox(160, 1420, 0.8, 'FLAKES', '#ffb400')"),
         label("MEASURE AT BREAKFAST", "Measure", y=230),
         bg="#ffd796", tr="wipe"),
]
