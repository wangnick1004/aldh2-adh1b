import { AbsoluteFill, Audio, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { ScreenShots, StepCard, type Shot } from "../components/ScreenShots";
import { Note } from "../components/Note";
import { SentenceSubs } from "../components/SentenceSubs";
import type { Sub } from "../data/s1_subs";
import { C, FONT, sec } from "../theme";

// 第六段：用下載的兩個檔案做後續研究 → 單體模型的限制 → 四步總結。
// 時間 = 剪輯後旁白 public/audio/s6_edit.wav（67.58 秒）
export const S6_DURATION = 70.0;

const S6_SUBS: Sub[] = [
  { from: 0.08, to: 4.14, text: "有了正確的位置，就能用下載的兩個檔案繼續研究。" },
  { from: 4.3, to: 10.14, text: "打開 Heatmap 檔，搜尋 E504K，分數是 0.89，" },
  { from: 10.6, to: 12.38, text: "就是前面看到的數字；" },
  { from: 12.72, to: 19.56, text: "如果照文獻查第 487 個，看到的是 M487K，分數只有 0.17，" },
  { from: 19.7, to: 21.42, text: "結論會完全相反。" },
  { from: 21.82, to: 26.18, text: "再用 PyMOL 打開 PDB 檔，" },
  { from: 27.14, to: 30.8, text: "量第 504 個麩胺酸" },
  { from: 31.16, to: 33.8, text: "和第 281 個精胺酸的距離：" },
  { from: 34.3, to: 35.44, text: "只有 2.7 埃，" },
  { from: 36.5, to: 38.64, text: "兩者形成鹽橋。晶體" },
  { from: 38.94, to: 40.36, text: "結構研究指出，" },
  { from: 40.84, to: 45.96, text: "換成離胺酸後，這個鹽橋以及和隔壁次單元的連結都會消失，" },
  { from: 46.1, to: 49.38, text: "這就是一個胺基酸讓酵素失靈的原因。" },
  { from: 50.36, to: 54.14, text: "但這個模型是單體預測，看不到隔壁的次單元，" },
  { from: 54.86, to: 57.98, text: "這是使用 AlphaFold Database 需要注意的限制。" },
  { from: 58.46, to: 59.5, text: "總結四步：" },
  { from: 60.44, to: 64.2, text: "找對模型、對齊編號、判斷可信度、說清楚限制，" },
  { from: 64.3, to: 67.42, text: "程式和資料都放在說明欄，謝謝大家。" },
];

const STEPS: [number, string, string][] = [
  [4.2, "STEP 1", "Heatmap 檔"],
  [21.6, "STEP 2", "PDB 檔＋PyMOL"],
];

// 你的錄影都是 1920×1018，量測座標直接用 1920 寬（k = 1）
const FULL: [number, number, number, number] = [0, 0, 1920, 1018];
const XL_ROW = 574; // Excel 找到的那一列（第 9566 列 E504K／第 9244 列 M487K）都在畫面同一高度
const EXCEL: Shot[] = [
  { t: 0.0, img: "s6_xl_22.5.png", cam: FULL, boxes: [] },
  { t: 1.6, cam: [40, 420, 560, 300], boxes: [[72, XL_ROW, 175, 22, "E504K：0.8864（LPath，可能致病）"]] },
  { t: 8.4, img: "s6_xl_7.0.png", boxes: [[72, XL_ROW, 175, 22, "M487K：0.1682（LBen，可能良性）"]] },
];
const PYMOL: Shot[] = [
  { t: 0.0, img: "s6_py_green.png", cam: [20, 230, 1370, 770], boxes: [] },
  { t: 2.0, cam: [300, 330, 900, 520], boxes: [] },
  { t: 26.2 - 21.6, img: "s6_py_89.5.png", cam: [40, 230, 1360, 780], boxes: [] },
  { t: 27.14 - 21.6, cam: [560, 430, 560, 330], boxes: [[878, 505, 92, 110, "第 504 個：麩胺酸（E）"]] },
  { t: 31.16 - 21.6, boxes: [[690, 612, 190, 80, "第 281 個：精胺酸（R）"]] },
  { t: 34.3 - 21.6, boxes: [[868, 602, 72, 75, "距離 2.7 Å → 鹽橋"]] },
];

const ease = (f: number, a: number, b: number) => interpolate(f, [a, b], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
const T: React.FC<{ size?: number; color?: string; children: React.ReactNode; style?: React.CSSProperties }> = ({ size = 56, color = C.text, children, style }) => (
  <div style={{ fontFamily: FONT, fontSize: size, fontWeight: 700, color, ...style }}>{children}</div>
);
const MONO = "ui-monospace, Menlo, 'DejaVu Sans Mono', monospace";

function Files() {
  const f = useCurrentFrame();
  const card = (icon: string, name: string, use: string, a: number) => (
    <div style={{ opacity: ease(f, sec(a), sec(a + 0.5)), width: 620, background: C.panel, border: `3px solid ${C.accent}`, borderRadius: 20,
      padding: "28px 34px", display: "flex", flexDirection: "column", gap: 12 }}>
      <div style={{ fontSize: 64 }}>{icon}</div>
      <T size={44}>{name}</T>
      <div style={{ fontFamily: MONO, fontSize: 24, color: C.muted }}>{use}</div>
    </div>
  );
  return (
    <AbsoluteFill style={{ background: C.bg, justifyContent: "center", alignItems: "center", flexDirection: "column", gap: 44 }}>
      <T size={60}>後續研究：用下載的兩個檔案</T>
      <div style={{ display: "flex", gap: 50 }}>
        {card("📊", "Heatmap 檔", "AF-P05091-F1-aa-substitutions.csv", 0.8)}
        {card("🧬", "PDB 檔", "AF-P05091-F1-model_v6.pdb", 1.6)}
      </div>
    </AbsoluteFill>
  );
}

// Excel 段落最後疊上的對比卡
function Contrast() {
  const f = useCurrentFrame();
  const o = ease(f, 0, sec(0.4));
  return (
    <AbsoluteFill style={{ justifyContent: "flex-start", alignItems: "flex-end", padding: "120px 80px" }}>
      <div style={{ opacity: o, transform: `translateY(${(1 - o) * 20}px)`, background: "rgba(11,18,32,0.94)", border: `3px solid ${C.warn}`,
        borderRadius: 18, padding: "22px 34px", display: "flex", flexDirection: "column", gap: 10, fontFamily: FONT }}>
        <div style={{ fontSize: 34, color: C.muted }}>同一個突變，只差在編號</div>
        <div style={{ fontSize: 46, fontWeight: 700, color: C.text }}>E504K <span style={{ color: C.flush }}>0.89</span>　vs　M487K <span style={{ color: C.ok }}>0.17</span></div>
        <div style={{ fontSize: 38, fontWeight: 700, color: C.warn }}>⚠ 編號錯了，結論完全相反</div>
      </div>
    </AbsoluteFill>
  );
}

// 晶體結構對照（S4 Larson 2005、S11 本研究計算：1CW3 野生型 vs 1ZUM ALDH2*2；晶體用成熟編號）
function Crystal() {
  const f = useCurrentFrame();
  const lost = ease(f, sec(2.4), sec(3.2));
  const why = ease(f, sec(7.4), sec(8.0));
  const row = (a: string, b: string, d: string, note: string, broken: number) => (
    <div style={{ display: "flex", alignItems: "center", gap: 18, fontFamily: FONT, fontSize: 38, color: C.text }}>
      <span style={{ width: 120, textAlign: "right" }}>{a}</span>
      <span style={{ width: 240, textAlign: "center", whiteSpace: "nowrap", color: broken > 0.5 ? C.flush : C.ok }}>{broken > 0.5 ? "✕" : `— ${d} —`}</span>
      <span style={{ width: 120 }}>{b}</span>
      <span style={{ fontSize: 28, color: C.muted, whiteSpace: "nowrap" }}>{note}</span>
    </div>
  );
  const panel = (title: string, sub: string, res: string, broken: number, op: number) => (
    <div style={{ opacity: op, width: 860, background: C.panel, borderRadius: 20, padding: "26px 34px", border: `3px solid ${broken ? C.flush : C.ok}`,
      display: "flex", flexDirection: "column", gap: 16 }}>
      <T size={42} color={broken ? C.flush : C.ok}>{title}</T>
      <div style={{ fontFamily: FONT, fontSize: 26, color: C.muted }}>{sub}</div>
      {row(res, "R264", "3.0 Å", "同一條鏈", broken)}
      {row(res, "R475", "2.8 Å", "隔壁次單元", broken)}
    </div>
  );
  return (
    <AbsoluteFill style={{ background: C.bg, justifyContent: "center", alignItems: "center", flexDirection: "column", gap: 30 }}>
      <T size={44} color={C.muted}>晶體結構（成熟編號：487 ＝ AFDB 的 504）</T>
      <div style={{ display: "flex", gap: 40 }}>
        {panel("正常 ALDH2", "PDB 1CW3", "E487", 0, 1)}
        {panel("ALDH2*2（E487K）", "PDB 1ZUM · Larson 2005", "K487", lost, ease(f, sec(1.8), sec(2.4)))}
      </div>
      <T size={50} style={{ opacity: why }}>連結消失 → 一個胺基酸讓酵素失靈</T>
    </AbsoluteFill>
  );
}

function Monomer() {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  const show = spring({ frame: f - sec(1.2), fps, config: { damping: 14 } });
  const blob = (x: number, y: number, mine: boolean) => (
    <div style={{ position: "absolute", left: x, top: y, width: 200, height: 200, borderRadius: "50%",
      background: mine ? C.plddt[0] : "#334155", opacity: mine ? 1 : 0.25 + 0.6 * (1 - show),
      border: mine ? `6px solid ${C.accent}` : "6px dashed #64748b", display: "flex", alignItems: "center", justifyContent: "center",
      fontFamily: FONT, fontSize: 30, color: "#fff" }}>{mine ? "AFDB 模型" : "？"}</div>
  );
  return (
    <AbsoluteFill style={{ background: C.bg, flexDirection: "row", justifyContent: "center", alignItems: "center", gap: 100 }}>
      <div style={{ position: "relative", width: 440, height: 440 }}>
        {blob(0, 0, true)}{blob(240, 0, false)}{blob(0, 240, false)}{blob(240, 240, false)}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 26, width: 760 }}>
        <div style={{ alignSelf: "flex-start", background: "#bfdbfe", color: "#1e3a8a", fontFamily: FONT, fontSize: 36, padding: "6px 18px", borderRadius: 6 }}>Monomer</div>
        <T size={60}>這個模型是單體預測</T>
        <T size={38} color={C.muted}>真正的 ALDH2 是四聚體；隔壁次單元的連結，這個模型看不到</T>
        <T size={38} color={C.warn}>而且是野生型：沒有模擬突變後的形狀</T>
      </div>
    </AbsoluteFill>
  );
}

