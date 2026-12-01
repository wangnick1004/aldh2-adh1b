import type { Caption } from "@remotion/captions";
import { AbsoluteFill, Audio, staticFile } from "remotion";
import { Subtitles } from "../components/Subtitles";
import captions from "../../public/captions/test_jfk.json";
import { TitleCard } from "./TitleCard";

export const CaptionTest: React.FC = () => (
  <AbsoluteFill>
    <TitleCard title="字幕測試" subtitle="whisper.cpp → Remotion" />
    <Audio src={staticFile("audio/test_jfk.wav")} />
    <Subtitles captions={captions as Caption[]} />
  </AbsoluteFill>
);
