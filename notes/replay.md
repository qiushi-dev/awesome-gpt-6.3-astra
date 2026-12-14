# What can be reproduced? / 如何复现

**Exact replay** uses the published program. **Remaking** uses the editable [design briefs](../src/studies.json). Those are reconstruction prompts composed for this project. They are not a transcript, a model benchmark or proof that anyone can regenerate the same source in one attempt.

## Replay contract

Open **Brief + code** in Jade Passage, Phase Garden or Ghost Current to copy a reconstruction prompt, download the standalone HTML or inspect the drawing code on GitHub. The dialog pauses the scene and restores the previous playback state when closed. Social previews show a representative cover. Open the actual replay URL to see the shared time, seed and controls.

在青绿行舟、相位花园或潜流里，点「提示词与源码」可以复制复现提示词、下载单文件 HTML，或去 GitHub 查看绘图代码。打开面板会暂停画面，关闭后恢复原来的播放状态。分享卡片用的是作品封面，点开回放链接才会看到对应时刻和参数。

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

### Starfall

[Start just before two flips](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/play/sand.html?lang=en&t=168&f=185,334). Press **Track one** to mark the grain closest to the neck, or tap another grain. **Play** runs the two flips. **Step** advances one tick. The marks for the moon and sun stay with their chambers. The top and bottom counters change sides when the glass crosses horizontal.

The URL stores the current tick `t` (60 per simulated second, up to 1,440), the zero-based ID of the optional tracked grain `id`, the playback speed `slow` and up to 48 flip times `f` in ticks. At ticks 185 and 334 there should still be grains in transit. Each uninterrupted turn lasts 42 ticks. During a turn, another flip reverses it. Rewind and flip to replace all later inputs. Reset clears the history. The timeline caches positions and velocities every second, then replays the remaining ticks.

The [simulation](../src/sand.js) starts with 960 fixed identities. Each tick rotates gravity in the local frame of the glass and resolves contacts in ten passes. Count only finite particle centres within the permitted region. Those within 12 units of the midline belong to the neck. The rest belong to one bulb each. The model uses 2D discs with simplified drag and can leave small overlaps. It omits the rotational inertia of grains and the acceleration of the vessel.

- [Check all 1,441 states](../scripts/test-sand.cjs), including the starting state. The test also moves three grains out of bounds to make sure the counter can fail.
- [Check the player](../scripts/verify-sand.cjs) against Node at selected ticks and compare the pixels before and after reloading a share link. Exact replays are intended for the same revision and browser. A different engine can accumulate numerical differences over long sequences.

### Chalk

[Call the first shot](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/play/line.html?lang=en&case=1&fps=24). Step through the frames with the two arrows. Choose **In** or **Out** to show the footprint. **See mark** skips the guess. The coloured mark on the clay always identifies the moment of contact. In the overhead diagram, the white dot is the actual impact centre and the small red ring shows the transverse position at the nearest camera sample.

