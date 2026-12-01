import { AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { ScreenShots, StepCard, type Shot } from "../components/ScreenShots";
import { Note } from "../components/Note";
import { SentenceSubs } from "../components/SentenceSubs";
import type { Sub } from "../data/s1_subs";
import { C, FONT, sec } from "../theme";

// 第五段：af-confidence 下載、啟動、使用、解讀。時間 = 剪輯後旁白 public/audio/s5_edit.wav（94.12 秒）
export const S5_DURATION = 94.7;

const S5_SUBS: Sub[] = [
  { from: 0.16, to: 2.9, text: "af-confidence 放在 GitHub 上，" },
  { from: 3.0, to: 6.1, text: "只需要 Python 3.9 以上，" },
  { from: 6.38, to: 7.42, text: "不需要安裝其他套件。" },
  { from: 7.78, to: 10.74, text: "在終端機用 git clone 下載，" },
  { from: 11.06, to: 12.48, text: "再進入資料夾。" },
  { from: 12.9, to: 15.88, text: "使用方式是「蛋白質名稱加突變」，" },
  { from: 16.22, to: 19.44, text: "輸入 ALDH2 E487K，" },
  { from: 19.76, to: 26.04, text: "開頭的 XX 代表對不上：模型第 487 個是 M。" },
  { from: 26.36, to: 31.36, text: "下一行是建議：加 17 之後，E504K 對得上，" },
  { from: 32.0, to: 38.56, text: "原因是 UniProt 標註第 1 到 17 個是導引序列；" },
  { from: 39.3, to: 43.88, text: "中括號裡的 medium 是證據強度，最後是這個位置的" },
  { from: 44.6, to: 47.48, text: "pLDDT 98.81。" },
  { from: 47.94, to: 54.08, text: "把文獻裡的突變整理成清單一起檢查，兩個突變都指向加 17，" },
  { from: 54.58, to: 56.6, text: "證據就升級成 strong。" },
  { from: 57.64, to: 61.66, text: "R84G 前面的「驚嘆號問號」代表" },
  { from: 62.02, to: 67.44, text: "它照原寫法剛好對得上，但可能只是巧合，" },
  { from: 68.0, to: 72.46, text: "整批資料顯示它應該是 R101G。" },
  { from: 72.92, to: 74.44, text: "最後看證據強度：" },
  { from: 74.86, to: 79.64, text: "ADH1B 的 Arg47His" },
  { from: 80.12, to: 85.84, text: "同時有編號差 1 和參考胺基酸寫反兩個問題，" },
  { from: 86.54, to: 92.2, text: "工具建議 H48R，但只有一個突變，證據是 weak，" },
  { from: 92.64, to: 94.06, text: "最後仍要自己確認。" },
];

const STEPS: [number, string, string][] = [
  [0.0, "STEP 1", "下載"],
  [12.75, "STEP 2", "啟動與使用"],
  [19.76, "STEP 3", "解讀結果"],
];

// 終端機錄影 1920×1018；量測座標用 1280 寬（k = 1.5）。94 欄，每個字元約 12.66 px，每行約 24.7 px
const TERM_FROM = 16.05;
const at = (t: number) => Math.round((t - TERM_FROM) * 100) / 100;
const TERM: Shot[] = [
  { t: 0.0, video: "s5_type.mp4", cam: [30, 280, 1220, 300], boxes: [] },
  { t: at(19.76), img: "s5_t11.0.png", cam: [30, 340, 680, 150], boxes: [[40, 396, 456, 28, "XX：對不上，模型第 487 個是 M"]] },
  { t: at(26.36), cam: [380, 370, 700, 140], boxes: [[482, 421, 250, 28, "建議：加 17 後 E504K 對得上"]] },
  { t: at(32.0), cam: [590, 370, 680, 140], boxes: [[735, 421, 392, 28, "原因：UniProt 標註導引序列 1–17"]] },
  { t: at(39.3), cam: [30, 370, 680, 140], boxes: [[140, 421, 112, 28, "證據強度：medium"]] },
  { t: at(44.6), cam: [30, 400, 680, 140], boxes: [[40, 471, 125, 28, "這個位置的 pLDDT 98.81"]] },
  { t: at(47.94), img: "s5_t21.0.png", cam: [30, 150, 820, 200], boxes: [[140, 199, 112, 28, "兩個突變都 +17 → strong"], [140, 298, 112, 28, ""]] },
  { t: at(57.64), cam: [30, 330, 1220, 150], boxes: [[40, 372, 1200, 52, "!? ＝ 照原寫法對得上，但可能只是巧合"]] },
  { t: at(68.0), cam: [30, 390, 760, 120], boxes: [[280, 446, 72, 28, "應該是 R101G"]] },
  { t: at(72.92), img: "s5_t33.5.png", cam: [480, 300, 680, 120], boxes: [[570, 346, 460, 28, "ADH1B R47H（Arg47His）"]] },
  { t: at(74.86), cam: [30, 350, 680, 130], boxes: [[40, 396, 400, 28, "XX：模型第 47 個是 C"]] },
  { t: at(80.12), cam: [130, 370, 700, 130], boxes: [[230, 421, 490, 28, "+1（起始甲硫胺酸）加上前後寫反"]] },
  { t: at(86.54), cam: [30, 380, 680, 130], boxes: [[40, 446, 70, 28, "建議 H48R，但證據只有 weak"], [140, 421, 85, 28, ""]] },
];
const CLONE: Shot[] = [{ t: 0.0, video: "s5_clone.mp4", cam: [10, 20, 1260, 340], boxes: [] }];

const ease = (f: number, a: number, b: number) => interpolate(f, [a, b], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
const T: React.FC<{ size?: number; color?: string; children: React.ReactNode; style?: React.CSSProperties }> = ({ size = 56, color = C.text, children, style }) => (
  <div style={{ fontFamily: FONT, fontSize: size, fontWeight: 700, color, ...style }}>{children}</div>
);
const MONO = "ui-monospace, Menlo, 'DejaVu Sans Mono', monospace";

function Repo() {
  const f = useCurrentFrame();
  const chip = (text: string, a: number) => (
    <div style={{ opacity: ease(f, sec(a), sec(a + 0.5)), fontFamily: FONT, fontSize: 40, color: C.text, border: `3px solid ${C.accent}`,
      borderRadius: 999, padding: "10px 32px" }}>{text}</div>
  );
  return (
    <AbsoluteFill style={{ background: C.bg, justifyContent: "center", alignItems: "center", flexDirection: "column", gap: 36 }}>
      <div style={{ opacity: ease(f, 0, sec(0.5)), background: C.panel, border: "2px solid #334155", borderRadius: 18, padding: "36px 56px",
        display: "flex", flexDirection: "column", gap: 14, alignItems: "center" }}>
        <div style={{ fontFamily: MONO, fontSize: 30, color: C.muted }}>github.com/wangnick1004/</div>
        <div style={{ fontFamily: MONO, fontSize: 96, fontWeight: 800, color: C.accent }}>af-confidence</div>
      </div>
      <div style={{ display: "flex", gap: 30 }}>
        {chip("🐍 Python 3.9 以上", 3.0)}
        {chip("📦 不需安裝其他套件", 6.3)}
      </div>
    </AbsoluteFill>
  );
}

function Usage() {
  const f = useCurrentFrame();
  const part = (text: string, label: string, color: string, a: number) => (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14, opacity: ease(f, sec(a), sec(a + 0.4)) }}>
      <div style={{ fontFamily: MONO, fontSize: 64, color, border: `3px dashed ${color}`, borderRadius: 14, padding: "8px 22px" }}>{text}</div>
      <T size={34} color={color}>{label}</T>
    </div>
  );
  return (
    <AbsoluteFill style={{ background: C.bg, justifyContent: "center", alignItems: "center", flexDirection: "column", gap: 40 }}>
      <T size={44} color={C.muted}>使用方式</T>
      <div style={{ display: "flex", gap: 30, alignItems: "flex-start" }}>
        <div style={{ fontFamily: MONO, fontSize: 64, color: C.text, padding: "11px 0" }}>python3 -m af_confidence</div>
        {part("ALDH2", "蛋白質名稱", C.accent, 0.6)}
        {part("E487K", "突變", C.flush, 1.6)}
      </div>
    </AbsoluteFill>
  );
}

