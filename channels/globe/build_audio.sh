# bash build_audio.sh <ep> : voice.py + timeline + audio.py + loudness check (run after voice_act.sh)
set -e; cd "$(dirname "$0")"; python3 voice.py $1 | grep -E '!|sum' || true; (cd ../..; python3 pipeline/timeline.py channels/globe/$1 >/dev/null); python3 audio.py $1 | tail -1 | cut -c1-200
ffmpeg -v info -hide_banner -nostats -i $1/build/audio_master.wav -af ebur128=peak=true:framelog=quiet -f null - 2>&1 | grep -E "  I:|Peak:|Duration"
