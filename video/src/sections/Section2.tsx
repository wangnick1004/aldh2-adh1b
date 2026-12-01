import { AbsoluteFill, Audio, staticFile } from "remotion";
import { ScreenShots, StepCard } from "../components/ScreenShots";
import { SentenceSubs } from "../components/SentenceSubs";
import { FULL, S2_DURATION, S2_SHOTS, S2_STEPS, S2_SUBS } from "../data/s2";
import { C } from "../theme";

export { S2_DURATION };

// 第二段：AFDB 頁面導覽。鏡頭表在 data/s2.ts；量測座標寬 1709，畫面檔案 1920×1146
export const Section2: React.FC = () => (
  <AbsoluteFill style={{ background: C.bg }}>
    <ScreenShots shots={S2_SHOTS} k={1920 / 1709} imgH={1146} full={FULL} />
    <StepCard steps={S2_STEPS} />
    <Audio src={staticFile("audio/s2_edit.wav")} />
    <SentenceSubs subs={S2_SUBS} />
  </AbsoluteFill>
);
