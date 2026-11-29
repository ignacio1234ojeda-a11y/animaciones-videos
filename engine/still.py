"""One test frame from a spec, without voice or video (style checks):

python3 still.py SPEC.py OUT.png [t]      -> 1080x1920 PNG at time t (default 0.5), grain included, no captions

The spec needs no SCRIPT: anchors must be numbers or None. Optional END = seconds (default 4).
The scene files written by make.py (shots.js, timing.js, captions.js) are restored afterwards.
"""
import json, shutil, subprocess, sys, tempfile
from pathlib import Path
import make

ROOT = make.ROOT


def main():
    spec, out = Path(sys.argv[1]), Path(sys.argv[2]).resolve()
    t = float(sys.argv[3]) if len(sys.argv) > 3 else 0.5
    ns = {k: getattr(make, k) for k in make.HELPERS}
    exec(spec.read_text(), ns)
    style = dict(cel=1, grain=1, boil=0, fx=1); style.update(ns.get("STYLE", {}) or {})
    res = make.resolver([])
    shots, T = [], {}
    for si, sh in enumerate(ns["SHOTS"]):
        t0 = 0.0 if si == 0 else float(sh["at"]); T[f"cut{si}"] = t0
        items = []
        for it in sh["items"]:
            it = dict(it)
            for key in ("at", "out", "end"):
                if it.get(key) is not None: it[key] = res(it[key], t0)
            if it["kind"] == "guy":
                it["ch"] = [[res(a, t0), dict(c)] for a, c in it["ch"]]
                for _, c in it["ch"]:
                    for kk in ("lookAt", "look"):
                        if isinstance(c.get(kk), tuple): c[kk] = list(c[kk])
                make.plan_guy(it, [], [])
            items.append(it)
        shots.append(dict(t0=t0, bg=sh["bg"], cam=sh["cam"], focus=sh["focus"], items=make.attach_wear(items), move=sh.get("move"), tr=sh.get("tr") or "whip"))
    T["END"] = float(ns.get("END", 4.0))
    sc = ROOT / "scene"
    keep = {f: (sc / f).read_bytes() for f in ("shots.js", "timing.js", "captions.js") if (sc / f).exists()}
    try:
        (sc / "timing.js").write_text("window.T = {" + ", ".join(f"{k}: {v}" for k, v in T.items()) + "};\n")
        (sc / "captions.js").write_text("window.CAPTIONS = [];\n")
        data = dict(shots=shots, hits=[], bg="#000000", style=style)
        (sc / "shots.js").write_text("window.SPEC = " + json.dumps(data) + ";\nwindow.ENV = [];\nwindow.MOUTH = [];\n" + (sc / "spec_runtime.js").read_text())
        with tempfile.TemporaryDirectory() as d:
            subprocess.run(["python3", "render.py", "stills", d, str(t)], cwd=ROOT, check=True)
            shutil.copy(Path(d) / f"t{t:06.2f}.png", out)
    finally:
        for f, b in keep.items(): (sc / f).write_bytes(b)
    print("still", out)


if __name__ == "__main__":
    main()
