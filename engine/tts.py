"""Offline TTS with Kokoro-82M (ONNX) + misaki dictionaries (English) or espeak-ng (Spanish). Apache-2.0 model.

python3 tts.py OUT.wav VOICE "line one" "line two" ... [--speed 1.0] [--gap 0.35] [--lang en|es] [--style "..."]
Writes OUT.wav (24 kHz) and OUT.json with the start/end of every line.
--lang es (Historias Club, voice em_alex): phonemes from espeak-ng es-419 (Latin American), and the model's own
phoneme durations are exported too: OUT.json lines also get "tl" [[phoneme, t0, t1], ...] and "words" [[word, t0, t1], ...]
(seconds on the take clock) -> exact word anchors, captions and lip-sync. English output is unchanged.
VOICE "gemini:Orus" (Historias Club, chosen 2026-11-29): Google Gemini TTS (natural, not robotic). Needs the user's key in
GEMINI_API_KEY / GOOGLE_API_KEY or ~/.config/hc/google_key (NEVER commit it) and generativelanguage.googleapis.com allowed.
Word times come from a local faster-whisper pass aligned to the script ("words"); the mouth follows the audio.
"""
import base64, difflib, json, os, re, sys, time, unicodedata, urllib.error, urllib.request, wave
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


MANUAL = {"MRI": "ˌɛmˌɑɹˈI", "Mauna": "mˈWnə", "mumia": "mˈumiə", "mummies": "mˈʌmiz", "Archibald": "ˈɑɹʧəbˌɔld", "Bennett": "bˈɛnət", "thirties": "θˈɜɹtiz", "celebrities": "səlˈɛbɹətiz", "Rutgers": "ɹˈʌtɡəɹz", "TV": "tˌivˈi", "TVs": "tˌivˈiz", "MythBusters": "mˈɪθbˌʌstəɹz", "tiptoed": "tˈɪptˌOd", "scurrying": "skˈɜɹiɪŋ", "umami": "umˈɑmi", "Harvard": "hˈɑɹvəɹd", "copied": "kˈɑpid", "takotsubo": "tˌɑkOtsˈubO", "Takotsubo": "tˌɑkOtsˈubO"}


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


# ------------------------------------------------------------------ Gemini TTS (Historias Club voice)
GEMINI_MODEL = "gemini-3.8-flash-tts"
GEMINI_STYLE = ("Narrate in neutral Latin American Spanish, like a YouTube Shorts storyteller of true spy and mystery stories: "
                "deep, low, captivating male voice, suspenseful but with a brisk, natural pace (no long pauses), "
                "a brief pause between sentences")


def gemini_key():
    for k in ("GEMINI_API_KEY", "GOOGLE_API_KEY"):
        if os.environ.get(k): return os.environ[k].strip()
    p = Path.home() / ".config" / "hc" / "google_key"
    if p.exists(): return p.read_text().strip()
    raise SystemExit("Gemini voice: no API key. Ask the user, then: umask 077; mkdir -p ~/.config/hc; write it to "
                     "~/.config/hc/google_key (never into the repo). Domain generativelanguage.googleapis.com must be allowed.")


def gemini_say(text, voice, style, model=GEMINI_MODEL):
    """one Gemini TTS request -> float32 mono at SR (retries on per-minute quota)"""
    body = {"contents": [{"parts": [{"text": (style + ":\n" if style else "") + text}]}],
            "generationConfig": {"responseModalities": ["AUDIO"], "speechConfig": {"voiceConfig": {"prebuiltVoiceConfig": {"voiceName": voice}}}}}
    req = urllib.request.Request(f"https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent", data=json.dumps(body).encode(),
                                 headers={"Content-Type": "application/json", "x-goog-api-key": gemini_key()})
    for attempt in range(8):
        try:
            r = json.load(urllib.request.urlopen(req, timeout=300)); break
        except urllib.error.HTTPError as e:
            err = json.loads(e.read() or b"{}").get("error", {})
            if e.code in (429, 500, 503) and attempt < 7:
                wait = 20 * (attempt + 1)
                for d in err.get("details", []):
                    if "retryDelay" in d: wait = float(str(d["retryDelay"]).rstrip("s")) + 2
                print(f"gemini {e.code}: waiting {wait:.0f}s", file=sys.stderr); time.sleep(wait); continue
            raise SystemExit(f"Gemini TTS error {e.code}: {err.get('status')} {str(err.get('message'))[:300]}")
    part = r["candidates"][0]["content"]["parts"][0]["inlineData"]
    raw = base64.b64decode(part["data"])
    if raw[:4] == b"RIFF":
        import io
        with wave.open(io.BytesIO(raw)) as w: rate, pcm = w.getframerate(), w.readframes(w.getnframes())
    else:
        pcm, mt = raw, part.get("mimeType", "")
        rate = int(mt.split("rate=")[1].split(";")[0]) if "rate=" in mt else 24000
    x = np.frombuffer(pcm, dtype=np.int16).astype(np.float32) / 32768
    if rate != SR:
        from scipy.signal import resample_poly
        x = resample_poly(x, SR, rate).astype(np.float32)
    return x


