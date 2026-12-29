<div align="center">

<img src="assets/banner.svg" alt="bizttino" width="100%"/>

# bizttino

**A weekly study planner for students — simple, offline, and no account required.**

[![Release](https://img.shields.io/github/v/release/simsk6108-boop/bizttino?color=39ed83)](https://github.com/simsk6108-boop/bizttino/releases/latest)
[![Platforms](https://img.shields.io/badge/platforms-Android%20%7C%20Windows%20%7C%20macOS%20%7C%20Linux-06142a)](https://github.com/simsk6108-boop/bizttino/releases/latest)
[![Telegram](https://img.shields.io/badge/Telegram-@bisttino-229ED9?logo=telegram&logoColor=white)](https://t.me/bisttino)

[فارسی](README.md) · [English](README.en.md) · [Русский](README.ru.md) · [中文](README.zh-CN.md)

<img src="assets/logo-badge.svg" alt="bizttino logo" width="180"/>

</div>

## What is bizttino?

**bizttino** is a study-aid app for building your weekly study plan. Place subjects on the weekly grid, add notes and task types (test, video, review) to every study block, mark blocks as done, lock the plan, then track how long you actually study each subject with a live stopwatch or manual entry. Finally, export the plan as a color or printer-friendly PDF.

One goal: **plan your week, track your time, and reach 20 ✓** — the top grade.

<img src="assets/preview.svg" alt="bizttino preview" width="100%"/>

## ✨ Features

- 🗓️ **Saturday–Friday weekly grid** with Jalali dates and week navigation
- 🧩 **Tap-to-place and drag & drop** subject blocks onto the grid
- 📚 **Ready-made subjects** (Math, Persian, Geometry, Discrete Math, English, Arabic, Religion, Biology, Chemistry, Physics) — add or remove your own
- 🎨 **Automatic subject colors** for instant recognition
- 🔢 **1–14 study blocks per day** with customizable column titles (block, period, interval, session)
- 📝 **Notes per block** with **test / video / review** tags and a "done ✓" mark; a ★ means the block has notes
- 🔒 **Finalize & lock the plan** without losing data; unlock anytime with Edit
- ⏱️ **Study-time tracking** per subject: live stopwatch, manual hours/minutes, or presets from 30 minutes to 2 hours
- 📊 **Daily study-time totals** in a dedicated final column
- 📄 **PDF export & print (A4 landscape)**: current week or all weeks, color or ink-saving, with notes or star-only
- 📋 **Copy last week's plan** and clear the current week in one tap
- 💾 **Backup & restore** to a file, to move data between devices
- 🌍 **Multilingual UI**: فارسی, English, 中文, हिन्दी, Русский, 한국어, 日本語
- 🔐 **Real privacy**: data stays on your device (localStorage) — no account, no server, no tracking
- 📴 **Works offline** after installation

## ⬇️ Download

Get the latest build for every platform from [Releases](https://github.com/simsk6108-boop/bizttino/releases/latest):

| Platform | File | Notes |
|---|---|---|
| 🤖 Android | `bizttino-android.apk` | Direct APK install |
| 🪟 Windows | `bizttino-*-windows-x64.exe` | Portable, no installation |
| 🍎 macOS | `bizttino-*-macos-universal.dmg` | Intel & Apple Silicon |
| 🐧 Linux | `bizttino-*-linux-x64.AppImage` | Runs on most distributions |
| 🌐 Web / PWA | `app/index.html` | Runs directly in the browser |

> Windows and macOS builds are currently unsigned, so SmartScreen / Gatekeeper may warn on first launch. On macOS, allow the app under **System Settings → Privacy & Security**.

## 🚀 Quick start

1. Enter your name at the top.
2. Choose the number of blocks and column title, then tap Apply.
3. Pick a subject from the subject bar and tap an empty cell — or drag & drop it.
4. Tap a block to add notes, task type (test/video/review), and the done mark.
5. When the plan is complete, tap **Finalize** to lock the layout.
6. Track study time per subject with the stopwatch or manual entry.
7. Export a PDF and print it.

📖 Full illustrated guide: [bizttino user guide](docs/guide.en.md)

## 🔐 Privacy & data

bizttino is **local-first**: your plan, notes, and study times are stored only on your device and never sent to a server. Use the built-in **backup file** to protect your data or move it to a new device.

## 🛠️ Development

Built with vanilla HTML/CSS/JavaScript, packaged with Electron (desktop) and Capacitor (Android).

```bash
npm install
npm start            # run the desktop app in development
npm run dist:linux   # build AppImage
npm run dist:win     # build Windows exe
npm run dist:mac     # build macOS dmg (on macOS)
```

All platforms are built by GitHub Actions ([`.github/workflows/build.yml`](.github/workflows/build.yml)) and published to Releases automatically.

## 🗺️ Roadmap

- [ ] Weekly statistics and per-subject study charts
- [ ] Study-block reminder notifications
- [ ] Optional cross-device sync
- [ ] Ready-made plan templates for different grades
- [ ] App-store releases

## 🧑‍💻 Use it as a template

The complete source code is in this repository so anyone can learn from it and build their own version. Fork or clone the repo, change the name and icon in `package.json`, `capacitor.config.json` and `assets/icon.svg`, then build for Android, Windows, macOS and Linux with the commands in the Development section. The app itself lives in `app/index.html` and is released under the **MIT License**.

## 🤝 Contributing

Bug reports and ideas are welcome in [Issues](https://github.com/simsk6108-boop/bizttino/issues). See [CONTRIBUTING.md](CONTRIBUTING.md) to contribute code.

## 📣 Community

Follow news, tutorials, and new releases on Telegram: **[t.me/bisttino](https://t.me/bisttino)**

<div align="center">

Made with ❤️ for students aiming for **20** ✓

</div>
