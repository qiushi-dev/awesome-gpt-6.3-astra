# The X Index · 作品索引

[Browse](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/radar.html) · [JSON](../data/posts.json) · [Pinned sources](../data/sources.json) · [Observations](../data/observations.tsv)

This is a **discovery sample** of public posts attributed to GPT-6.3 Astra. The unit is one X status ID. It can be a work, a follow-up, a comparison or a discussion. It does not count distinct projects or claim complete X coverage.

## Inclusion and interpretation

- The default view takes the union of **likes > 300**, **bookmarks > 300**, or **replies > 100**. Filters overlap. A missing count is unknown. It cannot qualify a post or disqualify another measured field.
- **Last 24h** is relative to the collection timestamp in UTC, with no minimum engagement. Other lower-volume leads remain available under **All posts**. X IDs are kept as strings. Posting times are derived from the timestamp portion of the ID. The post date shown in results is UTC.
- The public source pool starts at the [release post](https://x.com/OpenAI/status/2131466959531442389). The collector excludes entries flagged as pre-release, pending review, unavailable or unverified, and excludes first-party launch accounts. A creator's model attribution, elapsed time and cost are self-reports.
- Filters identify links and prompt signals, not independent verification of code, licenses, the full prompt or the status of third-party sites. High discussion counts can also reflect skepticism. A bookmark is a signal of interest, not proof of reuse. An official-looking title is not evidence of endorsement.
- A **note** is a question or suggested check by this project. The four studies linked from notes are independent projects, not copies of the linked work. Only a subset has been inspected on X. Further down the long tail, a creator handle, topic and inferred keyword tags may be the only identifying details. The separate commentary filter is hand-tagged, not exhaustive.
- Metrics are selected separately. For counts observed on the same Shanghai calendar date, we prefer the time-stamped public counter read (M), then the original X page, X search, Flowith, the live-works index and EvalCases. M is an intermediary and may cache X data. Its time is when we retrieved it. Numbers can move in either direction. A click on **+** shows field provenance. For the complete sample per source see the JSON.

## My list

`＋ List` adds a result to a browser-local selection. **Match X links** handles multiple x.com and twitter.com status URLs, including tracking suffixes and duplicate links. It compares the extracted public IDs with this snapshot without sending the input anywhere. It does not publish submissions. Pasting clears the input after matching. Unknown links stay outside the list.

**List as Markdown** exports the full list with a per-metric source and date. **Export links** exports the current filtered results only. Site storage is local to this browser and origin. In browsers with storage disabled, use the export before closing the page. Clearing site data or switching devices can remove access to the list. A shared list-view URL opens the recipient's local selection. The sender's saved IDs are absent from the link.

[Editorial exclusions](../data/review.tsv) record links to tool repositories, launch pages and other destinations that could be mistaken for the project itself. A `post` decision suppresses the whole entry. A `demo` or `code` decision keeps the post but hides the ambiguous link.

## Public inputs

| Code | Source | What was used |
|---|---|---|
| M | [FxEmbed public status API](https://docs.fxembed.com/api/introduction) · [API schema](https://github.com/FxEmbed/FxEmbed/blob/main/docs/specs/fxtwitter-openapi.json) | Timestamped public counters and reported post language. Retrieval time in UTC. The request sends a public numeric post ID, no X credentials. |
| X / S | A public [X post or search result](../data/observations.tsv) | Human-readable counts and public creator links sampled from X. Date only, Shanghai time. |
| F | [Flowith](https://github.com/flowith-ai/awesome-gpt-6.3-astra) · [CC0](https://github.com/flowith-ai/awesome-gpt-6.3-astra/blob/main/LICENSE) | Post URLs, per-post engagement snapshots, topic hints, code/demo links, presence of a prompt field. No bookmark count in this input. |
| W | [fengyiqicoder](https://github.com/fengyiqicoder/awesome-gpt-6.3-astra) · [CC0](https://github.com/fengyiqicoder/awesome-gpt-6.3-astra/blob/main/LICENSE) | Works metadata, short labels, public links and likes. The revision timestamp is a proxy, not an exact observation time. |
| E | [EvalCases](https://github.com/evalcases/awesome-gpt-6-3-astra-cases) | Public status IDs and dated numerical facts. Some values were rounded, e.g. 1.7k. The UI flags E counts with ≈. Links point back to the corresponding entry. |

[Additional discovery sources](../data/leads.tsv) are recorded per post as source, revision and path. These supply candidate links only. The importer checks for an explicit model mention and a matching public author and status ID. This does not prove authorship or screen out every repost. We do not treat them as third-party endorsement. The language filter applies to the post, not the language of a game.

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

## 中文口径

一条记录对应一个 X 帖子 ID。同一作品的不同版本、讨论和转述可能各有一条。默认纳入点赞超过 300、收藏超过 300、回复超过 100 三项中的任意一项。近 24 小时以本次快照为基准，无热度门槛。完整候选保留在「全部帖子」中。收藏数并非全部可得，空值表示未知。每项数据各自取样，详情可以看到来源和时间。指标有近似值，讨论热度也可能源于争议。

带观察笔记的条目在 X 原帖或搜索结果中核对过，笔记提供建议验证的问题。公开索引中的其他条目只作为发现线索。作品的实际归属、开发时间、提示词完整性和授权应回到作者原帖核实。标签可由关键词推断，讨论类标记不是完整分类。这里没有搬运第三方视频、私人群聊或社交平台截图。

M 表示通过 FxEmbed 接口读取的公开统计，时间为取数时刻，可能有缓存。补录的来源仅用于发现公开帖 ID，逐条保留来源文件与版本。「高收藏低点赞」同时要求有实测点赞数、点赞不超过 300、收藏超过 300。语种筛选依据帖子自身的语言标签。

「批量匹配 X 链接」在浏览器本地提取帖子 ID，与本版索引比对，提交匹配后清空输入框。只有已收录的 ID 能加入清单。清单保存在当前浏览器，禁用存储时请先导出再关页。「导出清单」生成全部所选条目的 Markdown 文件，「导出链接」只导出当前筛选的全部结果。分享页面网址不会携带个人清单。
