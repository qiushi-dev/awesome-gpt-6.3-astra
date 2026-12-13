# What can be reproduced? / 如何复现

**Exact replay** uses the published program. **Remaking** uses the editable [design briefs](../src/studies.json). Those are reconstruction prompts composed for this project. They are not a transcript, a model benchmark or proof that anyone can regenerate the same source in one attempt.

## Replay contract

`play/phase.html?seed=6301&m=0&v=38&t=3.35&lang=en` selects an unsigned integer seed, preset index (0–2), control (0–100), paused elapsed seconds and UI language. Add `trace=1` on Drift to show the silhouette. Omitting time starts playback unless reduced motion is requested. **H** hides or restores controls. A shared link contains settings only. An offline file generates a link to the public build. Pin a commit and keep the original HTML to reproduce older versions.

- **Jade Passage** draws seven cached mountain planes. Camera displacement grows quadratically with plane index. A separate scan-line pass reflects the riverbanks. The result is an illustrated parallax scene, not a reconstruction of a real location.
- **Phase Garden** uses a harmonic approximation. Pendulum *i* has angle `0.87 cos(2π (24 + i) t / 60)` radians. Visual lengths follow an inverse-square frequency relationship. Sound events occur on zero crossings. Browser scheduling and audio hardware affect timing. No recordings are used.
- **Ghost Current** clips one translated copy of the same point field inside a moving shape. It intentionally provides no silhouette at zero contrast. At other settings a static frame can contain small edge cues. This is a perceptual demonstration, not a validated test of vision.

### Echo Height

[Listen to a known input](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/play/echo.html?m=0&t=0.62&s=16&ref=1&lang=en). Preset `m` selects one of three synthesized recordings. The default 16% threshold `s` should detect 8, 6 and 10 onsets respectively. `ref=1` reveals the separately stored timing reference. The detector uses approximately 2 ms RMS windows, a relative threshold and an 80 ms refractory period. It receives no true impact times. For each gap Δt, assume equal takeoff and landing levels, negligible contact time and no drag. Constant acceleration gives peak height `9.81 × Δt² / 8`. The first 1.02 s interval gives about 1.28 m. A missed impact merges two flights and can drastically overestimate height.

The [detector](../src/echo.js) runs locally on the first decoded channel. Import clips of 0.1–20 seconds up to 8 MB. Decoding can resample the signal. Sharing and the reference overlay are disabled for private audio. Downloaded CSVs contain times and estimates only. The [test](../scripts/test-echo.cjs) compares three synthetic inputs at four sample rates and checks the timing error stays below 3 ms. Real-world accuracy is unknown.

### Lightwell

[Freeze a ripple](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/play/pool.html?lang=en&t=1.75&d=170&w=0&p=0.5,0.5,1.5). The URL stores elapsed seconds `t`, mean depth in centimetres `d`, background wave strength in percent `w`, the light-only switch `plain` and up to six active taps `p`. Each tap stores normalized x, y and time in seconds. Their rings expire after three seconds. A tap is visible even while paused. Play to advance it. Space or Enter on the pool makes a centered ripple.

The [optical model](../src/pool.js) uses a periodic 4 m × 3 m surface. Twelve traveling waves and short-lived rings define surface slopes. We apply [Snell’s law](https://openstax.org/books/college-physics/pages/25-3-the-law-of-refraction) with air and water indices 1 and 1.333. The local surface normal sets the angle of incidence. We approximate the distance to the floor using mean depth, omit reflected and absorbed light, and slow the waves for observation.

At each frame, 768 × 576 incoming rays deposit a quarter unit each into a 384 × 288 grid with bilinear weights. Opposite edges wrap. A small averaging filter preserves the sum. Statistics use this smoothed grid, before the [art layer](../src/pool-art.js) applies screen blending and glow. The peak depends on grid size and smoothing. It is not a measurement of real-world brightness. The decorative pool floor and colours are illustrative.

- Set depth to zero, or turn waves off and let all drops expire. Both readouts should be 1×.
- Change only the floor. The picture changes but both readings stay fixed.
- [Unit checks](../scripts/test-pool.cjs) compare the refracted angle with Snell's law, test flat fields and equal refractive indices, and verify the average is within 0.00001 of 1 even with overlapping drops. The [browser test](../scripts/verify-pool.cjs) reloads a shared frame and compares pixel hashes in the same browser.

## Verification

Run `npm run build && npm test` with Node 20+. No network or dependencies are needed for this step. For optional desktop and mobile-size regression checks, install Playwright in your development environment and run `npx playwright install chromium` then `npm run verify`. Alternatively set `CHROME_BIN` to a Chromium executable. `BASE_URL` can target a deployed gallery with a trailing slash. Tests instrument only the local clipboard method. They check pause, timestamp reload, permalink state, two frame sizes, and the zero-contrast and 60 s control pairs. Pixel hashes are compared within a browser session. Antialiasing and layout vary across devices.

To render the gallery artwork after rebuilding, run `node scripts/posters.cjs` and then `node scripts/cover.cjs` with Playwright available. All visual assets in the gallery are rendered locally from the included source.

## 中文说明

「分享此帧」记录种子、预设、滑杆位置、时间和语言。潜流另存轮廓开关。请在同一版代码、相同浏览器和窗口尺寸下比较。跨设备的抗锯齿和画面裁切可能不同。离线文件生成指向线上版本的链接，长期复查时建议保存对应的 HTML 文件。按 H 可隐藏或恢复界面。静音是默认设置。

[听见弹跳](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/play/echo.html?m=0&t=0.62&s=16&ref=1&lang=zh)把波形按约 2 毫秒分段，超过阈值时记一次突发声，80 毫秒内的连续声音只算一次。默认三段录音分别应测得 8、6、10 次落地。第一段的前两次相隔约 1.02 秒，估算高度约 1.28 米。漏检会把两次反弹误合并，导致高度高估。本地音频只取第一声道，最长 20 秒、最大 8 MB，关闭分享和真值显示。合成录音上的精度无法直接推广到真实环境。

[一池碎光](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/play/pool.html?lang=zh&t=1.75&d=170&w=0&p=0.5,0.5,1.5)用 12 组波和点击生成的环形涟漪计算水面斜率。每帧将 442,368 条光线按折射方向投到底部网格，边界循环相接。读数来自平滑后的光线分布，和池底图案、后期发光分开计算。忽略吸收与反射，使用平均水深，放慢了波的运动。峰值受网格和滤波影响，不能当作真实照度。分享链接记录时间、水深、波浪强度、底图开关和最近三秒内至多六次点击。验证时切换底图，两个数值都应保持不变。把水深调到零，两项应同时回到 1 倍。

## Contribute

Submit an original scene, an input or control that materially changes the result, an offline path, and one observable check that can fail. Include any assets you have permission to distribute, their credits, an editable brief, and limitations. For a community link, supply the public creator post and date, and distinguish personal observations from creator claims. Never submit credentials, unlicensed media or private conversations.
