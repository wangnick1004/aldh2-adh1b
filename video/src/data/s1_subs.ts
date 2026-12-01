// 第一段字幕：時間來自 scripts/vad_chunks.py（剪輯後的 s1_edit.wav），文字用講稿與實際唸法，不用辨識結果。
export type Sub = { from: number; to: number; text: string };

export const S1_SUBS: Sub[] = [
  { from: 0.1, to: 3.52, text: "老師、同學們大家好，我是第六組的王宣捷。" },
  { from: 4.08, to: 6.5, text: "今天要介紹的是 AlphaFold Database。" },
  { from: 7.96, to: 10.78, text: "蛋白質的功能，取決於它的立體結構；" },
  { from: 11.14, to: 14.4, text: "但實驗解出一個結構，往往耗時又昂貴。" },
  { from: 15.16, to: 19.92, text: "AlphaFold Database 是一個用 AI 預測蛋白質結構的免費資料庫，" },
  { from: 20.4, to: 22.48, text: "收錄超過兩億個預測結構；" },
  { from: 23.3, to: 26.38, text: "輸入蛋白質名稱，就能看到它的蛋白質模型，" },
  { from: 26.82, to: 28.42, text: "以及每個位置的可信度。" },
  { from: 29.24, to: 32.72, text: "今天我們就用它來回答一個台灣人很熟悉的問題：" },
  { from: 33.28, to: 35.14, text: "為什麼一喝酒就臉紅？" },
  { from: 36.14, to: 39.28, text: "台灣精準醫療計畫的四萬名參與者中，" },
  { from: 39.84, to: 46.88, text: "將近有一半帶有 ALDH2 基因的 rs671 變異。" },
  { from: 47.52, to: 51.72, text: "ALDH2 負責分解酒精代謝後產生的乙醛，" },
  { from: 52.12, to: 54.06, text: "乙醛累積，就會臉紅。" },
  { from: 54.86, to: 57.16, text: "這個變異只改了一個胺基酸，" },
  { from: 57.72, to: 60.28, text: "文獻寫作 E487K。" },
  { from: 61.32, to: 64.54, text: "這個胺基酸在結構的哪裡？" },
  { from: 64.54, to: 67.14, text: "為什麼一個胺基酸，就能讓酵素失靈？" },
];
