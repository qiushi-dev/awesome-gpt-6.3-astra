# Repository snapshots · 作品版本索引

[Browse posts ↗](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/radar.html?pick=all&only=pinned&lang=en) · [按帖子浏览 ↗](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/radar.html?pick=all&only=pinned&lang=zh) · [Method / 方法](index.md)

86 distinct repository paths across 90 posts. Links below pin the revision observed during collection. The linked version may differ from the post or the public demo. The questions are suggestions for your own tests.

这里按仓库路径合并重复链接。固定版本对应核对时刻，可能与作者发帖时或线上演示的版本有差异。下面是根据项目说明设计的验证问题，实际效果有待读者和维护者检查。

## Separate shape from illumination · 分开观察云的形状与光照

[Demo / 体验](https://cloud-lab-lovis.vercel.app) · [X](https://x.com/OdinLovis/status/2131825651758125216) · [README](https://github.com/lovisdotio/cloud-lab/blob/f248776f42401642afb877dee238faee870b957b/README.md) · [Revision f248776f](https://github.com/lovisdotio/cloud-lab/tree/f248776f42401642afb877dee238faee870b957b)

Hold the seed, camera and time fixed while changing the light. Compare the illuminated silhouette with a slice through the density field. Did the cloud shape change? **Look for** The density slice keeps its shape as the illuminated edges change.

固定种子、视角和时刻，只改光照。对照亮边和密度切片，判断是云形发生变化，还是阴影改变了视觉印象。 **观察目标** 亮边发生变化，密度切片的形状保持不变。

[Record a result ↗](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/checks.html?lang=en#clouds) · [记录结果 ↗](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/checks.html?lang=zh#clouds)

## Follow a token into a layer · 跟着词元走进解码层

[Demo / 体验](https://sashasaw.github.io/qwen-atlas/) · [X](https://x.com/SashaSawX/status/2131923400427753764) · [README](https://github.com/SashaSaw/qwen-atlas/blob/098cb61d423f445f92eb80ba372864996890b622/README.md) · [Revision 098cb61d](https://github.com/SashaSaw/qwen-atlas/tree/098cb61d423f445f92eb80ba372864996890b622)

Choose one recorded token. Point to a decoder layer or hold it on a touch screen. Zoom into that layer, then zoom back out. Watch the layer number and the highlighted path. **Look for** The expanded layer matches the number you chose. The same token is selected on return.

选一个录制好的词元，指向解码层，触屏上可以长按。放大进入该层，再缩小退出，留意层号和高亮路径。 **观察目标** 展开的层号与所选层一致，退出后仍选中同一个词元。

[Record a result ↗](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/checks.html?lang=en#token) · [记录结果 ↗](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/checks.html?lang=zh#token)

## A story without the parallax · 没有视差，还能跟上故事吗？

[Demo / 体验](https://nayuengin.github.io/nano-banana-parallax-demo-astra/) · [X](https://x.com/nayuengin/status/2131488846974210187) · [README](https://github.com/nayuengin/nano-banana-parallax-demo-astra/blob/d026000c4e82f0978bdc796de5eb04a451eb1b35/README.md) · [Revision d026000c](https://github.com/nayuengin/nano-banana-parallax-demo-astra/tree/d026000c4e82f0978bdc796de5eb04a451eb1b35)

Follow the glowing moth once with motion on, then open the story again with reduced motion enabled. Do you still know where to tap to advance? **Look for** A visible cue still identifies where to continue with motion reduced.

跟随发光的飞蛾走一遍故事，再打开系统的减少动态效果选项，重新进入。镜头移动减少后，能看出下一步该点哪里吗？ **观察目标** 减少动态效果后，仍能凭画面提示找到继续前进的位置。

[Record a result ↗](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/checks.html?lang=en#moth) · [记录结果 ↗](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/checks.html?lang=zh#moth)

## A reflection that gives away the camera · 水面会泄露镜头的位置吗？

[Demo / 体验](https://norio.github.io/tokyo-platform/) · [X](https://x.com/norio/status/2131837319884013804) · [README](https://github.com/norio/tokyo-platform/blob/7108fac20b84eff79ce883fa3d9161f4b738f5e5/README.md) · [Revision 7108fac2](https://github.com/norio/tokyo-platform/tree/7108fac20b84eff79ce883fa3d9161f4b738f5e5)

Switch to 2126 with T. Use F to compare reflections as a bright object slips out of frame. Does the water lose the reflection in only one mode? **Look for** The two modes differ when the bright object leaves the frame.

按 T 进入 2126 年，用 F 切换反射方式。移动视角让一处亮物滑出屏幕，观察哪种模式下倒影先消失。 **观察目标** 亮物移出画面后，两种模式下的倒影出现差异。

[Record a result ↗](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/checks.html?lang=en#reflections) · [记录结果 ↗](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/checks.html?lang=zh#reflections)

## Where did the snowball go? · 雪球留在原处了吗？

[Demo / 体验](https://k2s1.github.io/paper-snow/) · [X](https://x.com/k2sbhai/status/2131773419624796487) · [README](https://github.com/k2s1/paper-snow/blob/d7037cbb4679104efe3ab4c144c7663591fcf85d/README.md) · [Revision d7037cbb](https://github.com/k2s1/paper-snow/tree/d7037cbb4679104efe3ab4c144c7663591fcf85d)

Roll one snowball into the ring. Walk away, turn around, then bring a second ball back. Use the red button or the space bar to interact. **Look for** The first ball is still in the ring and the second stacks on it.

把第一个雪球滚进圆圈。走远、转身，再把第二个雪球带回去。可以按红色按钮或空格操作。 **观察目标** 第一个雪球还在圈里，第二个可以叠到它上面。

[Record a result ↗](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/checks.html?lang=en#snow) · [记录结果 ↗](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/checks.html?lang=zh#snow)

## A second camera on the same wave · 同一片海，两种镜头

[Demo / 体验](https://starknightt.github.io/storm-run) · [X](https://x.com/prasenx/status/2131815679796052441) · [README](https://github.com/StarKnightt/storm-run/blob/162601ab8455cb142fb33d2ae0601d6d311b0e8f/README.md) · [Revision 162601ab](https://github.com/StarKnightt/storm-run/tree/162601ab8455cb142fb33d2ae0601d6d311b0e8f)

Keep the steering still. Switch between the wheel and the chase camera with C. Track the lighthouse and the horizon through several waves. Which movements belong to the camera? **Look for** The wave continues through the cut. Only the viewing angle changes abruptly.

保持航向不变，用 C 切换驾驶位和跟随镜头。连续观察几个浪头里灯塔与地平线的相对位置，分辨哪些运动来自镜头。 **观察目标** 波浪的运动在切镜前后连续，只有观察角度发生突变。

[Record a result ↗](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/checks.html?lang=en#waves) · [记录结果 ↗](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/checks.html?lang=zh#waves)

## One sentence across two visual styles · 换画风时，旁白能接上吗？

[Demo / 体验](https://jimliu.github.io/taohuayuan/) · [X](https://x.com/dotey/status/2131909617349480880) · [README](https://github.com/JimLiu/taohuayuan/blob/0b37c5fa3cb97775948970a3a89b3dd708b39c0b/README.md) · [Revision 0b37c5fa](https://github.com/JimLiu/taohuayuan/tree/0b37c5fa3cb97775948970a3a89b3dd708b39c0b)

Start the narration. Mid-sentence, switch between two visual styles. Listen for a repeated or missing phrase and check the caption against the audio. **Look for** The voice continues without repeating words and the caption stays in step.

开启朗读，在一句话的中间切换两种画风。听有没有漏字或重复，再比较字幕和声音是否仍然同步。 **观察目标** 朗读没有跳字或重复，字幕仍和声音同步。

[Record a result ↗](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/checks.html?lang=en#narration) · [记录结果 ↗](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/checks.html?lang=zh#narration)

## Freeze a race mid-corner · 在弯道中暂停比赛

[Demo / 体验](https://wy51ai.github.io/w-grid-rush/) · [X](https://x.com/akokoi1/status/2132000989678825722) · [README](https://github.com/wy51ai/w-grid-rush/blob/7e74acd6e46a0cfd5fb245a4f9c2446f08e63d34/README.md) · [Revision 7e74acd6](https://github.com/wy51ai/w-grid-rush/tree/7e74acd6e46a0cfd5fb245a4f9c2446f08e63d34)

In automatic playback, pause during a turn with Space, change camera with C and resume. Use a track marking to follow the car across the cut. **Look for** The car does not advance during the pause. It resumes at the same track marking.

在自动播放模式下，车进入弯道时按空格暂停，按 C 切镜，再继续。选一个赛道标记，对照切镜前后的车身位置。 **观察目标** 暂停时车辆没有前进，继续后仍从同一个赛道标记起步。

[Record a result ↗](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/checks.html?lang=en#race) · [记录结果 ↗](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/checks.html?lang=zh#race)

## Take over a garden tour · 中途接手一次自动游园

[Demo / 体验](https://skynet2000.github.io/shuiyue-garden/) · [X](https://x.com/skynet_tiantian/status/2131724497103556907) · [README](https://github.com/skynet2000/shuiyue-garden/blob/c9312bc791205d0fca666723c9e81f63c268601d/README.md) · [Revision c9312bc7](https://github.com/skynet2000/shuiyue-garden/tree/c9312bc791205d0fca666723c9e81f63c268601d)

Start the automatic tour and drag the scene halfway through a camera move. Check for a jump in viewpoint and whether the tour gives control back immediately. **Look for** The view follows the drag without snapping back to the tour route.

开启自动游园，在镜头移动到一半时拖动画面。检查视角是否跳变，以及能否立刻接管镜头。 **观察目标** 视角跟随拖动，没有突然跳回原来的游览路线。

[Record a result ↗](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/checks.html?lang=en#garden) · [记录结果 ↗](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/checks.html?lang=zh#garden)

## One request, two views · 两个视图，同一张工单

[Demo / 体验](https://nikolays.github.io/PGSimCity-NightShift/) · [X](https://x.com/samokhvalov/status/2132127555016880192) · [README](https://github.com/NikolayS/PGSimCity-NightShift/blob/79bf2bf8b3776ee1aa4f16c7609c7ec60957886b/README.md) · [Revision 79bf2bf8](https://github.com/NikolayS/PGSimCity-NightShift/tree/79bf2bf8b3776ee1aa4f16c7609c7ec60957886b)

Open PG19 Study, choose a request and note its number. Press H to enter the Patch Graveyard and return to the mission. Compare the active request and its progress. **Look for** The same request is active and completed steps remain marked.

在 PG19 Study 里选一张工单，记下编号。按 H 进入 Patch Graveyard，再回到任务。比较当前工单和处理进度。 **观察目标** 回来时仍是同一张工单，已完成的步骤没有丢失。

[Record a result ↗](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/checks.html?lang=en#city) · [记录结果 ↗](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/checks.html?lang=zh#city)

## Restart the mountain run · 重新发车，计分归零了吗？

[Demo / 体验](https://kumi0708.github.io/nightshift-touge/) · [X](https://x.com/kumi0708/status/2131751455002689769) · [README](https://github.com/kumi0708/nightshift-touge/blob/7bf996d62b4039da57dded7ae895d7c8f0fa291b/README.md) · [Revision 7bf996d6](https://github.com/kumi0708/nightshift-touge/tree/7bf996d62b4039da57dded7ae895d7c8f0fa291b)

Start a run and drift around the first bend. Use R or the retry button. Compare the current score and the car’s position before starting again. **Look for** The car returns to the start and the score for this run resets.

出发后在第一个弯道漂移。按 R 或点重试按钮，重新出发前观察本局分数和车身位置。 **观察目标** 车辆回到起点，本局得分清零。

[Record a result ↗](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/checks.html?lang=en#drift) · [记录结果 ↗](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/checks.html?lang=zh#drift)

## One track across four events · 四项赛事共用一条赛道

[Demo / 体验](https://deaglepc.github.io/ares-mars-ride/) · [X](https://x.com/DeaglePc/status/2131727399922381299) · [README](https://github.com/DeaglePC/ares-mars-ride/blob/d82e6404f8ff5760b1517ff7373cbbdfee312992/README.md) · [Revision d82e6404](https://github.com/DeaglePC/ares-mars-ride/tree/d82e6404f8ff5760b1517ff7373cbbdfee312992)

Compare two rides through the first timing gate. Look for a recognizable landmark and check whether the split time is recorded at the same location. **Look for** Both rides register the split at the same landmark.

选择两种赛事，分别骑过第一个计时门。找一处显眼的地标，核对计时触发位置是否一致。 **观察目标** 两次都在同一地标处触发计时。

[Record a result ↗](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/checks.html?lang=en#mars) · [记录结果 ↗](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/checks.html?lang=zh#mars)

## Which component changes position? · 换色时，移动的是哪一部分？

[Demo / 体验](https://cellinlab.github.io/bambu-print-lab/) · [X](https://x.com/cellinlab/status/2132010182511358204) · [README](https://github.com/cellinlab/bambu-print-lab/blob/f0c41cbd0bad2da8ac34e6df102da710468c374e/README.md) · [Revision f0c41cbd](https://github.com/cellinlab/bambu-print-lab/tree/f0c41cbd0bad2da8ac34e6df102da710468c374e)

Use a WebGL 2 browser. Open H3C and pause with Space. Jump to a color change with N and toggle the exploded view with E. Repeat this for H2C. Compare the part that moves away from the print. **Look for** The H3C scene shows the complete print head moving aside. In the H2C example, the right hotend changes separately.

用支持 WebGL 2 的浏览器打开 H3C，按空格暂停，按 N 跳到换色时刻，按 E 查看拆解视图。在 H2C 上重复，比较哪个部件离开了打印位置。 **观察目标** H3C 场景中，整个打印头移到一旁。H2C 示例中，右侧热端单独切换。

[Record a result ↗](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/checks.html?lang=en#printer) · [记录结果 ↗](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/checks.html?lang=zh#printer)

## Does release timing affect the launch? · 松手时刻能改变飞行方向吗？

[Demo / 体验](https://25d.earthtojake.com) · [X](https://x.com/earthtojake/status/2131870709098107222) · [README](https://github.com/earthtojake/2.5d/blob/fc6a14d7c033ed7dd31b065f38af771da7d01d13/README.md) · [Revision fc6a14d7](https://github.com/earthtojake/2.5d/tree/fc6a14d7c033ed7dd31b065f38af771da7d01d13)

The original link redirects to Swing City. Start from the same rooftop twice. Hold W and E on a keyboard, or use Swing on a touch screen. Let go early on the upward arc, then later on the next attempt. Leave the other controls alone in flight. **Look for** An early release favors forward motion. A later release sends the player higher relative to the skyline.

原帖链接会跳转到 Swing City。从同一处楼顶出发两次。键盘按住 W 和 E，触屏按住 Swing。第一次在上升初段松开，第二次稍晚松开，离地后保持其他操作不变。 **观察目标** 早松手时向前运动更明显，晚松手时相对天际线能升得更高。

[Record a result ↗](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/checks.html?lang=en#swing) · [记录结果 ↗](https://qiushi-dev.github.io/awesome-gpt-6.3-astra/checks.html?lang=zh#swing)

## By repository path · 按仓库路径查看

Ordered by the largest observed bookmark count in each group. Counts are never added together. The README column links to a file retrieved at that revision. The HTML column records the last successful Pages response observed here. A dash means no matching reading.

按每组帖子的最高收藏数排序，不累加转述的热度。README 一栏指向该版本成功读取的说明文件。HTML 一栏记录最近一次取到仓库所列 Pages 页面内容的时间。破折号表示没有对应记录。

| Path / 路径 | Post / 原帖 | Revision / 版本 | README | HTML · UTC |
|---|---|---|---|---|
| [`oneplus7profan-jpg/tokyo-subway-simulator`](https://github.com/oneplus7profan-jpg/tokyo-subway-simulator) | [@Nameiseuforico](https://x.com/Nameiseuforico/status/2131607966805823801) | [`be49cd7e`](https://github.com/oneplus7profan-jpg/tokyo-subway-simulator/tree/be49cd7e4594af7cb030ff44ded49802a2fedd07) | [Read / 阅读](https://github.com/oneplus7profan-jpg/tokyo-subway-simulator/blob/be49cd7e4594af7cb030ff44ded49802a2fedd07/README.md) | — |
| [`norio/tokyo-platform`](https://github.com/norio/tokyo-platform) | [@norio](https://x.com/norio/status/2131837319884013804) | [`7108fac2`](https://github.com/norio/tokyo-platform/tree/7108fac20b84eff79ce883fa3d9161f4b738f5e5) | [Read / 阅读](https://github.com/norio/tokyo-platform/blob/7108fac20b84eff79ce883fa3d9161f4b738f5e5/README.md) | [2026-12-13 19:52](https://norio.github.io/tokyo-platform/) |
| [`krishnerkar/sagrada-familia`](https://github.com/krishnerkar/sagrada-familia) | [@krishnerkar](https://x.com/krishnerkar/status/2131877531280347304) | [`71d87cca`](https://github.com/krishnerkar/sagrada-familia/tree/71d87ccac83fa75a53e5ab8b6de709be894d070e) | [Read / 阅读](https://github.com/krishnerkar/sagrada-familia/blob/71d87ccac83fa75a53e5ab8b6de709be894d070e/README.md) | — |
| [`earthtojake/2.5d`](https://github.com/earthtojake/2.5d) | [@earthtojake](https://x.com/earthtojake/status/2131870709098107222) | [`fc6a14d7`](https://github.com/earthtojake/2.5d/tree/fc6a14d7c033ed7dd31b065f38af771da7d01d13) | [Read / 阅读](https://github.com/earthtojake/2.5d/blob/fc6a14d7c033ed7dd31b065f38af771da7d01d13/README.md) | — |
| [`MaksZeD/motion-remix`](https://github.com/MaksZeD/motion-remix) | [@redkendl](https://x.com/redkendl/status/2131810927817466221) · [@redkendl](https://x.com/redkendl/status/2132097856182132875) | [`dea6de98`](https://github.com/MaksZeD/motion-remix/tree/dea6de98b55d43e8f8a7d1185218c09515a3d387) | [Read / 阅读](https://github.com/MaksZeD/motion-remix/blob/dea6de98b55d43e8f8a7d1185218c09515a3d387/README.md) | — |
| [`byrohan/Vetamore`](https://github.com/byrohan/Vetamore) | [@byrohanphilip](https://x.com/byrohanphilip/status/2131592830904918460) | [`4c0c9f41`](https://github.com/byrohan/Vetamore/tree/4c0c9f41228f1bb76d35c0c925cd0fcc4a3e461d) | [Read / 阅读](https://github.com/byrohan/Vetamore/blob/4c0c9f41228f1bb76d35c0c925cd0fcc4a3e461d/README.md) | — |
| [`petergpt/cpp-3d-styles`](https://github.com/petergpt/cpp-3d-styles) | [@petergostev](https://x.com/petergostev/status/2131482853779349679) | [`839fc738`](https://github.com/petergpt/cpp-3d-styles/tree/839fc738a85513fc7bd14fb36076029e3d6ac89f) | [Read / 阅读](https://github.com/petergpt/cpp-3d-styles/blob/839fc738a85513fc7bd14fb36076029e3d6ac89f/README.md) | — |
| [`petergpt/cpp-3d-styles/films/parkour`](https://github.com/petergpt/cpp-3d-styles/tree/main/films/parkour) | [@petergostev](https://x.com/petergostev/status/2131487507871322476) | [`839fc738`](https://github.com/petergpt/cpp-3d-styles/tree/839fc738a85513fc7bd14fb36076029e3d6ac89f/films/parkour) | [Read / 阅读](https://github.com/petergpt/cpp-3d-styles/blob/839fc738a85513fc7bd14fb36076029e3d6ac89f/films/parkour/README.md) | — |
| [`gokayfem/glsl-studies`](https://github.com/gokayfem/glsl-studies) | [@gokayfem](https://x.com/gokayfem/status/2132155118778757339) | [`1dd7db63`](https://github.com/gokayfem/glsl-studies/tree/1dd7db63d48a661fd8d94471dfb5574ec6803c52) | [Read / 阅读](https://github.com/gokayfem/glsl-studies/blob/1dd7db63d48a661fd8d94471dfb5574ec6803c52/README.md) | — |
| [`SashaSaw/qwen-atlas`](https://github.com/SashaSaw/qwen-atlas) | [@SashaSawX](https://x.com/SashaSawX/status/2131923400427753764) | [`098cb61d`](https://github.com/SashaSaw/qwen-atlas/tree/098cb61d423f445f92eb80ba372864996890b622) | [Read / 阅读](https://github.com/SashaSaw/qwen-atlas/blob/098cb61d423f445f92eb80ba372864996890b622/README.md) | — |
| [`avenoxai/subway-game`](https://github.com/avenoxai/subway-game) | [@Avenoxai](https://x.com/Avenoxai/status/2131502600424149452) | [`1d26c9e8`](https://github.com/avenoxai/subway-game/tree/1d26c9e8182a752c289fc75d4933b7a0f09787bd) | [Read / 阅读](https://github.com/avenoxai/subway-game/blob/1d26c9e8182a752c289fc75d4933b7a0f09787bd/README.md) | — |
| [`lovisdotio/cloud-lab`](https://github.com/lovisdotio/cloud-lab) | [@OdinLovis](https://x.com/OdinLovis/status/2131825651758125216) | [`f248776f`](https://github.com/lovisdotio/cloud-lab/tree/f248776f42401642afb877dee238faee870b957b) | [Read / 阅读](https://github.com/lovisdotio/cloud-lab/blob/f248776f42401642afb877dee238faee870b957b/README.md) | — |
| [`Leonxlnx/watershed`](https://github.com/Leonxlnx/watershed) | [@LexnLin](https://x.com/LexnLin/status/2131793126889271687) | [`f1afc12a`](https://github.com/Leonxlnx/watershed/tree/f1afc12a1aacd85200a0aad4ea0c6aa70ed668bb) | [Read / 阅读](https://github.com/Leonxlnx/watershed/blob/f1afc12a1aacd85200a0aad4ea0c6aa70ed668bb/README.md) | — |
| [`kaomei/explainer-video`](https://github.com/kaomei/explainer-video) | [@AveryRunsAI](https://x.com/AveryRunsAI/status/2131685097350758576) · [@AveryRunsAI](https://x.com/AveryRunsAI/status/2132042866725695689) | [`0312113a`](https://github.com/kaomei/explainer-video/tree/0312113a3e493759404004f587571ff23268267a) | [Read / 阅读](https://github.com/kaomei/explainer-video/blob/0312113a3e493759404004f587571ff23268267a/README.md) | [2026-12-13 19:52](https://kaomei.github.io/explainer-video/) |
| [`StarKnightt/storm-run`](https://github.com/StarKnightt/storm-run) | [@prasenx](https://x.com/prasenx/status/2131815679796052441) · [@prasenx](https://x.com/prasenx/status/2132115499186327580) | [`162601ab`](https://github.com/StarKnightt/storm-run/tree/162601ab8455cb142fb33d2ae0601d6d311b0e8f) | [Read / 阅读](https://github.com/StarKnightt/storm-run/blob/162601ab8455cb142fb33d2ae0601d6d311b0e8f/README.md) | [2026-12-13 19:52](https://starknightt.github.io/storm-run) |
| [`JimGHTB12/cincinnati-1848`](https://github.com/JimGHTB12/cincinnati-1848) | [@Jimosax](https://x.com/Jimosax/status/2132180309798183023) | [`246abb27`](https://github.com/JimGHTB12/cincinnati-1848/tree/246abb2735d98f00a412923f4a6333a98a6da5d5) | [Read / 阅读](https://github.com/JimGHTB12/cincinnati-1848/blob/246abb2735d98f00a412923f4a6333a98a6da5d5/README.md) | — |
| [`Atharvsinh-codez/motion-graphics`](https://github.com/Atharvsinh-codez/motion-graphics) | [@athrix\_codes](https://x.com/athrix_codes/status/2132017915247661140) | [`6bb03aaa`](https://github.com/Atharvsinh-codez/motion-graphics/tree/6bb03aaab6c88f83bb48378265efb0a040dc3bb0) | [Read / 阅读](https://github.com/Atharvsinh-codez/motion-graphics/blob/6bb03aaab6c88f83bb48378265efb0a040dc3bb0/README.md) | — |
| [`JimLiu/taohuayuan`](https://github.com/JimLiu/taohuayuan) | [@dotey](https://x.com/dotey/status/2131909617349480880) | [`0b37c5fa`](https://github.com/JimLiu/taohuayuan/tree/0b37c5fa3cb97775948970a3a89b3dd708b39c0b) | [Read / 阅读](https://github.com/JimLiu/taohuayuan/blob/0b37c5fa3cb97775948970a3a89b3dd708b39c0b/README.md) | [2026-12-13 19:52](https://jimliu.github.io/taohuayuan/) |
| [`LazyLuigi/BaroviAstra`](https://github.com/LazyLuigi/BaroviAstra) | [@theLazyLuigi](https://x.com/theLazyLuigi/status/2131795643161252294) | [`63ed102f`](https://github.com/LazyLuigi/BaroviAstra/tree/63ed102fb823a01f712d5d0069528e47859a1a22) | [Read / 阅读](https://github.com/LazyLuigi/BaroviAstra/blob/63ed102fb823a01f712d5d0069528e47859a1a22/README.md) | [2026-12-13 19:52](https://lazyluigi.github.io/BaroviAstra/) |
| [`HLgangban/slay-the-singularity`](https://github.com/HLgangban/slay-the-singularity) | [@798145343h](https://x.com/798145343h/status/2131681016695931359) | [`1ce83e3c`](https://github.com/HLgangban/slay-the-singularity/tree/1ce83e3ce626f3810ec161d521d63460b18a64f4) | [Read / 阅读](https://github.com/HLgangban/slay-the-singularity/blob/1ce83e3ce626f3810ec161d521d63460b18a64f4/README.md) | [2026-12-13 19:52](https://hlgangban.github.io/slay-the-singularity/) |
| [`flowith-ai/rebuilding-1984`](https://github.com/flowith-ai/rebuilding-1984) | [@DerekNee](https://x.com/DerekNee/status/2131590661862478314) | [`55749de3`](https://github.com/flowith-ai/rebuilding-1984/tree/55749de34e006104bb13f3a594e10dbf9728bea9) | [Read / 阅读](https://github.com/flowith-ai/rebuilding-1984/blob/55749de34e006104bb13f3a594e10dbf9728bea9/README.md) | — |
| [`RezAIT00/breakwater`](https://github.com/RezAIT00/breakwater) | [@RezAIT00](https://x.com/RezAIT00/status/2131490871396663501) | [`e89cabff`](https://github.com/RezAIT00/breakwater/tree/e89cabff1812e26a336b5bda34f5c30df4817ef5) | [Read / 阅读](https://github.com/RezAIT00/breakwater/blob/e89cabff1812e26a336b5bda34f5c30df4817ef5/README.md) | [2026-12-13 19:52](https://rezait00.github.io/breakwater/) |
| [`SamG-Coder/ProcThreeTree`](https://github.com/SamG-Coder/ProcThreeTree) | [@SamGCoder](https://x.com/SamGCoder/status/2131571758138605893) | [`c4a89c08`](https://github.com/SamG-Coder/ProcThreeTree/tree/c4a89c08a8805cad56feca5d6c3a622b771e0375) | [Read / 阅读](https://github.com/SamG-Coder/ProcThreeTree/blob/c4a89c08a8805cad56feca5d6c3a622b771e0375/README.md) | [2026-12-13 19:52](https://samg-coder.github.io/ProcThreeTree/) |
| [`sepehr071/sunflower-drive`](https://github.com/sepehr071/sunflower-drive) | [@looper\_in\_time](https://x.com/looper_in_time/status/2131687745214914763) | [`b8deec29`](https://github.com/sepehr071/sunflower-drive/tree/b8deec2973cef173898fa7a70c870fe4a95ca5f7) | — | — |
| [`StarKnightt/jeep-pass`](https://github.com/StarKnightt/jeep-pass) | [@prasenx](https://x.com/prasenx/status/2131745326801498354) | [`225a97e0`](https://github.com/StarKnightt/jeep-pass/tree/225a97e0360632979534256ca106958936b9b768) | [Read / 阅读](https://github.com/StarKnightt/jeep-pass/blob/225a97e0360632979534256ca106958936b9b768/README.md) | — |
| [`yuanyang749/yuanmingyuan`](https://github.com/yuanyang749/yuanmingyuan) | [@Delroy715](https://x.com/Delroy715/status/2131678339857625329) | [`6e603025`](https://github.com/yuanyang749/yuanmingyuan/tree/6e603025dce186fbe677140d0e3a293da7d9e848) | [Read / 阅读](https://github.com/yuanyang749/yuanmingyuan/blob/6e603025dce186fbe677140d0e3a293da7d9e848/README.md) | [2026-12-13 19:53](https://yuanyang749.github.io/yuanmingyuan/) |
| [`Misakago/langcore-live2d-studio`](https://github.com/Misakago/langcore-live2d-studio) | [@misakagogogo](https://x.com/misakagogogo/status/2131961229275197692) · [@jurlycat](https://x.com/jurlycat/status/2131985763130630605) | [`2b0935d5`](https://github.com/Misakago/langcore-live2d-studio/tree/2b0935d510871a1e6a7c583abaa8ac1980855881) | [Read / 阅读](https://github.com/Misakago/langcore-live2d-studio/blob/2b0935d510871a1e6a7c583abaa8ac1980855881/README.md) | — |
| [`kevintngo/keyboard-skies`](https://github.com/kevintngo/keyboard-skies) | [@kevin\_t\_ngo](https://x.com/kevin_t_ngo/status/2131588668800565550) | [`981a2278`](https://github.com/kevintngo/keyboard-skies/tree/981a2278f44415071e70e7864f734fa4f415fbf2) | [Read / 阅读](https://github.com/kevintngo/keyboard-skies/blob/981a2278f44415071e70e7864f734fa4f415fbf2/README.md) | [2026-12-13 22:05](https://kevintngo.github.io/keyboard-skies/) |
| [`nanameru-dev/ocean-waves-cpp`](https://github.com/nanameru-dev/ocean-waves-cpp) | [@taiyo\_ai\_gakuse](https://x.com/taiyo_ai_gakuse/status/2131679502229282925) | [`3e7b4f09`](https://github.com/nanameru-dev/ocean-waves-cpp/tree/3e7b4f09753c773f3d67199f8cd2dd222658b9fa) | [Read / 阅读](https://github.com/nanameru-dev/ocean-waves-cpp/blob/3e7b4f09753c773f3d67199f8cd2dd222658b9fa/README.md) | — |
| [`0xGoldTooth/storm-passage`](https://github.com/0xGoldTooth/storm-passage) | [@0xGoldTooth](https://x.com/0xGoldTooth/status/2132183321002029304) | [`d19e7d59`](https://github.com/0xGoldTooth/storm-passage/tree/d19e7d594603a177ae038a84e8d442b9b40ba220) | [Read / 阅读](https://github.com/0xGoldTooth/storm-passage/blob/d19e7d594603a177ae038a84e8d442b9b40ba220/README.md) | — |
| [`gokayfem/aerie-flight`](https://github.com/gokayfem/aerie-flight) | [@gokayfem](https://x.com/gokayfem/status/2131547838370754610) | [`c85cfe51`](https://github.com/gokayfem/aerie-flight/tree/c85cfe5145ab62a205a818aa0b727e08ff464b61) | [Read / 阅读](https://github.com/gokayfem/aerie-flight/blob/c85cfe5145ab62a205a818aa0b727e08ff464b61/README.md) | [2026-12-13 22:05](https://gokayfem.github.io/aerie-flight/) |
| [`danielwh2/sprite-stacking`](https://github.com/danielwh2/sprite-stacking) | [@dwhitedesign](https://x.com/dwhitedesign/status/2131530777359700018) | [`4293acec`](https://github.com/danielwh2/sprite-stacking/tree/4293acec55c96c79c74c641f3bde5e8e6d07bf4c) | [Read / 阅读](https://github.com/danielwh2/sprite-stacking/blob/4293acec55c96c79c74c641f3bde5e8e6d07bf4c/README.md) | — |
| [`nayuengin/nano-banana-parallax-demo-astra`](https://github.com/nayuengin/nano-banana-parallax-demo-astra) | [@nayuengin](https://x.com/nayuengin/status/2131488846974210187) | [`d026000c`](https://github.com/nayuengin/nano-banana-parallax-demo-astra/tree/d026000c4e82f0978bdc796de5eb04a451eb1b35) | [Read / 阅读](https://github.com/nayuengin/nano-banana-parallax-demo-astra/blob/d026000c4e82f0978bdc796de5eb04a451eb1b35/README.md) | [2026-12-13 22:05](https://nayuengin.github.io/nano-banana-parallax-demo-astra/) |
| [`sajjadmrx/Trace`](https://github.com/sajjadmrx/Trace) | [@sajjadmrx](https://x.com/sajjadmrx/status/2131822105398292615) | [`a99f9764`](https://github.com/sajjadmrx/Trace/tree/a99f976440f8a31ccea3b90a5596d3fd6a557b9a) | [Read / 阅读](https://github.com/sajjadmrx/Trace/blob/a99f976440f8a31ccea3b90a5596d3fd6a557b9a/README.md) | — |
| [`lovisdotio/living-trees`](https://github.com/lovisdotio/living-trees) | [@OdinLovis](https://x.com/OdinLovis/status/2131543913840459934) | [`8ee6b499`](https://github.com/lovisdotio/living-trees/tree/8ee6b49928f3c18644769baf811fe322a639dc34) | [Read / 阅读](https://github.com/lovisdotio/living-trees/blob/8ee6b49928f3c18644769baf811fe322a639dc34/README.md) | — |
| [`RezAIT00/agent-demos/prompts/lanternfall`](https://github.com/RezAIT00/agent-demos/tree/main/prompts/lanternfall) | [@RezAIT00](https://x.com/RezAIT00/status/2131537596882825381) | [`889d7377`](https://github.com/RezAIT00/agent-demos/tree/889d73772cff03121458f3501c3bc2709bd45a96/prompts/lanternfall) | [Read / 阅读](https://github.com/RezAIT00/agent-demos/blob/889d73772cff03121458f3501c3bc2709bd45a96/prompts/lanternfall/README.md) | — |
| [`RezAIT00/agent-demos/prompts/blockworld-hdr`](https://github.com/RezAIT00/agent-demos/tree/main/prompts/blockworld-hdr) | [@RezAIT00](https://x.com/RezAIT00/status/2131483644208496761) | [`889d7377`](https://github.com/RezAIT00/agent-demos/tree/889d73772cff03121458f3501c3bc2709bd45a96/prompts/blockworld-hdr) | [Read / 阅读](https://github.com/RezAIT00/agent-demos/blob/889d73772cff03121458f3501c3bc2709bd45a96/prompts/blockworld-hdr/README.md) | — |
| [`millZach/skybreak`](https://github.com/millZach/skybreak) | [@ZryMiller](https://x.com/ZryMiller/status/2131918853018144772) | [`74802a41`](https://github.com/millZach/skybreak/tree/74802a413039d9435febd24295245cc8122f2539) | — | — |
| [`robinnnnn/yt-guitar-tabs`](https://github.com/robinnnnn/yt-guitar-tabs) | [@swaglord\_\_420](https://x.com/swaglord__420/status/2131934513991495809) | [`03b4e2a1`](https://github.com/robinnnnn/yt-guitar-tabs/tree/03b4e2a1e1d957bed138925c0b02e874bd3d84a3) | [Read / 阅读](https://github.com/robinnnnn/yt-guitar-tabs/blob/03b4e2a1e1d957bed138925c0b02e874bd3d84a3/README.md) | — |
| [`0xkernveil/Rift`](https://github.com/0xkernveil/Rift) | [@kernveil](https://x.com/kernveil/status/2131710762536374745) | [`8d4d501e`](https://github.com/0xkernveil/Rift/tree/8d4d501e2f54a45491b8e531feb42a86fac589567963fa986e542010b57098f2) | [Read / 阅读](https://github.com/0xkernveil/Rift/blob/8d4d501e2f54a45491b8e531feb42a86fac589567963fa986e542010b57098f2/README.md) | — |
| [`banipest/deepseek-chan-3d`](https://github.com/banipest/deepseek-chan-3d) | [@zane\_os](https://x.com/zane_os/status/2131970307892416823) | [`37f99bf1`](https://github.com/banipest/deepseek-chan-3d/tree/37f99bf16377a1a25cc6bcf35662be366e030a56) | [Read / 阅读](https://github.com/banipest/deepseek-chan-3d/blob/37f99bf16377a1a25cc6bcf35662be366e030a56/README.md) | [2026-12-14 02:57](https://banipest.github.io/deepseek-chan-3d/) |
| [`shinshin86/aituber-onair/packages/core/examples/react-live2d-app`](https://github.com/shinshin86/aituber-onair/tree/main/packages/core/examples/react-live2d-app) | [@shinshin86](https://x.com/shinshin86/status/2131737080695038346) | [`4dfd3b8f`](https://github.com/shinshin86/aituber-onair/tree/4dfd3b8fcaf3f720bbb35977aed04275d1d13d13/packages/core/examples/react-live2d-app) | [Read / 阅读](https://github.com/shinshin86/aituber-onair/blob/4dfd3b8fcaf3f720bbb35977aed04275d1d13d13/packages/core/examples/react-live2d-app/README.md) | — |
| [`keijiro/astra-cryptbound`](https://github.com/keijiro/astra-cryptbound) | [@\_kzr](https://x.com/_kzr/status/2132026125111230725) | [`fe53527a`](https://github.com/keijiro/astra-cryptbound/tree/fe53527ab67982daf9c11952a1c032a65549b8fb) | [Read / 阅读](https://github.com/keijiro/astra-cryptbound/blob/fe53527ab67982daf9c11952a1c032a65549b8fb/README.md) | — |
| [`bjarneo/omarchy-narnia-theme`](https://github.com/bjarneo/omarchy-narnia-theme) | [@iamdothash](https://x.com/iamdothash/status/2131816746663157970) | [`60c5fa34`](https://github.com/bjarneo/omarchy-narnia-theme/tree/60c5fa348299d6bb59f924571d49081509c5d193) | [Read / 阅读](https://github.com/bjarneo/omarchy-narnia-theme/blob/60c5fa348299d6bb59f924571d49081509c5d193/README.md) | — |
| [`sepehr071/interstellar-tars`](https://github.com/sepehr071/interstellar-tars) | [@looper\_in\_time](https://x.com/looper_in_time/status/2132028190524621077) | [`38478242`](https://github.com/sepehr071/interstellar-tars/tree/38478242d41a880c4dc0af66e6767fe7bb0457d9) | — | — |
| [`kevintngo/stay-tuned`](https://github.com/kevintngo/stay-tuned) | [@kevin\_t\_ngo](https://x.com/kevin_t_ngo/status/2131618841864343621) | [`86126381`](https://github.com/kevintngo/stay-tuned/tree/86126381b53a03ec54f4270d79b3c3a9a493be31) | [Read / 阅读](https://github.com/kevintngo/stay-tuned/blob/86126381b53a03ec54f4270d79b3c3a9a493be31/README.md) | [2026-12-13 22:05](https://kevintngo.github.io/stay-tuned/) |
| [`Leonxlnx/cinetic-films`](https://github.com/Leonxlnx/cinetic-films) | [@LexnLin](https://x.com/LexnLin/status/2131868897544642664) | [`4aef3bfd`](https://github.com/Leonxlnx/cinetic-films/tree/4aef3bfd398a7ae36a2497e342b2b75c369de039) | — | — |
| [`joeseesun/joka`](https://github.com/joeseesun/joka) | [@vista8](https://x.com/vista8/status/2131543626572501395) | [`bcab2455`](https://github.com/joeseesun/joka/tree/bcab24559ca7120584e48e5c4f01fec470224e26) | [Read / 阅读](https://github.com/joeseesun/joka/blob/bcab24559ca7120584e48e5c4f01fec470224e26/README.md) | — |
| [`ivanfioravanti/aether`](https://github.com/ivanfioravanti/aether) | [@ivanfioravanti](https://x.com/ivanfioravanti/status/2131621317094875325) | [`7d84fc4e`](https://github.com/ivanfioravanti/aether/tree/7d84fc4e5cb47c7d6a29bed9418b72ff796a59f1) | [Read / 阅读](https://github.com/ivanfioravanti/aether/blob/7d84fc4e5cb47c7d6a29bed9418b72ff796a59f1/README.md) | — |
| [`gokayfem/reverse-engineering-life`](https://github.com/gokayfem/reverse-engineering-life) | [@gokayfem](https://x.com/gokayfem/status/2131840435026821544) | [`11aadd19`](https://github.com/gokayfem/reverse-engineering-life/tree/11aadd1982617e59f93e03a1594b317704a86a08) | [Read / 阅读](https://github.com/gokayfem/reverse-engineering-life/blob/11aadd1982617e59f93e03a1594b317704a86a08/README.md) | — |
| [`nayuengin/astra63-showcase`](https://github.com/nayuengin/astra63-showcase) | [@nayuengin](https://x.com/nayuengin/status/2131523629599068393) | [`87756571`](https://github.com/nayuengin/astra63-showcase/tree/8775657156120e4da73c4c135068842fe4a3350c) | [Read / 阅读](https://github.com/nayuengin/astra63-showcase/blob/8775657156120e4da73c4c135068842fe4a3350c/README.md) | [2026-12-13 22:05](https://nayuengin.github.io/astra63-showcase/) |
| [`aRySt0cat/elf-mn1-mac-sdk`](https://github.com/aRySt0cat/elf-mn1-mac-sdk) | [@eta1ia](https://x.com/eta1ia/status/2131648736870998517) | [`e261491c`](https://github.com/aRySt0cat/elf-mn1-mac-sdk/tree/e261491cae986575c5cae0ad211e0c85f72b7ec6) | [Read / 阅读](https://github.com/aRySt0cat/elf-mn1-mac-sdk/blob/e261491cae986575c5cae0ad211e0c85f72b7ec6/README.md) | — |
| [`elliotglazer/astra-6-3-math`](https://github.com/elliotglazer/astra-6-3-math) | [@ElliotGlazer](https://x.com/ElliotGlazer/status/2131700321022050718) | [`83f91d43`](https://github.com/elliotglazer/astra-6-3-math/tree/83f91d43154ce9a1345bb659405bbb3d10f25568) | — | — |
| [`wy51ai/w-grid-rush`](https://github.com/wy51ai/w-grid-rush) | [@akokoi1](https://x.com/akokoi1/status/2132000989678825722) | [`7e74acd6`](https://github.com/wy51ai/w-grid-rush/tree/7e74acd6e46a0cfd5fb245a4f9c2446f08e63d34) | [Read / 阅读](https://github.com/wy51ai/w-grid-rush/blob/7e74acd6e46a0cfd5fb245a4f9c2446f08e63d34/README.md) | [2026-12-14 02:57](https://wy51ai.github.io/w-grid-rush/) |
| [`alexgetmancom/vesper-arm64`](https://github.com/alexgetmancom/vesper-arm64) | [@alexgetmancom](https://x.com/alexgetmancom/status/2132154342085939576) | [`29e3abe7`](https://github.com/alexgetmancom/vesper-arm64/tree/29e3abe70d5daa39678fd143a2dcc0335fafbb1b) | [Read / 阅读](https://github.com/alexgetmancom/vesper-arm64/blob/29e3abe70d5daa39678fd143a2dcc0335fafbb1b/README.md) | — |
| [`gnulnx/AstraLinks`](https://github.com/gnulnx/AstraLinks) | [@johnfurr538500](https://x.com/johnfurr538500/status/2131847914754601235) | [`46ae4a67`](https://github.com/gnulnx/AstraLinks/tree/46ae4a672d3cb5f945780d015096c2162ef11284) | [Read / 阅读](https://github.com/gnulnx/AstraLinks/blob/46ae4a672d3cb5f945780d015096c2162ef11284/README.md) | — |
| [`RezAIT00/agent-demos/prompts/rose-window`](https://github.com/RezAIT00/agent-demos/tree/main/prompts/rose-window) | [@RezAIT00](https://x.com/RezAIT00/status/2131505461593792514) | [`889d7377`](https://github.com/RezAIT00/agent-demos/tree/889d73772cff03121458f3501c3bc2709bd45a96/prompts/rose-window) | [Read / 阅读](https://github.com/RezAIT00/agent-demos/blob/889d73772cff03121458f3501c3bc2709bd45a96/prompts/rose-window/README.md) | — |
| [`petergpt/ancient-siege`](https://github.com/petergpt/ancient-siege) | [@petergostev](https://x.com/petergostev/status/2131849657462456730) | [`09148541`](https://github.com/petergpt/ancient-siege/tree/09148541df97130a59c628d1d8b5991fb8c25549) | [Read / 阅读](https://github.com/petergpt/ancient-siege/blob/09148541df97130a59c628d1d8b5991fb8c25549/README.md) | — |
| [`ishuagrawal/procedural-anime-duel`](https://github.com/ishuagrawal/procedural-anime-duel) | [@ishuagra02](https://x.com/ishuagra02/status/2131786930329124901) | [`e2d616b4`](https://github.com/ishuagrawal/procedural-anime-duel/tree/e2d616b432a9afb3e29c8ac59fa6736ae43dc083) | [Read / 阅读](https://github.com/ishuagrawal/procedural-anime-duel/blob/e2d616b432a9afb3e29c8ac59fa6736ae43dc083/README.md) | — |
| [`NikolayS/PGSimCity-NightShift`](https://github.com/NikolayS/PGSimCity-NightShift) | [@samokhvalov](https://x.com/samokhvalov/status/2132127555016880192) | [`79bf2bf8`](https://github.com/NikolayS/PGSimCity-NightShift/tree/79bf2bf8b3776ee1aa4f16c7609c7ec60957886b) | [Read / 阅读](https://github.com/NikolayS/PGSimCity-NightShift/blob/79bf2bf8b3776ee1aa4f16c7609c7ec60957886b/README.md) | [2026-12-14 02:57](https://nikolays.github.io/PGSimCity-NightShift/) |
| [`mweinbach/meridian`](https://github.com/mweinbach/meridian) | [@mweinbach](https://x.com/mweinbach/status/2131473339461869600) | [`e140d484`](https://github.com/mweinbach/meridian/tree/e140d484bd2a8dd663285939843b8fbbfe9f639c) | [Read / 阅读](https://github.com/mweinbach/meridian/blob/e140d484bd2a8dd663285939843b8fbbfe9f639c/README.md) | — |
| [`k2s1/paper-snow`](https://github.com/k2s1/paper-snow) | [@k2sbhai](https://x.com/k2sbhai/status/2131773419624796487) | [`d7037cbb`](https://github.com/k2s1/paper-snow/tree/d7037cbb4679104efe3ab4c144c7663591fcf85d) | [Read / 阅读](https://github.com/k2s1/paper-snow/blob/d7037cbb4679104efe3ab4c144c7663591fcf85d/README.md) | [2026-12-14 02:57](https://k2s1.github.io/paper-snow/) |
| [`sansynx/elloracaves`](https://github.com/sansynx/elloracaves) | [@sansynx](https://x.com/sansynx/status/2131654174882632118) | [`7cbd61a4`](https://github.com/sansynx/elloracaves/tree/7cbd61a456834a3aa404ae8c8df657528805568a) | [Read / 阅读](https://github.com/sansynx/elloracaves/blob/7cbd61a456834a3aa404ae8c8df657528805568a/README.md) | — |
| [`SamG-Coder/OpenBarcode`](https://github.com/SamG-Coder/OpenBarcode) | [@SamGCoder](https://x.com/SamGCoder/status/2131576417083363485) | [`9ba15be7`](https://github.com/SamG-Coder/OpenBarcode/tree/9ba15be7045b3bf3ccb5ef955a89ac981038afec) | [Read / 阅读](https://github.com/SamG-Coder/OpenBarcode/blob/9ba15be7045b3bf3ccb5ef955a89ac981038afec/README.md) | [2026-12-13 19:52](https://samg-coder.github.io/OpenBarcode/) |
| [`selenaking2025/living-frame`](https://github.com/selenaking2025/living-frame) | [@Tao100086](https://x.com/Tao100086/status/2131605966093496753) | [`9b1edf03`](https://github.com/selenaking2025/living-frame/tree/9b1edf03512e3e421511258640414a11cf3c6251) | [Read / 阅读](https://github.com/selenaking2025/living-frame/blob/9b1edf03512e3e421511258640414a11cf3c6251/README.md) | [2026-12-13 22:05](https://selenaking2025.github.io/living-frame/) |
| [`Toltecs101/frostline`](https://github.com/Toltecs101/frostline) | [@That1AiGuy](https://x.com/That1AiGuy/status/2131557955040649371) | [`1a8fff3f`](https://github.com/Toltecs101/frostline/tree/1a8fff3f0cb893ab3eecb292f934cd7777c7db9f) | [Read / 阅读](https://github.com/Toltecs101/frostline/blob/1a8fff3f0cb893ab3eecb292f934cd7777c7db9f/README.md) | — |
| [`skynet2000/polar-shift`](https://github.com/skynet2000/polar-shift) | [@skynet\_tiantian](https://x.com/skynet_tiantian/status/2131739596614410344) | [`0c5fb1cd`](https://github.com/skynet2000/polar-shift/tree/0c5fb1cd56386c62465b0e53ad9327f09e4ae19a) | [Read / 阅读](https://github.com/skynet2000/polar-shift/blob/0c5fb1cd56386c62465b0e53ad9327f09e4ae19a/README.md) | [2026-12-14 02:57](https://skynet2000.github.io/polar-shift/) |
| [`michaelpersonal/stillwater`](https://github.com/michaelpersonal/stillwater) | [@Michaelzsguo](https://x.com/Michaelzsguo/status/2131879997174648862) | [`2e1aa266`](https://github.com/michaelpersonal/stillwater/tree/2e1aa2661c9f55d0e19eb97d89eb17e3af9c55fc) | [Read / 阅读](https://github.com/michaelpersonal/stillwater/blob/2e1aa2661c9f55d0e19eb97d89eb17e3af9c55fc/README.md) | — |
| [`skynet2000/shuiyue-garden`](https://github.com/skynet2000/shuiyue-garden) | [@skynet\_tiantian](https://x.com/skynet_tiantian/status/2131724497103556907) | [`c9312bc7`](https://github.com/skynet2000/shuiyue-garden/tree/c9312bc791205d0fca666723c9e81f63c268601d) | [Read / 阅读](https://github.com/skynet2000/shuiyue-garden/blob/c9312bc791205d0fca666723c9e81f63c268601d/README.md) | [2026-12-13 22:05](https://skynet2000.github.io/shuiyue-garden/) |
| [`Burntgogi/Cassini-Huygens`](https://github.com/Burntgogi/Cassini-Huygens) | [@Multi\_Serio\_Ai](https://x.com/Multi_Serio_Ai/status/2131675883857473602) | [`54147e81`](https://github.com/Burntgogi/Cassini-Huygens/tree/54147e814fb8bce1881c505cc883e0abfe422afd) | [Read / 阅读](https://github.com/Burntgogi/Cassini-Huygens/blob/54147e814fb8bce1881c505cc883e0abfe422afd/README.md) | — |
| [`SamG-Coder/Astra6.3TestLimit-OS`](https://github.com/SamG-Coder/Astra6.3TestLimit-OS) | [@SamGCoder](https://x.com/SamGCoder/status/2131613999179702446) | [`4e86a402`](https://github.com/SamG-Coder/Astra6.3TestLimit-OS/tree/4e86a402cd686fe1d9b4544ff8f8386556214ac4) | [Read / 阅读](https://github.com/SamG-Coder/Astra6.3TestLimit-OS/blob/4e86a402cd686fe1d9b4544ff8f8386556214ac4/README.md) | — |
| [`HeavenOSK/thumbsim`](https://github.com/HeavenOSK/thumbsim) | [@heavenOSK](https://x.com/heavenOSK/status/2131736096379912689) | [`2a05bebd`](https://github.com/HeavenOSK/thumbsim/tree/2a05bebd0162566b0a06ee40368dea1f7d6c3afc) | [Read / 阅读](https://github.com/HeavenOSK/thumbsim/blob/2a05bebd0162566b0a06ee40368dea1f7d6c3afc/README.md) | — |
| [`cellinlab/bambu-print-lab`](https://github.com/cellinlab/bambu-print-lab) | [@cellinlab](https://x.com/cellinlab/status/2132010182511358204) | [`f0c41cbd`](https://github.com/cellinlab/bambu-print-lab/tree/f0c41cbd0bad2da8ac34e6df102da710468c374e) | [Read / 阅读](https://github.com/cellinlab/bambu-print-lab/blob/f0c41cbd0bad2da8ac34e6df102da710468c374e/README.md) | [2026-12-14 05:20](https://cellinlab.github.io/bambu-print-lab/) |
| [`phodal/huanghu.ink`](https://github.com/phodal/huanghu.ink) | [@phodal](https://x.com/phodal/status/2131996612604158087) | [`ba02a868`](https://github.com/phodal/huanghu.ink/tree/ba02a868b8f9c02a80cd9cceb81be08bba98299a) | [Read / 阅读](https://github.com/phodal/huanghu.ink/blob/ba02a868b8f9c02a80cd9cceb81be08bba98299a/README.md) | — |
| [`enjalot/latent-space`](https://github.com/enjalot/latent-space) | [@enjalot](https://x.com/enjalot/status/2131570509217251668) | [`6927b4c2`](https://github.com/enjalot/latent-space/tree/6927b4c2150ae363f8a56a27525eddf0a5025bb4) | [Read / 阅读](https://github.com/enjalot/latent-space/blob/6927b4c2150ae363f8a56a27525eddf0a5025bb4/README.md) | [2026-12-13 22:04](https://enjalot.github.io/latent-space/) |
| [`adukhan98/aetheria-mac`](https://github.com/adukhan98/aetheria-mac) | [@theadnaankhan](https://x.com/theadnaankhan/status/2131524364034056318) | [`ba74c27a`](https://github.com/adukhan98/aetheria-mac/tree/ba74c27a9f810be89b6e576c4869003dee997712) | [Read / 阅读](https://github.com/adukhan98/aetheria-mac/blob/ba74c27a9f810be89b6e576c4869003dee997712/README.md) | — |
| [`dwt6734/queen-domination-75`](https://github.com/dwt6734/queen-domination-75) | [@dwt6734\_](https://x.com/dwt6734_/status/2131680711598125120) | [`a9dc6a14`](https://github.com/dwt6734/queen-domination-75/tree/a9dc6a1465e5880683fc7f31fb0e789e21ca1809) | [Read / 阅读](https://github.com/dwt6734/queen-domination-75/blob/a9dc6a1465e5880683fc7f31fb0e789e21ca1809/README.md) | — |
| [`yonidavidson/astro-tree-rs`](https://github.com/yonidavidson/astro-tree-rs) | [@yonidavidson](https://x.com/yonidavidson/status/2131683116062257597) | [`0cc828f3`](https://github.com/yonidavidson/astro-tree-rs/tree/0cc828f3b0dcff8aeb452c54f7c4abac586b753f) | [Read / 阅读](https://github.com/yonidavidson/astro-tree-rs/blob/0cc828f3b0dcff8aeb452c54f7c4abac586b753f/README.md) | — |
| [`JosssphZhou/JoJo-office`](https://github.com/JosssphZhou/JoJo-office) | [@openmys](https://x.com/openmys/status/2132007163874681307) | [`163662f0`](https://github.com/JosssphZhou/JoJo-office/tree/163662f0dc10dabb0427b700fa3ea693be284603) | [Read / 阅读](https://github.com/JosssphZhou/JoJo-office/blob/163662f0dc10dabb0427b700fa3ea693be284603/README.md) | — |
| [`kumi0708/nightshift-touge`](https://github.com/kumi0708/nightshift-touge) | [@kumi0708](https://x.com/kumi0708/status/2131751455002689769) | [`7bf996d6`](https://github.com/kumi0708/nightshift-touge/tree/7bf996d62b4039da57dded7ae895d7c8f0fa291b) | [Read / 阅读](https://github.com/kumi0708/nightshift-touge/blob/7bf996d62b4039da57dded7ae895d7c8f0fa291b/README.md) | [2026-12-14 02:57](https://kumi0708.github.io/nightshift-touge/) |
| [`futsalife24-bot/echo-play`](https://github.com/futsalife24-bot/echo-play) | [@futsalOORer](https://x.com/futsalOORer/status/2131525983291478266) | [`f1537ad1`](https://github.com/futsalife24-bot/echo-play/tree/f1537ad10fb27f6f9d58bfcf659f362f8255f550) | — | — |
| [`DeaglePC/ares-mars-ride`](https://github.com/DeaglePC/ares-mars-ride) | [@DeaglePc](https://x.com/DeaglePc/status/2131727399922381299) | [`d82e6404`](https://github.com/DeaglePC/ares-mars-ride/tree/d82e6404f8ff5760b1517ff7373cbbdfee312992) | [Read / 阅读](https://github.com/DeaglePC/ares-mars-ride/blob/d82e6404f8ff5760b1517ff7373cbbdfee312992/README.md) | [2026-12-13 22:04](https://deaglepc.github.io/ares-mars-ride/) |
| [`iammary52/kta6`](https://github.com/iammary52/kta6) | [@ksjshhsk](https://x.com/ksjshhsk/status/2131715647528919405) | [`101c6ef0`](https://github.com/iammary52/kta6/tree/101c6ef07d3bbe59e8a281c5a83b1627b507565d) | [Read / 阅读](https://github.com/iammary52/kta6/blob/101c6ef07d3bbe59e8a281c5a83b1627b507565d/README.md) | [2026-12-14 02:57](https://iammary52.github.io/kta6/) |
| [`kumata4-del/hana-no-jin`](https://github.com/kumata4-del/hana-no-jin) | [@MarlinRisky](https://x.com/MarlinRisky/status/2131740504295711011) | [`6647e1f7`](https://github.com/kumata4-del/hana-no-jin/tree/6647e1f727a8013691c000883686dbb97544f0dd) | [Read / 阅读](https://github.com/kumata4-del/hana-no-jin/blob/6647e1f727a8013691c000883686dbb97544f0dd/README.md) | [2026-12-14 02:57](https://kumata4-del.github.io/hana-no-jin/) |
| [`nirvana233/surf-duck`](https://github.com/nirvana233/surf-duck) | [@Nirvana\_233](https://x.com/Nirvana_233/status/2131765837602423277) | [`5fc255d3`](https://github.com/nirvana233/surf-duck/tree/5fc255d31ee6931eabda8c80d71092037ee144c8) | [Read / 阅读](https://github.com/nirvana233/surf-duck/blob/5fc255d31ee6931eabda8c80d71092037ee144c8/README.md) | [2026-12-14 01:00](https://nirvana233.github.io/surf-duck/) |
| [`nirvana233/emberfall`](https://github.com/nirvana233/emberfall) | [@Nirvana\_233](https://x.com/Nirvana_233/status/2131767701857243574) | [`a1927501`](https://github.com/nirvana233/emberfall/tree/a19275018d6d0ac546c72a3c65c2a25ecfb22d7c) | [Read / 阅读](https://github.com/nirvana233/emberfall/blob/a19275018d6d0ac546c72a3c65c2a25ecfb22d7c/README.md) | — |
