import { Config } from "@remotion/cli/config";

Config.setVideoImageFormat("jpeg");
// 雲端環境無法下載 Remotion 預設的瀏覽器，改用已安裝的 chrome-headless-shell；
// 在你的 Mac 上不設定這個環境變數，Remotion 會用自己的預設瀏覽器。
if (process.env.REMOTION_BROWSER) {
  Config.setBrowserExecutable(process.env.REMOTION_BROWSER);
}
