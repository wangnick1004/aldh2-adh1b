import { AbsoluteFill, Audio, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Protein } from "../components/Protein";
import { SentenceSubs } from "../components/SentenceSubs";
import { S1_SUBS } from "../data/s1_subs";
import { C, FONT, sec } from "../theme";

// 第一段：開場 → AlphaFold DB 介紹 → 喝酒臉紅 → TPMI 數據 → 代謝路徑 → E487K → 提問
// 場景切換點依剪輯後旁白（public/audio/s1_edit.wav，67.45 秒）每句的起訖時間排定
export const S1_SCENES: [number, number, React.FC][] = [
  [0.0, 7.6, Intro],
  [7.6, 14.9, WhyStructure],
  [14.9, 28.9, AfdbIntro],
  [28.9, 35.7, Flush],
  [35.7, 47.2, Tpmi],
  [47.2, 54.5, Pathway],
  [54.5, 60.9, EtoK],
  [60.9, 68.5, Question],
];
export const S1_DURATION = 68.5;

const ease = (f: number, a: number, b: number) =>
  interpolate(f, [a, b], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

const Title: React.FC<{ children: React.ReactNode; size?: number; color?: string; style?: React.CSSProperties }> = ({ children, size = 64, color = C.text, style }) => (
  <div style={{ fontFamily: FONT, fontSize: size, fontWeight: 700, color, ...style }}>{children}</div>
);

const Chip: React.FC<{ text: string; show: number; color?: string }> = ({ text, show, color = C.accent }) => (
  <div style={{ opacity: show, transform: `translateY(${(1 - show) * 20}px)`, fontFamily: FONT, fontSize: 40,
    color: C.text, border: `3px solid ${color}`, borderRadius: 999, padding: "10px 30px", background: "rgba(15,23,42,0.85)" }}>
    {text}
  </div>
);

function Intro() {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  const s = spring({ frame: f, fps, config: { damping: 14 } });
  const s2 = spring({ frame: f - sec(3.9), fps, config: { damping: 14 } });
  return (
    <AbsoluteFill style={{ background: C.bg, justifyContent: "center", alignItems: "center", gap: 36, flexDirection: "column" }}>
      <Title size={52} color={C.muted} style={{ opacity: s }}>第六組　王宣捷</Title>
      <Title size={128} style={{ transform: `scale(${0.85 + 0.15 * s2})`, opacity: s2 }}>
        AlphaFold <span style={{ color: C.accent }}>DB</span>
      </Title>
      <div style={{ width: 600 * s2, height: 6, background: C.accent, borderRadius: 3 }} />
    </AbsoluteFill>
  );
}

function WhyStructure() {
  const f = useCurrentFrame();
  const fold = ease(f, sec(0.6), sec(3.0));
  const lab = ease(f, sec(3.6), sec(4.4));
  return (
    <AbsoluteFill style={{ background: C.bg, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 80 }}>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
        <Protein size={720} progress={fold} degPerSec={12} />
        <Title size={40} color={C.muted}>序列 → 立體結構 → 功能</Title>
      </div>
      <div style={{ opacity: lab, display: "flex", flexDirection: "column", gap: 28, width: 620 }}>
        <Title size={56}>用實驗解結構</Title>
        <Chip text="⏳ 耗時" show={ease(f, sec(3.9), sec(4.5))} color={C.warn} />
        <Chip text="💰 昂貴" show={ease(f, sec(4.4), sec(5.0))} color={C.warn} />
      </div>
    </AbsoluteFill>
  );
}

function AfdbIntro() {
  const f = useCurrentFrame();
  const chips = ["🤖 AI 預測結構", "🆓 免費使用", "📚 超過兩億個結構", "🔍 輸入名稱 → 3D 模型", "🎨 每個位置的可信度"];
  const at = [0.6, 2.6, 5.5, 8.4, 11.9];
  const legend = ease(f, sec(11.9), sec(12.6));
  return (
    <AbsoluteFill style={{ background: C.bg, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 60 }}>
      <div style={{ position: "relative" }}>
        <Protein size={820} degPerSec={24} />
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 10, display: "flex", justifyContent: "center", gap: 14, opacity: legend }}>
          {C.plddt.map((c, i) => (
            <div key={c} style={{ display: "flex", alignItems: "center", gap: 6, fontFamily: FONT, fontSize: 30, color: C.muted }}>
              <div style={{ width: 26, height: 26, background: c, borderRadius: 4 }} />
              {[">90", "70–90", "50–70", "<50"][i]}
            </div>
          ))}
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 22, width: 700 }}>
        <Title size={60} style={{ marginBottom: 10 }}>Alpha<span style={{ color: C.accent }}>Fold</span> DB</Title>
        {chips.map((t, i) => <Chip key={t} text={t} show={ease(f, sec(at[i]), sec(at[i] + 0.6))} />)}
      </div>
    </AbsoluteFill>
  );
}

