# Does your heart stop when you sneeze? (myth short, body, engine v4, 2026-12-02 evening)
SCRIPT = [
    "Does your heart stop when you sneeze?",
    "Nope!",
    "Hook a sneezer to a heart monitor. Beep, beep, beep. Still going.",
    "First you gasp in air, then chest pressure spikes.",
    "Less blood flows back to your heart for a second.",
    "So it takes one longer beat. A pause, not a stop.",
    "And bless you? People once feared a sneeze could blow your soul out.",
    "Your heart only skips a beat... when your crush says bless you.",
]
MUSIC = "curious"
STYLE = dict(boil=1)

def crush(x, y, sc, expr="smug", pose="wave", ch=()):
    return [guy(x=x, y=y, sc=sc, expr=expr, talk=False, pose=pose, ch=list(ch), body="#e26fa0", legs="#5b4a8a"),
            art(f"longHair({x}, {y}, {sc}, '#6b3a22')")]

SHOTS = [
    # 0 hook: captain mid-sneeze, spray flying, scared little heart
    shot(0,
         captain(330, 1640, 1.45, "surprised", pose="ears", lookAt=(900, 1150),
                 ch=[("sneeze", dict(expr="flat", pose="scared"))]),
         art("sneezeBlast(400, 1220, 1.1, t, 0.15, 1)"),
         art("cartoonHeart(800, 900, 0.85, t, {mood:'surprised', bpm: 110})"),
         pop("ACHOO!", 0.1, x=760, y=1350, size=120, col="#bfe9ff", sfx="boom"),
         label("DOES YOUR HEART STOP?", None, y=230),
         bg="studio", move=("push", 1.06), focus=(540, 1100)),
    # 1 Nope
    shot("Nope",
         art("cartoonHeart(540, 1000, 1.25*k, t, {mood:'happy', arms:1})"),
         stamp("NOPE!", "Nope", y=470, col="#e8413a"),
         shake("Nope"),
         bg="#ffe0e0", tr="cut"),
    # 2 heart monitor test: beep beep beep
    shot("Hook",
         art("ecgStrip(90, 420, 900, 380, t, {bpm: 80, label:'SNEEZE TEST'})"),
         captain(330, 1660, 1.2, "determined", pose="pointR", lookAt=(540, 600),
                 ch=[("Beep", dict(expr="surprised", pose="scared")), ("Still", dict(expr="laugh", pose="cheer"))]),
         art("heartMonitor(800, 1660, 1.05, t, {bpm: 80})"),
         pop("BEEP", "Beep", x=300, y=950, size=90, col="#5dffa0", sfx="pop", hit=None),
         pop("BEEP", "Beep#2", x=560, y=1000, size=90, col="#5dffa0", sfx="pop", hit=None),
         pop("BEEP", "Beep#3", x=820, y=950, size=90, col="#5dffa0", sfx="pop", hit=None),
         check("Still", True, x=540, y=330, sc=0.9),
         label("STILL BEATING", "Still", y=230, col="#5dffa0"),
         bg="#1d2a44", tr="zoom", move="push", focus=(540, 700)),
    # 3 gasp + chest pressure gauge
    shot("First",
         captain(330, 1640, 1.45, "surprised", pose="ears", lookAt=(800, 900),
                 ch=[("pressure", dict(expr="worried", pose="shrug"))]),
         pop("GASP!", "gasp", x=380, y=820, size=110, col="#8fd3ff"),
         art("gauge(790, 1000, 170, -80 + 160*clamp((t - T.cut3 - 1.4)*1.6), 1.0*k, 'CHEST')", at="chest"),
         label("PRESSURE SPIKES!", "spikes", y=230, col="#ff8a3d"),
         shake("spikes", amp=10),
         bg="day", tr="whip"),
    # 4 squeezed heart, less blood in
    shot("Less",
         art("squeezeArrows(540, 950, 330, t, clamp((t - T.cut4)*2), '#ff8a3d')"),
         art("cartoonHeart(540, 950, 1.15, t, {mood:'worried', squeeze: 0.8*clamp((t - T.cut4)*2)})"),
         label("LESS BLOOD IN", "blood", y=230, col="#ff6b6b"),
         count("second", 1, "second", x=540, y=1450, fmt="FOR {} SECOND", size=90, col="#ffd23f"),
         bg="#3a1d2a", tr="zoom", move="push", focus=(540, 950)),
    # 5 one longer beat: pause, not a stop
    shot("takes",
         art("ecgStrip(90, 420, 900, 380, t, {bpm: 80, pause: T.cut5 + 0.9, gap: 0.7, label:'ONE LONG BEAT'})"),
         art("cartoonHeart(540, 1300, 0.95, t, {mood: (t > T.cut5 + 0.9 && t < T.cut5 + 1.7) ? 'surprised' : 'happy', pause:[T.cut5 + 0.9, T.cut5 + 1.6]})"),
         stamp("PAUSE", "pause", x=300, y=950, col="#ffb400", ang=-8),
         check("stop", False, x=800, y=950, sc=1.0),
         label("NOT A STOP", "stop", y=230, col="#5dffa0"),
         bg="#1d2a44", tr="wipe"),
    # 6 bless you origin: soul flying out
    shot("And",
         captain(330, 1640, 1.4, "surprised", pose="scared", lookAt=(760, 800)),
         art("sneezeBlast(400, 1230, 1.0, t, T.cut6 + 1.6, 1)"),
         art("soulGhost(420 + 380*clamp((t - T.cut6 - 1.9)*0.8), 1150 - 420*clamp((t - T.cut6 - 1.9)*0.8), 0.95*k, t, {mood:'happy', wave:1})", at="soul"),
         art("speechBubble(760, 560, 1.0*k, 'BLESS YOU!', 400)", at="bless"),
         label("LONG AGO...", "People", y=230, col="#ffd796"),
         bg="paper", tr="whip"),
    # 7 punchline: crush says bless you, heart skips
    shot("only",
         captain(300, 1650, 1.35, "smug", pose="hips", lookAt=(780, 1100),
                 ch=[("crush", dict(expr="surprised")), ("bless", dict(expr="laugh", pose="celebrate"))]),
         *crush(800, 1650, 1.3, "smug", "wave"),
         art("speechBubble(760, 820, 0.95*k, 'Bless you!', 360)", at="bless"),
         art("cartoonHeart(320, 640, 0.75*k, t, {mood:'love', bpm: 150, arms:1})", at="skips"),
         label("SKIPS A BEAT", "skips", y=230, col="#ff8fc0"),
         sparkle("bless", 320, 640),
         bg="#ffd6e4", tr="wipe"),
]
