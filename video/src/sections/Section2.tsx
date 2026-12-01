import { AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, staticFile, useCurrentFrame } from "remotion";
import { SentenceSubs } from "../components/SentenceSubs";
import { FULL, S2_DURATION, S2_SHOTS, S2_STEPS, S2_SUBS, type Box, type Rect, type Shot } from "../data/s2";
import { C, FONT, FPS, sec } from "../theme";

export { S2_DURATION };

const K = 1920 / 1709; // 量測座標 → 畫面檔案像素
const W = 1920, H = 1080;
const MOVE = 0.6, FADE = 0.3; // 鏡頭推移、換畫面淡入淡出（秒）

type Full = { t: number; cam: Rect; boxes: Box[]; src: string; isVideo: boolean };

// 把前一個鏡頭的 img／video／cam 往下繼承，得到每個鏡頭的完整設定
const ALL: Full[] = (() => {
  let src = "", isVideo = false, cam: Rect = FULL;
  return S2_SHOTS.map((s: Shot) => {
    if (s.img) { src = s.img; isVideo = false; }
    if (s.video) { src = s.video; isVideo = true; }
    if (s.cam) cam = s.cam;
    return { t: s.t, cam, boxes: s.boxes ?? [], src, isVideo };
  });
})();

const ease = (x: number) => { const c = Math.min(1, Math.max(0, x)); return c * c * (3 - 2 * c); };
const lerp = (a: Rect, b: Rect, e: number): Rect => a.map((v, i) => v + (b[i] - v) * e) as Rect;

const view = (cam: Rect) => {
  const [x, y, w, h] = cam;
  const margin = w >= 1500 ? 1 : 0.9;
  const s = Math.min(2.6, Math.min(W / (w * K), H / (h * K)) * margin);
  const cx = (x + w / 2) * K, cy = (y + h / 2) * K;
  return { s, tx: W / 2 - cx * s, ty: H / 2 - cy * s };
};

const Layer: React.FC<{ shot: Full; cam: Rect; opacity: number; boxOpacity: number }> = ({ shot, cam, opacity, boxOpacity }) => {
  const { s, tx, ty } = view(cam);
  return (
    <AbsoluteFill style={{ opacity }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: 1146, transformOrigin: "0 0",
        transform: `translate(${tx}px, ${ty}px) scale(${s})` }}>
        {shot.isVideo
          ? (
            // 影片的時間要從這個鏡頭開始算，所以包在從鏡頭時間開始的 Sequence 裡
            <Sequence from={sec(shot.t)} layout="none">
              <OffthreadVideo src={staticFile(`screen/${shot.src}`)} muted style={{ width: 1920, height: 1146 }} />
            </Sequence>
          )
          : <Img src={staticFile(`screen/${shot.src}`)} style={{ width: 1920, height: 1146 }} />}
        {shot.boxes.map(([bx, by, bw, bh], i) => (
          <div key={i} style={{ position: "absolute", left: bx * K, top: by * K, width: bw * K, height: bh * K,
            border: `${5 / s}px solid ${C.flush}`, borderRadius: 10 / s, opacity: boxOpacity,
            boxShadow: `0 0 0 ${2000 / s}px rgba(2,6,23,${0.35 * boxOpacity})` }} />
        ))}
      </div>
      {shot.boxes.map(([bx, by, , bh, label], i) => {
        const left = tx + bx * K * s, top = ty + by * K * s, bottom = ty + (by + bh) * K * s;
        const above = top > 90;
        return (
          <div key={`l${i}`} style={{ position: "absolute", left: Math.max(24, Math.min(left, W - 760)),
            top: above ? top - 66 : bottom + 14, opacity: boxOpacity, fontFamily: FONT, fontSize: 36, fontWeight: 700,
            color: "#fff", background: C.flush, padding: "6px 18px", borderRadius: 10, whiteSpace: "nowrap" }}>
            {label}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

const Shots: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  let i = 0;
  while (i + 1 < ALL.length && ALL[i + 1].t <= t) i++;
  const cur = ALL[i], prev = ALL[i - 1];
  const local = t - cur.t;
  const sameSrc = prev && prev.src === cur.src;
  const cam = sameSrc ? lerp(prev.cam, cur.cam, ease(local / MOVE)) : cur.cam;
  const boxIn = ease((local - (sameSrc ? MOVE * 0.6 : FADE)) / 0.3);
  const fadeIn = sameSrc || !prev ? 1 : ease(local / FADE);
  return (
    <AbsoluteFill style={{ background: C.bg }}>
      {prev && !sameSrc && fadeIn < 1 && <Layer shot={prev} cam={prev.cam} opacity={1} boxOpacity={0} />}
      <Layer shot={cur} cam={cam} opacity={fadeIn} boxOpacity={boxIn} />
    </AbsoluteFill>
  );
};

const StepCard: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  const cur = [...S2_STEPS].reverse().find(([at]) => t >= at);
  if (!cur) return null;
  const [at, step, title] = cur;
  const big = 1 - ease((t - at - 2.2) / 0.5); // 先大字停 2.2 秒，再縮成左上角的角標
  const pop = ease((t - at) / 0.35);
  return (
    <div style={{ position: "absolute", left: 36, top: 32, transformOrigin: "0 0", transform: `scale(${0.55 + 0.45 * big})`,
      opacity: pop, display: "flex", alignItems: "center", gap: 18, background: "rgba(11,18,32,0.92)",
      border: `3px solid ${C.accent}`, borderRadius: 18, padding: "14px 28px", fontFamily: FONT }}>
      <span style={{ fontSize: 40, fontWeight: 800, color: C.accent }}>{step}</span>
      <span style={{ fontSize: 48, fontWeight: 700, color: C.text }}>{title}</span>
    </div>
  );
};

export const Section2: React.FC = () => (
  <AbsoluteFill style={{ background: C.bg }}>
    <Shots />
    <StepCard />
    <Audio src={staticFile("audio/s2_edit.wav")} />
    <SentenceSubs subs={S2_SUBS} />
  </AbsoluteFill>
);
