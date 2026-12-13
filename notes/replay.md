# What can be reproduced? / 如何复现

**Exact replay** uses the published program. **Remaking** uses the editable [design briefs](../src/studies.json). Those are reconstruction prompts composed for this project. They are not a transcript, a model benchmark or proof that anyone can regenerate the same source in one attempt.

## Replay contract

`play/phase.html?seed=6301&m=0&v=38&t=3.35&lang=en` selects an unsigned integer seed, preset index (0–2), control (0–100), paused elapsed seconds and UI language. Add `trace=1` on Drift to show the silhouette. Omitting time starts playback unless reduced motion is requested. **H** hides or restores controls. A shared link contains settings only. An offline file generates a link to the public build. Pin a commit and keep the original HTML to reproduce older versions.

- **Jade Passage** draws seven cached mountain planes. Camera displacement grows quadratically with plane index. A separate scan-line pass reflects the riverbanks. The result is an illustrated parallax scene, not a reconstruction of a real location.
- **Phase Garden** uses a harmonic approximation. Pendulum *i* has angle `0.87 cos(2π (24 + i) t / 60)` radians. Visual lengths follow an inverse-square frequency relationship. Sound events occur on zero crossings. Browser scheduling and audio hardware affect timing. No recordings are used.
- **Ghost Current** clips one translated copy of the same point field inside a moving shape. It intentionally provides no silhouette at zero contrast. At other settings a static frame can contain small edge cues. This is a perceptual demonstration, not a validated test of vision.

## Verification

Run `npm run build && npm test` with Node 20+. No network or dependencies are needed for this step. For optional desktop and mobile-size regression checks, install Playwright in your development environment and run `npx playwright install chromium` then `npm run verify`. Alternatively set `CHROME_BIN` to a Chromium executable. `BASE_URL` can target a deployed gallery with a trailing slash. Tests instrument only the local clipboard method. They check pause, timestamp reload, permalink state, two frame sizes, and the zero-contrast and 60 s control pairs. Pixel hashes are compared within a browser session. Antialiasing and layout vary across devices.

To render the gallery artwork after rebuilding, run `node scripts/posters.cjs` and then `node scripts/cover.cjs` with Playwright available. All visual assets in the gallery are rendered locally from the included source.

## 中文说明

「分享此帧」记录种子、预设、滑杆位置、时间和语言。潜流另存轮廓开关。请在同一版代码、相同浏览器和窗口尺寸下比较。跨设备的抗锯齿和画面裁切可能不同。离线文件生成指向线上版本的链接，长期复查时建议保存对应的 HTML 文件。按 H 可隐藏或恢复界面。静音是默认设置。

## Contribute

Submit an original scene, an input or control that materially changes the result, an offline path, and one observable check that can fail. Include any assets you have permission to distribute, their credits, an editable brief, and limitations. For a community link, supply the public creator post and date, and distinguish personal observations from creator claims. Never submit credentials, unlicensed media or private conversations.
