# CineArt Studio

面向影视美术团队的跨端前期美术概念设计、分场美术管理、实景堪景地图板、影视图库聚合检索与可编辑 `.pptx` 方案输出工作台。

- **下载安装**：[https://bantianyinshi647-cmd.github.io/CineArt-Studio-Releases/](https://bantianyinshi647-cmd.github.io/CineArt-Studio-Releases/)
- **全部版本 / 历史安装包**：[Releases](https://github.com/bantianyinshi647-cmd/CineArt-Studio-Releases/releases)
- **更新日志**：[CHANGELOG.md](./CHANGELOG.md)

## 下载

| 平台 | 文件 | 说明 |
|---|---|---|
| Windows 10/11 x64 | `CineArt-Studio_V{版本}_Setup.exe` | 安装版，**支持自动更新** |
| Windows 10/11 x64 | `CineArt-Studio_V{版本}_Portable.exe` | 便携版，双击即用，不自动更新 |

> 安装包未做代码签名，首次运行如出现 SmartScreen「未知发布者」提示：更多信息 → 仍要运行。

## 数据与更新

- 安装版数据目录：`%APPDATA%\CineArt-Studio\CineArt-Storage`；便携版在 `exe` 同级 `CineArt-Storage\`。
- 覆盖安装或自动升级**不会覆盖**已有项目、图片、API Key 与拆场训练样本。
- 安装版启动 5 秒后自动检查更新；发现新版本时顶栏出现「发现新版本」按钮，下载完成后可一键重启安装。

## 关于本仓库

本仓库是 **CineArt Studio 的公开分发库**：只存放安装包 Release 与下载页源文件（`site/`），不包含应用源码。应用源码为私有仓库，安装包按 MIT 许可分发。

## License

[MIT](./LICENSE)