export const Section5: React.FC = () => (
  <AbsoluteFill style={{ background: C.bg }}>
    <Sequence from={0} durationInFrames={sec(7.6)}><Repo /></Sequence>
    <Sequence from={sec(7.6)} durationInFrames={sec(12.75) - sec(7.6)}>
      <ScreenShots shots={CLONE} k={1.5} imgH={1018} full={[0, 0, 1280, 679]} />
    </Sequence>
    <Sequence from={sec(12.75)} durationInFrames={sec(TERM_FROM) - sec(12.75)}><Usage /></Sequence>
    <Sequence from={sec(TERM_FROM)} durationInFrames={sec(S5_DURATION) - sec(TERM_FROM)}>
      <ScreenShots shots={TERM} k={1.5} imgH={1018} full={[0, 0, 1280, 679]} />
    </Sequence>
    <StepCard steps={STEPS} />
    <Sequence from={sec(72.92)} durationInFrames={sec(7.0)}>
      <Note dur={7.0} lines={["ADH1B：酒精代謝第一步的酵素", "（乙醇 → 乙醛），經典變異寫作 Arg47His"]} />
    </Sequence>
    <Audio src={staticFile("audio/s5_edit.wav")} />
    <SentenceSubs subs={S5_SUBS} />
  </AbsoluteFill>
);
