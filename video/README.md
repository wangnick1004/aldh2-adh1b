# 影片專案（Remotion + 本機 whisper.cpp）

講稿在 `../VIDEO_SCRIPT.md`。這個資料夾負責：語音辨識 → 字幕 → 剪輯 → 算圖。

## 安裝
```bash
cd video
```
```bash
npm install
```

## 你要提供的素材
放在 `public/` 底下，檔名照這個規則（不進 git，太大）：

| 檔案 | 內容 |
|---|---|
| `public/audio/s1.m4a` … `s6.m4a` | 每段旁白一個檔案，開頭安靜 2 秒 |
| `public/screen/*.mov` | 螢幕錄影（AFDB 操作、終端機、PyMOL） |

## 語音辨識
```bash
npm run transcribe -- public/audio/s1.m4a
```
第一次會下載並編譯 whisper.cpp、下載 small 模型（約 488 MB）。結果存在 `public/captions/s1.json`，每個字都有時間戳。
想要更準可以用 `WHISPER_MODEL=medium`。

**雲端環境才需要：** Node 的 fetch 預設不走代理伺服器，所以要多加一個憑證設定：
```bash
NODE_EXTRA_CA_CERTS=/root/.ccr/ca-bundle.crt npm run transcribe -- public/audio/s1.m4a
```

## 剪輯旁白（唸錯、過長的停頓）
1. 切段辨識：`python3 scripts/vad_chunks.py out/s1.16k.wav out/s1_chunks.json`
   用音量切出有聲片段，每段分別辨識。**不要用 whisper 的逐字時間戳下刀**：實測和實際聲音差了好幾秒。
2. 把要保留的區段寫進 `edits/s1.json`（附上剪掉的原因）
3. 套用：`python3 scripts/apply_edits.py edits/s1.json` → `public/audio/s1_edit.wav`，每個接點加 15 ms 淡入淡出
4. 對剪好的檔案再跑一次第 1 步，確認句子順序正確

**降噪**：在 `edits/<段>.json` 加上 `"denoise": {"method": "gate_soft", "learn": [停頓開始秒, 停頓結束秒]}`。各方法的實測比較寫在 `scripts/apply_edits.py` 開頭；anlmdn 太強會讓人聲變糊（4 kHz 以上損失 3.5 dB），已淘汰。降噪會先於響度標準化（`"loudnorm": true`）處理。

**字幕用講稿的文字，不用辨識結果**：whisper 會把「乙醛」聽成「疑犬」、「臉紅」聽成「點紅」，只拿它的時間來用。

## 全片
`Main` 組合依序播放六段與參考文獻頁（`src/Main.tsx`），全長 7 分 44 秒。參考文獻頁沒有旁白，分段接合前要先補一條靜音聲音軌，否則全片的聲音會比影像短：
```bash
ffmpeg -i out/section7_refs.mp4 -f lavfi -i anullsrc=r=48000:cl=stereo -shortest -c:v copy -c:a aac out/section7_refs_a.mp4
```
也可以分段算好後用 ffmpeg 接起來（影像不重新編碼）：
```bash
(printf "file 'section%d.mp4'\n" 1 2 3 4 5 6; echo "file 'section7_refs_a.mp4'") > out/concat.txt
```
```bash
ffmpeg -f concat -safe 0 -i out/concat.txt -c:v copy -c:a aac -b:a 192k -movflags +faststart out/full_video.mp4
```

## 背景音樂
`scripts/make_music.py` 用程式合成原創配樂（無版權問題，固定亂數種子，可重現）：C → G → Am → F、88 BPM，長音鋪底＋低音＋撥弦琶音＋輕鼓點；片頭與參考文獻頁只有長音。
`scripts/mix_music.sh out/full_voice.mp4 out/full_video.mp4` 把音樂壓到 -25 LUFS，旁白出現時用 sidechain 壓縮自動壓低。實測說話時音樂比旁白低 20.6 dB，停頓時約 -30 dB；全片 -16.8 LUFS。
（`out/full_voice.mp4` 是用上面的 concat 指令產生、只有旁白的版本。）

## 預覽與算圖
```bash
npm run studio
```
```bash
npm run render
```
**雲端環境才需要：** 指定已安裝的瀏覽器：
```bash
REMOTION_BROWSER=/opt/pw-browsers/chromium_headless_shell npm run render
```

## 測試用的 composition
- `Smoke`：中文標題字卡（3 秒）
- `CaptionTest`：whisper.cpp 範例音檔＋自動字幕。需要先跑過一次 transcribe，因為音檔 `public/audio/test_jfk.wav` 是從 `whisper.cpp/samples/` 複製來的，不進 git

## 已驗證（2026-12-01，雲端環境）
- Remotion 4.0.543 用 chrome-headless-shell 算出 1920×1080 h264＋aac
- whisper.cpp 1.5.5 編譯成功；small 模型辨識 11 秒英文範例約 8 秒完成，並產生逐字時間戳
- 中文辨識的準確度尚未測試，要等實際錄音