function Face({ red }: { red: number }) {
  // 簡單的卡通臉：red 從 0 到 1，臉頰與額頭逐漸泛紅
  const skin = "#f5d0b0";
  return (
    <svg width={520} height={560} viewBox="0 0 260 280">
      <ellipse cx="130" cy="140" rx="100" ry="118" fill={skin} />
      <ellipse cx="130" cy="140" rx="100" ry="118" fill={C.flush} opacity={0.35 * red} />
      <ellipse cx="78" cy="165" rx="28" ry="18" fill={C.flush} opacity={0.75 * red} />
      <ellipse cx="182" cy="165" rx="28" ry="18" fill={C.flush} opacity={0.75 * red} />
      <path d={`M85 ${118 + 4 * red} q15 ${-10 + 8 * red} 30 0`} stroke="#334155" strokeWidth="6" fill="none" strokeLinecap="round" />
      <path d={`M145 ${118 + 4 * red} q15 ${-10 + 8 * red} 30 0`} stroke="#334155" strokeWidth="6" fill="none" strokeLinecap="round" />
      <path d={`M100 205 q30 ${18 - 10 * red} 60 0`} stroke="#334155" strokeWidth="6" fill="none" strokeLinecap="round" />
    </svg>
  );
}

function Flush() {
  const f = useCurrentFrame();
  const sip = ease(f, sec(0.3), sec(1.3));
  const red = ease(f, sec(1.5), sec(4.5));
  const q = ease(f, sec(4.3), sec(5.0));
  return (
    <AbsoluteFill style={{ background: C.bg, justifyContent: "center", alignItems: "center", flexDirection: "column", gap: 10 }}>
      <div style={{ display: "flex", alignItems: "flex-end", gap: 10 }}>
        <Face red={red} />
        <div style={{ fontSize: 180, transform: `rotate(${-30 * sip}deg) translate(${-40 * sip}px, ${-60 * sip}px)` }}>🍺</div>
      </div>
      <Title size={72} color={C.flush} style={{ opacity: q }}>為什麼一喝酒就臉紅？</Title>
    </AbsoluteFill>
  );
}

function Tpmi() {
  const f = useCurrentFrame();
  const lit = Math.round(48 * ease(f, sec(4.2), sec(7.5)));
  const num = ease(f, sec(0.5), sec(1.2));
  return (
    <AbsoluteFill style={{ background: C.bg, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 90 }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(10, 56px)", gap: 14 }}>
        {Array.from({ length: 100 }, (_, i) => (
          <div key={i} style={{ fontSize: 48, lineHeight: "56px", textAlign: "center",
            filter: i < lit ? "none" : "grayscale(1) brightness(0.45)" }}>{i < lit ? "🧑" : "👤"}</div>
        ))}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 26, width: 640, opacity: num }}>
        <Title size={44} color={C.muted}>台灣精準醫療計畫（TPMI）</Title>
        <Title size={120} color={C.flush}>{Math.round((20534 / 42665) * 100 * ease(f, sec(4.2), sec(7.5)))}%</Title>
        <Title size={40}>42,665 人中 20,534 人帶有<br /><span style={{ color: C.accent }}>ALDH2 rs671</span> 變異</Title>
        <div style={{ fontFamily: FONT, fontSize: 24, color: C.muted }}>資料來源：Chang et al. (2023), Cancer Medicine, doi:10.1002/cam4.4920</div>
      </div>
    </AbsoluteFill>
  );
}

