[![Astra Studies 青绿行舟](assets/cover.jpg)](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/?lang=zh)

# Awesome GPT-6.3 Astra · 可复现的互动实验

[**直接试玩 ↗**](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/?lang=zh)　 [**创作手记 ↗**](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/paths.html?lang=zh)　 [**互动盲测 ↗**](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/compare.html?lang=zh)　 [**X 作品索引 ↗**](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/radar.html?lang=zh)　 [English](README.md)　 [日本語](README.ja.md)　 [中英双语提示词](src/studies.json)　 [回放与测试](notes/replay.md)

**一条鱼能在你按下暂停的瞬间消失吗？** 打开[潜流](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/play/drift.html?lang=zh)，看几秒钟，暂停，再点「显形」核对。这个实验不会在暂停时偷换图片。

七个实验都用 Codex 原创开发。点图直接玩，或到作品页下载单个 HTML 文件离线打开。无需登录、安装依赖或提供密钥。可以把喜欢的一帧或整段回放分享给朋友。

| [![青绿行舟](assets/scroll-0.jpg)](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/play/scroll.html?lang=zh) | [![相位花园](assets/phase-0.jpg)](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/play/phase.html?lang=zh) | [![潜流，已开启显形](assets/drift-0.jpg)](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/play/drift.html?lang=zh) |
|:---|:---|:---|
| **01 · 青绿行舟** | **02 · 相位花园** | **03 · 潜流** |
| 拖开千峰，寻找江上的朱帆。切换月色，看看水中的倒影。 | 打开声音，听十八枚摆锤从同步到错开，一分钟后再相遇。 | 只靠运动辨认蝠鲼、鲸和水母。预览图已开启显形。 |
| [体验](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/play/scroll.html?lang=zh) · [源码](src/scroll.js) · [单文件](play/scroll.html) | [体验](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/play/phase.html?lang=zh) · [源码](src/phase.js) · [单文件](play/phase.html) | [体验](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/play/drift.html?lang=zh) · [源码](src/drift.js) · [单文件](play/drift.html) |

| [![听见弹跳的波形与反弹高度](assets/echo-0.jpg)](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/play/echo.html?lang=zh) | [![一池碎光，水下的罗盘马赛克与焦散光纹](assets/pool-0.jpg)](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/play/pool.html?lang=zh) | [![星砂漏，黄铜沙漏里的 960 粒星砂](assets/sand-0.jpg)](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/play/sand.html?lang=zh) |
|:---|:---|:---|
| **04 · 听见弹跳** | **05 · 一池碎光** | **06 · 星砂漏** |

## 04 · 听见弹跳

[**听一串球落地的声音 ↗**](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/play/echo.html?lang=zh) · [估算源码](src/echo.js) · [单文件](play/echo.html)

先猜球弹了多高，再点「显示真值」核对。试着调高阈值，看看哪一次落地最先被漏掉。还可以导出 WAV，重新作为本地录音导入，对比两次测出的高度。个人录音只在本机处理。

## 05 · 一池碎光

[**轻点池面，投一滴水 ↗**](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/play/pool.html?lang=zh) · [折射算法](src/pool.js) · [马赛克绘制](src/pool-art.js) · [单文件](play/pool.html)

池底最亮的地方，光从哪里来？暂停，隐藏马赛克，把水深拉到零，再慢慢增加。观察光纹逐渐聚集，池底平均密度始终是 1 倍。也可以直接对照同一时刻的[水深为零](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/play/pool.html?lang=zh&t=1.5&d=0)与[水深 1.7 米](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/play/pool.html?lang=zh&t=1.5&d=170)。

## 06 · 星砂漏

[**翻转沙漏 ↗**](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/play/sand.html?lang=zh) · [颗粒模拟](src/sand.js) · [沙漏绘制](src/sand-art.js) · [单文件](play/sand.html)

瓶颈里还有星砂时，翻转两次，会少一粒吗？打开[预设回放](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/play/sand.html?lang=zh&t=168&f=185,334)，点选一粒，按「播放」，再切到四分之一速。观察它穿过瓶颈时，上腔、瓶颈和下腔加起来是否仍有 960 粒。也可以拖回第一次翻转之前，自己决定何时翻转。

## 07 · 一线之差

[<img src="assets/line-0.jpg" width="480" alt="一颗网球落在红土场的边线附近">](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/play/line.html?lang=zh)

[**这球压线了吗？↗**](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/play/line.html?lang=zh) · [轨迹与采样](src/line.js) · [场景绘制](src/line-art.js) · [单文件](play/line.html)

先用每秒 24 帧看第一球，自己判一次。再换到 [240 帧](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/play/line.html?lang=zh&fps=240)，看看会不会改判。揭晓后移动球印，试试从 +11 毫米到 +12 毫米，结果在哪里改变？十组弹跳都可以逐帧回放。

## 哪边少了一条规则？

[做三组盲测](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/compare.html?lang=zh)。同一颗种子，同一条时间轴。只在一侧拿掉分层视差、频率差或动速差。先选一边，再看解释。左右顺序在本地随机分配，不上传成绩。

