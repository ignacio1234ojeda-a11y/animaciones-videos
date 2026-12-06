# Can you really die of a broken heart? (TRUE myth short, body, engine v4, 2026-12-06 morning)
SCRIPT = [
    "Can you really die of a broken heart?",
    "Yep! Doctors even named it.",
    "A big shock floods you with adrenaline.",
    "Your heart gets stunned and balloons out.",
    "On a scan it looks like a Japanese octopus trap, called takotsubo.",
    "After losing a loved one, heart attack risk jumps twenty-one times.",
    "Most hearts heal in weeks. The weird part? Happy shocks do it too, like surprise parties.",
    "So next birthday... maybe just text first.",
]
MUSIC = "curious"
STYLE = dict(boil=1)

SHOTS = [
    # 0 hook: cracking cartoon heart + sad captain
    shot(0,
         captain(260, 1660, 1.2, "cry", pose="rest", lookAt=(660, 900)),
         art("cartoonHeart(660, 900, 1.25, t, {mood:'worried', bpm: 90})"),
         art("heartCrack(660, 900, 1.25, clamp(t*1.4))"),
         label("CAN HEARTBREAK KILL YOU?", None, y=230, size=60),
         bg="#2a1d3a", move=("push", 1.06), focus=(560, 1000)),
    # 1 Yep + doctors named it
    shot("Yep",
         captain(280, 1660, 1.3, "determined", pose="pointR", lookAt=(700, 950),
                 ch=[("named", dict(expr="surprised"))]),
         stamp("YEP!", "Yep", y=420, col="#2fbf5a"),
         shake("Yep"),
         art("chalkboard(700, 980, 0.68*k, ['BROKEN HEART', 'SYNDROME'])", at="named"),
         bg="#dff7e4", tr="cut"),
    # 2 big shock -> adrenaline flood
    shot("A",
         captain(290, 1650, 1.35, "surprised", pose="scared", lookAt=(760, 900)),
         pop("SHOCK!", "shock", x=330, y=760, size=120, col="#ff8a3d"),
         shake("shock"),
         art("cartoonHeart(760, 900, 1.0, t, {mood:'surprised', bpm: 160})"),
         art("adrenalineRush(760, 900, 430, t, clamp((t - T.cut2 - 0.7)*1.5))"),
         label("ADRENALINE FLOOD", "adrenaline", y=230, col="#ffd23f"),
         bg="#3a2440", tr="whip"),
    # 3 heart scan: stunned, balloons out
    shot("Your",
         art("heartScan(540, 880, 1.1, t, {balloon: clamp((t - T.cut3 - 0.8)*1.1), label:'HEART SCAN'})"),
         label("STUNNED", "stunned", y=230, col="#7fe0ff"),
         pop("BALLOON!", "balloons", x=540, y=1450, size=110, col="#ff8fc0"),
         bg="#1d2a44", tr="zoom", move="push", focus=(540, 880)),
    # 4 scan = octopus trap pot
    shot("On",
         art("heartScan(290, 860, 0.76, t, {balloon: 1})"),
         pop("=", "looks", x=545, y=900, size=150, col="#ffd23f"),
         art("takoPot(800, 1200, 0.95*k, t, {octo: clamp((t - T.cut4 - 1.5)*1.5)})", at="octopus", reveal=(800, 900)),
         label("OCTOPUS TRAP", "trap", x=800, y=1330, size=52, col="#ffd796"),
         label("TAKOTSUBO", "called", y=230, col="#ff8fc0"),
         bg="#2c3a4f", tr="wipe"),
    # 5 grief: 21x heart attack risk
    shot("After",
         captain(300, 1650, 1.3, "cry", pose="rest", lookAt=(760, 800)),
         art("flower(560, 1660, 0.8, t, '#b9a7ff')"),
         art("heartMonitor(830, 1660, 0.85, t, {bpm: 140})", at="attack"),
         count("jumps", 21, "times", x=740, y=700, fmt="{}x", size=180, col="#ff6b6b"),
         label("HEART ATTACK RISK", "attack", y=230, col="#ff6b6b"),
         bg="night", tr="whip"),
    # 6 most heal in weeks
    shot("Most",
         art("cartoonHeart(540, 980, 1.3*k, t, {mood:'happy', arms:1})"),
         check("heal", True, x=820, y=600, sc=1.0),
         label("MOST HEAL IN WEEKS", "heal", y=230, col="#2fbf5a"),
         bg="#dff7e4", tr="zoom"),
    # 7 happy shocks: surprise party
    shot("weird",
         captain(250, 1660, 1.25, "curious", pose="think", lookAt=(560, 1300),
                 ch=[("surprise", dict(expr="surprised", pose="scared"))]),
         art("cake(570, 1640, 0.85, t)"),
         guy(860, 1660, 1.15, "laugh", talk=False, pose="cheer", body="#4fa3e0", legs="#2b3d66"),
         pop("SURPRISE!", "surprise", x=600, y=860, size=120, col="#ff4fa0"),
         art("confetti(560, 600, t, T.cut7 + 1.9, 1.4, 30)"),
         art("cartoonHeart(250, 560, 0.55*k, t, {mood:'surprised', bpm: 170})", at="surprise"),
         label("HAPPY SHOCKS TOO", "Happy", y=230, col="#ff4fa0"),
         bg="#fff1c2", tr="wipe"),
    # 8 punchline: just text
    shot("So",
         captain(300, 1650, 1.35, "smug", pose="hips", lookAt=(780, 900),
                 ch=[("text", dict(expr="laugh", pose="pointR"))]),
         art("cake(800, 1450, 0.7*k, t)", at="birthday"),
         art("hostPhone(790, 820, 2.6*k)", at="text"),
         art("speechBubble(760, 400, 0.8*k, 'Happy bday!', 380)", at="just"),
         label("JUST TEXT FIRST", "text", y=230, col="#ffd23f"),
         bg="#ffd6e4", tr="whip"),
]
