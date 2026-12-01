import { AbsoluteFill, Audio, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import residues from "../../public/data/aldh2_ca.json";
import { Protein } from "../components/Protein";
import { SentenceSubs } from "../components/SentenceSubs";
import type { Sub } from "../data/s1_subs";
import { C, FONT, plddtColor, sec } from "../theme";

// 第三段：用 ALDH2 的數字讀懂 pLDDT 與 AlphaMissense。時間 = 剪輯後旁白 public/audio/s3_edit.wav（38.17 秒）
export const S3_DURATION = 38.5;

const S3_SUBS: Sub[] = [
  { from: 0.3, to: 1.88, text: "這些數字代表什麼？" },
  { from: 2.48, to: 7.14, text: "95.4% 的位置屬於非常高，結構大多可信；" },
  { from: 7.44, to: 13.02, text: "4.3% 非常低，全部集中在最前面 22 個胺基酸，" },
  { from: 13.72, to: 18.74, text: "涵蓋了粒線體導引序列，這段進入粒線體後就會被切除，" },
  { from: 18.92, to: 20.8, text: "本來就沒有固定的結構。" },
  { from: 21.32, to: 24.06, text: "等一下要找的突變位置，" },
  { from: 24.58, to: 27.38, text: "pLDDT 高達 98.8，" },
  { from: 27.98, to: 29.41, text: "可以放心討論。" },
  { from: 29.41, to: 33.96, text: "AlphaMissense 給這個突變的預測分數是 0.89，" },
  { from: 34.56, to: 37.3, text: "這是模型預測，不是臨床結論。" },
];

const SCENES: [number, number, React.FC][] = [
  [0.0, 2.4, Chapter],
  [2.4, 7.4, Distribution],
  [7.4, 13.7, Strip],
  [13.7, 21.26, Cleave],
  [21.26, 31.16, Site],
  [31.16, 38.46, Missense],
];

type Res = { n: number; plddt: number };
const R = residues as Res[];
const ease = (f: number, a: number, b: number) => interpolate(f, [a, b], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
const T: React.FC<{ size?: number; color?: string; children: React.ReactNode; style?: React.CSSProperties }> = ({ size = 56, color = C.text, children, style }) => (
  <div style={{ fontFamily: FONT, fontSize: size, fontWeight: 700, color, ...style }}>{children}</div>
);

function Chapter() {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  const s = spring({ frame: f, fps, config: { damping: 14 } });
  return (
    <AbsoluteFill style={{ background: C.bg, justifyContent: "center", alignItems: "center", gap: 20, flexDirection: "column" }}>
      <T size={40} color={C.accent} style={{ opacity: s }}>輸出代表什麼？</T>
      <T size={96} style={{ transform: `scale(${0.9 + 0.1 * s})`, opacity: s }}>讀懂 ALDH2 的數字</T>
    </AbsoluteFill>
  );
}

// AFDB 頁面上的 pLDDT 比例：95.4 / 0.2 / 0.2 / 4.3（%）
const DIST = [95.4, 0.2, 0.2, 4.3];
const LABEL = ["非常高 >90", "高 70–90", "低 50–70", "非常低 <50"];

function Bar({ grow, emphasize }: { grow: number; emphasize?: number }) {
  return (
    <div style={{ display: "flex", width: 1500, height: 90, borderRadius: 12, overflow: "hidden", background: "#1e293b" }}>
      {DIST.map((p, i) => (
        <div key={i} style={{ width: `${p * grow}%`, minWidth: grow > 0.99 && p < 1 ? 6 : 0, background: C.plddt[i],
          opacity: emphasize === undefined || emphasize === i ? 1 : 0.25 }} />
      ))}
    </div>
  );
}

function Distribution() {
  const f = useCurrentFrame();
  const g = ease(f, 0, sec(1.6));
  return (
    <AbsoluteFill style={{ background: C.bg, justifyContent: "center", alignItems: "center", flexDirection: "column", gap: 40 }}>
      <T size={44} color={C.muted}>ALDH2 模型的 pLDDT 分布（AFDB 模型頁）</T>
      <Bar grow={g} emphasize={f > sec(1.8) ? 0 : undefined} />
      <div style={{ display: "flex", gap: 40 }}>
        {DIST.map((p, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, fontFamily: FONT, fontSize: 32, color: i === 0 ? C.text : C.muted }}>
            <div style={{ width: 26, height: 26, background: C.plddt[i], borderRadius: 4 }} />{LABEL[i]} {p}%
          </div>
        ))}
      </div>
      <T size={110} color={C.plddt[1]} style={{ opacity: ease(f, sec(1.8), sec(2.4)) }}>95.4% 非常高</T>
    </AbsoluteFill>
  );
}

// 517 個殘基排成一條色帶，依 pLDDT 上色
function Ribbon({ width, highlightTo, cutTo, cut }: { width: number; highlightTo?: number; cutTo?: number; cut?: number }) {
  const w = width / R.length;
  return (
    <svg width={width + 40} height={140}>
      {R.map((r, i) => {
        const gone = cutTo && r.n <= cutTo ? (cut ?? 0) : 0;
        return <rect key={r.n} x={20 + i * w - gone * 60} y={30 + gone * 60} width={w + 0.4} height={60}
          fill={plddtColor(r.plddt)} opacity={(highlightTo && r.n > highlightTo ? 0.35 : 1) * (1 - gone)} />;
      })}
      <text x={20} y={22} fill={C.muted} fontSize={22} fontFamily={FONT}>1</text>
      <text x={20 + width} y={22} fill={C.muted} fontSize={22} fontFamily={FONT} textAnchor="end">517</text>
    </svg>
  );
}