function Pathway() {
  const f = useCurrentFrame();
  const step = (a: number) => ease(f, sec(a), sec(a + 0.6));
  const pile = ease(f, sec(4.6), sec(6.6));
  const node = (t: string, show: number, color: string) => (
    <div style={{ opacity: show, fontFamily: FONT, fontSize: 52, fontWeight: 700, color, border: `4px solid ${color}`,
      borderRadius: 20, padding: "22px 34px", background: C.panel }}>{t}</div>
  );
  const arrow = (label: string, show: number, broken = false) => (
    <div style={{ opacity: show, display: "flex", flexDirection: "column", alignItems: "center", fontFamily: FONT }}>
      <div style={{ fontSize: 34, color: broken ? C.flush : C.accent, fontWeight: 700 }}>{label}</div>
      <div style={{ fontSize: 72, color: broken ? C.flush : C.muted }}>{broken ? "⇢" : "→"}</div>
    </div>
  );
  return (
    <AbsoluteFill style={{ background: C.bg, justifyContent: "center", alignItems: "center", flexDirection: "column", gap: 60 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 26 }}>
        {node("乙醇", step(0.2), C.text)}
        {arrow("ADH1B", step(0.6))}
        {node("乙醛", step(1.0), C.flush)}
        {arrow("ALDH2", step(1.4), f > sec(4.4))}
        {node("乙酸", step(1.8), C.ok)}
      </div>
      <div style={{ display: "flex", gap: 10, height: 90 }}>
        {Array.from({ length: Math.round(14 * pile) }, (_, i) => (
          <div key={i} style={{ width: 60, height: 60, borderRadius: 30, background: C.flush, opacity: 0.85,
            fontFamily: FONT, fontSize: 22, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center" }}>乙醛</div>
        ))}
      </div>
      <Title size={48} color={C.flush} style={{ opacity: pile }}>乙醛累積 → 臉紅</Title>
    </AbsoluteFill>
  );
}

function EtoK() {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  const flip = spring({ frame: f - sec(2.6), fps, config: { damping: 12 } });
  const card = (aa: string, name: string, charge: string, color: string, op: number) => (
    <div style={{ opacity: op, width: 360, height: 360, borderRadius: 28, background: C.panel, border: `6px solid ${color}`,
      display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", fontFamily: FONT }}>
      <div style={{ fontSize: 180, fontWeight: 800, color }}>{aa}</div>
      <div style={{ fontSize: 40, color: C.text }}>{name}</div>
      <div style={{ fontSize: 32, color: C.muted }}>側鏈帶 {charge} 電</div>
    </div>
  );
  return (
    <AbsoluteFill style={{ background: C.bg, justifyContent: "center", alignItems: "center", flexDirection: "column", gap: 50 }}>
      <Title size={52} color={C.muted}>只改了一個胺基酸</Title>
      <div style={{ display: "flex", alignItems: "center", gap: 60 }}>
        {card("E", "麩胺酸 Glu", "負", C.accent, 1)}
        <div style={{ fontSize: 100, color: C.muted, opacity: flip }}>→</div>
        {card("K", "離胺酸 Lys", "正", C.flush, flip)}
      </div>
      <Title size={88} style={{ opacity: flip }}>E<span style={{ color: C.flush }}>487</span>K</Title>
    </AbsoluteFill>
  );
}

function Question() {
  const f = useCurrentFrame();
  const q1 = ease(f, sec(0.4), sec(1.0));
  const q2 = ease(f, sec(3.6), sec(4.2));
  const hl = f > sec(1.0) ? 504 : undefined;
  return (
    <AbsoluteFill style={{ background: C.bg, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 40 }}>
      <Protein size={860} degPerSec={18} highlight={hl} />
      <div style={{ display: "flex", flexDirection: "column", gap: 40, width: 760 }}>
        <Title size={60} style={{ opacity: q1 }}>這個胺基酸<br />在結構的<span style={{ color: C.flush }}>哪裡</span>？</Title>
        <Title size={60} style={{ opacity: q2 }}>為什麼一個胺基酸<br />就能讓酵素<span style={{ color: C.flush }}>失靈</span>？</Title>
      </div>
    </AbsoluteFill>
  );
}

export const Section1: React.FC = () => (
  <AbsoluteFill style={{ background: C.bg }}>
    {S1_SCENES.map(([a, b, Scene], i) => (
      <Sequence key={i} from={sec(a)} durationInFrames={sec(b) - sec(a)}>
        <Scene />
      </Sequence>
    ))}
    <Audio src={staticFile("audio/s1_edit.wav")} />
    <SentenceSubs subs={S1_SUBS} />
  </AbsoluteFill>
);
