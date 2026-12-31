# Man！花了这么多钱！

<img src="icon.png" width="64" align="right" alt="科比冰红茶、MAN 气泡与报账收据图标">

一轮做完，科比冰红茶从屏幕边上探头，报出这轮的费用或 Token 用量。

[![LINUX DO 社区](https://img.shields.io/badge/LINUX-DO-FFB003.svg?logo=data:image/svg%2bxml;base64,DQo8c3ZnIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgd2lkdGg9IjEwMCIgaGVpZ2h0PSIxMDAiPjxwYXRoIGQ9Ik00Ni44Mi0uMDU1aDYuMjVxMjMuOTY5IDIuMDYyIDM4IDIxLjQyNmM1LjI1OCA3LjY3NiA4LjIxNSAxNi4xNTYgOC44NzUgMjUuNDV2Ni4yNXEtMi4wNjQgMjMuOTY4LTIxLjQzIDM4LTExLjUxMiA3Ljg4NS0yNS40NDUgOC44NzRoLTYuMjVxLTIzLjk3LTIuMDY0LTM4LjAwNC0yMS40M1EuOTcxIDY3LjA1Ni0uMDU0IDUzLjE4di02LjQ3M0MxLjM2MiAzMC43ODEgOC41MDMgMTguMTQ4IDIxLjM3IDguODE3IDI5LjA0NyAzLjU2MiAzNy41MjcuNjA0IDQ2LjgyMS0uMDU2IiBzdHlsZT0ic3Ryb2tlOm5vbmU7ZmlsbC1ydWxlOmV2ZW5vZGQ7ZmlsbDojZWNlY2VjO2ZpbGwtb3BhY2l0eToxIi8+PHBhdGggZD0iTTQ3LjI2NiAyLjk1N3EyMi41My0uNjUgMzcuNzc3IDE1LjczOGE0OS43IDQ5LjcgMCAwIDEgNi44NjcgMTAuMTU3cS00MS45NjQuMjIyLTgzLjkzIDAgOS43NS0xOC42MTYgMzAuMDI0LTI0LjM4N2E2MSA2MSAwIDAgMSA5LjI2Mi0xLjUwOCIgc3R5bGU9InN0cm9rZTpub25lO2ZpbGwtcnVsZTpldmVub2RkO2ZpbGw6IzE5MTkxOTtmaWxsLW9wYWNpdHk6MSIvPjxwYXRoIGQ9Ik03Ljk4IDcwLjkyNmMyNy45NzctLjAzNSA1NS45NTQgMCA4My45My4xMTNRODMuNDI2IDg3LjQ3MyA2Ni4xMyA5NC4wODZxLTE4LjgxIDYuNTQ0LTM2LjgzMi0xLjg5OC0xNC4yMDMtNy4wOS0yMS4zMTctMjEuMjYyIiBzdHlsZT0ic3Ryb2tlOm5vbmU7ZmlsbC1ydWxlOmV2ZW5vZGQ7ZmlsbDojZjlhZjAwO2ZpbGwtb3BhY2l0eToxIi8+PC9zdmc+)](https://linux.do)
[![npm version](https://img.shields.io/npm/v/dsh-man-report?label=npm)](https://www.npmjs.com/package/dsh-man-report)
[![License: MIT](https://img.shields.io/npm/l/dsh-man-report?label=License)](LICENSE)

- **随机台词**：金额模式二十句、Token 模式四句；自动提醒随机选一句，试听时也能逐句挑选。
- **按金额分情绪**：四档语气，花得越多越兴奋；每档都重录了全部数字、单位和台词，不是只换一句壳。
- **金额 / Token**：金额支持人民币、美元与两位小数向上取整；Token 模式只报整数用量，不报钱。
- **纯离线语音**：台词与数字全部内置，不需要语音服务账户或 API Key。
- **插件内设置**：在左侧插件详情页调整音量、探头位置、试听金额和句子。

![透明人物探头效果，图中金额为试听示例](docs/preview.png)

**声音已经随插件预置。常用台词、数字和单位在本地拼接，不需要 API Key，播放时不调用豆包或其他语音服务。**

## 开始使用

在 DSH 的插件页安装此插件，按提示重启 DSH 并刷新页面。打开左侧 **插件 → Man！花了这么多钱！**，在插件详情页调整提醒设置或点击 **试听**。

已发布版本 **1.1.1**。声明支持 DSH Web `>=0.2.2-0 <0.3.0-0 || >=0.3.0-0 <0.4.0-0 || >=0.4.0-0 <0.5.0-0`（已在 `0.4.0-rc.2` 实测），1.1.0 在 `0.3.0-rc.1` 验证过设置页和宿主加载。1.1.1 的 DSH 0.4 适配、费用明细回退和试听修复见 [更新记录](CHANGELOG.md#111--2026-12-31)。

也可以通过 npm 包名安装。使用其他 profile 时，把 `web` 换成对应名称。

```sh
dsh plugin --profile web add dsh-man-report@1.1.1
```

旧包名 `dsh-man-031` 的最后一个版本是 0.8.1。当前包的发行记录见 [npm](https://www.npmjs.com/package/dsh-man-report) 和 [GitHub Releases](https://github.com/gongfpp/dsh-man-report/releases)。

## 按你的习惯设置

![插件详情页设置：启用、语音、音量、播报内容、币种、探头位置及试听](docs/settings.png)

- **播报内容**：选“金额”或“Token 用量”。Token 模式的字幕、试听和语音一起切换，不再出现钱或货币单位；有四套专用离线句式。
- **币种**：金额模式默认人民币，也可选美元。金额会一起换算，不只是换个单位。
- **位置**：从左边或右边探头。
- **音量**：调低一点，或关掉语音，只看图片提醒。
- **启用**：关闭后不再自动提醒，仍可手动预览。
- **试听金额 / 试听 Token 数**：按当前模式填写示例；Token 只接受非负整数。不改变真实记录。支持 0 至小于 1 万亿，无效或无法准确表示的输入不会播放。
- **试听句子**：金额模式二十句、Token 模式四句，均可指定或选“随机”。自动提醒每轮随机选一句，重试不会换句。

金额统一**保留两位小数、向上取整**，字幕和语音使用同一个结果。例如 `0.000749 → 0.01`、`0.3105 → 0.32`、`9.9995 → 10.00`。

二十句台词的开头、数字、单位和结尾均已随插件预置，在本地组合播放。常用金额（0.01、0.02、0.03、0.05、0.08、0.10、0.20、0.30、0.50、1.00）的二十句台词各录了一条**整句**，人民币和美元各一套，这些金额直接播整句，不再拼接；其他金额仍用本地片段组合。人民币单位读中文“元”，美元读 dollar/dollars。试听只是示例，不是当前轮次的费用；不会为了试听调用在线语音服务。

## 情绪跟着金额走

| 本轮花费（人民币） | Token 模式 | 语气 |
| --- | --- | --- |
| 小于 0.02 元 | 少于 1,000 | 轻松、有点无奈地带笑 |
| 0.02–0.09 元 | 1,000–9,999 | 满意地微笑，像点头认可 |
| 0.10–0.99 元 | 10,000–99,999 | 有点意外地挑眉 |
| 1 元及以上 | 100,000 及以上 | 兴奋、难以置信地提高音量 |

同一音色，四档各自重新录制了全部 65 段台词与数字（共 260 段），并额外录了 400 条整句（10 个常用金额 × 20 句 × 人民币/美元）；切换档位时整句都在同一个情绪里，不会一半平静一半激动。美元按美元金额走同样的档位数字，整句同样覆盖这十个常用金额。

## 报的是哪笔钱？

只报**当前主会话这一轮**，不是对话累计金额，也不混入无法准确归属的子任务费用。

- 优先采用 `dsh-cost-meter` 的本轮完整结果；确认套餐没有额外扣费时仍报零，不把套餐等价金额当作扣款。
- 缺少该插件、查询失败或结果不完整时，逐次请求按模型、输入、输出、缓存读取及写入的公开单价计算，再汇总。推理 Token 计入输出，估算结果标注「按公开价格估算 · 非实际扣款」。
- 首次需要估算时，宿主使用随包的 [公开价格快照](assets/provider-pricing.json)，并在后台检查价格和汇率。任一项更新成功后，满一天再按需检查。两项都未更新时沿用已有数据，满一小时后在下一次估算时重试。
- 缺少任一请求的用量或有效价格时显示“费用暂不可用”，不把未知当作零；临时接口请求失败可重试。

**Token 模式**只累计本轮原生输入＋输出＋缓存读取＋缓存写入，推理用量不再加一次；不依赖费用插件或价格表。字幕示例为“MAN！本轮用了 1,234 个 Token！”，语音使用同一整数与 token/tokens 单位。缺失用量时不会冒报零。

## 没有声音？

先点击 **试听**，检查系统音量和浏览器是否静音。音频加载或播放失败时，可点提醒里的 **重试**。页面应保持前台；切走后不会补播一串历史提醒。
