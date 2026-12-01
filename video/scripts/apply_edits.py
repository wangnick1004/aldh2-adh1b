"""依 edits/<段>.json 剪輯旁白：保留 keep 區段，每個接點做 15 ms 淡入淡出避免爆音。
用法：python3 scripts/apply_edits.py edits/s1.json
"""
import json, subprocess, sys

e = json.load(open(sys.argv[1]))
# 降噪（選用）：整段先處理再剪，讓降噪看到完整錄音。highpass 去掉 80 Hz 以下的低頻嗡嗡聲。
# 實測（s1 第二次錄音）：afftdn 預設參數幾乎無效（訊噪比 16.9→17.4 dB）；
# anlmdn（非局部均值降噪）效果最好（16.9→32.5 dB，人聲只降 1 dB），所以預設用 anlmdn。
pre = ""
if e.get("denoise"):
    d = e["denoise"]
    hp = f"highpass=f={d.get('highpass', 80)},"
    if d.get("method", "anlmdn") == "anlmdn":
        pre = hp + f"anlmdn=s={d.get('s', 7)}:p=0.002:r=0.006,"
    else:  # afftdn：先從一段純噪音的停頓學習噪音頻譜（learn = [開始秒, 結束秒]，原始錄音時間）
        a0, a1 = d["learn"]
        pre = hp + f"asendcmd=c='{a0} afftdn sn start; {a1} afftdn sn stop',afftdn=nr={d.get('nr', 20)}:nf=-40,"
parts, labels = [f"[0:a]{pre}asplit={len(e['keep'])}" + "".join(f"[s{k}]" for k in range(len(e["keep"])))], []
for k, (a, b, _) in enumerate(e["keep"]):
    d = b - a
    parts.append(f"[s{k}]atrim={a}:{b},asetpts=PTS-STARTPTS,afade=t=in:d=0.015,afade=t=out:st={d - 0.015:.3f}:d=0.015[p{k}]")
    labels.append(f"[p{k}]")
post = ",loudnorm=I=-16:LRA=11:TP=-1.5" if e.get("loudnorm") else ""  # 響度標準化（網路影片常用 -16 LUFS）
graph = ";".join(parts) + ";" + "".join(labels) + f"concat=n={len(labels)}:v=0:a=1{post}[out]"
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", e["source"], "-filter_complex", graph, "-map", "[out]",
                "-ar", "48000", "-ac", "1", e["output"]], check=True)
total = sum(b - a for a, b, _ in e["keep"])
print(f"{e['output']}：{total:.2f} 秒（原長 {e['keep'][-1][1]:.2f} 秒以內，剪掉 {sum(b - a for a, b, _ in e['removed']):.2f} 秒）")