function Strip() {
  const f = useCurrentFrame();
  const zoom = ease(f, sec(2.6), sec(3.4));
  return (
    <AbsoluteFill style={{ background: C.bg, justifyContent: "center", alignItems: "center", flexDirection: "column", gap: 30 }}>
      <T size={48} color={C.plddt[3]}>4.3% 非常低</T>
      <Bar grow={1} emphasize={3} />
      <div style={{ marginTop: 20 }}><Ribbon width={1500} highlightTo={zoom > 0 ? 22 : undefined} /></div>
      <T size={60} style={{ opacity: zoom }}>全部集中在 <span style={{ color: C.plddt[3] }}>第 1–22 個</span>胺基酸</T>
    </AbsoluteFill>
  );
}

function Cleave() {
  const f = useCurrentFrame();
  const cut = ease(f, sec(3.2), sec(4.6));
  const lab = ease(f, sec(0.3), sec(0.9));
  return (
    <AbsoluteFill style={{ background: C.bg, flexDirection: "row", justifyContent: "center", alignItems: "center", gap: 40 }}>
      <Protein size={720} degPerSec={16} />
      <div style={{ display: "flex", flexDirection: "column", gap: 28, width: 1000 }}>
        <T size={52} style={{ opacity: lab }}>粒線體導引序列（第 1–17 個）</T>
        <div style={{ position: "relative" }}>
          <Ribbon width={900} cutTo={17} cut={cut} />
          <div style={{ position: "absolute", left: 20 + (900 / 517) * 17 - 30, top: 0, fontSize: 64,
            opacity: ease(f, sec(2.4), sec(3.0)) * (1 - ease(f, sec(4.6), sec(5.2))) }}>✂️</div>
        </div>
        <T size={44} color={C.muted} style={{ opacity: ease(f, sec(4.6), sec(5.2)) }}>進入粒線體後被切除 → 本來就沒有固定結構</T>
      </div>
    </AbsoluteFill>
  );
}

function Site() {
  const f = useCurrentFrame();
  const on = ease(f, sec(0.6), sec(1.2));
  const num = ease(f, sec(3.3), sec(4.0));
  return (
    <AbsoluteFill style={{ background: C.bg, flexDirection: "row", justifyContent: "center", alignItems: "center", gap: 60 }}>
      <Protein size={860} degPerSec={18} highlight={f > sec(0.6) ? 504 : undefined} />
      <div style={{ display: "flex", flexDirection: "column", gap: 26, width: 640, opacity: on }}>
        <T size={48} color={C.flush}>● 等一下要找的突變位置</T>
        <T size={40} color={C.text}>第 504 個</T>
        <T size={30} color={C.muted}>（文獻寫 487，為什麼差 17？下一段揭曉）</T>
        <T size={44} color={C.muted} style={{ opacity: num }}>這個位置的 pLDDT</T>
        <T size={150} color={C.plddt[0]} style={{ opacity: num, textShadow: "0 0 30px rgba(56,189,248,0.4)" }}>98.8</T>
        <T size={44} style={{ opacity: ease(f, sec(6.7), sec(7.3)) }}>→ 結構可信，可以放心討論</T>
      </div>
    </AbsoluteFill>
  );
}

function Missense() {
  const f = useCurrentFrame();
  const v = 0.89 * ease(f, sec(1.0), sec(2.6));
  const W = 1300;
  return (
    <AbsoluteFill style={{ background: C.bg, justifyContent: "center", alignItems: "center", flexDirection: "column", gap: 34 }}>
      <T size={52}>AlphaMissense 預測分數：E504K</T>
      <div style={{ position: "relative", width: W, height: 70, borderRadius: 35,
        background: "linear-gradient(90deg, #3b82f6 0%, #a3a3a3 45%, #ef4444 100%)" }}>
        <div style={{ position: "absolute", left: v * W - 6, top: -26, width: 12, height: 122, background: "#fff", borderRadius: 6 }} />
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", width: W, fontFamily: FONT, fontSize: 30, color: C.muted }}>
        <span>0（預測影響較小）</span><span>1（預測影響較大）</span>
      </div>
      <T size={130} color={C.flush}>{v.toFixed(2)}</T>
      <div style={{ opacity: ease(f, sec(3.6), sec(4.2)), border: `3px solid ${C.warn}`, borderRadius: 16, padding: "14px 30px",
        fontFamily: FONT, fontSize: 42, color: C.warn }}>⚠ 這是模型預測，不是臨床結論</div>
    </AbsoluteFill>
  );
}

export const Section3: React.FC = () => (
  <AbsoluteFill style={{ background: C.bg }}>
    {SCENES.map(([a, b, Scene], i) => (
      <Sequence key={i} from={sec(a)} durationInFrames={sec(b) - sec(a)}>
        <Scene />
      </Sequence>
    ))}
    <Audio src={staticFile("audio/s3_edit.wav")} />
    <SentenceSubs subs={S3_SUBS} />
  </AbsoluteFill>
);
