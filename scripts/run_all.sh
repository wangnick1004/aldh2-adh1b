#!/usr/bin/env bash
# 一鍵重現：ALDH2／ADH1B 喝酒臉紅 × AlphaFold DB × af-confidence
# 用法：bash scripts/run_all.sh
# 需要：Python 3.9+、已安裝 af-confidence（見 requirements.txt）、能連到 rest.uniprot.org 與 alphafold.ebi.ac.uk；
#       出圖需要 Node.js + Playwright。可設定 AFC_CACHE=資料夾 讓工具把下載的資料存起來，之後可加 --offline 重跑。
set -euo pipefail
ROOT=$(cd "$(dirname "$0")/.." && pwd)
O=$ROOT/outputs; DL=$ROOT/downloads; D=$ROOT/data; mkdir -p "$O" "$DL"
UA="Mozilla/5.0 (research script)"   # AFDB 檔案伺服器會擋 curl 預設 User-Agent
python3 -c "import af_confidence" 2>/dev/null || { echo "請先安裝：python3 -m pip install -r requirements.txt"; exit 2; }
CACHE_ARGS=(); [ -n "${AFC_CACHE:-}" ] && CACHE_ARGS=(--cache "$AFC_CACHE")
# 工具發現對不上的突變時 exit code = 1（刻意設計，方便自動化判斷），只把 1 視為正常
afc() { python3 -m af_confidence "$@" "${CACHE_ARGS[@]}" || [ $? -eq 1 ]; }
# 1) 單一突變：照文獻寫法 vs 照模型寫法
afc ALDH2 E487K
afc ALDH2 E504K
# 2) 整批檢查 + 四種輸出
afc ALDH2 -f "$D/aldh2_literature.txt"                    | tee "$O/aldh2_check.txt"
afc ALDH2 -f "$D/aldh2_literature.txt" --format afdb     > "$O/aldh2_afdb_track.txt"
afc ALDH2 -f "$D/aldh2_literature.txt" --format pymol    > "$O/aldh2.pml"
afc ALDH2 -f "$D/aldh2_literature.txt" --format chimerax > "$O/aldh2.cxc"
afc ALDH2 -f "$D/aldh2_literature.txt" --format tsv      > "$O/aldh2.tsv"
afc ADH1B -f "$D/adh1b_literature.txt" | tee "$O/adh1b_check.txt"
afc ADH1B H48R                          | tee -a "$O/adh1b_check.txt"
# 3) 下載 AFDB 原始檔（模型、PAE 圖、AlphaMissense 表），存在 downloads/，不進版控
cd "$DL"
for f in AF-P05091-F1-model_v6.pdb AF-P05091-F1-predicted_aligned_error_v6.png AF-P05091-F1-aa-substitutions.csv; do
  curl -sf -A "$UA" -o "$f" "https://alphafold.ebi.ac.uk/files/$f"
done
grep -E "^(E504K|E496K|R101G)," AF-P05091-F1-aa-substitutions.csv | tee "$O/aldh2_alphamissense.txt"
cp AF-P05091-F1-predicted_aligned_error_v6.png "$ROOT/figures/"
python3 "$ROOT/scripts/contacts.py" AF-P05091-F1-model_v6.pdb | tee "$O/aldh2_contacts.txt"
# 晶體結構（需要能連到 files.rcsb.org）：1CW3 野生型、1O04 C302S、1ZUM ALDH2*2
for id in 1CW3 1O04 1ZUM; do curl -sf -o "$id.pdb" "https://files.rcsb.org/download/$id.pdb"; done
python3 "$ROOT/scripts/interface_check.py" 1CW3.pdb 1O04.pdb 1ZUM.pdb | tee "$O/aldh2_interface.txt"
# 4) 圖
python3 "$ROOT/scripts/make_figures.py" "$ROOT"
node "$ROOT/scripts/render.js" "$ROOT"
