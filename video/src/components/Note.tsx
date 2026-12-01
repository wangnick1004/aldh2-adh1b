import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { C, FONT, sec } from "../theme";

// 補充字卡：旁白沒講清楚、但觀眾需要知道的資訊（放在 Sequence 裡，從 0 開始淡入、結束前淡出）
export const Note: React.FC<{ lines: string[]; dur: number; pos?: "top-right" | "top-left" | "bottom-right" }> = ({ lines, dur, pos = "top-right" }) => {
  const f = useCurrentFrame();
  const o = interpolate(f, [0, sec(0.4), sec(dur - 0.4), sec(dur)], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const place: React.CSSProperties =
    pos === "top-left" ? { justifyContent: "flex-start", alignItems: "flex-start", padding: "130px 60px" }
    : pos === "bottom-right" ? { justifyContent: "flex-end", alignItems: "flex-end", padding: "0 60px 150px" }
    : { justifyContent: "flex-start", alignItems: "flex-end", padding: "110px 60px" };
  return (
    <AbsoluteFill style={place}>
      <div style={{ opacity: o, transform: `translateY(${(1 - o) * 14}px)`, maxWidth: 760, background: "rgba(11,18,32,0.94)",
        border: `3px solid ${C.warn}`, borderRadius: 16, padding: "16px 26px", fontFamily: FONT, display: "flex", flexDirection: "column", gap: 6 }}>
        <div style={{ fontSize: 26, color: C.warn, fontWeight: 700 }}>補充</div>
        {lines.map((l, i) => <div key={i} style={{ fontSize: 34, color: C.text, lineHeight: 1.35 }}>{l}</div>)}
      </div>
    </AbsoluteFill>
  );
};
