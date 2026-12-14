[![Astra Studies — a vermilion sail framed by a painted blue-green river gorge](assets/cover.jpg)](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/)

# Awesome GPT-6.3 Astra · Playable studies

[**Open the gallery ↗**](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/?lang=en)　 [**Project stories ↗**](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/paths.html?lang=en)　 [**Blind A/B ↗**](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/compare.html?lang=en)　 [**X Index ↗**](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/radar.html?lang=en)　 [简体中文](README.zh-CN.md)　 [日本語](README.ja.md)　 [Rebuild prompts](src/studies.json)　 [Replay protocol](notes/replay.md)

**Can you hide a moving animal without making it transparent?** Try [Ghost Current](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/play/drift.html?lang=en). Watch for a few seconds. Pause, look again, then turn on **Trace**.

Seven original experiments built with Codex for the GPT-6.3 Astra collection. Each runs from **one HTML file** with no installation, network calls, API keys or sign-in. Click the art to play. Share a frozen frame or a replay from the player.

| [![Jade Passage](assets/scroll-0.jpg)](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/play/scroll.html?lang=en) | [![Phase Garden](assets/phase-0.jpg)](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/play/phase.html?lang=en) | [![Ghost Current with the outline enabled](assets/drift-0.jpg)](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/play/drift.html?lang=en) |
|:---|:---|:---|
| **01 · Jade Passage** | **02 · Phase Garden** | **03 · Ghost Current** |
| Pull a mineral-blue landscape sideways and follow a red sail through the mist. | Hear 18 oscillators drift apart and meet again at exactly one minute. Sound starts off. | Find a manta, a whale or a jellyfish by motion alone. This preview has Trace on. |
| [Play](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/play/scroll.html?lang=en) · [Source](src/scroll.js) · [HTML](play/scroll.html) | [Play](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/play/phase.html?lang=en) · [Source](src/phase.js) · [HTML](play/phase.html) | [Play](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/play/drift.html?lang=en) · [Source](src/drift.js) · [HTML](play/drift.html) |

| [![Echo Height waveform and bounce estimates](assets/echo-0.jpg)](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/play/echo.html?lang=en) | [![Lightwell compass mosaic under a network of refracted light](assets/pool-0.jpg)](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/play/pool.html?lang=en) | [![Starfall, 960 glowing grains flowing through a brass hourglass](assets/sand-0.jpg)](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/play/sand.html?lang=en) |
|:---|:---|:---|
| **04 · Echo Height** | **05 · Lightwell** | **06 · Starfall** |

## 04 · Echo Height

[**Listen to a bouncing ball ↗**](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/play/echo.html?lang=en) · [Detector](src/echo.js) · [Offline HTML](play/echo.html)

How high did it bounce? Listen once, then turn on **Show reference**. The program estimates height from sound alone. Raise the threshold until a quiet impact disappears. Export a WAV, import it as local audio and compare the CSV with the original. Personal recordings stay in the browser.

## 05 · Lightwell

[**Touch the water ↗**](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/play/pool.html?lang=en) · [Ray paths](src/pool.js) · [Mosaic](src/pool-art.js) · [Offline HTML](play/pool.html)

Where does the light in the brightest line come from? Pause, hide the mosaic and take the depth down to zero. Now raise it again. The light concentrates in a few places while the average stays at 1×. Share a frozen ripple, or compare the [same instant at zero depth](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/play/pool.html?lang=en&t=1.5&d=0) and [at 1.7 m](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/play/pool.html?lang=en&t=1.5&d=170).

## 06 · Starfall

[**Turn the glass ↗**](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/play/sand.html?lang=en) · [Particle model](src/sand.js) · [Brass artwork](src/sand-art.js) · [Offline HTML](play/sand.html)

Can a grain disappear during a flip? Open the [two-turn replay](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/play/sand.html?lang=en&t=168&f=185,334), tap a grain and press **Play**. Switch to quarter speed as it passes through the neck. Do the three counters still add up to 960? Rewind and flip earlier to change its path.

## 07 · Chalk

[<img src="assets/line-0.jpg" width="480" alt="A tennis ball bouncing next to a white line on clay">](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/play/line.html?lang=en)

[**In or out? ↗**](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/play/line.html?lang=en) · [Flight and sampling](src/line.js) · [Court artwork](src/line-art.js) · [Offline HTML](play/line.html)

Make a call at 24 fps. Open the [same bounce at 240 fps](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/play/line.html?lang=en&fps=240). Would you change your mind? After the reveal, move the mark from +11 to +12 mm and see where the decision changes. Try all ten shots frame by frame.

