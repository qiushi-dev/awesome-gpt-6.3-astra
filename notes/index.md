# The X Index · 作品索引

[Browse](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/radar.html) · [JSON](../data/posts.json) · [Pinned sources](../data/sources.json) · [Observations](../data/observations.tsv)

This is a **discovery sample** of public posts attributed to GPT-6.3 Astra. The unit is one X status ID. It can be a work, a follow-up, a comparison or a discussion. It does not count distinct projects or claim complete X coverage.

## Inclusion and interpretation

- The default view takes the union of **likes > 300**, **bookmarks > 300**, or **replies > 100**. Filters overlap. A missing count is unknown. It cannot qualify a post or disqualify another measured field.
- **Last 24h** is relative to the collection timestamp in UTC, with no minimum engagement. Other lower-volume leads remain available under **All posts**. X IDs are kept as strings. Posting times are derived from the timestamp portion of the ID. The post date shown in results is UTC.
- The public source pool starts at the [release post](https://x.com/OpenAI/status/2131466959531442389). The collector excludes entries flagged as pre-release, pending review, unavailable or unverified, and excludes first-party launch accounts. A creator's model attribution, elapsed time and cost are self-reports.
- Filters identify links and prompt signals, not independent verification of code, licenses, the full prompt or the status of third-party sites. High discussion counts can also reflect skepticism. A bookmark is a signal of interest, not proof of reuse. An official-looking title is not evidence of endorsement.
- A **note** is a question or suggested check by this project. The three studies linked from notes are independent projects, not copies of the linked work. Only a subset has been inspected on X. Further down the long tail, a creator handle, topic and inferred keyword tags may be the only identifying details. The separate commentary filter is hand-tagged, not exhaustive.
- Metrics are selected separately. For counts observed on the same Shanghai calendar date, preference is given to the original X post, then X search, Flowith, the live-works index and EvalCases. Numbers can move in either direction. A click on **+** shows field provenance. For the complete sample per source see the JSON.

## Public inputs

| Code | Source | What was used |
|---|---|---|
| X / S | A public [X post or search result](../data/observations.tsv) | Human-readable counts and public creator links sampled from X. Date only, Shanghai time. |
| F | [Flowith](https://github.com/flowith-ai/awesome-gpt-6.3-astra) · [CC0](https://github.com/flowith-ai/awesome-gpt-6.3-astra/blob/main/LICENSE) | Post URLs, per-post engagement snapshots, topic hints, code/demo links, presence of a prompt field. No bookmark count in this input. |
| W | [fengyiqicoder](https://github.com/fengyiqicoder/awesome-gpt-6.3-astra) · [CC0](https://github.com/fengyiqicoder/awesome-gpt-6.3-astra/blob/main/LICENSE) | Works metadata, short labels, public links and likes. The revision timestamp is a proxy, not an exact observation time. |
| E | [EvalCases](https://github.com/evalcases/awesome-gpt-6-3-astra-cases) | Public status IDs and dated numerical facts. Some values were rounded, e.g. 1.7k. The UI flags E counts with ≈. Links point back to the corresponding entry. |

No third-party videos or social screenshots are hosted here. The project license covers original software and documentation. All external works and posts remain with their authors.

## Updating

The committed index works offline. Run `python3 scripts/collect.py` for a pinned rebuild with Git and Python 3.9+ and public internet access. Run with `--refresh` to resolve upstream revisions again. Check the counts and sampled links before committing. Keep metric observations in `data/observations.tsv`, with date, method and X URL. For additional short editorial labels use `data/labels.tsv` in the order status ID, case or discussion, English, Chinese. Complete the cycle with `npm run build && npm test`. Browser checks are documented in [replay.md](replay.md). To report an attribution issue, open a repository issue containing just the public post ID and correction.

## 中文口径

一条记录对应一个 X 帖子 ID。同一作品的不同版本、讨论和转述可能各有一条。默认纳入点赞超过 300、收藏超过 300、回复超过 100 三项中的任意一项。近 24 小时以本次快照为基准，无热度门槛。完整候选保留在「全部帖子」中。收藏数据覆盖有限，空值表示未知。每项数据各自取样，详情可以看到来源和时间。指标有近似值，讨论热度也可能源于争议。

带观察笔记的条目在 X 原帖或搜索结果中核对过，笔记提供建议验证的问题。公开索引中的其他条目只作为发现线索。作品的实际归属、开发时间、提示词完整性和授权应回到作者原帖核实。标签可由关键词推断，讨论类标记不是完整分类。这里没有搬运第三方视频、私人群聊或社交平台截图。
