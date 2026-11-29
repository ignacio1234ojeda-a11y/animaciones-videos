#!/bin/bash
# One-shot setup for a fresh workspace. Run from the engine folder: bash setup.sh
# Downloads the Kokoro voice + subtitle font (allowed hosts), creates work dirs. Prints OK when ready.
set -e
cd "$(dirname "$0")"
mkdir -p vo qa out
get() { [ -s "$2" ] || curl -sSL -o "$2" "$1"; }
get https://huggingface.co/onnx-community/Kokoro-82M-v1.0-ONNX/resolve/main/onnx/model_quantized.onnx model_quantized.onnx &
get https://huggingface.co/onnx-community/Kokoro-82M-v1.0-ONNX/resolve/main/voices/am_puck.bin am_puck.bin &
get https://huggingface.co/hexgrad/Kokoro-82M/resolve/main/config.json config.json &
get https://raw.githubusercontent.com/hexgrad/misaki/main/misaki/data/us_gold.json us_gold.json &
get https://raw.githubusercontent.com/hexgrad/misaki/main/misaki/data/us_silver.json us_silver.json &
get https://huggingface.co/onnx-community/Kokoro-82M-v1.0-ONNX/resolve/main/voices/em_alex.bin em_alex.bin &   # Historias Club (es)
wait
if ! fc-list | grep -qi "Poppins.*Bold Italic"; then
  mkdir -p ~/.fonts && curl -sSL -o ~/.fonts/Poppins-BoldItalic.ttf https://raw.githubusercontent.com/google/fonts/main/ofl/poppins/Poppins-BoldItalic.ttf && fc-cache -f >/dev/null
fi
python3 -c "import playwright, cv2, onnxruntime, scipy, PIL, numpy" 2>/dev/null || pip install -q --break-system-packages playwright opencv-python-headless onnxruntime scipy pillow numpy
# Historias Club: Spanish voice (espeak-ng es-419 + duration-exposed model) and upright ExtraBold captions
python3 -c "import espeakng_loader, phonemizer, onnx" 2>/dev/null || pip install -q --break-system-packages espeakng_loader phonemizer-fork onnx
# Historias Club voice gemini:Orus: word times from a local faster-whisper pass (model "small" downloads on first use)
python3 -c "import faster_whisper" 2>/dev/null || pip install -q --break-system-packages faster-whisper
if ! fc-list | grep -qi "Poppins.*ExtraBold"; then
  mkdir -p ~/.fonts && curl -sSL -o ~/.fonts/Poppins-ExtraBold.ttf https://raw.githubusercontent.com/google/fonts/main/ofl/poppins/Poppins-ExtraBold.ttf && fc-cache -f >/dev/null
fi
[ -x /usr/bin/google-chrome ] || echo "WARN: no /usr/bin/google-chrome"
ls -la model_quantized.onnx am_puck.bin config.json us_gold.json us_silver.json >/dev/null && echo OK