## Can you tell which version is missing one rule?

[Take the three-pair challenge](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/compare.html?lang=en). Both sides use the same seed and clock. One has its parallax, frequency spread or motion contrast removed. Choose a side before the explanation appears. The A/B order is randomized locally. No account, telemetry or score upload.

## Try a brief

[Eleven original exercises](notes/practice.md) pair a copyable brief with a check you can run yourself. Try [flipping a particle hourglass](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/radar.html?lang=en&pick=all&only=prompt&sort=saves&topic=motion-particles) or [matching light to glass bells](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/radar.html?lang=en&pick=all&only=prompt&sort=saves&topic=motion-music). Below each exercise are related X posts with community prompt files.

## From a popular post to a testable experiment

[**Try the replay notebook**](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/checks.html?lang=en). Each of 12 projects comes with a question. Does [a cloud keep its shape when you move the light](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/checks.html?lang=en#clouds)? Does [the first snowball stay put when you walk away](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/checks.html?lang=en#snow)? Open a demo and record what happens. If you run the linked revision locally, compare the two results. Export your notes as Markdown.

[**Nineteen project stories**](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/paths.html?lang=en) follow 41 posts. Start with [a guitar lesson and the prompt in its replies](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/paths.html?lang=en#guitar), [three versions of the same city](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/paths.html?lang=en#city) or [two cycling games with different rules](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/paths.html?lang=en#wind). Select a title to visit X or a count to see its source.

[Browse demo links from public post text](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/radar.html?lang=en&pick=all&only=direct&sort=at). The newest appear first. Each entry has a dated HTML check. The link can still require sign-in or have broken controls.

[**Editor’s guide and top posts**](notes/picks.md) · [All three thresholds](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/radar.html?pick=all&only=triple&sort=saves&lang=en) · [Most bookmarked](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/radar.html?pick=saves&sort=saves) · [Over 300 saves, at most 300 likes](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/radar.html?pick=all&only=overlooked&sort=saves&lang=en) · [Most discussed](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/radar.html?pick=replies&sort=replies) · [Last 24h](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/radar.html?pick=new&sort=at) · [With code](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/radar.html?pick=all&only=code) · [Editor notes](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/radar.html?pick=all&only=notes)

Browse posts with **over 300 likes, over 300 bookmarks or over 100 replies**. New posts have a separate feed without a threshold. Expand a result to see when and where the metric was observed. Missing counts stay unknown. [Coverage and limitations](notes/index.md) · [Machine-readable data](data/posts.json)

[Find community prompt files](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/radar.html?pick=all&only=prompt&sort=saves&lang=en) or [catch posts that crossed a threshold](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/radar.html?pick=all&only=crossed&sort=at&lang=en). Expand a rechecked post to compare two observations. We prioritize near misses, so this sample is selective.

**Keep a reading list.** Tap **＋ List** on a result, or open **Match X links** and paste several public post URLs. Export your choices as Markdown with links, counts, observation dates and notes. Matching happens in your browser. Only matched IDs are stored locally.

**[Inspect a specific repository revision](notes/repositories.md)** or [find projects with both a Pages response and a pinned repository](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/radar.html?pick=all&only=documented&lang=en). See seven checks you can try, from a reflection in a flooded station to spoken captions in a painted landscape. The version link stays fixed as a project evolves.

Start with [Cloud Lab](https://x.com/OdinLovis/status/2131825651758125216). Move the sun, slice the cloud in the [demo](https://cloud-lab-lovis.vercel.app/), then inspect the [implementation](https://github.com/lovisdotio/cloud-lab) to see what determines the lighting.

## Try a falsifiable claim

- **Hear a minute.** Compare [0 s](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/play/phase.html?t=0) with [30 s](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/play/phase.html?t=30) and [60 s](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/play/phase.html?t=60). Why does every other pendulum reverse at halfway?
- **Remove the cue.** At [zero contrast](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/play/drift.html?v=0&t=3), change species without tracing. The entire pixel buffer should stay the same.
- **Rebuild.** The first three studies each have a bilingual design brief, three reference frames and an interaction test in the [gallery](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/). Rebuilding from a prompt is open-ended. Replaying the shipped code at a fixed viewport is testable.

## Make your own version

Open `index.html` directly, or download a single file from the gallery. For development, edit `src/`, then run the following with Node.js 20+.

```sh
npm run build
npm test
```

[Browser tests and contribution guide](notes/replay.md) · [MIT for original code](LICENSE). Independent community project. No affiliation with OpenAI. No claim of a one-shot build or a measured API bill.