The [line rule](https://www.itftennis.com/media/13920/2025-wta-rulebook.pdf#page=522) counts a touch as in. The [flight model](../src/line.js) uses an invented trajectory. Take the outer edge as x = 0 mm, with positive x outside. For an imposed contact radius of 11 mm, the shot is in if x − 11 ≤ 0. At [+11 mm](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/play/line.html?lang=en&reveal=1&exact=1&x=11) the footprint touches the edge. At [+12 mm](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/play/line.html?lang=en&reveal=1&exact=1&x=12) the gap is 1 mm.

Each simulated second contains 12,000 ticks. A camera samples every 500, 100 or 50 ticks for 24, 120 or 240 fps. The first shot crosses the line at a transverse speed of 1.4 mm/ms. Its centre lands at +8 mm. The nearest 24 fps sample is 12 ms late, when the centre has already reached +24.8 mm. At 240 fps the closest sample is 0.5 ms early. Changing the camera never changes the trajectory.

The URL stores the shot `case`, `fps`, sampled tick `t` and language. Revealed links also carry the centre `x`, exact-impact switch `exact`, and optional call `guess`. The [checks](../scripts/test-line.cjs) cover camera phase, tangency, position and height. The [browser checks](../scripts/verify-line.cjs) cover all ten shots, playback and saved views.

The ball follows two ballistic arcs with a prescribed rebound. The painted court, texture, shadow and spray are illustrative. The model omits spin forces, deformation and drag. The [X discussion](https://x.com/random_walker/status/2131508106660303136) inspired the sampling question. This simulated example cannot establish the outcome in that footage.

## Verification

Run `npm run build && npm test` with Node 20+. No network or dependencies are needed for this step. For optional desktop and mobile-size regression checks, install Playwright in your development environment and run `npx playwright install chromium` then `npm run verify`. Alternatively set `CHROME_BIN` to a Chromium executable. `BASE_URL` can target a deployed gallery with a trailing slash. Tests instrument only the local clipboard method. They check pause, timestamp reload, permalink state, two frame sizes, and the zero-contrast and 60 s control pairs. Pixel hashes are compared within a browser session. Antialiasing and layout vary across devices.

### Artwork

To render the gallery artwork after rebuilding, run `node scripts/posters.cjs` and then `node scripts/cover.cjs` with Playwright available. Use `node scripts/cover.cjs --banner-only` to render just the desktop and mobile headers. All scenes come from the included studies. The two unmodified Blossom SVGs in the model credit belong to OpenAI and come from its [logo package](https://openai.com/brand/). The project license does not cover those marks.

### Motion Remix frame map

The [interactive diagram](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/paths.html?lang=en#remix) follows the public [dispatch table](https://github.com/MaksZeD/motion-remix/blob/dea6de98b55d43e8f8a7d1185218c09515a3d387/film.py#L27-L43) and [print cues](https://github.com/MaksZeD/motion-remix/blob/dea6de98b55d43e8f8a7d1185218c09515a3d387/editions.py#L8-L37). A bar represents the number of frames until the next cut. Frame 584 is a one-frame hold. The next hold spans 585–609 inclusive, or one second at 25 fps. Frame 610 starts the end card. The diagram uses the template's zero-based numbering and contains no footage.

Run `python3 scripts/check-motion.py` to compare the local timing data to the six pinned Python files. This optional network check parses the source without executing it. The frame export command shown on the page runs in a separate, configured checkout of the creator's project. It writes three PNGs to its preview folder, replacing those frame numbers if they already exist.

### README languages

Edit the translated sections in `src/readme/*.md.in`, the study labels in `src/gallery.json` and the navigation in `scripts/readme.cjs`. Run `npm run build` to regenerate all three entry files. Each opens its own language first. Local fragment links target the banner inside a group of native HTML disclosure panels. Browsers that support named groups close the previous language automatically. The summaries remain usable if a Markdown viewer disables fragment navigation.

After publishing, `node scripts/verify-readme.cjs` opens the public GitHub repository in a clean browser context and checks all three languages at desktop and phone widths. This optional live test requires network access.

## 中文说明

「分享此帧」记录种子、预设、滑杆位置、时间和语言。潜流另存轮廓开关。请在同一版代码、相同浏览器和窗口尺寸下比较。跨设备的抗锯齿和画面裁切可能不同。离线文件生成指向线上版本的链接，长期复查时建议保存对应的 HTML 文件。按 H 可隐藏或恢复界面。静音是默认设置。

[听见弹跳](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/play/echo.html?m=0&t=0.62&s=16&ref=1&lang=zh)把波形按约 2 毫秒分段，超过阈值时记一次突发声，80 毫秒内的连续声音只算一次。默认三段录音分别应测得 8、6、10 次落地。第一段的前两次相隔约 1.02 秒，估算高度约 1.28 米。漏检会把两次反弹误合并，导致高度高估。本地音频只取第一声道，最长 20 秒、最大 8 MB，关闭分享和真值显示。合成录音上的精度无法直接推广到真实环境。

[一池碎光](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/play/pool.html?lang=zh&t=1.75&d=170&w=0&p=0.5,0.5,1.5)用 12 组波和点击生成的环形涟漪计算水面斜率。每帧将 442,368 条光线按折射方向投到底部网格，边界循环相接。读数来自平滑后的光线分布，和池底图案、后期发光分开计算。忽略吸收与反射，使用平均水深，放慢了波的运动。峰值受网格和滤波影响，不能当作真实照度。分享链接记录时间、水深、波浪强度、底图开关和最近三秒内至多六次点击。验证时切换底图，两个数值都应保持不变。把水深调到零，两项应同时回到 1 倍。

[星砂漏](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/play/sand.html?lang=zh&t=168&f=185,334)的回放从第 168 步开始。点「追踪一粒」和「播放」，看第 185、334 步开始的两次翻转。每秒 60 步，完整翻转用时 42 步。分享链接记录当前步数、翻转时刻、追踪编号和慢放开关。回退后再翻转，会覆盖后续动作。月亮和太阳跟着各自的腔室移动，上下腔计数会随朝向交换。

程序先检查每粒星砂的中心是否在允许范围内，再把距中线不超过 12 个单位的粒子计入瓶颈。三处之和应始终是 960。测试逐步检查 24 秒内的 1,441 个状态，并故意移出三粒，验证计数能否报错。模拟使用二维圆盘，简化了阻力和接触，允许细微重叠，忽略颗粒自转和容器加速度。建议在同一版本和浏览器下核对回放。

[一线之差](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/play/line.html?lang=zh)模拟网球在红土场触地的瞬间。白线外缘为零，朝外取正，假定接触区域是半径 11 毫米的圆。按[压线规则](https://www.itftennis.com/media/13920/2025-wta-rulebook.pdf#page=522)，相切也算界内。第一球的中心在 +8 毫米。每秒 24 帧时，最近一帧晚了 12 毫秒，球心已移至 +24.8 毫米。改成每秒 240 帧，最近一帧早了 0.5 毫秒。两次拍的是同一球。俯视图中的白点为触地中心，红圈是最近一帧的横向位置。回放链接记录球号、帧率、时刻和语言，揭晓后还会保留落点、是否显示精确瞬间以及此前的判断。实验没有模拟球体形变、旋转产生的力或空气阻力，也不能用来核实引发讨论的原视频。

## Contribute

[Suggest a community project](https://github.com/qiushi-dev/awesome-gpt-6.3-astra/issues/new?template=suggest-a-case.md) with a public creator link. A direct link to the author's prompt reply can save other readers a long search. Remove access and tracking parameters before posting.

Submit an original scene, an input or control that materially changes the result, an offline path, and one observable check that can fail. Include any assets you have permission to distribute, their credits, an editable brief, and limitations. For a community link, supply the public creator post and date, and distinguish personal observations from creator claims. Never submit credentials, unlicensed media or private conversations.

### The Candy Box

[Choose by shape](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/play/candy.html?lang=en&r=9&s=11) and take one more star. Every 9 + 12 split succeeds. In a [blind draw of 28](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/play/candy.html?lang=en&n=28), the single losing hand contains all 24 rounds and all four melon stars. The [puzzle source](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/rednote.html?lang=en&note=6b1cd04e000000002501f8d7) inspired the problem. The artwork and proof here are independent.

The link stores either the two counts or the total. A hand picked directly in the tray also stores its 41-bit selection in base 36. The CSV gives the losing hand count and the number of distinct shape and flavour combinations. The [counter](../src/candy.js) enumerates 201,600 combinations. The [independent check](../scripts/test-candy.cjs) uses integer inclusion-exclusion to verify every row.

### Film and gallery maker

The [film](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/film.html), [creator replies](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/prompts.html) and [demos with code](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/code.html) have short links and separate preview images. These pages work as static HTML. Select **Remix this set** to start a custom collection, make a poster or export Markdown.

To change a selection, edit the project keys in [sets.json](../src/sets.json). The build checks that prompt links go to a separate post by the creator and that each code entry has a demo and a specific Git revision. Use `npm run build`, then `node scripts/set-posters.cjs` to render the previews from the local covers. A live demo can diverge from an archived revision.

The [15-second film](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/index.html?lang=en#film) renders four of our studies directly at 30 frames per second. The clock, camera positions and original synthesized music are in [the film script](../scripts/reel.cjs). The soundtrack is separate from the controls in the interactive studies.

After building the site, use Chromium and Playwright with Node to run `node scripts/study-posters.cjs`, `node scripts/cover.cjs` and `node scripts/showcase.cjs`. With FFmpeg installed, `node scripts/reel.cjs` and `node scripts/reel.cjs --zh` generate the two masters under `.cache/reel/`. Set `CHROME_BIN` or `FFMPEG_BIN` for nonstandard executable paths. The player uses 960 × 640 H.264 copies with AAC audio, loaded on demand.

[Make a collection](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/collection.html?lang=en#edit) with up to twelve covers. Order and title live in the URL fragment. The share button uses the public gallery, including when the editor runs offline. A saved MY-GALLERY.md references the public cover files. It needs network access for those images. Put it in your own repository or [fork this one](https://github.com/qiushi-dev/awesome-gpt-6.3-astra/fork) and create a new file. Keep your personal page outside the generated READMEs so future builds leave it alone.

Open [the four studies from the film](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/collection.html?lang=en#gallery?p=scroll.sand.phase.drift) and select **Poster** to save a 1,440-pixel-wide PNG and copy its gallery link. The browser combines the selected covers, title and credits locally. Cover images use our own renderings and guide illustrations. Anyone with the link can see its title and selection. If a browser restricts canvas export from local files, use the website link in the dialog.

### Offline pack

[Download the ZIP](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/downloads/astra-offline.zip), extract it, then open `Astra-Studies/index.html`. The pack contains all eight experiments, the blind test, their covers, an English and Chinese prompt book, and the license. The collection browser, videos and third-party work are available on the main site. The ZIP excludes them to keep the download small. Links to the original posts and the public replay URLs require internet access.

`npm run build` assembles the archive with a fixed file order and timestamps. `npm test` compares the archive to the source files. Run `node scripts/verify-offline.cjs` with Python 3, Playwright and Chromium to check extraction, prompts, navigation and offline use. Set `BASE_URL` to the published Pages root to verify the downloaded archive first.