## 想自己试一题？

[十一道原创动效练习](notes/practice.zh-CN.md)都可以复制题面和验证方法。试试[翻转粒子沙漏](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/radar.html?lang=zh&pick=all&only=prompt&sort=saves&topic=motion-particles)，或者[给三只玻璃钟配光](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/radar.html?lang=zh&pick=all&only=prompt&sort=saves&topic=motion-music)。每道题下面都能找到同类 X 作品和社区整理的提示词。

## 从一个热门帖子找到值得复现的实验

[**翻开复现实验簿**](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/checks.html?lang=zh)，12 个作品各有一道动手题。[只改光照，云的形状会变吗？](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/checks.html?lang=zh#clouds)[走远再回来，第一个雪球还在原处吗？](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/checks.html?lang=zh#snow) 打开体验页就能试。如果也在本地跑了指定版本，可以把两次结果并排记录，导出 Markdown 笔记。

[**19 组创作手记**](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/paths.html?lang=zh)把 41 条帖子按时间串起来。可以从[吉他教学成片追到作者回复里的提示词](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/paths.html?lang=zh#guitar)，[对照未来都市的三次剪辑](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/paths.html?lang=zh#city)，或[试玩两位作者做的骑行游戏](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/paths.html?lang=zh#wind)。点标题看 X 原帖，点数字核对采样时间与来源。

[直接看帖文里附的体验链接](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/radar.html?lang=zh&pick=all&only=direct&sort=at)，按发布时间从新到旧排列。每条都记录了取到 HTML 的时间。个别站点可能需要登录，交互尚未逐项实测。

[**六条体验路线与各榜前十**](notes/picks.zh-CN.md) · [三项都达标](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/radar.html?pick=all&only=triple&sort=saves&lang=zh) · [高收藏](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/radar.html?pick=saves&sort=saves&lang=zh) · [低赞高收藏](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/radar.html?pick=all&only=overlooked&sort=saves&lang=zh) · [高回复](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/radar.html?pick=replies&sort=replies&lang=zh) · [近 24 小时](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/radar.html?pick=new&sort=at&lang=zh) · [附源码链接](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/radar.html?pick=all&only=code&lang=zh) · [观察笔记](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/radar.html?pick=all&only=notes&lang=zh)

一条帖子只要点赞 > 300、收藏 > 300、回复 > 100 中的任意一项达标，就进入热门池。新帖另列，热度不设门槛。点开每行的加号可查看数据来自原帖还是公开索引，以及具体的采集日期。[收录范围与局限](notes/index.md) · [原始计数](data/posts.json)

[按收藏数找社区整理的提示词文件](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/radar.html?pick=all&only=prompt&sort=saves&lang=zh)，或[查看复查后才达标的帖子](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/radar.html?pick=all&only=crossed&sort=at&lang=zh)。点开加号可对照两次计数和取数时间。优先复查接近门槛的帖子，不能据此推算全站热度变化。

**想整理自己的复现清单？** 点「＋ 加入清单」，也可以在「批量匹配 X 链接」中一次粘贴多条公开链接。浏览器只在本地保存匹配到的帖子 ID。点「导出清单」即可拿到带原帖、体验入口、热度、采集时间和笔记的 Markdown 文件。

**[按仓库查看固定版本](notes/repositories.md)**，或[直接找既有仓库、又能取到演示页面的帖子](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/radar.html?pick=all&only=documented&lang=zh)。想追踪东京车站水面上的倒影、对比桃花源的画风与旁白，版本索引里有七个可以直接动手的问题。导出清单时也会保留固定版链接。

例如 [Cloud Lab](https://x.com/OdinLovis/status/2131825651758125216) 提供了[体验页](https://cloud-lab-lovis.vercel.app/)和[代码](https://github.com/lovisdotio/cloud-lab)。试着移动太阳、切开云层，再读源码检查光照发生变化的原因。

## 动手验证

- 比较摆锤的[初始状态](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/play/phase.html?lang=zh&t=0)、[第 30 秒](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/play/phase.html?lang=zh&t=30)和[第 60 秒](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/play/phase.html?lang=zh&t=60)。为什么半分钟时只有一半的摆锤回到起点？
- 在[动速差为零](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/play/drift.html?lang=zh&v=0&t=3)的情况下关闭显形，切换三个物种。此时画面的像素应该完全一致。
- 在[作品页](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/?lang=zh)复制复现提示词，试着做一个自己的版本。提示词是整理后的设计说明，无法保证重新生成一模一样的图。想要精确回放，请使用源码和相同尺寸的浏览器。

开发时使用 Node.js 20 或以上版本，修改 `src/` 后依次执行 `npm run build` 和 `npm test`。[浏览器测试说明](notes/replay.md)包含运行方法与限制。

独立社区项目，与 OpenAI 无隶属关系。这里没有把多轮调试说成一次生成，也没有推算未实际测量的 API 费用。[原创代码使用 MIT 许可](LICENSE)。
