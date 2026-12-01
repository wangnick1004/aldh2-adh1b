import { Composition } from "remotion";
import { TitleCard } from "./scenes/TitleCard";
import { CaptionTest } from "./scenes/CaptionTest";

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
  </>
);
