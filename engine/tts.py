"""Offline TTS with Kokoro-82M (ONNX) + misaki dictionaries (English) or espeak-ng (Spanish). Apache-2.0 model.

python3 tts.py OUT.wav VOICE "line one" "line two" ... [--speed 1.0] [--gap 0.35] [--lang en|es]
Writes OUT.wav (24 kHz) and OUT.json with the start/end of every line.
--lang es (Historias Club, voice em_alex): phonemes from espeak-ng es-419 (Latin American), and the model's own
phoneme durations are exported too: OUT.json lines also get "tl" [[phoneme, t0, t1], ...] and "words" [[word, t0, t1], ...]
(seconds on the take clock) -> exact word anchors, captions and lip-sync. English output is unchanged.
"""
import json, re, sys, wave
from pathlib import Path
import numpy as np
import onnxruntime as ort

D = Path(__file__).resolve().parent
VOCAB = json.load(open(D / "config.json"))["vocab"]
GOLD = json.load(open(D / "us_gold.json"))
SILVER = json.load(open(D / "us_silver.json"))
SR = 24000


def lookup(w):
    for dct in (GOLD, SILVER):
        v = dct.get(w) or dct.get(w.lower()) or dct.get(w.capitalize())
        if isinstance(v, dict):
            v = v.get("DEFAULT") or next((x for x in v.values() if x), None)
        if v:
            return v
    return None


MANUAL = {"MRI": "ˌɛmˌɑɹˈI", "Mauna": "mˈWnə", "mumia": "mˈumiə", "mummies": "mˈʌmiz", "Archibald": "ˈɑɹʧəbˌɔld", "Bennett": "bˈɛnət", "thirties": "θˈɜɹtiz", "celebrities": "səlˈɛbɹətiz"}


def word_ph(w):
    if w in MANUAL:
        return MANUAL[w]
    if w.lower() == "a":
        return "ə"
    p = lookup(w)
    if p:
        return p
    lw = w.lower()
    if lw.endswith("'s"):
        b = word_ph(lw[:-2])
        if b:
            return b + ("s" if b[-1] in "ptkfθ" else "z")
    for suf, add in (("s", "z"), ("es", "ᵻz")):
        if lw.endswith(suf):
            b = lookup(lw[: -len(suf)])
            if b:
                return b + ("s" if suf == "s" and b[-1] in "ptkfθ" else add)
    if lw.endswith("ed"):
        for base in (lw[:-2], lw[:-1]):  # "pecked" -> peck, "noticed" -> notice
            b = lookup(base)
            if b:
                if b[-1] in "td":
                    return b + "ᵻd"
                return b + ("t" if b[-1] in "pkfsʃθʧ" else "d")
    raise KeyError(f"no pronunciation for {w!r}")


def g2p(text):
    out = []
    for tok in re.findall(r"[A-Za-z]+(?:'[a-z]+)?|[.,!?;:—]", text.replace("’", "'")):
        if re.match(r"[.,!?;:—]", tok):
            if out and out[-1] == " ":
                out.pop()
            out.append(tok); out.append(" ")
        else:
            out.append(word_ph(tok)); out.append(" ")
    return "".join(out).strip()


class Kokoro:
    def __init__(self, voice, model="model_quantized.onnx"):
        self.s = ort.InferenceSession(str(D / model))
        self.v = np.fromfile(D / f"{voice}.bin", dtype=np.float32).reshape(-1, 1, 256)

    def say(self, text, speed=1.0):
        ph = g2p(text)
        ids = [VOCAB[c] for c in ph if c in VOCAB][:510]
        style = self.v[len(ids)]
        wav = self.s.run(None, {"input_ids": np.array([[0, *ids, 0]], dtype=np.int64),
                                "style": style.astype(np.float32), "speed": np.array([speed], dtype=np.float32)})[0]
        return wav.reshape(-1), ph


# ------------------------------------------------------------------ Spanish (Historias Club): espeak-ng es-419 + durations
E2M = sorted({"a^ɪ": "I", "a^ʊ": "W", "d^z": "ʣ", "d^ʒ": "ʤ", "e^ɪ": "A", "o^ʊ": "O", "ə^ʊ": "Q", "s^s": "S",
              "t^s": "ʦ", "t^ʃ": "ʧ", "t^ɕ": "ʨ", "ɔ^ɪ": "Y"}.items())   # same mapping Kokoro's own pipeline uses


def espeak(lang):
    import espeakng_loader
    from phonemizer.backend.espeak.wrapper import EspeakWrapper
    EspeakWrapper.set_library(espeakng_loader.get_library_path())
    EspeakWrapper.set_data_path(espeakng_loader.get_data_path())
    from phonemizer.backend import EspeakBackend
    return EspeakBackend({"es": "es-419"}.get(lang, lang), preserve_punctuation=True, with_stress=True, tie="^", language_switch="remove-flags")


def esp_ps(be, texts):
    out = []
    for p in be.phonemize(texts):
        p = p.strip()
        for a, b in E2M: p = p.replace(a, b)
        out.append(p.replace("^", "").replace("-", ""))
    return out


