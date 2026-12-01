import { createTikTokStyleCaptions, type Caption } from "@remotion/captions";
import { AbsoluteFill, Sequence, useVideoConfig } from "remotion";

// 把 whisper 的逐字時間戳組成一句一句的字幕；combineMs 越大，一次顯示的字越多
export const Subtitles: React.FC<{ captions: Caption[]; combineMs?: number }> = ({ captions, combineMs = 1200 }) => {
  const { fps } = useVideoConfig();
  const { pages } = createTikTokStyleCaptions({ captions, combineTokensWithinMilliseconds: combineMs });
  return (
    <>
      {pages.map((p, i) => {
        const next = pages[i + 1]?.startMs ?? p.startMs + p.durationMs;
        const from = Math.round((p.startMs / 1000) * fps);
        const dur = Math.max(1, Math.round(((next - p.startMs) / 1000) * fps));
        return (
          <Sequence key={i} from={from} durationInFrames={dur}>
            <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 72 }}>
              <div style={{ background: "rgba(0,0,0,0.65)", color: "#fff", fontSize: 52, padding: "10px 28px",
                borderRadius: 12, fontFamily: "'Noto Sans TC','PingFang TC','WenQuanYi Zen Hei',sans-serif" }}>
                {p.text.trim()}
              </div>
            </AbsoluteFill>
          </Sequence>
        );
      })}
    </>
  );
};
