"""合成原創背景音樂（無版權問題）。同樣的參數每次產生同一首曲子。
用法：python3 scripts/make_music.py <長度秒數> <輸出.wav> [--sparse 開頭秒數,片尾開始秒數]
- 和弦 C → G → Am → F，每小節一個和弦，88 BPM
- 長音鋪底＋低音＋撥弦琶音＋很輕的鼓點；開頭與片尾只保留長音（較安靜）
- 只用 numpy；殘響與響度交給 ffmpeg 處理
"""
import sys
import wave

import numpy as np

SR = 44100
BPM = 88
BEAT = 60 / BPM
BAR = 4 * BEAT
# 和弦（MIDI 音高）：C、G、Am、F
CHORDS = [[48, 55, 60, 64, 67], [43, 55, 59, 62, 67], [45, 57, 60, 64, 69], [41, 53, 57, 60, 65]]
ARP = [0, 2, 3, 4, 3, 2, 1, 2]  # 每小節 8 個八分音符，取和弦內的第幾個音

hz = lambda m: 440.0 * 2 ** ((m - 69) / 12)


def env(n, a, r):
    """線性起音 a 秒、指數衰減到結尾（r 秒時降到約 5%）"""
    t = np.arange(n) / SR
    e = np.minimum(1, t / max(a, 1e-4)) * np.exp(-3 * t / max(r, 1e-4))
    return e


def main():
    dur = float(sys.argv[1]); out = sys.argv[2]
    intro_end, outro_start = 8.0, dur - 18.5
    if len(sys.argv) > 3 and sys.argv[3] == "--sparse":
        intro_end, outro_start = map(float, sys.argv[4].split(","))
    n = int(dur * SR)
    L = np.zeros(n); R = np.zeros(n)
    rng = np.random.default_rng(20261202)
    bars = int(dur / BAR) + 1
    for b in range(bars):
        t0 = b * BAR; i0 = int(t0 * SR)
        if i0 >= n:
            break
        chord = CHORDS[b % 4]
        busy = intro_end <= t0 < outro_start  # 中段才加琶音與鼓點
        # 長音鋪底：每個音兩個微微走音的正弦波，左右聲道錯開，聽起來比較寬
        m = min(n - i0, int(BAR * 1.15 * SR))
        t = np.arange(m) / SR
        pad_env = np.minimum(1, t / 0.6) * np.minimum(1, np.maximum(0, (BAR * 1.15 - t)) / 0.5)
        for note in chord[1:]:
            f = hz(note)
            L[i0:i0 + m] += 0.045 * pad_env * (np.sin(2 * np.pi * f * 0.998 * t) + 0.3 * np.sin(2 * np.pi * 2 * f * t))
            R[i0:i0 + m] += 0.045 * pad_env * (np.sin(2 * np.pi * f * 1.002 * t) + 0.3 * np.sin(2 * np.pi * 2 * f * t))
        # 低音：和弦根音，每小節兩下
        for k in (0, 2):
            j = i0 + int(k * BEAT * SR); mm = min(n - j, int(2 * BEAT * SR))
            if mm <= 0:
                continue
            tt = np.arange(mm) / SR
            bass = 0.10 * env(mm, 0.01, 1.6) * np.sin(2 * np.pi * hz(chord[0]) * tt)
            L[j:j + mm] += bass; R[j:j + mm] += bass
        if not busy:
            continue
        # 撥弦琶音：八分音符，三角波＋快速衰減，左右交替
        for k, idx in enumerate(ARP):
            j = i0 + int(k * BEAT / 2 * SR); mm = min(n - j, int(0.9 * SR))
            if mm <= 0:
                continue
            tt = np.arange(mm) / SR
            f = hz(chord[1 + (idx % 4)] + 12)
            tri = 2 / np.pi * np.arcsin(np.sin(2 * np.pi * f * tt))
            s = 0.035 * env(mm, 0.004, 0.45) * tri
            pan = 0.35 if k % 2 else 0.65
            L[j:j + mm] += s * (1 - pan) * 2; R[j:j + mm] += s * pan * 2
        # 鼓點：第 1、3 拍很輕的大鼓，第 2、4 拍的反拍放輕柔的沙鈴
        for k in range(4):
            j = i0 + int(k * BEAT * SR)
            if k in (0, 2):
                mm = min(n - j, int(0.25 * SR)); tt = np.arange(mm) / SR
                kick = 0.09 * np.exp(-tt / 0.06) * np.sin(2 * np.pi * (45 + 70 * np.exp(-tt / 0.02)) * tt)
                L[j:j + mm] += kick; R[j:j + mm] += kick
            jj = j + int(BEAT / 2 * SR); mm = min(n - jj, int(0.08 * SR))
            if mm > 0:
                noise = rng.standard_normal(mm)
                noise = np.diff(noise, prepend=0)  # 高通，讓聲音偏「沙沙」
                sh = 0.012 * np.exp(-np.arange(mm) / SR / 0.025) * noise
                L[jj:jj + mm] += sh; R[jj:jj + mm] += sh
    # 全曲淡入淡出
    fade = np.ones(n)
    fi, fo = int(2.0 * SR), int(4.0 * SR)
    fade[:fi] = np.linspace(0, 1, fi); fade[-fo:] = np.linspace(1, 0, fo)
    st = np.stack([L * fade, R * fade], axis=1)
    st = st / (np.max(np.abs(st)) + 1e-9) * 0.8
    with wave.open(out, "wb") as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((st * 32767).astype(np.int16).tobytes())
    print(f"{out}: {dur:.1f} s, {bars} bars at {BPM} BPM")


if __name__ == "__main__":
    main()
