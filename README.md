# ALDH2 喝酒臉紅 × AlphaFold DB × af-confidence：研究實作紀錄

這份紀錄的目標是讓任何人都能照著重現，也能直接收錄進自動化教科書。

## 一鍵重現
```bash
git clone https://github.com/wangnick1004/aldh2-adh1b
```
```bash
cd aldh2-adh1b
```
```bash
python3 -m pip install -r requirements.txt
```
```bash
bash scripts/run_all.sh
```
需要：Python 3.9+、能連到 rest.uniprot.org 與 alphafold.ebi.ac.uk 的網路；出圖需要 Node.js + Playwright。
用到的工具 [af-confidence](https://github.com/wangnick1004/af-confidence) 是另一個 repo，這裡只把它當成相依套件安裝。

## 檔案
| 路徑 | 內容 |
|---|---|
| `data/aldh2_literature.txt`、`data/adh1b_literature.txt` | 文獻寫法的突變清單，附出處 |
| `outputs/aldh2_check.txt`、`outputs/adh1b_check.txt` | 工具的文字輸出 |
| `outputs/aldh2.pml`、`outputs/aldh2.cxc` | PyMOL／ChimeraX 腳本 |
| `outputs/aldh2_afdb_track.txt` | AFDB 自訂標註 |
| `outputs/aldh2.tsv` | Excel 可開的表格 |
| `outputs/aldh2_alphamissense.txt` | AlphaMissense 分數 |
| `outputs/aldh2_contacts.txt` | E504 與 R281、R492 的距離 |
| `outputs/aldh2_interface.txt` | 晶體結構中 487 位的同鏈／跨鏈接觸 |
| `scripts/run_all.sh`、`scripts/contacts.py`、`scripts/make_figures.py`、`scripts/render.js` | 一鍵重現與出圖 |
| `figures/plddt.png`、`figures/shift.png`、`figures/AF-...-predicted_aligned_error_v6.png` | 影片用圖 |
| `VIDEO_SCRIPT.md` | 影片講稿（7 分 30 秒、5 段、旁白 1,593 字，附來源與校對方法） |

## 做了什麼、怎麼做、檢查了什麼

| 步驟 | 做法 | 結果 |
|---|---|---|
| 1. 文獻查證 | PubMed 檢索 | TPMI 世代研究、China Kadoorie Biobank 用 Glu504Lys、口腔癌相關研究 |
| 2. 單一突變 | `af_confidence ALDH2 E487K` | 模型第 487 位是 M；工具找到 +17，對應 E504K（pLDDT 98.81） |
| 3. 整批檢查 | 3 個文獻寫法的突變 | E487K 和 E479K 一致指向 +17，證據為 strong；R84G 被標為 `!?`（應為 R101G） |
| 4. 直接查 UniProt | REST API | 導引序列 1–17；E504K 是 ALDH2\*2（rs671）；ADH1B 標準序列第 48 位是 **His** |
| 5. 結構分析 | `scripts/contacts.py`（純 Python 計算原子距離） | E504 與 R281（成熟編號 R264）相距 2.7 Å；與 R492（R475）相距 18.8 Å。晶體結構研究指出 K487 無法和這兩個精胺酸形成氫鍵（Larson 2005），其中 R475 在這個單體模型中離得很遠 |
| 8. 跨次單元查證 | `scripts/interface_check.py` 分析 PDB 1CW3、1O04、1ZUM | 野生型 16 條鏈全部顯示 R264 來自同一條鏈、R475 來自配對的鏈；ALDH2\*2 兩個接觸都消失。AFDB 模型的 2.7 Å 和晶體的 2.8–3.1 Å 吻合 |
| 6. pLDDT | 讀 PDB 的 B-factor 欄位 | 平均 95.9；只有第 1–23 位低於 70 |
| 7. AlphaMissense | AFDB 的 CSV | 預測分數 E504K 0.886、R101G 0.987、E496K 0.543（模型預測，不是臨床結論） |

## 過程中自問的問題與解法

| 遇到的問題 | 原因 | 解法（可以學起來的經驗） |
|---|---|---|
| UniProt／AFDB 回 403 | 雲端環境的網路白名單沒有這兩個網站 | 只開放工具實際用到的兩個網站，不開放全部網路 |
| `curl` 下載 AFDB 檔案回 403 | AFDB 會擋 curl 預設的 User-Agent | 加上 `-A` 參數 |
| AFDB 網頁截圖顯示 Access Denied | 網站的反爬蟲機制 | 不繞過；介面畫面改由人工錄製 |
| 沒有 PyMOL 和 matplotlib | 環境限制 | 用純 Python 產生 SVG，再用 Chromium 轉成 PNG，不需安裝任何套件 |
| `run_all.sh` 中途停止 | 工具找到對不上的突變時 exit code = 1，這是刻意設計 | 用 `afc()` 包一層，只把 exit code 1 視為正常 |
| ADH1B R47H 沒有任何建議 | 「編號差 1」和「參考與變異寫反」同時發生，舊版工具一次只考慮其中一種 | 已在 af-confidence 加入 `offset_swapped`（PR #3），現在會建議 H48R（單一突變為 weak）；影片改用它說明證據強度 |

## 結論與限制
- **這個**模型是單體預測，而且是野生型。ALDH2\*2 是顯性的（Crabb 1989），次單元之間的作用，在這個模型裡看不到。
- 本研究只確認「位置」與「局部結構」。功能結論引用文獻和 AlphaMissense，不是我們自己的實驗結果。
