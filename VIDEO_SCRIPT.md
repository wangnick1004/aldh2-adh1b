# 影片講稿：為什麼台灣人一喝酒就臉紅？用 AlphaFold DB 做一次真實研究

> **規格**（依 af-confidence `docs/video_handoff.md`）：總長上限 **8 分鐘**（目標 7 分 40 秒以內）。原本估計旁白 1,600 字，但以已錄好的三段實測語速推算，6 段旁白約 1,800 字仍可在 7 分 40 秒內唸完，所以改以「實測秒數」控制長度；
> 依序回答作業的 6 個問題；每個科學主張標上來源編號 [S#]，對照文末「來源與校對方法」。
> 【畫面】是要錄的內容，【旁白】是要唸的稿（方括號裡的來源編號不用唸）。
> 畫面設計參考 `video/STYLE.md`（從 PAPAYA 電腦教室三支影片的筆記整理出的原則）。

| 段落 | 時間 | 對應作業問題 | 重點 | 狀態 |
|---|---|---|---|---|
| 1 | 0:00–1:09 | Q2 工具做什麼、Q1 要解決什麼問題 | 自我介紹 → AlphaFold DB → 喝酒臉紅與 E487K | ✅ 已錄音、已剪輯（68.5 秒） |
| 2 | 1:09–3:09 | Q3 輸入、Q4 怎麼使用 | 搜尋 ALDH2 → 由上到下、由左到右介紹模型頁 → Download files | ✅ 已錄音、已剪輯（120 秒） |
| 3 | 3:09–3:47 | Q5 輸出代表什麼 | 用 ALDH2 的數字讀懂 pLDDT 與 AlphaMissense | ✅ 已錄音、已剪輯（38.5 秒） |
| 4 | 3:47–4:41 | Q6 注意事項 | 先看錯位置：AFDB 第 487 個是 M、不是 E；493、496 也是 E，為什麼答案是 +17 → 為什麼做 af-confidence | ✅ 已錄音、已剪輯（54 秒） |
| 5 | 4:41–6:16 | 工作流程整合（作業的實作重點） | af-confidence 下載 → 啟動 → 使用 → 解讀結果；證據強度（weak） | ✅ 已錄音、已剪輯（95 秒） |
| 6 | 6:16–7:26 | 後續研究＋Q6 限制＋結尾 | 用 Heatmap 檔與 PDB 檔回答「為什麼一個胺基酸就能讓酵素失靈」→ 單體模型的限制 → 四步總結 | ✅ 已錄音、已剪輯（70 秒） |
| 7 | 7:26–7:44 | 參考文獻 | APA 第 7 版，14 筆，兩頁動畫（無旁白）；文字版見 `REFERENCES.md` | ✅ 完成（18 秒） |

---

## 1. AlphaFold DB 是什麼、今天要解決什麼問題（Q1、Q2，0:00–1:09）✅ 已錄音

> 以下是實際錄音的唸法（`video/edits/s1.json` 剪輯後 67.45 秒），畫面已用 Remotion 動畫完成。

【旁白】老師、同學們大家好，我是第六組的王宣捷，今天要介紹的是 AlphaFold Database。蛋白質的功能，取決於它的立體結構；但實驗解出一個結構，往往耗時又昂貴。AlphaFold Database 是一個用 AI 預測蛋白質結構的免費資料庫，收錄超過兩億個預測結構 [U1]；輸入蛋白質名稱，就能看到它的蛋白質模型，以及每個位置的可信度。今天我們就用它來回答一個台灣人很熟悉的問題：為什麼一喝酒就臉紅？台灣精準醫療計畫的四萬名參與者中，將近有一半帶有 ALDH2 基因的 rs671 變異 [S1]。ALDH2 負責分解酒精代謝後產生的乙醛，乙醛累積，就會臉紅 [S2]。這個變異只改了一個胺基酸，文獻寫作 E487K [S2]。這個胺基酸在結構的哪裡？為什麼一個胺基酸，就能讓酵素失靈？

## 2. 需要什麼輸入、怎麼使用：AFDB 頁面導覽（Q3、Q4，1:09–3:25）

> 畫面全部用你的螢幕錄影；我會依旁白時間把畫面放大到正在講的區塊，並加上框線與步驟字卡（見 `video/STYLE.md`）。

【畫面 2-1｜步驟卡「STEP 1 搜尋」】網址列輸入 alphafold.ebi.ac.uk → 搜尋列輸入 ALDH2 → 結果中點選 Homo sapiens 的 P05091。

【旁白】先打開 AlphaFold Database 的網站。最上方是導覽列，下面是搜尋列，可以輸入蛋白質名稱、基因或 UniProt 編號 [S12]。我們輸入 ALDH2，選擇人類的版本。

【畫面 2-2｜步驟卡「STEP 2 讀懂模型頁」】模型頁標題列；放大「Monomer • AF-P05091-F1 • Version v6」。

【旁白】進入模型頁，標題是粒線體乙醛去氫酶。下面這一排告訴我們：這是單體模型，編號 AF-P05091-F1，第 6 版 [S12]。

【畫面 2-3】Summary 分頁：先框左欄，再框右欄。

【旁白】往下是摘要。左邊是基因 ALDH2、物種人類、UniProt 編號 P05091，以及功能：分解酒精代謝產生的乙醛 [S12]。右邊是模型資訊：PDB 已有 29 個實驗結構，平均 pLDDT 95.94，屬於非常高，下面是各信心等級的比例 [S12]。

【畫面 2-4】序列區塊，放大序列上方的位置編號。

【旁白】再往下是胺基酸序列，上方的數字就是位置編號。

【畫面 2-5】由左到右：PAE 圖 → 3D 結構（旋轉一下）→ 右側 Model Confidence 色階。

【旁白】左邊是 PAE 圖，代表兩個位置相對位置的可信度，越深綠越可信 [S12]；中間是 3D 結構，可以旋轉、放大，顏色就是 pLDDT；右邊是色階：深藍大於 90，橘色低於 50 [F1]。

【畫面 2-6｜步驟卡「STEP 3 下載」】捲回頁首，點開右上角 Download files，依序框選每個項目。

【旁白】最後回到右上角的 Download files [S12]。mmCIF 和 PDB 是結構座標檔；Predicted Aligned Error 是 PAE 的原始數據；MSA 是多序列比對。AlphaMissense 的 Heatmap 是每個位置換成各種胺基酸的預測分數，HG19、HG38 對應人類基因體的兩個版本 [U2]。這次我們下載 PDB 檔和 Heatmap 資料。

## 3. 輸出代表什麼：用 ALDH2 的數字讀懂結果（Q5，3:25–4:15）

【畫面】Remotion 動畫：pLDDT 比例長條（95.4%／0.2%／0.2%／4.3%）→ 3D 結構上標出最前面的橘色尾巴 → 第 504 位亮起。

【旁白】這些數字代表什麼？95.4% 的位置屬於非常高，結構大多很可信；4.3% 非常低，全部集中在最前面 22 個胺基酸 [S6]，涵蓋了粒線體導引序列，這段進入粒線體後會被切掉 [S5]，本來就沒有固定結構。等一下要找的突變位置，pLDDT 高達 98.8 [S6]，可以放心討論。AlphaMissense 給這個突變的預測分數是 0.89 [S10]，但這是模型預測，不是臨床結論。

## 4. 看錯位置：為什麼要做 af-confidence（Q6 注意事項，3:47–5:00）

【畫面 4-1】你的 AFDB 錄影：在模型頁的序列裡捲到第 481 位附近，滑鼠指著第 487 個字母（M）；再往後指著第 504 個字母（E）。我會放大並標出位置編號。

【旁白】先做一個實驗。文獻說，ALDH2*2 是第 487 個胺基酸，從麩胺酸 E 變成離胺酸 K [S2]。我們在 AlphaFold Database 的序列找第 487 個，看到的卻是甲硫胺酸 M，不是 E [S7]；往後數 17 個，第 504 個才是 E [S5]。

【畫面 4-2】序列上第 493、496、504 個 E 依序亮起，前兩個打叉。

【旁白】但要小心，第 493、496 個也都是 E，不能只找最近的 E [S14]。

【畫面 4-3】編號位移動畫（文獻的成熟蛋白編號 vs. AFDB 從第 1 個胺基酸起算）＋「+6 ✗、+9 ✗、+17 ✓」對照表。

【旁白】正確答案是加 17，理由有兩個：UniProt 標註第 1 到 17 個是導引序列，文獻從切掉它的成熟蛋白開始算 [S5]；而且只有加 17，能讓文獻上的其他突變也同時對上 [S14]。

【畫面 4-4】網站畫面＋說明卡「網站不會提醒你」。

【旁白】網站不會提醒你；只要一個位置看錯，後面的結構分析就會跟著錯。所以我做了一個小工具：af-confidence。

## 5. af-confidence：下載、啟動、使用、解讀（4:41–6:20）

> 錄這段之前，先在 GitHub 合併 af-confidence 的 PR #2（觀眾下載的版本才會有 `examples/aldh2_literature.txt`），並在你的 `~/af-confidence` 執行 `git pull` 更新到最新版（含 #3 的 offset_swapped）。

【畫面 5-1｜STEP 1 下載】GitHub 的 af-confidence 頁面 → 終端機輸入：
`git clone https://github.com/wangnick1004/af-confidence` → `cd af-confidence`

【旁白】af-confidence 放在 GitHub 上，只需要 Python 3.9 以上，不用另外安裝套件 [S13]。在終端機用 git clone 下載，再進入資料夾。

【畫面 5-2｜STEP 2 啟動與使用】終端機輸入 `python3 -m af_confidence ALDH2 E487K`。

【旁白】使用方式是「蛋白質名稱加突變」。輸入 ALDH2 E487K，

【畫面 5-3｜STEP 3 解讀結果】放大輸出，依序框選：`XX` → `model has M at 487` → `+17: E504K matches` → `transit peptide 1-17` → `[medium]` → `pLDDT 98.81`。

【旁白】開頭的 XX 代表對不上：模型第 487 個是 M [S13]。下一行是建議：加 17 之後，E504K 對得上，原因是 UniProt 標註第 1 到 17 是導引序列；中括號裡的 medium 是證據強度，最後是這個位置的 pLDDT 98.81 [S7]。

【畫面 5-4】終端機輸入 `python3 -m af_confidence ALDH2 -f examples/aldh2_literature.txt`，框選 `[strong]` 與 `!? R84G`。

【旁白】把文獻裡的突變整理成清單一起檢查，兩個突變都指向加 17，證據就升級成 strong。R84G 前面的「驚嘆號問號」，代表它照原寫法剛好對得上，但可能只是巧合，整批資料顯示它應該是 R101G [S7][S13]。

【畫面 5-5】終端機輸入 `python3 -m af_confidence ADH1B R47H`。

【旁白】最後看證據強度：ADH1B 的 Arg47His 同時有編號差 1 和參考胺基酸寫反兩個問題，工具建議 H48R，但只有一個突變，證據是 weak [S9][S13]，最後仍要自己確認。

## 6. 後續研究：用下載的兩個檔案回答開頭的問題（6:20–7:40）

【畫面 6-1｜STEP 1 Heatmap 檔】你的錄影：用 Excel 或 Numbers 打開下載的 Heatmap 檔（`AF-P05091-F1-aa-substitutions.csv`），按 ⌘F 搜尋 `E504K`，停在那一列；再搜尋 `M487K`，停在那一列。

【旁白】有了正確的位置，就能用下載的兩個檔案繼續研究。打開 Heatmap 檔，搜尋 E504K，分數是 0.89，就是前面看到的數字；如果照文獻查第 487 個，看到的是 M487K，分數只有 0.17，結論會完全相反 [S10]。

【畫面 6-2｜STEP 2 PDB 檔】你的 PyMOL 錄影：File → Open 開啟 PDB 檔 → 輸入指令顯示第 504、281 位並量距離（指令見下方錄影清單）。

【旁白】再用 PyMOL 打開 PDB 檔，量第 504 個麩胺酸和第 281 個精胺酸的距離：只有 2.7 埃，兩者形成鹽橋 [S8]。晶體結構研究指出，換成離胺酸後，這個鹽橋，以及和隔壁次單元的連結，都會消失 [S4][S11]。這就是一個胺基酸讓酵素失靈的原因。

【畫面 6-3】說明卡「這個模型是單體預測」，呼應第 2 段模型頁上的 Monomer 標籤。

【旁白】但這個模型是單體預測，看不到隔壁的次單元，這是使用 AlphaFold Database 時要注意的限制。

【畫面 6-4】四步流程卡，最後放兩個 repo 網址。

【旁白】總結四步：找對模型、對齊編號、判斷可信度、說清楚限制。程式和資料都放在說明欄，謝謝大家。

【字卡】本影片為科普內容，不構成醫療建議。

---

## 來源與校對方法

| # | 主張 | 來源 | 怎麼校對 |
|---|---|---|---|
| S1 | TPMI 42,665 人中 20,534 人帶 ALDH2 rs671（約 48%） | Chang et al., Cancer Medicine 2023（2022 年線上發表；APA 以正式刊登年份為準）, [doi:10.1002/cam4.4920](https://doi.org/10.1002/cam4.4920) | 摘要 Methods 段 |
| S2 | 臉紅來自乙醛累積；E487K 是離胺酸取代 487 位的麩胺酸；ALDH2 是同源四聚體；ALDH2\*2 為顯性 | Crabb et al., J Clin Invest 1989, [doi:10.1172/JCI113875](https://doi.org/10.1172/JCI113875) | 摘要 |
| S3 | 大型研究寫作 Glu504Lys；男性每週飲酒者中 rs671 GA 與食道癌風險相關（HR 3.31） | China Kadoorie Biobank, Int J Cancer 2018, [doi:10.1002/ijc.31566](https://doi.org/10.1002/ijc.31566) | 摘要 |
| S4 | K487 無法和 R264、R475 形成穩定氫鍵；二聚體介面與輔酶結合區受影響 | Larson et al., J Biol Chem 2005, [doi:10.1074/jbc.M502345200](https://doi.org/10.1074/jbc.M502345200) | 摘要最後兩句 |
| S5 | P05091 導引序列 1–17；E504K = ALDH2\*2（rs671） | UniProt P05091 | uniprot.org/uniprotkb/P05091 → Features → Transit peptide、Natural variant |
| S6 | 模型平均 pLDDT 95.94；第 504 位 98.81；pLDDT < 50 的 22 個殘基全部是第 1–22 位（佔 4.3%） | AFDB AF-P05091-F1 v6 | AFDB API `globalMetricValue`；`outputs/aldh2_check.txt` |
| S7 | 整批檢查：+17 為 strong；R84G 被標為 ambiguous_match | af-confidence 輸出 | `outputs/aldh2_check.txt`，或重跑 `scripts/run_all.sh` |
| S8 | E504–R281 為 2.7 Å；E504–R492 為 18.8 Å | 本研究計算 | `python3 scripts/contacts.py downloads/AF-P05091-F1-model_v6.pdb` |
| S9 | P00325 標準序列第 48 位為 His（ADH1B\*2），H48R 為 ADH1B\*1（rs1229984）；起始甲硫胺酸被移除 | UniProt P00325 | uniprot.org/uniprotkb/P00325 → Features |
| S10 | AlphaMissense：E504K 0.8864（LPath）；第 487 位的 M487K 0.1682（LBen）；檔案中沒有 E487K | AFDB `AF-P05091-F1-aa-substitutions.csv`；Cheng et al., Science 2023, [doi:10.1126/science.adg7492](https://doi.org/10.1126/science.adg7492) | `outputs/aldh2_alphamissense.txt` |
| S11 | 晶體結構中 E487–R264 為同一條鏈（2.8–3.1 Å），E487–R475 來自配對的鏈（2.8–3.0 Å）；ALDH2\*2 的 Lys487 和兩者都沒有接觸 | PDB 1CW3（野生型）、1O04（C302S）、1ZUM（ALDH2\*2，Larson 2005）；本研究計算 | `python3 scripts/interface_check.py 1CW3.pdb 1O04.pdb 1ZUM.pdb`（檔案從 files.rcsb.org 下載）；結果見 `outputs/aldh2_interface.txt` |
| S12 | AFDB 模型頁內容：導覽列與搜尋列說明、Monomer、AF-P05091-F1、Version v6、基因與物種、生物功能、29 structures in PDB、平均 pLDDT 95.94 與比例 95.4%／0.2%／0.2%／4.3%、PAE 說明、Download files 選單項目 | AFDB 模型頁截圖（使用者提供，2026-12-01） | alphafold.ebi.ac.uk/entry/AF-P05091-F1 |
| S13 | af-confidence 的需求（Python 3.9+、不需其他套件）、輸出符號（OK／XX／!?）、證據強度、`offset_swapped`（ADH1B R47H → H48R，單一突變為 weak） | af-confidence `README.md` 第 2、6、8 節 | github.com/wangnick1004/af-confidence |
| S14 | ALDH2 第 487 位之後，第 493、496、504 位都是 E；在 ±30 的位移中，能讓 E487K 對上 E 的只有 +6、+9、+17，但只有 +17 能讓 E487K、E479K、R84G 同時對上 | 本研究計算（UniProt P05091 序列） | 用 af-confidence 的 `data/cache/uniprot_P05091.json` 序列逐一測試位移 |
| S15 | AlphaFold DB 收錄超過 2.14 億個預測結構 | Varadi et al., Nucleic Acids Research 2024, [doi:10.1093/nar/gkad1011](https://doi.org/10.1093/nar/gkad1011) | 摘要第一句 |
| F1–F3 | pLDDT 分級、CC-BY-4.0、模型 v6 | af-confidence `docs/video_handoff.md` 第四節（已查證） | 同該文件的校對方式 |

**已查證 U1（2026-12-02）：** 同行評審來源見 S15（Varadi et al., 2024：over 214 million）。另外，AFDB 首頁的螢幕錄影底部顯示「AlphaFold DB provides open access to over 2?0 million protein…」（中間數字被畫面邊緣切掉），所以至少是兩億，「收錄超過兩億個預測結構」成立。想寫出精確數字，請到首頁往下捲一點確認。

**已查證 U2（2026-12-02，使用者確認）：** 「Heatmap data」下載的就是每個位置的胺基酸替換分數 `AF-P05091-F1-aa-substitutions.csv`。

**已查證（2026-11-30）：** R475 和 E487 的接觸來自配對的次單元。兩個野生型晶體結構（1CW3、1O04）共 16 條鏈，結果全部一致，所以這是真實的跨次單元接觸，不是某一條鏈的偶然結果。AFDB 模型中 E504–R281 為 2.7 Å，和晶體中同鏈的 E487–R264（2.8–3.1 Å）吻合。

## 邏輯檢查（2026-12-02，全片旁白依序重讀）

作業 6 問：Q1、Q2（第 1 段）、Q3、Q4（第 2 段）、Q5（第 3、5 段）、Q6（第 4、6 段）都有回答；開頭的問題「為什麼一個胺基酸就能讓酵素失靈」在第 6 段回答；全片數字前後一致（95.94、95.4%／4.3%、98.8、0.89／0.17、2.7 Å、29 個實驗結構）。

發現 4 處觀眾可能看不懂或誤解，都用畫面補充字卡修正，不需重錄：

| # | 段落 | 問題 | 修正 |
|---|---|---|---|
| 1 | 3 | 「等一下要找的突變位置 pLDDT 98.8」「這個突變 0.89」：觀眾此時只知道 487，會以為是第 487 個的數字 | 畫面標明「第 504 個（文獻寫 487，為什麼差 17？下一段揭曉）」與「AlphaMissense 預測分數：E504K」 |
| 2 | 6 | 只說單體預測，沒說模型是野生型；PyMOL 量的是正常的 E504，突變後的情形來自晶體結構 | PyMOL 畫面加補充字卡；單體說明卡加「而且是野生型：沒有模擬突變後的形狀」 |
| 3 | 5 | ADH1B 突然出現，旁白沒介紹 | 補充字卡「ADH1B：酒精代謝第一步的酵素（乙醇 → 乙醛）」 |
| 4 | 4 | 「其他突變」沒交代是什麼 | 補充字卡「其他文獻突變：E479K（ALDH2*3）與 R84G」 |

## 用詞檢查（對照 `video_handoff.md` 第七節）

- 沒有說突變「致病」或「破壞結構」：AlphaMissense 只說是「預測分數，不是臨床結論」；氫鍵的說法引用晶體結構研究 [S4]，不是從模型推論。
- 說「**這個**模型是單體預測」，沒有說「AFDB 只有單體」。
- 低 pLDDT 說成「沒有可靠的固定結構」，沒有說「AI 預測錯誤」。
- 工具的建議說成「線索」。
- 沒有提 AlphaFold 的歷史、開發公司或得獎。
