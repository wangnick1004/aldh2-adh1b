"""計算 AFDB 模型中 E504 羧基氧與 R281、R492 胍基氮的最短距離（講稿 [S8]）。

文獻（成熟編號）R264、R475 = 模型（含導引序列）R281、R492。
用法：python3 scripts/contacts.py downloads/AF-P05091-F1-model_v6.pdb
只用標準函式庫。
"""
import math
import sys

atoms = {}
for line in open(sys.argv[1]):
    if line.startswith("ATOM"):
        res = int(line[22:26])
        xyz = tuple(float(line[i:i + 8]) for i in (30, 38, 46))
        atoms.setdefault(res, []).append((line[12:16].strip(), line[17:20], xyz))

for partner, mature in ((281, 264), (492, 475)):
    d = min(
        math.dist(a[2], b[2])
        for a in atoms[504] if a[0] in ("OE1", "OE2")
        for b in atoms[partner] if b[0] in ("NE", "NH1", "NH2")
    )
    print(f"E504 (E487) - {atoms[partner][0][1]}{partner} (R{mature}): {d:.1f} Å")
