"""查證：晶體結構中，第 487 位（成熟編號）與 R264、R475 的接觸來自同一條鏈還是另一個次單元。

用法：python3 scripts/interface_check.py 1CW3.pdb [1ZUM.pdb ...]
PDB 檔用成熟蛋白編號（不含 17 aa 導引序列）。只用標準函式庫。
對每條鏈的 487 位，列出到每條鏈 R264、R475 胍基氮（NE/NH1/NH2）的最短距離（< 4.0 Å 視為接觸）。
"""
import math
import sys

SIDE = {"GLU": ("OE1", "OE2"), "LYS": ("NZ",)}
ARG_N = ("NE", "NH1", "NH2")

for path in sys.argv[1:]:
    atoms = {}
    for line in open(path):
        if line.startswith("ATOM") and line[16] in " A":  # 只取主要構型
            key = (line[21], int(line[22:26]))
            atoms.setdefault(key, []).append(
                (line[12:16].strip(), line[17:20], tuple(float(line[i:i + 8]) for i in (30, 38, 46))))
    chains = sorted({c for c, _ in atoms})
    print(f"== {path}  chains {''.join(chains)}")
    for c in chains:
        site = atoms.get((c, 487))
        if not site:
            print(f"  {c}487: 未建模"); continue
        resn = site[0][1]
        mine = [a for a in site if a[0] in SIDE.get(resn, ())]
        if not mine:
            print(f"  {c}{resn}487: 側鏈未建模"); continue
        hits = []
        for target in (264, 475):
            for c2 in chains:
                arg = [a for a in atoms.get((c2, target), []) if a[1] == "ARG" and a[0] in ARG_N]
                if arg:
                    d = min(math.dist(p[2], q[2]) for p in mine for q in arg)
                    if d < 6.0:
                        hits.append(f"R{target}{'(同鏈)' if c2 == c else f'(鏈{c2})'} {d:.1f}Å")
        print(f"  {c}{resn}487 → " + ("; ".join(hits) if hits else "6 Å 內沒有 R264/R475"))
