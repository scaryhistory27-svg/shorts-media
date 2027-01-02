#!/bin/bash
# voice_act.sh <ep_dir> [lines]   two workers, see AUTOPILOT.md: run it in the background
cd "$(dirname "$0")"; EP=$1; python3 voice_refs.py
/opt/cb/bin/python voice_act.py $EP 0 2 "$2" 2>&1 | grep --line-buffered -E "words|Error|error|Traceback" & /opt/cb/bin/python voice_act.py $EP 1 2 "$2" 2>&1 | grep --line-buffered -E "words|Error|error|Traceback" & wait
/opt/cb/bin/python voice_mix.py $EP