function Summary() {
  const f = useCurrentFrame();
  const steps = ["找對模型", "對齊編號", "判斷可信度", "說清楚限制"];
  const at = [2.0, 2.9, 3.8, 4.8];
  const links = ease(f, sec(5.9), sec(6.5));
  return (
    <AbsoluteFill style={{ background: C.bg, justifyContent: "center", alignItems: "center", flexDirection: "column", gap: 44 }}>
      <T size={60}>用 AlphaFold Database 做研究的四步</T>
      <div style={{ display: "flex", gap: 26 }}>
        {steps.map((s, i) => (
          <div key={s} style={{ opacity: ease(f, sec(at[i]), sec(at[i] + 0.4)), width: 330, background: C.panel, border: `3px solid ${C.accent}`,
            borderRadius: 20, padding: "26px 20px", display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
            <T size={64} color={C.accent}>{i + 1}</T>
            <T size={42}>{s}</T>
          </div>
        ))}
      </div>
      <div style={{ opacity: links, display: "flex", flexDirection: "column", alignItems: "center", gap: 10, fontFamily: MONO, fontSize: 30, color: C.muted }}>
        <div>github.com/wangnick1004/af-confidence</div>
        <div>github.com/wangnick1004/aldh2-adh1b</div>
        <div style={{ fontFamily: FONT, fontSize: 24, marginTop: 14 }}>本影片為科普內容，不構成醫療建議。</div>
      </div>
    </AbsoluteFill>
  );
}

export const Section6: React.FC = () => (
  <AbsoluteFill style={{ background: C.bg }}>
    <Sequence from={0} durationInFrames={sec(4.2)}><Files /></Sequence>
    <Sequence from={sec(4.2)} durationInFrames={sec(21.6) - sec(4.2)}>
      <ScreenShots shots={EXCEL} k={1} imgH={1018} full={FULL} />
    </Sequence>
    <Sequence from={sec(19.6)} durationInFrames={sec(21.6) - sec(19.6)}><Contrast /></Sequence>
    <Sequence from={sec(21.6)} durationInFrames={sec(38.6) - sec(21.6)}>
      <ScreenShots shots={PYMOL} k={1} imgH={1018} full={FULL} />
    </Sequence>
    <Sequence from={sec(38.6)} durationInFrames={sec(49.8) - sec(38.6)}><Crystal /></Sequence>
    <Sequence from={sec(49.8)} durationInFrames={sec(58.3) - sec(49.8)}><Monomer /></Sequence>
    <Sequence from={sec(58.3)} durationInFrames={sec(S6_DURATION) - sec(58.3)}><Summary /></Sequence>
    <StepCard steps={STEPS} />
    <Sequence from={sec(27.1)} durationInFrames={sec(9.0)}>
      <Note pos="top-left" dur={9.0} lines={["這是 AFDB 的正常（野生型）模型：", "量到的是 E504 原本的位置；", "換成 K 之後的情形來自晶體結構"]} />
    </Sequence>
    <Audio src={staticFile("audio/s6_edit.wav")} />
    <SentenceSubs subs={S6_SUBS} />
  </AbsoluteFill>
);