def _nw(w):
    return re.sub(r"[^a-z0-9]", "", "".join(c for c in unicodedata.normalize("NFD", w.lower()) if unicodedata.category(c) != "Mn"))


def _syl(w):
    return max(1, len(re.findall(r"[aeiouáéíóúü]+", w.lower())))


def align_words(y, lines, lang="es"):
    """script words -> [word, t0, t1] per line, from a local faster-whisper pass matched to the script (difflib);
    words the recogniser missed are spread over the gap between their matched neighbours by syllables"""
    os.environ.setdefault("HF_HUB_DISABLE_XET", "1")
    from faster_whisper import WhisperModel
    from scipy.signal import resample_poly
    m = WhisperModel("small", device="cpu", compute_type="int8")
    a16 = resample_poly(y, 2, 3).astype(np.float32)   # 24 kHz -> 16 kHz
    segs, _ = m.transcribe(a16, language=lang, word_timestamps=True, beam_size=5, initial_prompt=" ".join(lines), vad_filter=False)
    hyp = [(_nw(w.word), w.start, w.end) for s_ in segs for w in s_.words]
    hyp = [h for h in hyp if h[0]]
    ref = [(li, w) for li, ln in enumerate(lines) for w in ln.split()]
    T = [None] * len(ref)
    sm = difflib.SequenceMatcher(None, [_nw(w) for _, w in ref], [h[0] for h in hyp], autojunk=False)
    for op, i1, i2, j1, j2 in sm.get_opcodes():
        if op == "equal" or (op == "replace" and i2 - i1 == j2 - j1):
            for k in range(i2 - i1): T[i1 + k] = [hyp[j1 + k][1], hyp[j1 + k][2]]
        elif op == "replace":   # spread the recognised span over the script words by syllables
            a, b = hyp[j1][1], hyp[j2 - 1][2]; syl = [_syl(ref[i][1]) for i in range(i1, i2)]; t = a
            for i, sy in zip(range(i1, i2), syl): d = (b - a) * sy / sum(syl); T[i] = [t, t + d]; t += d
    matched = sum(1 for t in T if t)
    i = 0
    while i < len(T):   # fill missed words between neighbours
        if T[i]: i += 1; continue
        j = i
        while j < len(T) and not T[j]: j += 1
        a = T[i - 1][1] if i > 0 else 0.0
        b = T[j][0] if j < len(T) else len(y) / SR
        syl = [_syl(ref[k][1]) for k in range(i, j)]; t = a
        for k, sy in zip(range(i, j), syl): d = (b - a) * sy / sum(syl); T[k] = [t, t + d]; t += d
        i = j
    out = [[] for _ in lines]
    for (li, w), (a, b) in zip(ref, T): out[li].append([w, round(float(a), 3), round(float(b), 3)])
    return out, matched / max(1, len(ref))


def gemini_take(lines, voice, style, gap):
    """whole narration in a few requests (natural flow across lines): chunks of <= ~700 characters at line breaks"""
    chunks, cur = [], []
    for ln in lines:
        if cur and len("\n".join(cur + [ln])) > 700: chunks.append(cur); cur = []
        cur.append(ln)
    if cur: chunks.append(cur)
    parts = []
    for ch in chunks:
        x, _ = trim_at(gemini_say("\n".join(ch), voice, style))
        parts += [x, np.zeros(int(gap * SR), np.float32)]
    return np.concatenate(parts[:-1])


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
    lang, style = "en", None
    i = 0
    while i < len(args):
        if args[i] == "--lang":
            lang = args[i + 1]; i += 2
        elif args[i] == "--style":
            style = args[i + 1]; i += 2
        elif args[i].startswith("--"):
            opts[args[i]] = float(args[i + 1]); i += 2
        else:
            lines.append(args[i]); i += 1
    speed, gap = opts.get("--speed", 1.0), opts.get("--gap", 0.35)
    parts, marks, t = [], [], 0.0
    if voice.startswith("gemini:"):
        y = gemini_take(lines, voice.split(":", 1)[1], style or GEMINI_STYLE, gap)
        y = y / (np.max(np.abs(y)) + 1e-9) * 10 ** (-1.5 / 20)
        words, ok = align_words(y, lines, lang if lang != "en" else "en")
        print(f"aligned {ok:.0%} of the script words to the recogniser", file=sys.stderr)
        if ok < 0.75: print("WARN: the voice may have skipped or changed words: listen to the take", file=sys.stderr)
        for ln, ws in zip(lines, words):
            marks.append({"text": ln, "phonemes": " ".join(_nw(w) for w, _, _ in ws), "start": ws[0][1], "end": round(ws[-1][2] + 0.05, 3),
                          "words": ws, "engine": voice, "aligned": round(ok, 3)})
        with wave.open(out, "wb") as f:
            f.setnchannels(1); f.setsampwidth(2); f.setframerate(SR)
            f.writeframes((y * 32767).astype(np.int16).tobytes())
        Path(out).with_suffix(".json").write_text(json.dumps(marks, indent=1, ensure_ascii=False))
        for m_ in marks:
            print(f"{m_['start']:6.2f}-{m_['end']:6.2f}  {m_['text']}")
        return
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
