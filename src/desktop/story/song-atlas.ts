import { releases, type Release } from '../catalog/catalog-data.js';
import { interfaceLanguage, t } from '../localization/i18n.js';
import { chapters } from './story-timeline.js';
import { loadStoryUnlockState, resolveStoryDiscovery } from './story-unlock.js';

interface AtlasActions {
  openRelease(id: string): void;
  openStory(): void;
  showFilms?(releaseId: string, track: string): void;
}

// A facing page is the same track number on the other record, not a claim of a plot connection.
const albums = releases.filter(album => album.id === '6' || album.id === '2');
// Resolve aliases only when someone opens the exhibition, never on player startup.
function buildPages() {
  return albums.flatMap(album => album.tracks.map((track, index) => ({
    album, track, index, key: JSON.stringify([album.id, track]),
    chapterKey: resolveStoryDiscovery(track).chapters[0],
  })));
}
type Page = ReturnType<typeof buildPages>[number];
let pages: Page[] | undefined;
function exhibition() {
  return pages ??= buildPages();
}
const storageKey = 'song-atlas-bookmarks-v1';

function findPage(releaseId: string, track: string) {
  return exhibition().find(page => page.album.id === releaseId && page.track === track);
}

export function hasSongAtlas(releaseId: string, track: string): boolean {
  return albums.some(album => album.id === releaseId && album.tracks.includes(track));
}

export function atlasSpread(releaseId: string, track: string) {
  const page = findPage(releaseId, track);
  if (!page) return null;
  const facing = exhibition().find(other => other.album !== page.album && other.index === page.index);
  const unlocked = loadStoryUnlockState().chapters[page.chapterKey];
  const chapter = unlocked ? chapters.find(item => item.key === page.chapterKey) : undefined;
  const related = chapter ? exhibition().filter(other => other !== page && other.chapterKey === chapter.key) : [];
  return { page, facing, chapter, related };
}

export function atlasBookmarks() {
  try {
    const keys: unknown = JSON.parse(localStorage.getItem(storageKey) ?? '[]');
    return Array.isArray(keys) ? exhibition().filter(item => keys.includes(item.key)) : [];
  } catch {
    return [];
  }
}

export function toggleAtlasBookmark(releaseId: string, track: string) {
  const page = findPage(releaseId, track);
  if (!page) return;
  const saved = new Set(atlasBookmarks().map(item => item.key));
  if (saved.has(page.key)) saved.delete(page.key);
  else saved.add(page.key);
  localStorage.setItem(storageKey, JSON.stringify([...saved]));
}

const number = (n: number) => String(n).padStart(2, '0');
function text(zh: string, ja: string, en: string) {
  const language = interfaceLanguage();
  return language === 'ja' ? ja : language === 'en' ? en : t(zh);
}

function element<K extends keyof HTMLElementTagNameMap>(tag: K, name: string, label?: string) {
  const el = document.createElement(tag);
  el.className = 'atlas-' + name;
  if (label) el.textContent = label;
  return el;
}

function button(name: string, label: string, action: () => void) {
  const el = element('button', name, label);
  el.type = 'button';
  el.dataset.atlasAction = name;
  el.onclick = action;
  return el;
}

