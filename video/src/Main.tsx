import { Series } from "remotion";
import { Section1, S1_DURATION } from "./sections/Section1";
import { Section2, S2_DURATION } from "./sections/Section2";
import { Section3, S3_DURATION } from "./sections/Section3";
import { Section4, S4_DURATION } from "./sections/Section4";
import { Section5, S5_DURATION } from "./sections/Section5";
import { Section6, S6_DURATION } from "./sections/Section6";
import { References, REF_DURATION } from "./sections/References";
import { FPS } from "./theme";

// 全片：六段依序播放，最後是參考文獻頁
export const SECTIONS: [React.FC, number][] = [
  [Section1, S1_DURATION], [Section2, S2_DURATION], [Section3, S3_DURATION],
  [Section4, S4_DURATION], [Section5, S5_DURATION], [Section6, S6_DURATION],
  [References, REF_DURATION],
];
export const MAIN_FRAMES = SECTIONS.reduce((n, [, d]) => n + Math.round(d * FPS), 0);

export const Main: React.FC = () => (
  <Series>
    {SECTIONS.map(([S, d], i) => (
      <Series.Sequence key={i} durationInFrames={Math.round(d * FPS)}><S /></Series.Sequence>
    ))}
  </Series>
);
