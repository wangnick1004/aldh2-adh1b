"""從 AFDB 模型取出每個殘基的 CA 座標與 pLDDT，給 Remotion 畫旋轉的骨架。
用法：python3 scripts/make_structure_data.py ../downloads/AF-P05091-F1-model_v6.pdb public/data/aldh2_ca.json
pLDDT 存在 PDB 的 B-factor 欄位。座標置中，並縮放到半徑約 1。
"""
import json, math, sys

ca = []
for line in open(sys.argv[1]):
    if line.startswith("ATOM") and line[12:16].strip() == "CA":
        ca.append((int(line[22:26]), line[17:20], float(line[30:38]), float(line[38:46]), float(line[46:54]), float(line[60:66])))
core = ca[23:]  # 用核心區置中：第 1–23 位是低信心的導引序列尾巴，會把重心拉偏
cx = sum(r[2] for r in core) / len(core); cy = sum(r[3] for r in core) / len(core); cz = sum(r[4] for r in core) / len(core)
rmax = max(math.dist((r[2], r[3], r[4]), (cx, cy, cz)) for r in ca[23:])  # 不讓低信心的導引序列尾巴決定縮放
out = [{"n": r[0], "aa": r[1], "x": round((r[2] - cx) / rmax, 4), "y": round((r[3] - cy) / rmax, 4),
        "z": round((r[4] - cz) / rmax, 4), "plddt": r[5]} for r in ca]
json.dump(out, open(sys.argv[2], "w"))
print(f"{len(out)} residues → {sys.argv[2]}; residue 504 = {out[503]['aa']} pLDDT {out[503]['plddt']}")