// Complementary woodcut-style plates: telegraph lines over a bay / moonlit chapel.
function plate(album: Release) {
  const scene = element('div', 'plate');
  scene.setAttribute('aria-hidden', 'true');
  const skyline = album.id === '6'
    ? '<path d="M40 200 46 35h4l-2 165ZM128 179l1-98h3l1 98Z" fill="currentColor"/>' +
      '<path stroke-width="2" d="M26 49h43M33 63h29M117 90h26M120 99h20"/>' +
      '<path d="M-8 23Q26 47 29 48Q97 91 119 90Q211 123 348 91M-5 12Q48 46 65 48Q113 86 141 90Q300 109 365 57M-5 41Q17 55 34 63Q94 103 121 99Q230 139 365 125"/>'
    : '<path d="M238 154v-29l9-34 9 34v7l23 12v10Zm8-63V79m-5 5h10M230 154v-24l-9 24Zm63 0-7-20-7 20Zm14 0-9-29-6 29Z" fill="currentColor"/>' +
      '<path d="M248 129v6m-6 13h3m16 0h4" stroke="var(--atlas-paper)" stroke-width="3"/>';
  scene.innerHTML = `<svg viewBox="0 0 360 200" fill="none" stroke="currentColor" stroke-width=".95">
    <circle cx="202" cy="86" r="37" fill="currentColor" opacity=".17"/>
    <path d="M-1 117Q45 113 74 127T150 134Q186 127 216 143L272 154H0Z" fill="currentColor" opacity=".18"/>
    <path d="M361 113 321 130 297 134 284 144 255 151 239 156H361ZM0 131 27 137 71 141 95 149 119 152 146 157H0Z" fill="currentColor" opacity=".36"/>
    <path d="M0 156H360M9 161h83m50 0h32m15 0h40m19 0h88M42 166h48m-65 3h39m11 6h43m-39 5h17m92-13h26m-40 4h20m6 0h17m-23 5h19m40-5h56m-21-4h43m-111 15h46m-95 0h29m6 5h40m-100 0h28M0 76h62m-9 4h65m18-38h32m50 46h54m-12-4h76M99 60q4-3 7 2 3-7 10-7m8-8q5-2 9 2 2-5 9-6"/>
    <path d="M0 163 36 171 58 178 89 182 112 191 152 197 174 200H0ZM360 170 332 173 293 185 275 192 236 200H360Z" fill="currentColor"/>
    ${skyline}
  </svg>`;
  return scene;
}

