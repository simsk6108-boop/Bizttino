<div align="center">

<img src="assets/banner.svg" alt="bizttino" width="100%"/>

# bizttino

**为学生打造的每周学习计划应用 — 简单、离线、无需注册账号。**

[![Release](https://img.shields.io/github/v/release/simsk6108-boop/bizttino?color=39ed83)](https://github.com/simsk6108-boop/bizttino/releases/latest)
[![Platforms](https://img.shields.io/badge/平台-Android%20%7C%20Windows%20%7C%20macOS%20%7C%20Linux-06142a)](https://github.com/simsk6108-boop/bizttino/releases/latest)
[![Telegram](https://img.shields.io/badge/Telegram-@bisttino-229ED9?logo=telegram&logoColor=white)](https://t.me/bisttino)

[فارسی](README.md) · [English](README.en.md) · [Русский](README.ru.md) · [中文](README.zh-CN.md)

<img src="assets/logo-badge.svg" alt="bizttino 标志" width="180"/>

</div>

## bizttino 是什么？

**bizttino** 是一款帮助你制定每周学习计划的辅助应用。把科目排进一周的表格，为每个学习时段添加备注和任务类型（测试、视频、复习），标记完成状态，锁定计划，然后用实时秒表或手动输入记录每个科目的实际学习时间。最后还可以把计划导出为彩色或省墨的 PDF 打印出来。

只有一个目标：**排好计划，记录时间，拿到 20 分 ✓** —— 满分。

<img src="assets/preview.svg" alt="bizttino 预览" width="100%"/>

## ✨ 功能

- 🗓️ **周六至周五的周计划表**，带波斯历日期，可在不同周之间切换
- 🧩 **点按放置与拖拽**科目块到表格中
- 📚 **预置科目**（数学、波斯语、几何、离散数学、英语、阿拉伯语、宗教、生物、化学、物理），可自由添加或删除
- 🎨 **科目自动配色**，一眼识别
- 🔢 **每天 1–14 个学习时段**，列标题可自定义（时段、节次、区间、场次）
- 📝 **每个时段的备注**，带**测试 / 视频 / 复习**标签和「已完成 ✓」标记；★ 表示该时段有备注
- 🔒 **定稿并锁定计划**，不丢失数据；随时可用「编辑」解锁
- ⏱️ **学习时间记录**：实时秒表、手动输入小时/分钟，或 30 分钟至 2 小时的快捷预设
- 📊 **每日学习总时长**专列汇总
- 📄 **PDF 导出与打印（A4 横向）**：本周或全部周、彩色或省墨、带备注或仅星标
- 📋 **复制上周计划**，一键清空本周
- 💾 **备份与恢复**为文件，方便在设备间迁移数据
- 🌍 **多语言界面**：فارسی、English、中文、हिन्दी、Русский、한국어、日本語
- 🔐 **真正的隐私**：数据只保存在你的设备上（localStorage），无账号、无服务器、无追踪
- 📴 **安装后可离线使用**

## ⬇️ 下载

所有平台的最新版本都在 [Releases](https://github.com/simsk6108-boop/bizttino/releases/latest) 页面：

| 平台 | 文件 | 说明 |
|---|---|---|
| 🤖 Android | `bizttino-android.apk` | 直接安装 APK |
| 🪟 Windows | `bizttino-*-windows-x64.exe` | 便携版，无需安装 |
| 🍎 macOS | `bizttino-*-macos-universal.dmg` | 支持 Intel 与 Apple Silicon |
| 🐧 Linux | `bizttino-*-linux-x64.AppImage` | 可在大多数发行版运行 |
| 🌐 Web / PWA | `app/index.html` | 直接在浏览器中运行 |

> Windows 与 macOS 版本目前未签名，首次启动时 SmartScreen / Gatekeeper 可能弹出警告。在 macOS 上请在 **系统设置 → 隐私与安全性** 中允许运行。

## 🚀 快速开始

1. 在顶部输入你的姓名。
2. 选择时段数量和列标题，点击「应用」。
3. 从科目栏选择科目，点击空格 — 或直接拖拽过去。
4. 点击科目块，添加备注、任务类型和完成标记。
5. 计划完成后，点击**「定稿」**锁定布局。
6. 用秒表或手动输入记录学习时间。
7. 导出 PDF 并打印。

📖 完整图文指南：[bizttino 使用指南](docs/guide.zh-CN.md)

## 🔐 隐私与数据

bizttino 采用 **本地优先（local-first）** 设计：计划、备注和学习时间只保存在你的设备上，绝不上传服务器。使用内置的**备份文件**功能保护数据或迁移到新设备。

## 🛠️ 开发

使用原生 HTML/CSS/JavaScript 编写，通过 Electron（桌面端）和 Capacitor（Android）打包。

```bash
npm install
npm start            # 开发模式运行桌面版
npm run dist:linux   # 构建 AppImage
npm run dist:win     # 构建 Windows exe
npm run dist:mac     # 构建 macOS dmg（需在 macOS 上）
```

所有平台均由 GitHub Actions（[`.github/workflows/build.yml`](.github/workflows/build.yml)）构建并自动发布到 Releases。

## 🗺️ 路线图

- [ ] 每周统计与各科目学习时长图表
- [ ] 学习时段开始提醒通知
- [ ] 可选的跨设备同步
- [ ] 针对不同年级的现成计划模板
- [ ] 上架应用商店

## 🧑‍💻 用作模板

完整源代码都在这个仓库中，任何人都可以借鉴并构建自己的版本。Fork 或克隆仓库，在 `package.json`、`capacitor.config.json` 和 `assets/icon.svg` 中修改名称与图标，然后用「开发」部分的命令为 Android、Windows、macOS 和 Linux 构建。应用本体位于 `app/index.html`，采用 **MIT 许可证**发布。

## 🤝 参与贡献

欢迎在 [Issues](https://github.com/simsk6108-boop/bizttino/issues) 提交问题与想法。贡献代码请先阅读 [CONTRIBUTING.md](CONTRIBUTING.md)。

## 📣 社区

在 Telegram 关注新闻、教程与新版本：**[t.me/bisttino](https://t.me/bisttino)**

<div align="center">

为追求 **20** 分的学生用 ❤️ 打造 ✓

</div>
