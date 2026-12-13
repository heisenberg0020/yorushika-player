<div align="center">

<h1>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="src/desktop/assets/handwritten-wordmark-light.png">
    <source media="(prefers-color-scheme: light)" srcset="src/desktop/assets/handwritten-wordmark-ink.png">
    <img src="src/desktop/assets/handwritten-wordmark-ink.png" width="560" alt="Yorushika Player">
  </picture>
</h1>

<img src="src/desktop/assets/elma.svg" width="128" alt="Elma">

**为喜欢的声音留一个位置。**<br>
一个围绕ヨルシカ及个人收藏的 Windows / Linux 本地音乐播放器。

[![GitHub Release](https://img.shields.io/github/v/release/Asuka-deer715/yorushika-player?label=release)](https://github.com/Asuka-deer715/yorushika-player/releases) ![Windows x64](https://img.shields.io/badge/Windows-x64-356d8b) ![QQ 群 671581324](https://img.shields.io/badge/QQ%E7%BE%A4-671581324-12B7F5) [![License MIT](https://img.shields.io/badge/license-MIT-65717b)](LICENSE)

**QQ 交流群：671581324** · 欢迎交流使用体验与反馈问题
[简体中文](README.md) · [English](README.en.md)

[下载 Windows 版](https://github.com/Asuka-deer715/yorushika-player/releases) · [快速开始](#快速开始) · [功能一览](#功能一览) · [开发者文档](docs/developer/README.md) · [开发](#开发) · [问题反馈](https://github.com/Asuka-deer715/yorushika-player/issues)

</div>

![播放器主页截图](docs/player-home-20261210.png)

> 最新版本：**v0.1.7**。Windows x64 安装包可在 Releases 下载；Linux 版本仍在完善和验证。

## 最新版本亮点

- 本地歌单支持在线歌曲；网易云、QQ 音乐与酷狗提供账号接入。
- 改善在线歌曲匹配与 MV 查找，并支持在设置中检查更新。
- 合并社区贡献的 Linux 支持；修复部分隐藏内容的解锁条件。

[查看完整更新日志](CHANGELOG.md)

## 快速开始

1. 在 [Releases](https://github.com/Asuka-deer715/yorushika-player/releases) 下载最新的 Windows 安装包。升级前请完全退出旧版。
2. 运行安装器并启动播放器，在「导入与整理」选择本地媒体，或点击左上角头像管理音乐账号。
3. 点击播放栏打开完整播放页，在设置里调整字体、配色、歌词和开场动画。

安装包内含运行环境、FFmpeg 与已确认的离线字体，不需要安装 Node.js 或运行命令。安装器未签名。音乐和视频默认保留在原位置，应用保存文件关联；安装包不包含个人媒体、账号凭据或用户数据库。

## 功能一览

在线能力受平台接口、网络与账号权限影响；只播放账号有权访问的内容。

<table>
<tr>
<td width="50%" valign="top"><h3>🎵 本地音乐与视频</h3><p>导入歌曲、MV 和现场视频，管理与搜索本地收藏；文件移动后可重新关联，原始媒体保留在原位置。</p></td>
<td width="50%" valign="top"><h3>☁️ 多平台在线听歌</h3><p>接入网易云音乐、QQ 音乐与酷狗音乐，在「我的主页」管理账号和音源优先级；缺源时尝试已登录平台的同曲同版本音源。</p></td>
</tr>
<tr>
<td valign="top"><h3>📚 夜鹿作品目录</h3><p>浏览ヨルシカ、n-buna、suis 及合作作品；本地曲库优先，未导入的曲目可尝试在线收听。</p></td>
<td valign="top"><h3>📝 歌单与我喜欢</h3><p>将本地与在线歌曲加入个人歌单，手动调整顺序、设置封面；在播放页点击爱心收藏喜欢的歌曲。</p></td>
</tr>
<tr>
<td valign="top"><h3>▶️ 播放与继续聆听</h3><p>支持顺序播放、列表循环、单曲循环和随机播放，保留播放状态、音量与静音设置；也可使用精简模式和系统托盘。</p></td>
<td valign="top"><h3>🎧 一起听</h3><p>通过网易云账号与朋友一起听，使用各自有权访问的音源，主要同步切歌、播放状态和主动调整的进度。</p></td>
</tr>
<tr>
<td valign="top"><h3>💬 歌词与留住的一句</h3><p>显示歌词原文、翻译和罗马音，支持桌面歌词、时间偏移与歌词跳转；收藏喜欢的句子并生成分享卡片。</p></td>
<td valign="top"><h3>🎬 MV 与在线视频</h3><p>播放本地及平台可用 MV，切换画面布局；支持 B 站官网登录和播放，以及部分内嵌字幕轨道。</p></td>
</tr>
<tr>
<td valign="top"><h3>🌙 主题与沉浸场景</h3><p>选择预设或自定义配色，调整字体与动画；在播放页体验月步、原稿墨流、胶片等不同场景。</p></td>
<td valign="top"><h3>📖 故事时间线与书架</h3><p>随歌曲拾起故事篇章，浏览作品线索与歌词背后的文学原典，也可以记录自己的故事和播放片段。</p></td>
</tr>
<tr>
<td valign="top"><h3>🖼️ 美术馆与收藏</h3><p>浏览官方封面、联动与展览，收藏或添加个人图片；可识别关联歌曲的作品支持直接播放。</p></td>
<td valign="top"><h3>🔄 检查更新</h3><p>在设置中检查和下载新版本，收到更新提示后由自己决定是否安装。</p></td>
</tr>
</table>

登录与在线播放受平台服务变化、账号状态和网络影响。B 站画质由视频及账号权限决定；一起听使用各自的音源，不会把本地音频文件传给好友。
## 使用说明

- **作品图录**：从《だから僕は音楽を辞めた》或《エルマ》的曲目行打开。可按曲序翻页、对照另一张专辑的同序曲目、收藏展签，或前往故事时间线与歌曲影像。浏览不会解锁故事，同序仅用于导航。
- **歌曲影像**：从播放栏的「MV」或专辑曲目旁的「影像」挑选版本。预览期间歌曲暂停，关闭后回到原进度。星标只保存在本机。文件名可用 `歌手 - 歌名 [LIVE 2024 演出名]`，手动关联请展开「手动选择其他本地视频」。
- **歌词与封面**：播放本地歌曲后，在「在线链接」搜索；本地歌词导入位于「设置」，MV 歌词偏移可在播放栏调整。网络服务可能变更或不可用。
- **B 站缓存**：选择下载目录，再选择转换结果的保存目录。原缓存保持不变；较大的视频需要足够的磁盘空间。
- **内嵌字幕**：在播放页选择字幕轨道。图片及 ASS／SSA 字幕首次会生成本地缓存，处理时间取决于视频时长、分辨率和电脑性能；视频本身不会被修改。特殊字体的 ASS 效果可能受本机可用字体影响。
- **桌面歌词**：点击播放栏的“词”按钮显示或关闭；歌词背景透明，可在浮窗外观中切换横排或竖排。
- **歌词书签**：播放页可以收藏当前歌词；侧栏“留住的一句”轮换展示，点击进入管理页播放或移除。
- **播放栏个性化**：在“设置 → 播放”中可设置进度滑块图片、轨道颜色、频谱及呼吸光晕；音量按钮展开竖向控制。
- **侧栏**：点击侧栏顶部的菜单按钮可收起或展开。
- **画廊**：可在“我的收藏”或“同人图”中添加图片；官方图片首次展示需要网络，成功获取后缓存在本机。
- **数据位置**：打包版默认使用当前用户的应用数据目录；开发版使用项目内 `.runtime/`。移动源文件后需要重新关联。

## 尚在完善

完整发行资料与官方 MV 名单、作品匹配准确性、完整音视频格式兼容性及正式签名发布仍在完善。中日英界面已接入主要页面，平台或系统返回的信息可能仍使用原语言。三平台账号及官方一起听属于实验性接入；上游接口变动、登录过期或权限限制可能导致不可用。

## 开发

需要 Node.js 24+。以下命令使用各用户系统的默认位置；开发目录和缓存可按个人环境配置。

```powershell
npm install
npm start
npm test
python scripts/check_theme_consistency.py
python scripts/check_source_routing.py
# 打包前，将 YORUSHIKA_FFMPEG 指向本机已有的 ffmpeg.exe
$env:YORUSHIKA_FFMPEG = "<你的 ffmpeg.exe 完整路径>"
npm run package:win
```

Linux 开发与打包（支持 x64 / arm64，默认使用系统 `PATH` 中的 `ffmpeg`，也可通过 `YORUSHIKA_FFMPEG` 随包打包）：

```bash
npm install
npm start          # 或运行 ./start.sh
npm test
python3 scripts/check_theme_consistency.py
python3 scripts/check_source_routing.py
# 可选：随包打包指定 ffmpeg；不设置则运行时调用系统 ffmpeg
# export YORUSHIKA_FFMPEG="/usr/bin/ffmpeg"
npm run package:linux
```


源码按功能组织：`src/desktop/` 包含播放、歌词、歌单、作品、视频和设置等界面模块；`src/main/` 包含媒体库、收藏、在线服务、字幕和窗口管理；`src/shared/` 保存共享类型与工具。`scripts/` 和 `tests/` 分别存放构建脚本和测试。

`start.cmd` 仅用于源码开发。Windows 用户也可以使用本机编译的 `Yorushika-Dev.exe` 无命令行启动源码版；该启动器需要本机 Node.js 和项目开发依赖，不是普通用户的应用包。启动器源码位于 `scripts/source-launcher.cs`，普通用户请使用 Releases 中的完整应用包。项目内 `font-candidates/`、`.runtime/`、`.local-electron.json` 和用户媒体不提交仓库。

源码界面目前引用的官方标志和专辑图像位于 `src/renderer/yorushika-official-mark.svg` 与 `src/renderer/yorushika-official-album.jpeg`，这两项不包含在公开仓库中；在确认使用权限后需自行提供。字体候选同样不随源码仓库发布。缺少这些素材时，界面或开场画面可能不完整。

## 素材与许可

本项目自有代码采用 [MIT 许可证](LICENSE)，允许使用、修改、分发及商用，需保留版权与许可声明；不要求公开修改后的源码。

这是非官方粉丝项目，与ヨルシカ及音乐平台没有官方关联。音乐、视频、歌词、封面、商标和字体的权利属于各自权利人，不在本项目 MIT 授权范围内。第三方代码及依赖保留各自许可证；MIT 不替代歌词卡片组件的 AGPL-3.0 或作者另行提供的授权，分发集成版本仍需遵守适用的第三方条件。官方发行资料可查阅 [ヨルシカ官方网站](https://yorushika.com/discography/)。

界面组织参考 [Twilight Echo](https://github.com/Px-asen/Twilight_Echo)，未复制其源代码。

歌词分享卡片集成 [spacedge / Lyrics 4U](https://github.com/spacedge/lyric-card-generator)，已获维护者合作授权；保留上游 AGPL-3.0 文本、署名及第三方声明，见 [组件声明](src/desktop/lyrics/card-generator/THIRD_PARTY_NOTICES.txt)。

## 一起完善播放器

这个项目还有许多地方需要打磨。如果你发现歌曲播放异常、界面问题，或者有想尝试的新点子，可以到 [Issues](https://github.com/Asuka-deer715/yorushika-player/issues) 留下描述；也可以在 QQ 群 **671581324** 和大家聊聊。

想动手改进项目的话，可以从[开发者文档](docs/developer/README.md)了解项目结构，再参考[贡献指南](CONTRIBUTING.md)提交 Pull Request。我们欢迎不同平台的适配；macOS 支持目前仍在探索中，尚未合入主线。

## 致谢

感谢 [Close245](https://github.com/Close245) 为项目贡献 Linux 支持。

感谢每一位提出建议、反馈问题、参与测试和帮助完善项目的朋友！