export function openSongAtlas(releaseId: string, track: string, actions: AtlasActions): void {
  if (!hasSongAtlas(releaseId, track) || document.querySelector('dialog.song-atlas[open]')) return;
  const dialog = document.createElement('dialog');
  dialog.className = 'song-atlas';
  dialog.setAttribute('aria-labelledby', 'atlas-heading');
  const header = element('div', 'header');
  const book = element('div', 'book');
  const title = element('h2', 'heading', text('作品图录', '作品図録', 'Song atlas'));
  title.id = 'atlas-heading';
  const marks = element('details', 'marks');
  const summary = element('summary', 'summary');
  const list = element('div', 'saved');
  marks.append(summary, list);
  const close = button('close', '×', () => dialog.close());
  close.setAttribute('aria-label', t('关闭'));
  close.autofocus = true;
  header.append(title, marks, close);
  const notice = element('div', 'notice');
  notice.setAttribute('role', 'status');
  dialog.append(header, notice, book);

  function turn(page: Page) {
    releaseId = page.album.id;
    track = page.track;
    marks.open = false;
    render();
    dialog.scrollTop = 0;
    book.querySelector<HTMLElement>('h3')?.focus({ preventScroll: true });
  }

  function link(page: Page, name: string, label: string) {
    const row = button(name, label, () => turn(page));
    row.dataset.atlasTrack = page.track;
    return row;
  }

  function render() {
    const current = atlasSpread(releaseId, track)!;
    const { page, chapter, related, facing } = current;
    const { album, index } = page;
    notice.textContent = '';
    const left = element('section', 'left');
    const meta = element('div', 'meta', album.date.replaceAll('-', '.'));
    meta.append(element('span', 'number', number(index + 1) + ' / ' + album.tracks.length));
    const heading = element('h3', 'track', track);
    heading.tabIndex = -1;
    heading.lang = 'ja';
    const release = button('release', album.name + '  ↗', () => {
      dialog.close();
      actions.openRelease(album.id);
    });
    release.title = text('进入专辑', 'アルバムを開く', 'Open album');
    const actionsRow = element('div', 'actions');
    const save = button('save', '', () => {
      try {
        toggleAtlasBookmark(releaseId, track);
        refreshBookmarks();
        notice.textContent = '';
      } catch {
        notice.textContent = text('展签保存失败，请检查本地存储。', 'しおりを保存できません。', 'Could not save the bookmark locally.');
      }
    });
    function refreshBookmarks() {
      const saved = atlasBookmarks();
      const active = saved.includes(page);
      save.setAttribute('aria-pressed', String(active));
      save.textContent = active ? text('已收藏展签', '保存済み', 'Bookmarked') : text('收藏展签', 'しおりを挟む', 'Bookmark');
      summary.textContent = text('我的展签', 'しおり', 'Bookmarks') + ' · ' + saved.length;
      list.replaceChildren(...saved.map(item => link(item, 'saved-track', item.track)));
      if (!saved.length) list.textContent = text('尚未收藏展签', 'しおりはありません', 'No bookmarks yet');
    }
    refreshBookmarks();
    actionsRow.append(save);
    const { showFilms } = actions;
    if (showFilms) {
      actionsRow.append(button('films', text('MV 与现场', 'MV とライブ', 'MV & Live'), () => {
        // Keep the spread open so leaving the screening returns to this exact page.
        showFilms(album.id, page.track);
      }));
    }
    left.append(meta, plate(album), heading, release, actionsRow);

    const right = element('section', 'right');
    if (chapter) {
      right.append(element('span', 'label', chapter.label), element('h4', 'chapter', chapter.title),
        element('p', 'excerpt', chapter.text));
      if (chapter.note) right.append(element('p', 'note', chapter.note));
      const sources = element('div', 'sources', text('粉丝整理 · 参考', 'ファン編集 · 参考', 'Fan notes · Sources'));
      for (const source of chapter.sources) {
        sources.append(button('source', source.label + ' ↗', async () => {
          try {
            await window.storySources.open(source.url);
          } catch {
            notice.textContent = text('暂时无法打开资料。', '資料を開けません。', 'Could not open the source.');
          }
        }));
      }
      right.append(sources);
    } else {
      const letter = element('div', 'letter');
      letter.setAttribute('aria-hidden', 'true');
      letter.innerHTML = `<svg viewBox="0 0 130 80" fill="none" stroke="currentColor" stroke-linejoin="round">
        <path d="M18 7h102v66H18zM18 7l51 39 51-39M18 73l44-33m14 0 44 33"/>
        <circle cx="69" cy="43" r="8" fill="var(--surface)"/>
        <circle cx="69" cy="43" r="5" stroke-dasharray="1 2"/>
        <path d="M1 15h34M6 20h34m-22 5h10"/>
      </svg>`;
      right.append(letter, element('span', 'label', text('尚未拾得', '未発見', 'Undiscovered')),
        element('h4', 'chapter', text('未拆的信', '未開封の手紙', 'An unopened letter')),
        element('p', 'excerpt', text('聆听这首歌，拾得它所在的篇章。', 'この曲を聴くと、物語の一章が開きます。', 'Listen to this song to reveal its chapter.')));
    }
    right.append(button('story', t('故事时间线') + '  →', () => {
      dialog.close();
      actions.openStory();
    }));
    if (related.length) {
      const links = element('div', 'related', text('同章曲目', '同じ章の曲', 'In this chapter'));
      for (const item of related) links.append(link(item, 'sibling', item.track));
      right.append(links);
    }
    if (facing) {
      const next = link(facing, 'facing', text('另一张唱片', 'もう一枚のアルバム', 'Other album') + ' · ' + number(index + 1));
      next.append(element('strong', 'peer', facing.track + '  →'));
      right.append(next);
    }

    const side = element('div', 'disc');
    for (const item of exhibition().filter(p => p.album === album)) {
      const entry = link(item, 'index', number(item.index + 1));
      entry.title = item.track;
      entry.setAttribute('aria-label', entry.textContent + ' ' + item.track);
      if (item === page) entry.setAttribute('aria-current', 'page');
      side.append(entry);
    }
    book.replaceChildren(left, right, side);
  }

  dialog.addEventListener('click', event => {
    if (!marks.contains(event.target as Node)) marks.open = false;
  });
  dialog.addEventListener('keydown', event => {
    event.stopPropagation();
    if (event.key === 'Escape' && marks.open) {
      event.preventDefault();
      marks.open = false;
      summary.focus();
    }
  });
  function syncChapter() {
    const visible = Boolean(book.querySelector('.atlas-sources'));
    if (visible !== Boolean(atlasSpread(releaseId, track)?.chapter)) {
      const focused = book.contains(document.activeElement);
      render();
      if (focused) book.querySelector<HTMLElement>('h3')?.focus({ preventScroll: true });
    }
  }
  window.addEventListener('story-unlock-updated', syncChapter);
  dialog.addEventListener('close', () => {
    window.removeEventListener('story-unlock-updated', syncChapter);
    dialog.remove();
  }, { once: true });
  render();
  document.body.append(dialog);
  dialog.showModal();
}
