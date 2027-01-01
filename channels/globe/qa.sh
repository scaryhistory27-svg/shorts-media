#!/bin/bash
# qa.sh <ep> [outdir] : check sheets of the final video (2 fps, 40 frames per sheet) + 5 frames around every cut + audio numbers
cd "$(dirname "$0")"; F=$1/out/final.mp4; O=${2:-$1/build/qa}; mkdir -p "$O"
ffmpeg -v error -y -i "$F" -vf "fps=2,scale=200:-1,tile=10x4" "$O/s%02d.jpg" &
(ffmpeg -nostats -i "$F" -vn -af ebur128=peak=true,silencedetect=n=-45dB:d=0.8 -f null - 2>&1 | grep -E "I:  |Peak:|silence_|Duration" | tail -5; ffprobe -v error -select_streams v -count_packets -show_entries stream=nb_read_packets,r_frame_rate -of csv "$F") > "$O/audio.txt" &
python3 - "$F" > "$O/pops.txt" <<'P' &
# frames where the picture jumps and jumps back (glitch) : compares neighbours at 90x160
import subprocess,sys,numpy as np
r=subprocess.run(['ffmpeg','-v','error','-i',sys.argv[1],'-vf','scale=90:160,format=gray','-f','rawvideo','-'],capture_output=True).stdout
a=np.frombuffer(r,np.uint8).reshape(-1,160,90).astype(float);d1=np.abs(a[1:]-a[:-1]).mean((1,2));d2=np.abs(a[2:]-a[:-2]).mean((1,2))
cuts=[i+1 for i in range(len(d1)) if d1[i]>12 and d1[i]>3*np.median(d1[max(0,i-8):i+9])]
pops=[i+1 for i in range(len(d2)) if min(d1[i],d1[i+1])>3 and d2[i]<.5*min(d1[i],d1[i+1])]
still=[i for i in range(len(d1)-20) if d1[i:i+20].max()<.12]
print('cuts',len(cuts),[round(c/30,2) for c in cuts]);print('glitch frames',[round(p/30,2) for p in pops]);print('frozen >0.6s',[round(s/30,1) for s in still][:10])
P
wait; cat "$O/audio.txt" "$O/pops.txt"; ls "$O"
