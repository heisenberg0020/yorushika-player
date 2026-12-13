<div align="center">

# Yorushika Player

<img src="src/desktop/assets/elma.svg" width="128" alt="Elma">

**A place for the sounds you love.**<br>
A local-first Windows / Linux music player centered on ヨルシカ and your own collection.

[简体中文](README.md) · [English](README.en.md)

[Download for Windows](https://github.com/Asuka-deer715/yorushika-player/releases) · [Getting started](#getting-started) · [Features](#features) · [Development](#development) · [Report an issue](https://github.com/Asuka-deer715/yorushika-player/issues)

</div>

![Player home screen](docs/player-home-20261210.png)

> Latest preview: **v0.1.3 · beta-20261210-r4**. Windows x64 installer: **209.2 MiB**; installed application: approximately **632.4 MiB**. Feedback is welcome through Issues.

## New in v0.1.4-rc.1

- Complete audio-file caching (256 MiB total budget), byte-range seeking and bounded recovery for stalled online seeks; account permissions still apply.
- Correct unravel / ASH Remix identity and version matching, Kugou FileHash parsing and two verified official release covers.
- A heart on the playback screen saves local or online songs to your local Liked Songs collection, preserving exact IDs across restarts without changing provider favorites.
- Current home, account, seek appearance and manuscript scene refinements. Provider entitlements still apply; artwork is not fabricated for works without a verified standalone cover.

## New in v0.1.3

- NetEase, QQ Music and Kugou accounts, search and playlists, with configurable source order and recovery through other signed-in providers. Explicit valid selections play directly; recovery distinguishes artists and versions.
- Online lyrics, timing offsets and bookmark recovery; persistent artwork and a fix for NetEase covers whose MIME headers disagree with their actual image format.
- Official NetEase Listen Together rooms. Each participant obtains audio independently; explicit playback operations are synchronized without repeatedly seeking to delayed heartbeat positions. Local tracks must be matched to NetEase songs; local audio files are never shared.
- Bilibili official login and video playback, lyric sharing cards, gallery favorites and associated songs, inline story clips and manuscript-style playback scenes.
- Reduced canvas and high-refresh rendering overhead for the spring sakura theme; continuous rendering stops while paused or hidden. Volume and mute settings persist.

Validation: build, static checks, 204 tests, theme/source-routing checks and offline packaged-app startup. Provider permissions, networks and device performance can still vary.

## Getting started

1. Download the `Yorushika-0.1.4-rc.1-setup.exe` installer from [Releases](https://github.com/Asuka-deer715/yorushika-player/releases/tag/v0.1.4-rc.1). Fully exit the old player before upgrading.
2. Install and launch the player, then import media or open your profile to connect music accounts.
3. Open the full player from the playback bar. Configure fonts, colors, lyrics and the intro in Settings.

The unsigned installer includes the runtime, FFmpeg and selected offline fonts. No Node.js or terminal is required. Imported media remains in place; personal media, account credentials and user databases are excluded from the installer.

## Features

These features describe v0.1.3. Online availability depends on provider APIs, network conditions and account permissions.

<table>
<tr>
<td width="50%" valign="top"><h3>🎵 Organize local media</h3><p>Import and manage audio and video separately, search and rename entries, and relink moved files. Your original media stays in place.</p></td>
<td width="50%" valign="top"><h3>📚 Explore Yorushika releases</h3><p>Browse the band, n-buna, suis and selected collaborations. Match local tracks or assign them manually; unmatched audio stays under Other. Link your own local music videos to tracks.</p></td>
</tr>
<tr>
<td valign="top"><h3>📝 Make personal playlists</h3><p>Browse personal playlists, choose local songs in a separate picker, remove tracks, and arrange them manually or by date added. Add songs from their More menu or the player, and customize playlist names and covers.</p></td>
<td valign="top"><h3>▶️ Choose how to listen</h3><p>Use the playback queue with sequential, repeat-all, repeat-one or shuffle modes. Control volume and mute, restore your last session, or keep listening with the compact player and system tray.</p></td>
</tr>
<tr>
<td valign="top"><h3>💬 Follow the lyrics</h3><p>Import LRC/TXT lyrics, show original text, translations and romanization, adjust their font sizes independently, and click a line to seek. Desktop lyrics and per-version timing adjustments are available.</p></td>
<td valign="top"><h3>🎬 Watch or just listen</h3><p>Play local MVs and live videos in split, background or fullscreen layouts. Select embedded text, ASS/SSA or common PGS image subtitles; styled and image tracks are prepared with a progress indicator and cached.</p></td>
</tr>
<tr>
<td valign="top"><h3>🎨 Personalize the space</h3><p>Choose a preset or custom palette, adjust typography and entrance effects, and rotate official artwork or your own cropped images on the home page.</p></td>
<td valign="top"><h3>🔎 Find lyrics and artwork</h3><p>Newly imported audio can be matched against NetEase lyrics and artwork; Online links also offers manual lookup and association. Ambiguous results do not automatically overwrite existing data. Availability depends on the provider and network.</p></td>
</tr>
</table>

A draggable story timeline connects releases, dates and story details, with animations revealed during browsing and an option to skip them. The gallery separates official covers, collaborations, exhibitions, personal collections and fan art; personal images stay on the device. The interface offers Chinese, Japanese and English, and the onboarding guide can be reopened from Settings.

NetEase, QQ Music and Kugou support account access, search and playlist playback. Manage accounts and source order in your profile. Credentials are encrypted locally; playback requires entitlement to full tracks. There is no VIP/copyright bypass or preview playback. Bilibili uses official login and playback; available quality depends on the video and account.

Video import accepts ordinary files or a Bilibili download cache directory. Bilibili cache conversion and embedded image/styled subtitles use FFmpeg. The current packaging script bundles a developer-provided FFmpeg executable; older published previews may not include it. End users do not need to install `ffprobe`.

## Usage

- **Song atlas** — Open a track on *だから僕は音楽を辞めた* or *エルマ* to bookmark a page, revisit a discovered chapter, or see related films. Matching track numbers aid navigation. Turning a page never unlocks a chapter.
- **Song films** — Choose MV on the player bar or Films beside an album track. Preview a version, then close to resume the song. Stars stay on this device. Use `Artist - Title [LIVE 2024 Show]` for local recordings or link them manually in the video list.
- **Lyrics and artwork**: play a local track and search under Online links. Local lyric import is in Settings; MV lyric timing can be adjusted from the player bar. Online services can change or become unavailable.
- **Bilibili cache**: select the download directory, then an output directory. Original cache files are retained; large videos need sufficient disk space.
- **Embedded subtitles**: select a track on the player screen. Image and ASS/SSA subtitles are cached on first preparation; time depends on video duration, resolution and hardware. The original video is not modified. Special ASS fonts may differ if they are not available locally.
- **Desktop lyrics**: use the lyrics button in the playback bar to show or hide the transparent window; its appearance controls offer horizontal and vertical layouts.
- **Lyric bookmarks**: save the current lyric in the player; the sidebar cycles through saved lines and opens a management view.
- **Player appearance**: Settings → Playback offers a custom seek-thumb image, track colors, spectrum and breathing glow. Volume opens in a vertical popup.
- **Sidebar**: use its menu button to collapse or expand it.
- **Gallery**: add images under your collection or fan art. Official images require a network connection on first viewing and are cached locally after retrieval.
- **Data location**: packaged builds default to the current user's application-data directory; development builds use `.runtime/` in the project. Relink files after moving them.

## Work in progress

Release data, official MV coverage, matching accuracy, codec compatibility and signed distribution remain in progress. Main screens support Chinese, Japanese and English; upstream messages may use their original language. Music accounts and official Listen Together integration are experimental and may be affected by upstream changes, expired sessions or permissions.

## Development

Node.js 24+ is required. Commands use the user's normal system defaults; developers can choose their own project and cache locations.

```powershell
npm install
npm start
npm test
python scripts/check_theme_consistency.py
python scripts/check_source_routing.py
# Before packaging, point YORUSHIKA_FFMPEG to an existing ffmpeg.exe
$env:YORUSHIKA_FFMPEG = "<full path to your ffmpeg.exe>"
npm run package:win
```

Linux development and packaging (x64 / arm64; uses system `ffmpeg` on `PATH` by default, or bundles `YORUSHIKA_FFMPEG` if specified):

```bash
npm install
npm start          # or ./start.sh
npm test
python3 scripts/check_theme_consistency.py
python3 scripts/check_source_routing.py
# Optional: bundle a specific ffmpeg binary; omit to use system ffmpeg
# export YORUSHIKA_FFMPEG="/usr/bin/ffmpeg"
npm run package:linux
```


Source files are grouped by feature: `src/desktop/` contains player, lyrics, playlists, catalog, video and settings UI; `src/main/` contains the library, collection, online services, subtitles and window management; `src/shared/` holds shared types and utilities. Build scripts and tests live in `scripts/` and `tests/`.

`start.cmd` is for source development. The locally built `Yorushika-Dev.exe` starts the source build without a console and still requires Node.js and development dependencies; its source is `scripts/source-launcher.cs`. Regular users should use the complete package from Releases. `font-candidates/`, `.runtime/`, `.local-electron.json`, and personal media are excluded from the repository.

The current source references `src/renderer/yorushika-official-mark.svg` and `src/renderer/yorushika-official-album.jpeg`; these assets are not included in the public repository. Supply them only after confirming the appropriate rights. Candidate fonts are also excluded. Without those assets, parts of the interface and intro may be incomplete.

## Assets and licensing

Project-owned code is licensed under the [MIT License](LICENSE), permitting use, modification, distribution and commercial use with copyright and permission notices retained. Publishing modified source is not required.

This is an unofficial fan project, not affiliated with ヨルシカ or music platforms. Music, video, lyrics, artwork, trademarks and fonts belong to their respective rights holders and are excluded from this project's MIT grant. Third-party code and dependencies retain their own licenses. MIT does not replace the lyric-card component's AGPL-3.0 license or separately granted author permissions; distributions of the integrated application must still comply with applicable third-party terms. Official release information is available from the [Yorushika website](https://yorushika.com/discography/).

The interface organization takes inspiration from [Twilight Echo](https://github.com/Px-asen/Twilight_Echo); its source code was not copied.

Lyric cards integrate [spacedge / Lyrics 4U](https://github.com/spacedge/lyric-card-generator) with the maintainer's cooperation authorization. Upstream AGPL-3.0 text, attribution and [third-party notices](src/desktop/lyrics/card-generator/THIRD_PARTY_NOTICES.txt) are retained.
