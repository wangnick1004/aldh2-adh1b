import { useCurrentFrame } from "remotion";
import residues from "../../public/data/aldh2_ca.json";
import { C, plddtColor } from "../theme";

type Res = { n: number; aa: string; x: number; y: number; z: number; plddt: number };
const R = residues as Res[];

// 用 AFDB 模型的 CA 座標畫骨架：繞 Y 軸旋轉、透視投影、由遠到近畫線段，依 pLDDT 上色。
// progress（0–1）控制「從一條直線摺疊成結構」的動畫；highlight 標出某個殘基。
export const Protein: React.FC<{
  size: number;
  degPerSec?: number;
  progress?: number;
  highlight?: number;
  highlightPulse?: boolean;
  dim?: number;
}> = ({ size, degPerSec = 20, progress = 1, highlight, highlightPulse = true, dim = 1 }) => {
  const f = useCurrentFrame();
  const a = ((f / 30) * degPerSec * Math.PI) / 180;
  const tilt = 0.35;
  const n = R.length;
  const pts = R.map((r, i) => {
    // 摺疊前：沿水平線排開
    const lx = (i / (n - 1)) * 2.4 - 1.2, ly = 0, lz = 0;
    const x0 = lx + (r.x - lx) * progress, y0 = ly + (r.y - ly) * progress, z0 = lz + (r.z - lz) * progress;
    const x1 = x0 * Math.cos(a) + z0 * Math.sin(a);
    const z1 = -x0 * Math.sin(a) + z0 * Math.cos(a);
    const y2 = y0 * Math.cos(tilt) - z1 * Math.sin(tilt);
    const z2 = y0 * Math.sin(tilt) + z1 * Math.cos(tilt);
    const p = 3.2 / (3.2 - z2);
    return { x: size / 2 + x1 * p * size * 0.44, y: size / 2 - y2 * p * size * 0.44, z: z2, c: plddtColor(r.plddt) };
  });
  const segs = pts.slice(1).map((q, i) => ({ p: pts[i], q, z: (pts[i].z + q.z) / 2, c: pts[i].c }));
  segs.sort((s1, s2) => s1.z - s2.z);
  const h = highlight ? pts[highlight - 1] : undefined;
  const pulse = highlightPulse ? 1 + 0.25 * Math.sin((f / 30) * Math.PI * 2) : 1;
  return (
    <svg width={size} height={size} style={{ opacity: dim }}>
      {segs.map((s, i) => (
        <line key={i} x1={s.p.x} y1={s.p.y} x2={s.q.x} y2={s.q.y} stroke={s.c}
          strokeWidth={size * 0.006 * (1 + s.z * 0.35)} strokeLinecap="round" opacity={0.55 + 0.45 * ((s.z + 1) / 2)} />
      ))}
      {h && (
        <>
          <circle cx={h.x} cy={h.y} r={size * 0.03 * pulse} fill="none" stroke={C.flush} strokeWidth={size * 0.006} />
          <circle cx={h.x} cy={h.y} r={size * 0.012} fill={C.flush} />
        </>
      )}
    </svg>
  );
};
