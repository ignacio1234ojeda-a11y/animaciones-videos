"""Build scene/captions.js from the voice line timings (vo/take1.json).

python3 captions.py vo/take1.json [--vo-at 0.1] [--max-words 3] [--max-chars 15] [--style historias --marks vo/marks.json]
Lines with exact "words" timings (Spanish TTS path) use them. --style historias adds "key" (index of the word drawn in red)
to every chunk: the word marked *like this* in SCRIPT (marks.json), else a guess (numbers > names > longest content word).
"""
import json, re, sys, unicodedata
from pathlib import Path

ROOT = Path(__file__).resolve().parent
V = "aeiouæɑɐəɛɜɪʊʌɔAIOWYᵻi"


STOP = set("""el la los las lo un una unos unas de del al a y e o u que en con por para sin sobre entre hasta desde se su sus
le les me te nos mi mis tu tus es era eran fue fueron son ser estaba hay muy mas pero como cuando donde ya no si este esta esto
estos estas ese esa eso esos esas aquel aquella le ni porque the and of to in is was it that his her a an""".split())


def _n(w):
    return re.sub(r"[^a-z0-9]", "", "".join(c for c in unicodedata.normalize("NFD", w.lower()) if unicodedata.category(c) != "Mn"))


def key_word(words, firsts):
    """index of the word to draw in red: numbers > names (capitalised, not sentence-initial) > longest content word"""
    best, bs = -1, 3
    for i, w in enumerate(words):
        c = _n(w)
        if not c: continue
        if any(ch.isdigit() for ch in w): sc = 100
        elif c in STOP: sc = 0
        else:
            sc = len(c)
            if c.startswith(("veinti", "treinta", "cuarenta", "cincuenta", "cien", "mil", "millon")): sc += 30
            if w.lstrip("¿¡\"'(")[:1].isupper() and not firsts[i]: sc += 20
            if any(ord(ch) > 127 and ch.isalpha() for ch in w): sc += 1   # tildes often mark the strong verb (engañó, murió)
        if sc > bs: best, bs = i, sc
    return best


def main():
    src = sys.argv[1]
    args = sys.argv[2:]
    opt = {args[i]: (args[i + 1] if args[i] in ("--style", "--marks") else float(args[i + 1])) for i in range(0, len(args), 2)}
    hc = opt.get("--style") == "historias"
    marks = json.load(open(opt["--marks"])) if hc and opt.get("--marks") else []
    off = opt.get("--vo-at", 0.1)
    mw, mc = int(opt.get("--max-words", 3)), int(opt.get("--max-chars", 16))
    lines = json.load(open(src))
    chunks = []
    for li, L in enumerate(lines):
        words = L["text"].split()
        if L.get("words") and len(L["words"]) == len(words):
            starts = [w_[1] + off for w_ in L["words"]]
        else:
            phs = L["phonemes"].split()
            if len(phs) != len(words):
                phs = words
            syl = [max(1, len(re.findall("[" + V + "]+", p))) for p in phs]
            tot = sum(syl); d = L["end"] - L["start"]; t = L["start"] + off
            starts = []
            for s in syl:
                starts.append(t); t += d * s / tot
        cur = []
        groups = []
        for i, w in enumerate(words):
            trial = " ".join([words[j] for j in cur] + [w])
            if cur and (len(cur) >= mw or len(trial) > mc):
                groups.append(cur); cur = []
            cur.append(i)
            if re.search(r"[.!?]$", w) and i < len(words) - 1 and len(cur) >= 2:
                groups.append(cur); cur = []
        if cur:
            groups.append(cur)
        if len(groups) >= 2 and len(groups[-1]) == 1 and len(groups[-2]) < mw and len(" ".join(words[j] for j in groups[-2] + groups[-1])) <= mc + 3:
            last = groups.pop()
            groups[-1] = groups[-1] + last
        for k, g in enumerate(groups):
            t0 = starts[g[0]] - 0.03
            t1 = starts[groups[k + 1][0]] - 0.03 if k + 1 < len(groups) else L["end"] + off + 0.25
            ch = {"t0": round(t0, 3), "t1": round(t1, 3), "text": " ".join(words[j] for j in g)}
            if hc:
                mk = [g.index(j) for j in (marks[li] if li < len(marks) else []) if j in g]
                firsts = [j == 0 or bool(re.search(r"[.!?…]$", words[j - 1])) for j in g]
                ch["key"] = mk[0] if mk else key_word([words[j] for j in g], firsts)
            chunks.append(ch)
    if chunks: chunks[0]["t0"] = 0.0  # words on screen from frame 1 (no empty first frame = fewer swipes)
    for a, b in zip(chunks, chunks[1:]):
        a["t1"] = min(a["t1"], b["t0"])
    out = ROOT / "scene" / "captions.js"
    out.write_text("window.CAPTIONS = " + json.dumps(chunks, indent=1, **({"ensure_ascii": False} if hc else {})) + ";\n")
    for c in chunks:
        print(f"{c['t0']:6.2f}-{c['t1']:6.2f}  {c['text']}")


if __name__ == "__main__":
    main()
