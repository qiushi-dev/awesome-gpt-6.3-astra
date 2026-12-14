# The X Index · 作品索引

[Browse](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/radar.html) · [JSON](../data/posts.json) · [Pinned sources](../data/sources.json) · [Observations](../data/observations.tsv)

The [RedNote index](rednote.md) tracks 小红书 separately. Matched projects link to both posts. Its counters and prompt locations stay with the original platform.

This is a **discovery sample** of public posts attributed to GPT-6.3 Astra. The unit is one X status ID. It can be a work, a follow-up, a comparison or a discussion. It does not count distinct projects or claim complete X coverage.

## Inclusion and interpretation

A link like `x.com/i/status/…` identifies a post but gives no author. We link its numbers to a named post only when the IDs match. Otherwise the post stays out until a byline can be checked independently.

When a post includes [several demos](../data/demo-sets.json), the index counts the post once. Search for any project in the set. Expand the result or export your reading list to get all the links. The date records when we opened the interfaces. The notes suggest an action to try in each project.

- The default view takes the union of **likes > 300**, **bookmarks > 300**, or **replies > 100**. Filters overlap. A missing count is unknown. It cannot qualify a post or disqualify another measured field.
- **Last 24h** is relative to the collection timestamp in UTC, with no minimum engagement. Other lower-volume leads remain available under **All posts**. X IDs are kept as strings. Posting times are derived from the timestamp portion of the ID. The post date shown in results is UTC.
- The public source pool starts at the [release post](https://x.com/OpenAI/status/2131466959531442389). The collector excludes entries flagged as pre-release, pending review, unavailable or unverified, and excludes first-party launch accounts. A creator's model attribution, elapsed time and cost are self-reports.
- Filters identify links and prompt signals, not independent verification of code, licenses, the full prompt or the status of third-party sites. High discussion counts can also reflect skepticism. A bookmark is a signal of interest, not proof of reuse. An official-looking title is not evidence of endorsement.
- A **note** is a question or suggested check by this project. This project independently develops the studies linked from notes. Only a subset has been inspected on X. Further down the long tail, a creator handle, topic and inferred keyword tags may be the only identifying details. The separate commentary filter is hand-tagged, not exhaustive.
- Metrics are selected separately. For counts observed on the same Shanghai calendar date, we prefer the time-stamped public counter read (M), then the original X page, X search, Flowith, the live-works index and EvalCases. M is an intermediary and may cache X data. Its time is when we retrieved it. Numbers can move in either direction. A click on **+** shows field provenance. For the complete sample per source see the JSON.

### Posts that need context

The [context log](../data/context.tsv) records posts that need more than a keyword match. Expand the [results](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/radar.html?lang=en&pick=all&only=context) to check the complete text, quoted post, parent thread or secondary reporting used to identify the model. These notes use publicly accessible post metadata. A secondary attribution is weaker than a direct author statement. A thread can contribute several distinct status IDs. We never sum their engagement as one project. The counter source remains independent of the attribution source.

### Following projects across posts

[Project stories](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/paths.html?lang=en) groups selected posts into short reading sequences. [The editorial file](../src/paths.json) stores the post IDs in time order, the connection between them and an original question. Selecting a number opens that post’s own metric sources. A reply containing the prompt and a showcase posting the result can have very different audiences. Counts are never added across steps.

A shared handle indicates an account, which can represent a team. A second creator may adapt an idea or comment on someone else’s result. A curator links to the work of others. The [wind example](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/paths.html?lang=en#wind) is connected by explicit credit in the second post. The [toolchain example](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/paths.html?lang=en#art) separates the artist’s statement from a reader’s interpretation. A model name supplied only by a second X account carries the label **Secondhand X attribution** in the index.

### Demonstrations linked in post text

[Demo in post](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/radar.html?lang=en&pick=all&only=direct&sort=at) covers a reviewed subset of URLs in public post text returned by FxEmbed. [The link log](../data/direct.tsv) records the post ID, link type, URL, time of the text reading, optional HTML retrieval time and editorial category. Both times are UTC. A later metric update can leave the earlier text reading unchanged. We did not copy the source posts or their media into the collection.

The demo pass checked public HTTPS responses for a 200 status, HTML content and a page title without following redirects. We looked for scripts within the first 512 KiB. A very large HTML file or a comparison index can link to the player separately. A fragment such as `#metro` is kept for the reader but is not sent to the server. Page identity was reviewed against the post. Code URLs use the separate repository check. The HTML pass does not prove authorship, access without login, functional controls or agreement with a particular code revision. It does not execute third-party scripts. Building the site uses the recorded observations and does not revisit these domains.

## Rechecking posts near the thresholds

[Crossed a threshold](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/radar.html?pick=all&only=crossed&sort=at) compares the first and latest complete FxEmbed readings per post in a [selected sample](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/radar.html?pick=all&only=paired&sort=at). A post must have been at or below all three cutoffs on its [earlier reading](../data/baselines.tsv). At least one newly qualifying count must come from the later FxEmbed reading. Expand the row to see exact UTC retrieval times, raw values and signed changes. Counts may decrease. A post can leave this view after a subsequent check.

We rerun a subset of posts near a cutoff, so the fraction of newly qualifying posts in this sample cannot predict the growth rate of all posts. Upstream caching and unequal observation intervals prevent inferring the precise crossing time or comparing growth rates from raw changes.

## Prompts shared in replies

[Browse works with prompt replies](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/radar.html?lang=en&pick=all&only=reply&sort=saves). Each result links the work to instructions posted in its public thread by the same account. We read public thread data via FxEmbed, checked the handle and post IDs against the individual reply, and reviewed the text for an actual instruction. A promise to share, a prompt request and a link to a prompt library are insufficient. The [review log](../data/replies.tsv) keeps separate timestamps for the thread and reply, plus a short description of what to look for. No third-party prompt text is copied into this list.

[Nested replies](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/radar.html?lang=en&pick=all&only=nested&sort=saves) include only chains traced one public parent link at a time. A direct reply is level 1. The [path log](../data/reply-traces.tsv) lists public IDs in order starting just below the original and ending with the selected reply. Its time is the latest reading used to check the path. An unmarked reply has no published path yet.

In [the avatar study](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/paths.html?lang=en#angles) the maker describes a failed revision at level 6 and gives more specific examples at level 9. In [Storm Passage](https://github.com/0xGoldTooth/storm-passage/blob/d19e7d594603a177ae038a84e8d442b9b40ba220/prompt.md) the brief lives inside the project, at the same commit as the code. See the [project files](../data/project-prompts.tsv) for the distinction from community transcriptions.

Switch to [all reviewed replies](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/radar.html?lang=en&pick=all&only=thread&sort=saves) for demo links, code and process notes as well. The tabs count distinct works by original post ID within the selected filters. A single work can appear in several tabs. The reply timeline uses the posting time encoded in each public X ID. Open the verification times to see when each source was read.

- [Shibuya Afterglow](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/radar.html?lang=en&pick=all&q=2131953259095204072) has separate replies for the brief, the maker’s process and the live game.
- [Print Lab](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/checks.html?lang=en#printer) pairs an interactive scene with a pinned code revision. Compare the moving parts when the scene switches color on two different printers.
- [Summit Valley](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/paths.html?lang=en#summit) traces the game to a later **reader suggestion**. The two accounts differ, so the suggested prompt stays outside the creator-reply filter.
- [Crystal Palace](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/paths.html?lang=en#crystal) has a prompt in a **quote post**. The work stays out of the prompt-reply filter unless the author also posts an instruction as a reply.

`authorReply` stores the main link for a work, prioritizing a prompt, then source, a demo or a process note. `additionalReplies` holds other links. A source URL points to the repo named by the poster. A demo’s optional `htmlAt` timestamps a matching HTML response only. A redirect alone is insufficient. We have not played the external demos or run the linked code as part of these link checks.

The displayed counts belong to the original post. A reply can also have its own entry in a project story. A creator may reuse somebody else's prompt, omit references or include just the first turn. This is a selected set of public replies, with no guarantee of complete conversations or reproducible results.

[Motion Remix](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/paths.html?lang=en#remix) illustrates the separate **Source in reply** label. The [creator's reply](https://x.com/redkendl/status/2132097856182132875) links the repository. Its [pinned README](https://github.com/MaksZeD/motion-remix/blob/dea6de98b55d43e8f8a7d1185218c09515a3d387/README.md) links back to the original edit. The author reports 29 minutes 56 seconds of work, while the public template specifies 737 frames at 25 fps, or 29.48 seconds. The template has not been run here.

The [frame map](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/paths.html?lang=en&frame=584#remix) uses the template’s source, with zero-based frame numbers. The 27th print lasts 40 milliseconds, while the next lasts one second. Each bar is proportional to its hold time. The [verification notes](replay.md#motion-remix-frame-map) explain how to check those cuts without running the project.

### Reading the replies in context

- [A two-pass card game](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/radar.html?lang=en&pick=all&q=2131681016695931359) has separate briefs for the initial build and the revision, followed by source. The two replies describe different stages.
- [A motion workflow](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/radar.html?lang=en&pick=all&q=2131696412610248958) includes an English template and the author’s Japanese translation. Count this as one project.
- [The river scroll](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/paths.html?lang=en#river) links a shared prompt to an earlier scene and a later independent attempt. The person sharing the brief credits another creator.
- [The Print Lab close-up](https://cellinlab.github.io/bambu-print-lab/?machine=x1c&model=cube&view=exploded&part=core-head-optics) preserves the four display options from the [author’s post](https://x.com/cellinlab/status/2131972448086282438). The index stores the base address. Both returned the project HTML. We did not operate the simulator.

## Prompt files

[Prompt file](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/radar.html?pick=all&only=prompt&sort=saves) combines two sources. Creator briefs open in the same revision as the project code. A community transcription opens at a specific [MotionVideo repository revision](https://github.com/motionvideohq/awesome-gpt-6-3-astra-motion-design). The [manifest](../data/prompt-paths.tsv) matches X post ID, handle, model label, a nonempty prompt field and a corresponding nonempty Markdown file in the Git tree. Topic hints use the same catalog. This checks the reference only. Confirm whether the text was shared by the creator, whether it is complete and whether you can reuse it. The broader Flowith prompt signal has a separate filter. No third-party prompt text is embedded in the page.

## My list

`＋ List` adds a result to a browser-local selection. **Match X links** handles multiple x.com and twitter.com status URLs, including tracking suffixes and duplicate links. It compares the extracted public IDs with this snapshot without sending the input anywhere. It does not publish submissions. Pasting clears the input after matching. A reply ID with its own index entry opens that entry. For other reviewed replies, both search and bulk matching use the original post. Multiple links to the same work collapse to one item in the list. Unknown links stay outside the list.

**List as Markdown** exports the full list with a per-metric source and date. **Export links** exports the current filtered results only. Site storage is local to this browser and origin. In browsers with storage disabled, use the export before closing the page. Clearing site data or switching devices can remove access to the list. A shared list-view URL opens the recipient's local selection. The sender's saved IDs are absent from the link.

[Editorial exclusions](../data/review.tsv) record links to tool repositories, launch pages and other destinations that could be mistaken for the project itself. A `post` decision suppresses the whole entry. A `demo` or `code` decision keeps the post but hides the ambiguous link.

## Replay notebook

[Choose a check](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/checks.html?lang=en#token) and try the linked demo. **Look for** is a prediction you can challenge. Every card starts blank. If you also run the pinned revision, record that outcome separately. A difference can come from the build, the device or the settings. The actual revision deployed by the author may be unknown.

The browser stores each card's results, timestamps and optional note under its card ID, demo URL and Git commit. Changing any of these starts a new record. **Export notes** downloads all recorded checks in the current edition as Markdown with the source post, demo and code links. Export before switching devices, clearing site data or leaving a page with storage disabled. Copying a card link shares only the public question and language. The notebook does not upload observations.

## Repository snapshots

[Browse by code path](repositories.md) or examine [the pin records](../data/revisions.json). Each code path maps to the commit ID returned by Git at collection time. For a repository root we record its default branch tip. For a subdirectory we resolve its named branch and require a readable README in that directory. We group posts pointing to the exact same path. A repository can contain multiple independent examples. We did not execute external code or establish whether a particular post was made from that revision. Attribution and licensing still need to be checked in the project.

Some posts link to a public GitHub Pages demo without naming a repository. [Reviewed matches](../data/pages-sources.tsv) require the exact Pages host and project path, a public repository with Pages enabled and a corroborating homepage link, project README or HTML title. The detail view marks these matches. The X account and repository maintainer may differ.

**Demo + pinned repo** requires a matching link in the pinned README on the repository owner's GitHub Pages domain and a successful HTML response with a script, frame or canvas. A successful response cannot establish that an interaction works, or that the deployed version matches the repository. [Landing checks](../data/landings.json) are time-stamped separately from engagement counts. If the link in a post differs, the index keeps it and does not transfer the HTML check to a different URL. For example, a trailer and a playable project can use different sites.

To record new paths, run `python3 scripts/pin-sources.py --limit 12` after collecting posts. Run `python3 scripts/check-demos.py` to check new Pages candidates. Review the returned titles and README links before publishing. Exclude misleading links via `data/review.tsv`. Rebuild with `python3 scripts/collect.py`, `npm run build` and `npm test`. Existing pins are retained. The optional `--refresh` flag on the Pages checker updates successful readings only. The working README cache stays outside Git.

### Reading lists and daily rankings

[Reviewed discoveries](../data/readings.tsv) include links from public showcases, articles and daily rankings. The source column records how we found each post. A link on one of those pages is only a lead. We kept posts with a matching public author and ID plus an explicit model reference in the text returned by FxEmbed. The UTC timestamp records that reading. The source page can change later. These sites do not supply the counts. Commentary includes benchmark reports, disputed results and individual opinions. A demonstration may use several tools. We have not independently reproduced the performance claims.

## Public inputs

| Code | Source | What was used |
|---|---|---|
| M | [FxEmbed public status API](https://docs.fxembed.com/api/introduction) · [API schema](https://github.com/FxEmbed/FxEmbed/blob/main/docs/specs/fxtwitter-openapi.json) | Public counters, language, selected links in the post body and references between posts. Retrieval time in UTC. The request sends a public numeric post ID, no X credentials. |
| X / S | A public [X post or search result](../data/observations.tsv) | Human-readable counts and public creator links sampled from X. Date only, Shanghai time. |
| F | [Flowith](https://github.com/flowith-ai/awesome-gpt-6.3-astra) · [CC0](https://github.com/flowith-ai/awesome-gpt-6.3-astra/blob/main/LICENSE) | Post URLs, per-post engagement snapshots, topic hints, code/demo links, presence of a prompt field. No bookmark count in this input. |
| W | [fengyiqicoder](https://github.com/fengyiqicoder/awesome-gpt-6.3-astra) · [CC0](https://github.com/fengyiqicoder/awesome-gpt-6.3-astra/blob/main/LICENSE) | Works metadata, short labels, public links and likes. The revision timestamp is a proxy, not an exact observation time. |
| E | [EvalCases](https://github.com/evalcases/awesome-gpt-6-3-astra-cases) | Public status IDs and dated numerical facts. Some values were rounded, e.g. 1.7k. The UI flags E counts with ≈. Links point back to the corresponding entry. |

[Additional discovery sources](../data/leads.tsv) are recorded per post as source, revision and path. These supply candidate links only. The automatic importer checks for an explicit model mention and a matching public author and status ID. The separate context log lists manually reviewed additions. This does not prove authorship or screen out every repost. We do not treat them as third-party endorsement. The language filter applies to the post, not the language of a game.

No third-party videos or social screenshots are hosted here. The project license covers original software and documentation. All external works and posts remain with their authors.

## Updating

The committed index works offline. Run `python3 scripts/collect.py` for a pinned rebuild with Git and Python 3.9+ and public internet access. Run with `--refresh` to resolve upstream revisions again. Check the counts and sampled links before committing. Keep metric observations in `data/observations.tsv`, with date, method and X URL. For additional short editorial labels use `data/labels.tsv` in the order status ID, case or discussion, English, Chinese. Complete the cycle with `npm run build && npm test`. Browser checks are documented in [replay.md](replay.md). To report an attribution issue, open a repository issue containing just the public post ID and correction.

### Optional public metadata pass

The following commands update only the local working tree. Review the diff before publication. The second step is only needed for additional candidate discovery. Keep batches small and stop on service errors.

```sh
python3 scripts/enrich.py --limit 100
python3 scripts/leads.py --discover
python3 scripts/enrich.py --leads .cache/leads.json --only-leads --limit 100
python3 scripts/leads.py --import-checked
python3 scripts/enrich.py --export
python3 scripts/collect.py
npm run build
npm test
```

The optional enrichment script calls the public status endpoint for known IDs. It skips observations already on disk unless an age in hours is explicitly requested via `--max-age`. The working cache contains short excerpts to aid review, is excluded from Git and can be discarded. [Exported readings](../data/metrics.tsv) contain counts, ID, timestamp and language only. No API payment or sign-in is needed. A counter snapshot never implies endorsement or a played-through demo.

For a bounded second reading, use `python3 scripts/enrich.py --near --max-age 3 --limit 100`. This selects unqualified posts whose largest measured count divided by the respective cutoff lies between 0.7 and 1.0 inclusive, with at least three hours since the last read. It keeps missing and first-time observations out of this pass. Run the export and collector afterward. The first paired sample used a one-hour minimum.

Pass `--source motionvideohq/awesome-gpt-6-3-astra-motion-design` to `scripts/leads.py --discover` to check only the motion catalog. After importing the eligible posts and rebuilding the index, run `python3 scripts/prompt-links.py --revision <full-commit-id>` to resolve prompt files. Repeat the collector and build for the site. Retain the existing link for an already pinned post.

## 中文口径

[评论区提示词](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/radar.html?lang=zh&pick=all&only=reply&sort=saves)展示作品原帖，点「看提示词回复」打开同一账号在评论区贴出的具体指令。通过 FxEmbed 分别读取公开讨论串与回复，核对账号、帖子编号、上下文和指令内容。[核对记录](../data/replies.tsv)保留两次读取的时间和中英文摘要。只说稍后分享、询问提示词或仅附提示词网站链接的回复不计入这个筛选。发帖者有时会沿用他人的提示词，也可能只给出第一轮指令。原帖和回复的热度分开记录，不保证已看完全部评论或取得所有输入素材。

[楼中楼](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/radar.html?lang=zh&pick=all&only=nested&sort=saves)只收逐层查过父帖的回复。直接回复原帖算第 1 层。[路径记录](../data/reply-traces.tsv)按从浅到深的顺序列出原帖之后的公开编号，最后一个是目标回复。时间取核对这条路径用到的最后一次读取。没有层数标记的回复暂未公开路径。

[角色建模手记](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/paths.html?lang=zh#angles)里，作者在第 6 层讲失败的修改，到第 9 层才贴出更细的指令示例。[Storm Passage 的提示词](https://github.com/0xGoldTooth/storm-passage/blob/d19e7d594603a177ae038a84e8d442b9b40ba220/prompt.md)放在游戏工程里，链接固定到和源码相同的提交。[作者提供的工程文件](../data/project-prompts.tsv)和社区整理的文本单独记录。

[作者回复](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/radar.html?lang=zh&pick=all&only=thread&sort=saves)还可以按体验链接、源码和制作说明筛选。各组按筛选范围内的作品原帖 ID 去重，一项作品可以同时出现在多组。点开条目，按 X 编号对应的发布时间查看回复，展开「查看核对时间」可查每项记录的取样时间。

- [涩谷雨夜驾驶](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/radar.html?lang=zh&pick=all&q=2131953259095204072)的作者先后给出提示词、迭代方法和体验链接。
- [Print Lab](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/checks.html?lang=zh#printer)同时有作者分享的源码、在线场景和固定版本。可以比较两种打印机的换色动画。
- [Summit Valley](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/paths.html?lang=zh#summit) 展示了**读者给出的评审提示词**。回帖者和游戏作者是不同账号，这条建议不会计入作者回复。
- [水晶宫](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/paths.html?lang=zh#crystal)的提示词另发在引用帖里，单凭这条引用帖不会进入评论区提示词筛选。

`authorReply` 按提示词、源码、体验、制作说明的顺序选出主要入口，其余内容放在 `additionalReplies`。如果回复中的体验地址直接返回了匹配的 HTML，会标注 `htmlAt`。只有重定向时留空。检查链接时未运行第三方工程，也没有验证外部交互效果。

[Motion Remix](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/paths.html?lang=zh#remix)标为「看源码回复」。[作者回复](https://x.com/redkendl/status/2132097856182132875)给出了仓库，[固定版说明](https://github.com/MaksZeD/motion-remix/blob/dea6de98b55d43e8f8a7d1185218c09515a3d387/README.md)也回链原帖。作者自述用时 29 分 56 秒，公开模板共 737 帧，按每秒 25 帧播放，片长 29.48 秒。这里核对了源码入口和说明，未运行第三方渲染工程。

[逐帧看源码](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/paths.html?lang=zh&frame=584#remix)按零起始帧号定位绘图函数。第 27 张海报只停留 40 毫秒，下一张停留一秒，柱高代表各自的持续时间。[核对步骤](replay.md#motion-remix-frame-map)说明如何在不运行作者工程的情况下核实切点。

- [两轮卡牌游戏指令](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/radar.html?lang=zh&pick=all&q=2131681016695931359)分别对应初次实现和后续修改，作者又在第三条回复中公开源码。
- [动效工作流](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/radar.html?lang=zh&pick=all&q=2131696412610248958)同时附有英文模板和作者翻译的日语版本，按一个作品计数。
- [《清明上河图》](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/paths.html?lang=zh#river)把原作、他人转述的提示词和后来者的复现放在一起。转述者注明了原作者。
- [打印头特写](https://cellinlab.github.io/bambu-print-lab/?machine=x1c&model=cube&view=exploded&part=core-head-optics)保留[原帖](https://x.com/cellinlab/status/2131972448086282438)中指定机型、模型、视图和部件的四个参数。作品库保留基础地址，两条链接均已核对 HTML，未操作仿真程序。

[公开选集与日榜线索](../data/readings.tsv)逐条保留发现页面、作者、帖子 ID 和正文读取时间。入选部分已按 FxEmbed 返回的公开内容核对作者、ID 和型号。热度数值与发现页面分开采集。页面之后可能变化。讨论与转述包括评测榜单、复测失败和个人观点。部分作品混用了多种工具，不能把结果全部归给单一模型。

[创作手记](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/paths.html?lang=zh)把同一账号的发布、作者之间有明确说明的借鉴、读者解读和整理者推荐分开。每组按发帖时间排序，保留每条帖各自的热度和来源。作者可能用团队账号发帖。提示词与成品分开发布时，收藏成品的人未必看过提示词。仅由另一 X 账号说明型号时，展开详情会显示「X 二手归属」。

[正文里的体验链接](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/radar.html?lang=zh&pick=all&only=direct&sort=at)是从 FxEmbed 公开帖文中人工挑选的子集。[核对记录](../data/direct.tsv)保留帖子 ID、链接类型、地址、正文读取时间、页面检查时间和分类。时间均为 UTC，与后续热度复查分开。核对时只读请求公开地址，未跟随重定向。收录的体验页返回 HTTP 200 和带标题、脚本标签的 HTML，且页面主题与帖子相符。未运行第三方脚本，不能据此确定交互可用、无需登录、作者身份或实际部署版本。代码链接单独核对仓库版本。

一条记录对应一个 X 帖子 ID。同一作品的不同版本、讨论和转述可能各有一条。默认纳入点赞超过 300、收藏超过 300、回复超过 100 三项中的任意一项。近 24 小时以本次快照为基准，无热度门槛。完整候选保留在「全部帖子」中。收藏数并非全部可得，空值表示未知。每项数据各自取样，详情可以看到来源和时间。指标有近似值，讨论热度也可能源于争议。

带观察笔记的条目参考过 X 原帖、搜索结果或经公开接口读取的帖子上下文，笔记提供建议验证的问题。公开索引中的其他条目只作为发现线索。作品的实际归属、开发时间、提示词完整性和授权应回到作者原帖核实。标签可由关键词推断，讨论类标记不是完整分类。这里没有搬运第三方视频、私人群聊或社交平台截图。

M 表示通过 FxEmbed 接口读取的公开统计，时间为取数时刻，可能有缓存。补录的来源仅用于发现公开帖 ID，逐条保留来源文件与版本。「高收藏低点赞」同时要求有实测点赞数、点赞不超过 300、收藏超过 300。语种筛选依据帖子自身的语言标签。

「批量匹配 X 链接」在浏览器本地提取帖子 ID，与本版索引比对，提交匹配后清空输入框。单独收录的回复会按自身 ID 匹配。其余已核对的回复可以匹配到作品原帖，多个链接指向同一条目时只保留一项。清单保存在当前浏览器，禁用存储时请先导出再关页。「导出清单」生成全部所选条目的 Markdown 文件，「导出链接」只导出当前筛选的全部结果。分享页面网址不会携带个人清单。

[复现实验簿](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/checks.html?lang=zh#token)里的「观察目标」是待验证的预期。每张卡的初始结果都留空。可以只试在线作品，也可以在本地运行指定版本，分别记录结果。遇到差异时先核对设备和设置，作者线上部署的实际版本也可能与这里固定的版本不同。

浏览器按卡片标识、体验链接和 Git 提交保存结果、记录时间和备注。三者中任一项更新后，页面会启用新记录。「导出记录」会把本版所有已记录的卡片连同原帖、体验链接和源码地址存成 Markdown。更换设备、清除网站数据或在禁用存储的情况下关闭页面前，请先导出。实验簿不会上传个人记录，复制的卡片链接只包含公开题目编号和语言。

[作品版本索引](repositories.md)按仓库路径合并帖子，同时保留子目录。固定版指向核对时的提交，未执行第三方代码，也无法证明作者发帖时使用的就是这一版本。「体验与固定版本」要求仓库说明中列出了对应的 GitHub Pages 地址，且该地址返回了包含脚本、画布或内嵌页面的 HTML。这个检查不涵盖实际交互、资源加载或部署版本。若帖子指向另外的试玩地址，会保留原地址，避免把预告片的检查结果标给游戏。检查时刻与热度的取样时刻分开记录。

「复查后达标」只比较同一条帖子在 FxEmbed 的两次完整计数。最早一次三项都未超过门槛，最新一次至少一项超过门槛，并且该项采用这次的实测值。展开行可见每项增减和两个取数时间。本次优先复查接近门槛的帖子，不能用这个样本估计全站增长率。缓存会影响数值，取数时刻也不能当成越线时刻。

「含提示词文件」有两种来源。作者提示词文件和工程源码在同一次提交里。社区整理的提示词文件链接到 MotionVideo 的固定版本。按原帖 ID、作者账号、模型名称、非空提示词字段和对应文件作了匹配。尚未逐一验证文字是否完整、是否来自原作者。只有「提示词线索」标签的条目则来自 Flowith 的提示词字段。使用前请核实原帖和授权。

对只提供 GitHub Pages 地址的帖子，我们按域名和项目路径查找公开仓库，核对是否启用了 Pages，并用主页链接、README 或 HTML 标题交叉核实。详情标明匹配依据，不能仅凭地址认定发帖人就是仓库维护者。

[需要上下文的帖子](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/radar.html?lang=zh&pick=all&only=context)可能只写了模型简称，或者把型号写在引用帖、系列首帖或长文后半段。展开后可检查归属依据。仅二手报道注明型号时会单独标出，不能当作作者自述。计数来源和型号依据各自记录。

[十一道动效练习](practice.zh-CN.md)是本项目编写的独立命题。下方的社区作品按 MotionVideo 的主题标签匹配，并未使用这些练习题面。


### Multiple links in a single reply

A [second link](../data/reply-links.tsv) keeps the original reply ID and its own HTML check time. The studio and the repository in [the Mira reply](https://x.com/daradoescode/status/2132328229247828010) count as one reply. The [City Evolution template](https://www.jaymehoffman.com/prompts/city-evolution/) is the creator’s adaptation for other cities and time periods. Its [linked reply](https://x.com/jaymehoffman/status/2132308359076294897) describes how the Austin film was made.
