import { AbsoluteFill, Sequence, interpolate, useCurrentFrame } from "remotion";
import { REFERENCES } from "../data/references";
import { C, FONT, sec } from "../theme";

// 參考文獻頁（無旁白）：兩頁，各 9 秒。每筆依序淡入，APA 懸掛縮排。
export const REF_DURATION = 18.0;
const PAGE = 9.0;
const SPLIT = 7; // 第 1 頁 7 筆、第 2 頁 7 筆

const SERIF = "'Times New Roman', 'Noto Serif TC', 'WenQuanYi Zen Hei', serif";

const Page: React.FC<{ items: React.ReactNode[]; page: number }> = ({ items, page }) => {
  const f = useCurrentFrame();
  const fadeOut = 1 - interpolate(f, [sec(PAGE - 0.5), sec(PAGE)], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ background: C.bg, padding: "56px 110px", opacity: fadeOut }}>
      <div style={{ display: "flex", alignItems: "baseline", gap: 24, marginBottom: 26,
        opacity: interpolate(f, [0, sec(0.4)], [0, 1], { extrapolateRight: "clamp" }) }}>
        <div style={{ fontFamily: FONT, fontSize: 52, fontWeight: 700, color: C.text }}>參考文獻</div>
        <div style={{ fontFamily: SERIF, fontSize: 32, color: C.muted }}>References (APA 7th ed.)</div>
        <div style={{ marginLeft: "auto", fontFamily: FONT, fontSize: 26, color: C.muted }}>{page} / 2</div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        {items.map((r, i) => {
          const a = sec(0.3 + i * 0.25);
          const o = interpolate(f, [a, a + sec(0.4)], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
          return (
            <div key={i} style={{ opacity: o, transform: `translateY(${(1 - o) * 12}px)`, fontFamily: SERIF, fontSize: 27,
              lineHeight: 1.4, color: "#e2e8f0", paddingLeft: 48, textIndent: -48, overflowWrap: "anywhere" }}>
              {r}
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

export const References: React.FC = () => (
  <AbsoluteFill style={{ background: C.bg }}>
    <Sequence from={0} durationInFrames={sec(PAGE)}><Page items={REFERENCES.slice(0, SPLIT)} page={1} /></Sequence>
    <Sequence from={sec(PAGE)} durationInFrames={sec(REF_DURATION) - sec(PAGE)}><Page items={REFERENCES.slice(SPLIT)} page={2} /></Sequence>
  </AbsoluteFill>
);
