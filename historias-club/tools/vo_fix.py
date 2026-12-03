"""Check and repair a Gemini voice take (engine/vo/take1.wav + take1.json) in place.

Gemini sometimes ADDS an unscripted sentence inside a long pause (2026-12-02: "¿Por qué? Porque hasta hoy nadie sabe
quién era." after line 3 of the Cooper script). make.py's aligner only maps script words, so that speech stays in the
audio as a "silent" gap between two words. Run after the first `make.py spec.py`:

  cd engine && python3 ../historias-club/tools/vo_fix.py            # report gaps > 0.9 s that contain sound (+ transcribe them)
  cd engine && python3 ../historias-club/tools/vo_fix.py --cut 9.0-12.85 --squeeze
      --cut A-B (repeatable): remove that range (seconds in the ORIGINAL take)
      --squeeze: shorten every silence > 0.75 s to 0.45 s (tighter pacing)
Then run make.py again (the script md5 is unchanged, so it reuses the edited take). Originals are kept as take1.orig.*.
"""
import json, shutil, sys, wave
from pathlib import Path
import numpy as np

VO = Path("vo")


def load():
    if not (VO / "take1.orig.wav").exists():
        shutil.copy(VO / "take1.wav", VO / "take1.orig.wav"); shutil.copy(VO / "take1.json", VO / "take1.orig.json")
    wf = wave.open(str(VO / "take1.orig.wav")); sr = wf.getframerate()
    x = np.frombuffer(wf.readframes(wf.getnframes()), dtype=np.int16).astype(np.float32) / 32768
    return x, sr, json.load(open(VO / "take1.orig.json"))


def report(x, sr, d):
    words = [w for ln in d for w in ln["words"]]
    bad = []
    for a, b in zip(words, words[1:]):
        seg = x[int((a[2] + 0.1) * sr):int((b[1] - 0.1) * sr)]
        if b[1] - a[2] > 0.9 and len(seg) and float(np.mean(np.abs(seg) > 0.05)) > 0.1:
            bad.append((a[2], b[1], a[0]))
    # 2026-12-03: the aligner can also STRETCH one word over the extra speech (Abagnale take: "DiCaprio…" lasted 7 s while
    # Gemini read the style prompt aloud) -> flag any word longer than 1.6 s that is mostly sound
    for w in words:
        seg = x[int(w[1] * sr):int(w[2] * sr)]
        if w[2] - w[1] > 1.6 and len(seg) and float(np.mean(np.abs(seg) > 0.05)) > 0.1:
            bad.append((w[1], w[2], "(stretched) " + w[0]))
    if not bad: print("OK: no gap with extra speech"); return
    from faster_whisper import WhisperModel
    import scipy.signal as ss
    m = WhisperModel("small", device="cpu", compute_type="int8")
    for g0, g1, after in bad:
        seg = ss.resample_poly(x[int(g0 * sr):int(g1 * sr)], 16000, sr).astype(np.float32)
        txt = " ".join(s.text.strip() for s in m.transcribe(seg, language="es", vad_filter=False, condition_on_previous_text=False)[0])
        print(f"EXTRA SPEECH {g0:.2f}-{g1:.2f} after '{after}': {txt!r}")


def fix(x, sr, d, cuts, squeeze):
    if squeeze:
        fr = int(0.02 * sr); nf = len(x) // fr
        quiet = np.array([np.sqrt(np.mean(x[i * fr:(i + 1) * fr] ** 2)) < 0.006 for i in range(nf)])
        i = 0
        while i < nf:
            if not quiet[i]: i += 1; continue
            j = i
            while j < nf and quiet[j]: j += 1
            a, b = i * fr / sr, j * fr / sr
            if b - a > 0.75 and i > 0 and j < nf and not any(a < c1 and b > c0 for c0, c1 in cuts):
                cuts.append((a + 0.225, b - 0.225))
            i = j
    cuts = sorted((a, b - a) for a, b in cuts)
    keep = np.ones(len(x), bool)
    for a, r in cuts: keep[int(a * sr):int((a + r) * sr)] = False
    mp = lambda t: round(t - sum(min(r, max(0, t - a)) for a, r in cuts), 3)
    for ln in d:
        ln["start"], ln["end"] = mp(ln["start"]), mp(ln["end"])
        for w in ln["words"]: w[1], w[2] = mp(w[1]), mp(w[2])
    json.dump(d, open(VO / "take1.json", "w"), ensure_ascii=False)
    out = wave.open(str(VO / "take1.wav"), "wb"); out.setnchannels(1); out.setsampwidth(2); out.setframerate(sr)
    out.writeframes((np.clip(x[keep], -1, 1) * 32767).astype(np.int16).tobytes()); out.close()
    print(f"removed {sum(r for _, r in cuts):.2f} s -> {keep.sum() / sr:.2f} s")


if __name__ == "__main__":
    a = sys.argv[1:]
    x, sr, d = load()
    cuts = [tuple(float(v) for v in a[i + 1].split("-")) for i in range(len(a)) if a[i] == "--cut"]
    if cuts or "--squeeze" in a: fix(x, sr, d, cuts, "--squeeze" in a)
    else: report(x, sr, d)
