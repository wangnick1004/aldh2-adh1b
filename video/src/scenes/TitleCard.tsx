import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";

export const TitleCard: React.FC<{ title: string; subtitle?: string }> = ({ title, subtitle }) => {
  const f = useCurrentFrame();
  const opacity = interpolate(f, [0, 12], [0, 1], { extrapolateRight: "clamp" });
  const y = interpolate(f, [0, 12], [24, 0], { extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ background: "#0f172a", justifyContent: "center", alignItems: "center",
      fontFamily: "'Noto Sans TC', 'PingFang TC', 'WenQuanYi Zen Hei', sans-serif", color: "#f8fafc" }}>
      <div style={{ opacity, transform: `translateY(${y}px)`, textAlign: "center" }}>
        <div style={{ fontSize: 96, fontWeight: 700 }}>{title}</div>
        {subtitle && <div style={{ fontSize: 48, marginTop: 24, color: "#93c5fd" }}>{subtitle}</div>}
      </div>
    </AbsoluteFill>
  );
};
