import { Composition } from "remotion";
import { TitleCard } from "./scenes/TitleCard";
import { CaptionTest } from "./scenes/CaptionTest";
import { Section1, S1_DURATION } from "./sections/Section1";
import { Section2, S2_DURATION } from "./sections/Section2";
import { Section3, S3_DURATION } from "./sections/Section3";
import { Section4, S4_DURATION } from "./sections/Section4";
import { Section5, S5_DURATION } from "./sections/Section5";
import { Section6, S6_DURATION } from "./sections/Section6";
import { Main, MAIN_FRAMES } from "./Main";
import { References, REF_DURATION } from "./sections/References";

export const FPS = 30;

export const RemotionRoot: React.FC = () => (
  <>
    <Composition
      id="Smoke"
      component={TitleCard}
      durationInFrames={3 * FPS}
      fps={FPS}
      width={1920}
      height={1080}
      defaultProps={{ title: "為什麼台灣人一喝酒就臉紅？", subtitle: "用 AlphaFold DB 做一次真實研究" }}
    />
    <Composition id="CaptionTest" component={CaptionTest} durationInFrames={11 * FPS} fps={FPS} width={1920} height={1080} />
    <Composition id="Section1" component={Section1} durationInFrames={Math.round(S1_DURATION * FPS)} fps={FPS} width={1920} height={1080} />
    <Composition id="Section2" component={Section2} durationInFrames={Math.round(S2_DURATION * FPS)} fps={FPS} width={1920} height={1080} />
    <Composition id="Section3" component={Section3} durationInFrames={Math.round(S3_DURATION * FPS)} fps={FPS} width={1920} height={1080} />
    <Composition id="Section4" component={Section4} durationInFrames={Math.round(S4_DURATION * FPS)} fps={FPS} width={1920} height={1080} />
    <Composition id="Section5" component={Section5} durationInFrames={Math.round(S5_DURATION * FPS)} fps={FPS} width={1920} height={1080} />
    <Composition id="Section6" component={Section6} durationInFrames={Math.round(S6_DURATION * FPS)} fps={FPS} width={1920} height={1080} />
    <Composition id="References" component={References} durationInFrames={Math.round(REF_DURATION * FPS)} fps={FPS} width={1920} height={1080} />
    <Composition id="Main" component={Main} durationInFrames={MAIN_FRAMES} fps={FPS} width={1920} height={1080} />
  </>
);
