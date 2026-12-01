import { AbsoluteFill, Audio, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { ScreenShots, type Shot } from "../components/ScreenShots";
import { Note } from "../components/Note";
import { SentenceSubs } from "../components/SentenceSubs";
import type { Sub } from "../data/s1_subs";
import { C, FONT, sec } from "../theme";

// 第四段：看錯位置 → 為什麼要做 af-confidence。時間 = 剪輯後旁白 public/audio/s4_edit.wav（53.71 秒）
export const S4_DURATION = 54.3;

const S4_SUBS: Sub[] = [
  { from: 0.24, to: 2.38, text: "先做一個實驗，文獻說" },
  { from: 2.54, to: 8.94, text: "ALDH2 是第 487 個胺基酸，從麩胺酸 E 變成離胺酸 K。" },
  { from: 9.1, to: 12.5, text: "我們在 AlphaFold Database 的序列中找到" },
  { from: 12.76, to: 16.16, text: "第 487 個，看到卻是甲硫胺酸 M，不是 E；" },
  { from: 16.36, to: 20.74, text: "往後數 17 個，第 504 個才是 E。" },
  { from: 21.08, to: 25.24, text: "但要小心，第 493、496 個也都是 E，" },
  { from: 25.56, to: 27.16, text: "不能只找最近的 E。" },
  { from: 28.29, to: 30.29, text: "正確答案是加 17，" },
  { from: 30.73, to: 34.61, text: "理由有兩個：UniProt 標註第 1 到 17 個是導引序列，" },
  { from: 34.95, to: 38.19, text: "文獻剪掉它，從成熟蛋白開始算；" },
  { from: 38.72, to: 43.18, text: "而且只有加 17，能讓文獻上其他突變也同時對上。" },
  { from: 43.52, to: 48.46, text: "網站不會提醒你；只要一個位置看錯，後面的結構分析就會跟著錯。" },
  { from: 48.78, to: 50.46, text: "所以我做了一個小工具：" },
  { from: 50.8, to: 52.0, text: "af-confidence。" },
];

// 螢幕錄影（3840×2036 縮成 1920×1018）。序列第 4 列從 x=178 開始，每個字母約 10.53 px：x = 178 + (位置 − 461) × 10.53
const col = (p: number) => 178 + (p - 461) * 10.53 - 2;
const TIP: [number, number, number, number] = [1030, 836, 396, 110];
const SHOTS: Shot[] = [
  { t: 0.0, img: "s4_1.0.png", cam: [160, 290, 1640, 150], boxes: [] },
  { t: 3.66, img: "s4_2.8.png", cam: [150, 360, 1300, 600], boxes: [[col(487), 389, 16, 24, "第 487 個"], [...TIP, "AFDB：MET 487 ＝ 甲硫胺酸 M"]] },
  { t: 7.26, img: "s4_8.3.png", boxes: [[col(504), 389, 16, 24, "第 504 個"], [...TIP, "AFDB：GLU 504 ＝ 麩胺酸 E"]] },
  { t: 11.98, img: "s4_1.0.png", cam: [300, 360, 520, 80],
    boxes: [[col(493), 389, 16, 24, "第 493、496、504 個都是 E"], [col(496), 389, 16, 24, ""], [col(504), 389, 16, 24, ""]] },
];
const SCREEN_FROM = 9.0, SCREEN_TO = 27.6;

const ease = (f: number, a: number, b: number) => interpolate(f, [a, b], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
const T: React.FC<{ size?: number; color?: string; children: React.ReactNode; style?: React.CSSProperties }> = ({ size = 56, color = C.text, children, style }) => (
  <div style={{ fontFamily: FONT, fontSize: size, fontWeight: 700, color, ...style }}>{children}</div>
);

function Paper() {
  const f = useCurrentFrame();
  const hl = ease(f, sec(3.2), sec(3.8));
  const ek = ease(f, sec(5.6), sec(6.2));
  return (
    <AbsoluteFill style={{ background: C.bg, justifyContent: "center", alignItems: "center", flexDirection: "column", gap: 40 }}>
      <T size={40} color={C.muted} style={{ opacity: ease(f, 0, sec(0.5)) }}>文獻怎麼說？</T>
      <div style={{ width: 1400, background: "#f8fafc", borderRadius: 18, padding: "40px 56px", fontFamily: "Georgia, serif",
        color: "#0f172a", boxShadow: "0 20px 60px rgba(0,0,0,0.4)", opacity: ease(f, sec(0.3), sec(1.0)) }}>
        <div style={{ fontSize: 26, color: "#475569" }}>Crabb et al., J Clin Invest 1989 · doi:10.1172/JCI113875</div>
        <div style={{ fontSize: 40, lineHeight: 1.5, marginTop: 18 }}>
          …the abnormality in the inactive enzyme shown to be a substitution of lysine for glutamate at{" "}
          <span style={{ background: `rgba(244,63,94,${0.25 * hl})`, borderBottom: `5px solid rgba(244,63,94,${hl})`, padding: "0 6px" }}>position 487</span>.
        </div>
      </div>
      <T size={80} style={{ opacity: ek }}>E<span style={{ color: C.flush }}>487</span>K　<span style={{ fontSize: 48, color: C.muted }}>麩胺酸 E → 離胺酸 K</span></T>
    </AbsoluteFill>
  );
}

const OFFSETS: [string, number, boolean[]][] = [
  ["+6", 493, [true, false, false]],
  ["+9", 496, [true, false, false]],
  ["+17", 504, [true, true, true]],
];

function WhySeventeen() {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  const r1 = ease(f, sec(2.4), sec(3.0));   // 理由一：UniProt 標註導引序列
  const mature = ease(f, sec(6.7), sec(7.3)); // 文獻從成熟蛋白開始算
  const r2 = ease(f, sec(10.4), sec(11.0));  // 理由二：整批一致
  const pick = spring({ frame: f - sec(12.2), fps, config: { damping: 14 } });
  const W = 1500, unit = W / 517;
  return (
    <AbsoluteFill style={{ background: C.bg, alignItems: "center", paddingTop: 70, flexDirection: "column", gap: 30 }}>
      <T size={64}>正確答案：<span style={{ color: C.ok }}>+17</span></T>
      <div style={{ opacity: r1, display: "flex", flexDirection: "column", gap: 10, alignItems: "flex-start" }}>
        <T size={34} color={C.accent}>理由一：UniProt 標註第 1–17 個是導引序列</T>
        <div style={{ display: "flex", width: W, height: 56, borderRadius: 10, overflow: "hidden", fontFamily: FONT, fontSize: 28 }}>
          <div style={{ width: 17 * unit + 60, background: C.plddt[3], color: "#fff", display: "flex", alignItems: "center", justifyContent: "center" }}>1–17</div>
          <div style={{ flex: 1, background: C.plddt[0], color: "#fff", display: "flex", alignItems: "center", paddingLeft: 24 }}>
            成熟蛋白：文獻的第 1 個 ＝ AFDB 的第 18 個 → 文獻的 487 ＝ AFDB 的 504
          </div>
        </div>
        <T size={28} color={C.muted} style={{ opacity: mature }}>文獻的編號不算導引序列（成熟蛋白編號）；AFDB 從第 1 個胺基酸算起</T>
      </div>
      <div style={{ opacity: r2, display: "flex", flexDirection: "column", gap: 12, alignItems: "center" }}>
        <T size={34} color={C.accent}>理由二：只有 +17 讓所有文獻突變同時對上</T>
        <table style={{ fontFamily: FONT, fontSize: 34, color: C.text, borderCollapse: "collapse" }}>
          <thead><tr style={{ color: C.muted, fontSize: 28 }}>
            <td style={{ padding: "6px 30px" }}>位移</td><td style={{ padding: "6px 30px" }}>E487K 對到</td>
            <td style={{ padding: "6px 30px" }}>E487K</td><td style={{ padding: "6px 30px" }}>E479K</td><td style={{ padding: "6px 30px" }}>R84G</td>
          </tr></thead>
          <tbody>{OFFSETS.map(([o, pos, ok]) => {
            const win = o === "+17";
            return (
              <tr key={o} style={{ background: win ? `rgba(52,211,153,${0.18 * pick})` : "transparent", opacity: win ? 1 : 1 - 0.5 * pick }}>
                <td style={{ padding: "8px 30px", fontWeight: 700 }}>{o}</td><td style={{ padding: "8px 30px" }}>第 {pos} 個</td>
                {ok.map((v, i) => <td key={i} style={{ padding: "8px 30px", color: v ? C.ok : C.flush, fontWeight: 700 }}>{v ? "✓" : "✗"}</td>)}
              </tr>
            );
          })}</tbody>
        </table>
      </div>
    </AbsoluteFill>
  );
}

function NoWarning() {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  const logo = spring({ frame: f - sec(7.4), fps, config: { damping: 12 } });
  return (
    <AbsoluteFill style={{ background: C.bg, justifyContent: "center", alignItems: "center", flexDirection: "column", gap: 40 }}>
      <div style={{ opacity: 1 - ease(f, sec(5.2), sec(5.8)), display: "flex", flexDirection: "column", alignItems: "center", gap: 30 }}>
        <T size={72} color={C.warn}>⚠ 網站不會提醒你</T>
        <T size={44} color={C.muted}>看錯一個位置 → 後面的結構分析跟著錯</T>
      </div>
      <div style={{ position: "absolute", opacity: logo, transform: `scale(${0.8 + 0.2 * logo})`, display: "flex", flexDirection: "column", alignItems: "center", gap: 24 }}>
        <T size={44} color={C.muted}>所以我做了一個小工具</T>
        <div style={{ fontFamily: "ui-monospace, Menlo, monospace", fontSize: 120, fontWeight: 800, color: C.accent }}>af-confidence</div>
        <T size={36} color={C.muted}>把文獻的突變位置，正確對應到 AFDB 模型上</T>
      </div>
    </AbsoluteFill>
  );
}

export const Section4: React.FC = () => (
  <AbsoluteFill style={{ background: C.bg }}>
    <Sequence from={0} durationInFrames={sec(SCREEN_FROM)}><Paper /></Sequence>
    <Sequence from={sec(SCREEN_FROM)} durationInFrames={sec(SCREEN_TO) - sec(SCREEN_FROM)}>
      <ScreenShots shots={SHOTS} k={1} imgH={1018} full={[0, 0, 1920, 1018]} />
    </Sequence>
    <Sequence from={sec(SCREEN_TO)} durationInFrames={sec(43.4) - sec(SCREEN_TO)}><WhySeventeen /></Sequence>
    <Sequence from={sec(43.4)} durationInFrames={sec(S4_DURATION) - sec(43.4)}><NoWarning /></Sequence>
    <Sequence from={sec(38.72)} durationInFrames={sec(4.6)}>
      <Note pos="bottom-right" dur={4.6} lines={["其他文獻突變：E479K（ALDH2*3）", "與 R84G，也都用成熟蛋白編號"]} />
    </Sequence>
    <Audio src={staticFile("audio/s4_edit.wav")} />
    <SentenceSubs subs={S4_SUBS} />
  </AbsoluteFill>
);
