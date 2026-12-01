"""依 edits/<段>.json 剪輯旁白：保留 keep 區段，每個接點做 15 ms 淡入淡出避免爆音。
用法：python3 scripts/apply_edits.py edits/s1.json
"""
import json, subprocess, sys

e = json.load(open(sys.argv[1]))
# 降噪（選用）：整段先處理再剪。highpass 去掉 80 Hz 以下的低頻嗡嗡聲。
# 實測（s1 第二次錄音，「人聲高頻」= 4 kHz 以上，越低越糊）：
#   anlmdn s=7：訊噪比 16.9→32.5 dB，但人聲高頻 -3.5 dB → 聽起來糊（已淘汰）
#   gate_soft（預設）：輕度頻譜降噪 + 只在停頓時壓低音量，訊噪比 28.0 dB，人聲高頻 -0.5 dB
#   gate：只在停頓時壓低，訊噪比 20.9 dB，人聲完全不動
#   soft：只做輕度頻譜降噪，訊噪比 23.0 dB，人聲高頻 -0.6 dB
# learn = 一段純噪音停頓的 [開始秒, 結束秒]（原始錄音時間），讓頻譜降噪先學習噪音
pre = ""
if e.get("denoise"):
    d = e["denoise"]
    m = d.get("method", "gate_soft")
    parts_ = [f"highpass=f={d.get('highpass', 80)}"]
    if m in ("soft", "gate_soft"):
        a0, a1 = d["learn"]
        parts_.append(f"asendcmd=c='{a0} afftdn sn start; {a1} afftdn sn stop',afftdn=nr={d.get('nr', 8 if m == 'gate_soft' else 10)}:nf=-40")
    if m in ("gate", "gate_soft"):
        # threshold 0.008 ≈ -42 dBFS：介於背景噪音（約 -49）與人聲（約 -32）之間；range 0.25 = 最多壓低 12 dB
        parts_.append(f"agate=threshold={d.get('threshold', 0.008)}:ratio=3:range={d.get('range', 0.25)}:attack=5:release=200")
    if m == "anlmdn":
        parts_.append(f"anlmdn=s={d.get('s', 3)}:p=0.002:r=0.006")
    pre = ",".join(parts_) + ","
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
