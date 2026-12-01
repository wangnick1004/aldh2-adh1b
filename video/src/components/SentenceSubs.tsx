import { AbsoluteFill, useCurrentFrame } from "remotion";
import type { Sub } from "../data/s1_subs";
import { C, FONT, FPS } from "../theme";

// 依時間顯示一句字幕；字幕在句子結束後多停 0.3 秒，避免閃爍
export const SentenceSubs: React.FC<{ subs: Sub[] }> = ({ subs }) => {
  const t = useCurrentFrame() / FPS;
  const cur = subs.find((s, i) => t >= s.from && t < Math.min(s.to + 0.3, subs[i + 1]?.from ?? Infinity));
  if (!cur) return null;
  return (
    <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 56 }}>
      <div style={{ background: "rgba(2,6,23,0.78)", color: C.text, fontFamily: FONT, fontSize: 44,
        padding: "10px 28px", borderRadius: 10, maxWidth: 1600, textAlign: "center", letterSpacing: 1 }}>
        {cur.text}
      </div>
    </AbsoluteFill>
  );
};