def dur_model():
    """model_quantized.onnx with the duration predictor's output (/encoder/Round) exposed as a second output (cached)."""
    path = D / "model_dur.onnx"
    if not path.exists():
        import onnx
        m = onnx.load(str(D / "model_quantized.onnx"))
        m.graph.output.append(onnx.helper.make_tensor_value_info("/encoder/Round_output_0", onnx.TensorProto.FLOAT, None))
        onnx.save(m, str(path))
    return path


class KokoroES:
    def __init__(self, voice, lang="es"):
        self.s = ort.InferenceSession(str(dur_model()))
        self.v = np.fromfile(D / f"{voice}.bin", dtype=np.float32).reshape(-1, 1, 256)
        self.be = espeak(lang)

    def say(self, text, speed=1.0):
        ph = esp_ps(self.be, [text])[0]
        keep = [c for c in ph if c in VOCAB][:510]
        ids = [VOCAB[c] for c in keep]
        wav, dur = self.s.run(None, {"input_ids": np.array([[0, *ids, 0]], dtype=np.int64),
                                     "style": self.v[len(ids)].astype(np.float32), "speed": np.array([speed], dtype=np.float32)})
        wav, dur = wav.reshape(-1), dur.reshape(-1).astype(np.float64)
        edges = np.concatenate([[0.0], np.cumsum(dur)]) * (len(wav) / max(1.0, dur.sum())) / SR
        tl = [[c, float(edges[j + 1]), float(edges[j + 2])] for j, c in enumerate(keep)]   # token 0 is the start pad
        return wav, ph, tl

    def words(self, text, tl):
        """text words -> [word, t0, t1] from the phoneme runs between spaces (None if they cannot be matched)"""
        runs, cur = [], []
        for c, a, b in tl:
            if c == " ":
                if cur: runs.append(cur); cur = []
            else: cur.append((c, a, b))
        if cur: runs.append(cur)
        tw = text.split()
        per = [len(p.split()) for p in esp_ps(self.be, tw)]
        if sum(per) != len(runs): return None
        out, k = [], 0
        for w, m in zip(tw, per):
            if m == 0:
                t = out[-1][2] if out else (runs[0][0][1] if runs else 0.0); out.append([w, t, t]); continue
            seg = [x for r in runs[k:k + m] for x in r]; k += m
            let = [x for x in seg if x[0] not in ".,!?;:—…\"“”()"] or seg
            out.append([w, let[0][1], let[-1][2]])
        return out


def trim_at(x, thr=0.01):
    idx = np.where(np.abs(x) > thr)[0]
    if len(idx) == 0:
        return x, 0
    a, b = max(0, idx[0] - int(0.02 * SR)), min(len(x), idx[-1] + int(0.06 * SR))
    return x[a:b], a


def trim(x, thr=0.01):
    idx = np.where(np.abs(x) > thr)[0]
    if len(idx) == 0:
        return x
    a, b = max(0, idx[0] - int(0.02 * SR)), min(len(x), idx[-1] + int(0.06 * SR))
    return x[a:b]


def main():
    out, voice = sys.argv[1], sys.argv[2]
    args = sys.argv[3:]
    opts = {}
    lines = []
    lang = "en"
    i = 0
    while i < len(args):
        if args[i] == "--lang":
            lang = args[i + 1]; i += 2
        elif args[i].startswith("--"):
            opts[args[i]] = float(args[i + 1]); i += 2
        else:
            lines.append(args[i]); i += 1
    speed, gap = opts.get("--speed", 1.0), opts.get("--gap", 0.35)
    parts, marks, t = [], [], 0.0
    if lang == "en":
        k = Kokoro(voice)
        for ln in lines:
            w, ph = k.say(ln, speed)
            w = trim(w)
            marks.append({"text": ln, "phonemes": ph, "start": round(t, 3), "end": round(t + len(w) / SR, 3)})
            parts += [w, np.zeros(int(gap * SR))]
            t += len(w) / SR + gap
    else:
        k = KokoroES(voice, lang)
        for ln in lines:
            w, ph, tl = k.say(ln, speed)
            w, a = trim_at(w)
            sh, L = t - a / SR, len(w) / SR
            tl = [[c, round(max(t, min(t + L, x0 + sh)), 3), round(max(t, min(t + L, x1 + sh)), 3)] for c, x0, x1 in tl]
            ws = k.words(ln, tl)
            marks.append({"text": ln, "phonemes": ph, "start": round(t, 3), "end": round(t + L, 3), "tl": tl,
                          "words": [[x, round(a_, 3), round(b_, 3)] for x, a_, b_ in ws] if ws else None})
            parts += [w, np.zeros(int(gap * SR))]
            t += L + gap
    y = np.concatenate(parts[:-1])
    y = y / (np.max(np.abs(y)) + 1e-9) * 10 ** (-1.5 / 20)
    with wave.open(out, "wb") as f:
        f.setnchannels(1); f.setsampwidth(2); f.setframerate(SR)
        f.writeframes((y * 32767).astype(np.int16).tobytes())
    Path(out).with_suffix(".json").write_text(json.dumps(marks, indent=1, ensure_ascii=False))
    for m in marks:
        print(f"{m['start']:6.2f}-{m['end']:6.2f}  {m['text']}")


if __name__ == "__main__":
    main()
