// 全片共用的顏色、字型與時間換算
export const FPS = 30;
export const sec = (s: number) => Math.round(s * FPS);

export const FONT = "'Noto Sans TC','PingFang TC','WenQuanYi Zen Hei',sans-serif";

export const C = {
  bg: "#0b1220",
  panel: "#111a2e",
  text: "#f1f5f9",
  muted: "#94a3b8",
  accent: "#38bdf8",
  flush: "#f43f5e",
  warn: "#f59e0b",
  ok: "#34d399",
  // AlphaFold DB 的 pLDDT 配色（> 90、70–90、50–70、< 50）
  plddt: ["#0053D6", "#65CBF3", "#FFDB13", "#FF7D45"],
};

export const plddtColor = (v: number) =>
  v > 90 ? C.plddt[0] : v > 70 ? C.plddt[1] : v > 50 ? C.plddt[2] : C.plddt[3];
