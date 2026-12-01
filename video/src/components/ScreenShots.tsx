import { AbsoluteFill, Img, OffthreadVideo, Sequence, staticFile, useCurrentFrame } from "remotion";
import { C, FONT, FPS, sec } from "../theme";

// 螢幕錄影的「定格＋鏡頭推移＋紅框標註」引擎（第 2、4 段共用）
// 座標單位：量測用的像素；k = 畫面檔案寬度 / 量測寬度（第 2 段 1920/1709，第 4 段量測就是 1920 寬，k = 1）
export type Rect = [number, number, number, number];
export type Box = [number, number, number, number, string];
export type Shot = { t: number; img?: string; video?: string; cam?: Rect; boxes?: Box[] };
type Full = { t: number; cam: Rect; boxes: Box[]; src: string; isVideo: boolean };

const W = 1920, H = 1080;
const MOVE = 0.6, FADE = 0.3;
const ease = (x: number) => { const c = Math.min(1, Math.max(0, x)); return c * c * (3 - 2 * c); };
const lerp = (a: Rect, b: Rect, e: number): Rect => a.map((v, i) => v + (b[i] - v) * e) as Rect;

export const ScreenShots: React.FC<{ shots: Shot[]; k: number; imgH: number; full: Rect }> = ({ shots, k, imgH, full }) => {
  const all: Full[] = [];
  let src = "", isVideo = false, cam = full;
  for (const s of shots) {
    if (s.img) { src = s.img; isVideo = false; }
    if (s.video) { src = s.video; isVideo = true; }
    if (s.cam) cam = s.cam;
    all.push({ t: s.t, cam, boxes: s.boxes ?? [], src, isVideo });
  }
  const view = (c: Rect) => {
    const [x, y, w, h] = c;
    const margin = w >= full[2] * 0.88 ? 1 : 0.9;
    const s = Math.min(2.6, Math.min(W / (w * k), H / (h * k)) * margin);
    return { s, tx: W / 2 - (x + w / 2) * k * s, ty: H / 2 - (y + h / 2) * k * s };
  };
  const Layer: React.FC<{ shot: Full; c: Rect; opacity: number; boxOpacity: number }> = ({ shot, c, opacity, boxOpacity }) => {
    const { s, tx, ty } = view(c);
    return (
      <AbsoluteFill style={{ opacity }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: 1920, height: imgH, transformOrigin: "0 0",
          transform: `translate(${tx}px, ${ty}px) scale(${s})` }}>
          {shot.isVideo ? (
            // 影片的時間從這個鏡頭開始算
            <Sequence from={sec(shot.t)} layout="none">
              <OffthreadVideo src={staticFile(`screen/${shot.src}`)} muted style={{ width: 1920, height: imgH }} />
            </Sequence>
          ) : <Img src={staticFile(`screen/${shot.src}`)} style={{ width: 1920, height: imgH }} />}
          {shot.boxes.map(([bx, by, bw, bh], i) => (
            <div key={i} style={{ position: "absolute", left: bx * k, top: by * k, width: bw * k, height: bh * k,
              border: `${5 / s}px solid ${C.flush}`, borderRadius: 10 / s, opacity: boxOpacity,
              boxShadow: i === 0 ? `0 0 0 ${2000 / s}px rgba(2,6,23,${0.35 * boxOpacity})` : undefined }} />
          ))}
        </div>
        {shot.boxes.map(([bx, by, , bh, label], i) => {
          if (!label) return null;
          const left = tx + bx * k * s, top = ty + by * k * s, bottom = ty + (by + bh) * k * s;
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
  const t = useCurrentFrame() / FPS;
  let i = 0;
  while (i + 1 < all.length && all[i + 1].t <= t) i++;
  const cur = all[i], prev = all[i - 1];
  const local = t - cur.t;
  const sameSrc = !!prev && prev.src === cur.src;
  const c = sameSrc ? lerp(prev.cam, cur.cam, ease(local / MOVE)) : cur.cam;
  const boxIn = ease((local - (sameSrc ? MOVE * 0.6 : FADE)) / 0.3);
  const fadeIn = sameSrc || !prev ? 1 : ease(local / FADE);
  return (
    <AbsoluteFill style={{ background: C.bg }}>
      {prev && !sameSrc && fadeIn < 1 && <Layer shot={prev} c={prev.cam} opacity={1} boxOpacity={0} />}
      <Layer shot={cur} c={c} opacity={fadeIn} boxOpacity={boxIn} />
    </AbsoluteFill>
  );
};

// 左上角步驟卡：先大字停 2.2 秒，再縮成角標
export const StepCard: React.FC<{ steps: [number, string, string][] }> = ({ steps }) => {
  const t = useCurrentFrame() / FPS;
  const cur = [...steps].reverse().find(([at]) => t >= at);
  if (!cur) return null;
  const [at, step, title] = cur;
  const big = 1 - ease((t - at - 2.2) / 0.5);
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
