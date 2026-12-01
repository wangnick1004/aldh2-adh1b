// 本機語音辨識：whisper.cpp（不需要 API 金鑰，聲音不會離開這台電腦）
// 用法：node scripts/transcribe.mjs public/audio/s1.m4a [public/audio/s2.m4a ...]
// 輸出：public/captions/<檔名>.json（Remotion Caption 格式：每個字都有開始與結束時間）
// 第一次執行會下載並編譯 whisper.cpp（git clone + make）與語音模型（約 466 MB），之後重複使用。
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import {
  downloadWhisperModel,
  installWhisperCpp,
  toCaptions,
  transcribe,
} from "@remotion/install-whisper-cpp";

const WHISPER_DIR = path.resolve("whisper.cpp");
const WHISPER_VERSION = "1.5.5";
// small：中文可用、速度快；想要更準可改成 "medium"（約 1.5 GB，較慢）
const MODEL = process.env.WHISPER_MODEL ?? "small";
// 用繁體中文的提示句，讓輸出傾向繁體字，並認得專有名詞
const PROMPT =
  "以下是繁體中文的科普旁白，內容提到 AlphaFold DB、ALDH2、ADH1B、pLDDT、PAE、UniProt、乙醛、胺基酸。";

const inputs = process.argv.slice(2);
if (inputs.length === 0) {
  console.error("用法：node scripts/transcribe.mjs <音檔> [...]");
  process.exit(2);
}

await installWhisperCpp({ to: WHISPER_DIR, version: WHISPER_VERSION });
await downloadWhisperModel({ model: MODEL, folder: WHISPER_DIR });
mkdirSync("public/captions", { recursive: true });

for (const input of inputs) {
  const name = path.parse(input).name;
  const wav = path.resolve(`out/${name}.16k.wav`);
  mkdirSync("out", { recursive: true });
  // whisper.cpp 需要 16 kHz、單聲道、16-bit 的 wav
  execFileSync("ffmpeg", ["-v", "error", "-y", "-i", input, "-ar", "16000", "-ac", "1", "-c:a", "pcm_s16le", wav]);
  const result = await transcribe({
    inputPath: wav,
    whisperPath: WHISPER_DIR,
    whisperCppVersion: WHISPER_VERSION,
    model: MODEL,
    tokenLevelTimestamps: true,
    language: process.env.WHISPER_LANG ?? "zh",
    additionalArgs: [["--prompt", PROMPT]],
  });
  const { captions } = toCaptions({ whisperCppOutput: result });
  const out = `public/captions/${name}.json`;
  writeFileSync(out, JSON.stringify(captions, null, 1));
  const text = captions.map((c) => c.text).join("");
  console.log(`${input} → ${out}（${captions.length} 個片段）\n${text}\n`);
}
