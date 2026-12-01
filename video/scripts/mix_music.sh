#!/usr/bin/env bash
# 背景音樂混音：音樂壓到 -25 LUFS 當背景；旁白出現時用 sidechain 壓縮自動壓低（3:1）。
# 實測（2026-12-02）：說話時音樂比旁白低 20.6 dB，停頓時約 -30 dB。
# 用法：bash scripts/mix_music.sh out/full_voice.mp4 out/full_video.mp4
set -euo pipefail
IN=$1; OUT=$2; DIR=$(dirname "$OUT")
DUR=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$IN")
python3 "$(dirname "$0")/make_music.py" "$DUR" "$DIR/music_raw.wav" --sparse 7.6,446.06
ffmpeg -v error -y -i "$DIR/music_raw.wav" -af "aecho=0.8:0.6:90|160:0.22|0.12,highpass=f=40,lowpass=f=9000" "$DIR/music_verb.wav"
ffmpeg -v error -y -i "$IN" -i "$DIR/music_verb.wav" -filter_complex \
  "[1:a]aresample=48000,loudnorm=I=-25:TP=-6:LRA=11,aresample=48000[m];[0:a]aresample=48000,asplit=2[v][vk];[m][vk]sidechaincompress=threshold=0.05:ratio=3:attack=30:release=700:makeup=1[md];[v][md]amix=inputs=2:duration=first:normalize=0,aresample=48000[a]" \
  -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k -movflags +faststart "$OUT"
echo "wrote $OUT"
