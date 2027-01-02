#!/bin/bash
# setup_voice.sh : free local voice (Chatterbox, MIT licence) + speech recognition for the check. About 9 GB, 4 minutes, once per container.
cd "$(git -C "$(dirname "$0")" rev-parse --show-toplevel)"; bash setup.sh; pip install -q pyworld sherpa-onnx mido uv 2>&1 | grep -v WARN
[ -x /opt/cb/bin/python ] || uv venv -q --python 3.11 /opt/cb
/opt/cb/bin/python -c "import chatterbox,sherpa_onnx,pyworld" 2>/dev/null || uv pip install -q --python /opt/cb/bin/python chatterbox-tts "setuptools<81" pyworld sherpa-onnx
mkdir -p /opt/cbm/base /tmp/asr
for f in t3_cfg.safetensors s3gen.safetensors ve.safetensors conds.pt tokenizer.json; do [ -s /opt/cbm/base/$f ] || (curl -fsSL --retry 3 -o /opt/cbm/base/$f.part https://huggingface.co/ResembleAI/chatterbox/resolve/main/$f && mv /opt/cbm/base/$f.part /opt/cbm/base/$f) & done
[ -d /tmp/asr/sherpa-onnx-whisper-base.en ] || (curl -fsSL https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models/sherpa-onnx-whisper-base.en.tar.bz2 | tar xj -C /tmp/asr) &
wait; ls /opt/cbm/base /tmp/asr
