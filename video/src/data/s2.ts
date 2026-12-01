// 第二段：AFDB 頁面導覽。時間 = 剪輯後旁白（public/audio/s2_edit.wav，119.22 秒）的秒數。
// 座標單位 = 螢幕錄影縮成 1709 px 寬時的像素（量測用的關鍵畫面尺寸）；畫面實際檔案為 1920×1146。
import type { Sub } from "./s1_subs";

export type Rect = [number, number, number, number]; // x, y, w, h
export type Box = [number, number, number, number, string];
export type Shot = { t: number; img?: string; video?: string; cam?: Rect; boxes?: Box[] };

export const S2_DURATION = 120.0;
export const FULL: Rect = [0, 0, 1709, 1020];

export const S2_SHOTS: Shot[] = [
  { t: 0.0, img: "s2_2.6.png", cam: FULL, boxes: [] },
  { t: 2.8, cam: [700, 20, 1009, 160], boxes: [[958, 56, 600, 52, "導覽列"]] },
  { t: 4.3, cam: [330, 360, 1060, 260], boxes: [[398, 428, 786, 50, "搜尋列：蛋白質名稱、基因或 UniProt 編號"]] },
  { t: 9.12, video: "s2_typing.mp4", cam: [330, 360, 1060, 420], boxes: [] },
  { t: 11.0, img: "s2_6.6.png", cam: [520, 390, 1060, 440], boxes: [[584, 460, 962, 328, "人類（Homo sapiens）· P05091"]] },
  { t: 13.62, img: "s2_9.5.png", cam: [120, 100, 1460, 170], boxes: [[160, 130, 922, 66, "粒線體乙醛去氫酶"]] },
  { t: 17.96, cam: [120, 160, 900, 110], boxes: [[162, 198, 700, 42, "單體模型 · AF-P05091-F1 · 第 6 版"]] },
  { t: 25.5, cam: [150, 310, 760, 260], boxes: [[180, 364, 690, 30, "基因"]] },
  { t: 30.32, boxes: [[180, 392, 690, 30, "物種"]] },
  { t: 31.88, boxes: [[180, 420, 690, 30, "UniProt 編號"]] },
  { t: 34.82, boxes: [[180, 448, 690, 100, "功能：分解乙醛"]] },
  { t: 39.88, cam: [820, 310, 660, 260], boxes: [[846, 336, 594, 202, "模型資訊"]] },
  { t: 43.9, boxes: [[846, 364, 594, 30, "29 個實驗結構"]] },
  { t: 48.06, boxes: [[846, 392, 594, 30, "平均 pLDDT 95.94"]] },
  { t: 55.46, boxes: [[846, 420, 360, 118, "各信心等級的比例"]] },
  { t: 57.6, img: "s2_12.6.png", cam: [190, 340, 620, 140], boxes: [[198, 388, 590, 62, "位置編號"]] },
  { t: 62.58, cam: [140, 440, 520, 540], boxes: [[168, 462, 444, 494, "PAE 圖"]] },
  { t: 71.1, cam: [590, 440, 640, 440], boxes: [[604, 474, 578, 372, "3D 結構（顏色＝pLDDT）"]] },
  { t: 77.74, cam: [1170, 430, 420, 330], boxes: [[1240, 468, 280, 172, "pLDDT 色階"]] },
  { t: 83.28, img: "s2_9.5.png", cam: [1100, 100, 560, 160], boxes: [[1328, 148, 216, 46, "Download files"]] },
  { t: 87.82, img: "s2_17.6.png", cam: [900, 160, 700, 490], boxes: [[1228, 266, 312, 82, "結構座標檔"]] },
  { t: 93.7, boxes: [[1228, 353, 312, 38, "PAE 原始數據"]] },
  { t: 99.22, boxes: [[1228, 396, 312, 38, "多序列比對"]] },
  { t: 102.18, boxes: [[1228, 496, 312, 44, "每個位置換成各種胺基酸的分數"]] },
  { t: 108.9, boxes: [[1228, 541, 312, 86, "對應人類基因體的兩個版本"]] },
  { t: 114.76, boxes: [[1228, 310, 312, 38, "✔ 這次下載"], [1228, 496, 312, 44, "✔ 這次下載"]] },
];

export const S2_STEPS: [number, string, string][] = [
  [0.0, "STEP 1", "搜尋"],
  [13.62, "STEP 2", "讀懂模型頁"],
  [83.28, "STEP 3", "下載"],
];

// 字幕用講稿的文字與實際唸法，時間來自 scripts/vad_chunks.py
export const S2_SUBS: Sub[] = [
  { from: 0.28, to: 4.3, text: "先打開 AlphaFold Database 網站，最上方是導覽列，" },
  { from: 4.3, to: 9.12, text: "下方是搜尋列，可以輸入蛋白質名稱、基因或 UniProt 編號。" },
  { from: 9.5, to: 12.74, text: "我們輸入 ALDH2，選擇人類的版本。" },
  { from: 13.62, to: 17.5, text: "進入模型頁，標題是粒線體乙醛去氫酶。" },
  { from: 17.96, to: 24.88, text: "下面這一排告訴我們：這是單體模型，編號 P05091，第 6 版。" },
  { from: 25.5, to: 29.68, text: "往下是摘要。左邊是基因 ALDH2、" },
  { from: 30.32, to: 34.46, text: "物種人類、UniProt 編號 P05091，" },
  { from: 34.82, to: 39.22, text: "以及功能：分解酒精代謝產生的乙醛。" },
  { from: 39.88, to: 41.58, text: "右邊是模型資訊：" },
  { from: 43.9, to: 48.06, text: "PDB 有 29 個實驗結構，平均" },
  { from: 49.3, to: 57.14, text: "pLDDT 95.94，屬於非常高，下面是各信心等級的比例。" },
  { from: 57.6, to: 61.86, text: "往下是胺基酸序列，上方的數字就是位置編號。" },
  { from: 62.58, to: 68.86, text: "左邊是 PAE 圖，代表兩個位置相對位置的可信度，" },
  { from: 69.52, to: 74.84, text: "越深綠越可信；中間是 3D 結構，可以旋轉、放大，" },
  { from: 75.16, to: 77.04, text: "顏色就是 pLDDT；" },
  { from: 77.74, to: 82.82, text: "右邊是色階：深藍大於 90，橘色低於 50。" },
  { from: 83.28, to: 86.12, text: "最後我們回到右上角的 Download files。" },
  { from: 87.82, to: 93.22, text: "mmCIF 和 PDB 是結構座標檔；" },
  { from: 93.7, to: 98.18, text: "Predicted Aligned Error 是 PAE 的原始數據；" },
  { from: 99.22, to: 101.6, text: "MSA 是多序列比對。" },
  { from: 102.18, to: 108.2, text: "AlphaMissense 的 Heatmap 是每個位置換成各種胺基酸的預測分數，" },
  { from: 108.9, to: 113.66, text: "HG19、HG38 對應人類基因體的兩個版本。" },
  { from: 114.76, to: 118.96, text: "我們這次下載 PDB 檔跟 Heatmap 資料。" },
];
