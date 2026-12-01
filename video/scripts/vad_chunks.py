"""用音量切出有聲片段（VAD），每段分別交給 whisper.cpp 辨識，取得可靠的起訖時間。
用法：python3 scripts/vad_chunks.py out/s1.16k.wav out/s1_chunks.json
只用標準函式庫 + 已編譯的 whisper.cpp。
"""
import array, json, math, subprocess, sys, wave

wav, out = sys.argv[1], sys.argv[2]
MIN_GAP, MIN_SPEECH, BIN = 0.30, 0.15, 0.02
PROMPT = "繁體中文。"  # 長提示句會讓 whisper 陷入重複（實測），短提示即可

w = wave.open(wav); sr = w.getframerate(); a = array.array("h", w.readframes(w.getnframes()))
n = int(BIN * sr)
db = []
for i in range(0, len(a) - n, n):
    s = a[i:i + n]; db.append(20 * math.log10(math.sqrt(sum(x * x for x in s) / n) / 32768 + 1e-9))
# 門檻 = 背景噪音（第 10 百分位）+ 10 dB，音量標準化後也能切開句子
THRESH_DB = sorted(db)[len(db) // 10] + 10
print(f"threshold {THRESH_DB:.1f} dB")
speech = [v > THRESH_DB for v in db]
segs, start, gap = [], None, 0
for i, sp in enumerate(speech + [False] * int(MIN_GAP / BIN + 2)):
    if sp:
        if start is None: start = i
        gap = 0
    elif start is not None:
        gap += 1
        if gap * BIN >= MIN_GAP:
            end = i - gap + 1
            if (end - start) * BIN >= MIN_SPEECH: segs.append([start * BIN, end * BIN])
            start, gap = None, 0
res = []
for k, (t0, t1) in enumerate(segs):
    pad0, pad1 = max(0, t0 - 0.08), t1 + 0.08
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", wav, "-ss", f"{pad0}", "-to", f"{pad1}", "-c:a", "pcm_s16le", "out/probe/c.wav"], check=True)
    txt = subprocess.run(["./whisper.cpp/main", "-m", "whisper.cpp/ggml-small.bin", "-f", "out/probe/c.wav", "-l", "zh",
                          "--prompt", PROMPT, "-nt", "-np"], capture_output=True).stdout.decode("utf-8", "replace").strip()
    res.append({"i": k, "from": round(t0, 2), "to": round(t1, 2), "text": txt})
    print(f"{k:2d} {t0:6.2f}-{t1:6.2f}  {txt}")
json.dump(res, open(out, "w"), ensure_ascii=False, indent=1)
