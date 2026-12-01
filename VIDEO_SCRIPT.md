# 影片講稿：為什麼台灣人一喝酒就臉紅？用 AlphaFold DB 做一次真實研究

> **規格**（依 af-confidence `docs/video_handoff.md`）：總長 **7 分 30 秒**（上限 8 分鐘，保留緩衝）；旁白 **1,600 字以內**；
> 依序回答作業的 6 個問題；每個科學主張標上來源編號 [S#]，對照文末「來源與校對方法」。
> 【畫面】是要錄的內容，【旁白】是要唸的稿（方括號裡的來源編號不用唸）。
> 畫面設計參考 `video/STYLE.md`（從 PAPAYA 電腦教室三支影片的筆記整理出的原則）。

| 段落 | 時間 | 對應作業問題 | 重點 | 狀態 |
|---|---|---|---|---|
| 1 | 0:00–1:09 | Q2 工具做什麼、Q1 要解決什麼問題 | 自我介紹 → AlphaFold DB → 喝酒臉紅與 E487K | ✅ 已錄音、已剪輯 |
| 2 | 1:09–3:09 | Q3 輸入、Q4 怎麼使用 | 搜尋 ALDH2 → 由上到下、由左到右介紹模型頁 → Download files | ✅ 已錄音、已剪輯（120 秒） |
| 3 | 3:09–3:48 | Q5 輸出代表什麼 | 用 ALDH2 的數字讀懂 pLDDT 與 AlphaMissense | ✅ 已錄音、已剪輯（39 秒） |
| 4 | 4:15–6:40 | Q6 限制與注意事項＋工作流程整合 | 編號錯位、af-confidence、單體模型、ADH1B | ⏳ 待錄 |
| 5 | 6:40–7:30 | 結尾 | 研究流程四步 | ⏳ 待錄 |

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

## 4. 限制與注意事項＋工作流程整合（Q6，4:15–6:40）

【畫面】Crabb 1989 論文標題的「position 487」[S2]；回到 AFDB 序列，放大第 487 位：是 M。

【旁白】第一個陷阱：我們照文獻去找第 487 位，看到的卻是 M，甲硫胺酸，不是 E。

【畫面】Remotion 動畫：編號位移（`figures/shift.png` 的動畫版）。

【旁白】原因是編號方式不同。傳統文獻從成熟蛋白開始算，不算前面 17 個導引序列 [S5]；AFDB 從第一個胺基酸算起，所以文獻的 487，就是模型上的 504，有些大型研究就寫成 Glu504Lys [S3]。網站不會提醒你這件事。

【畫面】終端機錄影：`python3 -m af_confidence ALDH2 -f data/aldh2_literature.txt`，放大 `[strong] +17` 與 `!? R84G` 兩行。

【旁白】所以我們做了開源工具 af-confidence。輸入整份文獻清單，它一致找出加 17，並說明原因是導引序列 [S7]；它還抓到 R84G：照原寫法剛好對得上，但整批資料顯示它應該是 R101G [S7]。

【畫面】PyMOL 錄影：執行 `outputs/aldh2.pml`，放大 504 與 281。

【旁白】在這個模型裡，504 和 281 號精胺酸相距 2.7 埃 [S8]。晶體結構研究指出，換成離胺酸後，就無法和 264、475 號精胺酸形成氫鍵，也就是模型上的 281 和 492 [S4]。但 492 在這個模型裡離得很遠，因為在晶體結構中，它來自隔壁的次單元 [S8][S11]。

【畫面】字卡：「這個模型是單體預測」（呼應模型頁的 Monomer 標籤）。

【旁白】這就是第二個限制：這個模型是單體預測，而真正的 ALDH2 是四聚體，只帶一套變異就會表現出缺陷 [S2]。另外，這個模型是野生型，沒有模擬突變後的形狀。

【畫面】ADH1B 輸出：`R47H: model has C at 47`、`H48R: matches`。

【旁白】最後，負責第一步的 ADH1B，經典變異寫作 Arg47His，但模型第 48 位本來就是組胺酸 [S9]，工具目前也無法自動修正。工具給的是線索，最後仍要自己判斷。

## 5. 結尾（6:40–7:30）

【畫面】四步流程字卡，最後放 repo 網址。

【旁白】總結用 AlphaFold Database 做研究的四步：一、用 UniProt 編號找到正確的模型；二、確認文獻位置和模型序列對得上；三、用 pLDDT 和 PAE 判斷結構可不可信；四、清楚說出模型的限制。所有資料和程式都放在說明欄，你可以自己重跑一遍。

【字卡】本影片為科普內容，不構成醫療建議。

---

## 來源與校對方法

| # | 主張 | 來源 | 怎麼校對 |
|---|---|---|---|
| S1 | TPMI 42,665 人中 20,534 人帶 ALDH2 rs671（約 48%） | Cancer Med 2022, [doi:10.1002/cam4.4920](https://doi.org/10.1002/cam4.4920) | 摘要 Methods 段 |
| S2 | 臉紅來自乙醛累積；E487K 是離胺酸取代 487 位的麩胺酸；ALDH2 是同源四聚體；ALDH2\*2 為顯性 | Crabb et al., J Clin Invest 1989, [doi:10.1172/JCI113875](https://doi.org/10.1172/JCI113875) | 摘要 |
| S3 | 大型研究寫作 Glu504Lys；男性每週飲酒者中 rs671 GA 與食道癌風險相關（HR 3.31） | China Kadoorie Biobank, Int J Cancer 2018, [doi:10.1002/ijc.31566](https://doi.org/10.1002/ijc.31566) | 摘要 |
| S4 | K487 無法和 R264、R475 形成穩定氫鍵；二聚體介面與輔酶結合區受影響 | Larson et al., J Biol Chem 2005, [doi:10.1074/jbc.M502345200](https://doi.org/10.1074/jbc.M502345200) | 摘要最後兩句 |
| S5 | P05091 導引序列 1–17；E504K = ALDH2\*2（rs671） | UniProt P05091 | uniprot.org/uniprotkb/P05091 → Features → Transit peptide、Natural variant |
| S6 | 模型平均 pLDDT 95.94；第 504 位 98.81；pLDDT < 50 的 22 個殘基全部是第 1–22 位（佔 4.3%） | AFDB AF-P05091-F1 v6 | AFDB API `globalMetricValue`；`outputs/aldh2_check.txt` |
| S7 | 整批檢查：+17 為 strong；R84G 被標為 ambiguous_match | af-confidence 輸出 | `outputs/aldh2_check.txt`，或重跑 `scripts/run_all.sh` |
| S8 | E504–R281 為 2.7 Å；E504–R492 為 18.8 Å | 本研究計算 | `python3 scripts/contacts.py downloads/AF-P05091-F1-model_v6.pdb` |
| S9 | P00325 標準序列第 48 位為 His（ADH1B\*2），H48R 為 ADH1B\*1（rs1229984）；起始甲硫胺酸被移除 | UniProt P00325 | uniprot.org/uniprotkb/P00325 → Features |
| S10 | AlphaMissense：E504K 0.8864 | AFDB `AF-P05091-F1-aa-substitutions.csv`；Cheng et al., Science 2023, [doi:10.1126/science.adg7492](https://doi.org/10.1126/science.adg7492) | `outputs/aldh2_alphamissense.txt` |
| S11 | 晶體結構中 E487–R264 為同一條鏈（2.8–3.1 Å），E487–R475 來自配對的鏈（2.8–3.0 Å）；ALDH2\*2 的 Lys487 和兩者都沒有接觸 | PDB 1CW3（野生型）、1O04（C302S）、1ZUM（ALDH2\*2，Larson 2005）；本研究計算 | `python3 scripts/interface_check.py 1CW3.pdb 1O04.pdb 1ZUM.pdb`（檔案從 files.rcsb.org 下載）；結果見 `outputs/aldh2_interface.txt` |
| S12 | AFDB 模型頁內容：導覽列與搜尋列說明、Monomer、AF-P05091-F1、Version v6、基因與物種、生物功能、29 structures in PDB、平均 pLDDT 95.94 與比例 95.4%／0.2%／0.2%／4.3%、PAE 說明、Download files 選單項目 | AFDB 模型頁截圖（使用者提供，2026-12-01） | alphafold.ebi.ac.uk/entry/AF-P05091-F1 |
| F1–F3 | pLDDT 分級、CC-BY-4.0、模型 v6 | af-confidence `docs/video_handoff.md` 第四節（已查證） | 同該文件的校對方式 |

**已查證 U1（2026-12-02）：** AFDB 首頁的螢幕錄影底部顯示「AlphaFold DB provides open access to over 2?0 million protein…」（中間數字被畫面邊緣切掉），所以至少是兩億，「收錄超過兩億個預測結構」成立。想寫出精確數字，請到首頁往下捲一點確認。

**已查證 U2（2026-12-02，使用者確認）：** 「Heatmap data」下載的就是每個位置的胺基酸替換分數 `AF-P05091-F1-aa-substitutions.csv`。

**已查證（2026-11-30）：** R475 和 E487 的接觸來自配對的次單元。兩個野生型晶體結構（1CW3、1O04）共 16 條鏈，結果全部一致，所以這是真實的跨次單元接觸，不是某一條鏈的偶然結果。AFDB 模型中 E504–R281 為 2.7 Å，和晶體中同鏈的 E487–R264（2.8–3.1 Å）吻合。

## 用詞檢查（對照 `video_handoff.md` 第七節）

- 沒有說突變「致病」或「破壞結構」：AlphaMissense 只說是「預測分數，不是臨床結論」；氫鍵的說法引用晶體結構研究 [S4]，不是從模型推論。
- 說「**這個**模型是單體預測」，沒有說「AFDB 只有單體」。
- 低 pLDDT 說成「沒有可靠的固定結構」，沒有說「AI 預測錯誤」。
- 工具的建議說成「線索」。
- 沒有提 AlphaFold 的歷史、開發公司或得獎。
