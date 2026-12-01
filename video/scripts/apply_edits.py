"""依 edits/<段>.json 剪輯旁白：保留 keep 區段，每個接點做 15 ms 淡入淡出避免爆音。
用法：python3 scripts/apply_edits.py edits/s1.json
"""
import json, subprocess, sys

e = json.load(open(sys.argv[1]))
parts, labels = [], []
for k, (a, b, _) in enumerate(e["keep"]):
    d = b - a
    parts.append(f"[0:a]atrim={a}:{b},asetpts=PTS-STARTPTS,afade=t=in:d=0.015,afade=t=out:st={d - 0.015:.3f}:d=0.015[p{k}]")
    labels.append(f"[p{k}]")
post = ",loudnorm=I=-16:LRA=11:TP=-1.5" if e.get("loudnorm") else ""  # 響度標準化（網路影片常用 -16 LUFS）
graph = ";".join(parts) + ";" + "".join(labels) + f"concat=n={len(labels)}:v=0:a=1{post}[out]"
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", e["source"], "-filter_complex", graph, "-map", "[out]",
                "-ar", "48000", "-ac", "1", e["output"]], check=True)
total = sum(b - a for a, b, _ in e["keep"])
print(f"{e['output']}：{total:.2f} 秒（原長 {e['keep'][-1][1]:.2f} 秒以內，剪掉 {sum(b - a for a, b, _ in e['removed']):.2f} 秒）")
