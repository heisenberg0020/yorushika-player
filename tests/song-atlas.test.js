import test from 'node:test';
import assert from 'node:assert/strict';
import { releases } from '../dist/browser/desktop/catalog/catalog-data.js';
import {
  applyStoryDiscovery, STORY_UNLOCK_STORAGE_KEY, resetStoryUnlockState,
} from '../dist/browser/desktop/story/story-unlock.js';
import {
  atlasBookmarks, atlasSpread, hasSongAtlas, toggleAtlasBookmark,
} from '../dist/browser/desktop/story/song-atlas.js';

function storage(context) {
  const values = new Map();
  const prior = Object.getOwnPropertyDescriptor(globalThis, 'localStorage');
  Object.defineProperty(globalThis, 'localStorage', {
    configurable: true,
    value: {
      getItem: key => values.get(key) ?? null,
      setItem: (key, value) => values.set(key, String(value)),
    },
  });
  context.after(() => {
    if (prior) Object.defineProperty(globalThis, 'localStorage', prior);
    else delete globalThis.localStorage;
  });
  return values;
}

test('图录按专辑与正式曲名定位，两张唱片同序曲可往返', context => {
  const values = storage(context);
  const albums = releases.filter(item => ['6', '2'].includes(item.id));
  assert.equal(albums.length, 2);
  for (const album of albums) {
    assert.equal(album.tracks.length, 14);
    album.tracks.forEach((track, index) => {
      assert.ok(hasSongAtlas(album.id, track));
      const { page, facing, chapter, related } = atlasSpread(album.id, track);
      assert.equal(page.index, index);
      assert.equal(facing.index, index);
      assert.notEqual(facing.album, album);
      assert.equal(atlasSpread(facing.album.id, facing.track).facing, page);
      assert.equal(chapter, undefined);
      assert.deepEqual(related, []);
    });
  }
  assert.equal(atlasSpread('6', 'エルマ').facing.track, 'エイミー');
  assert.equal(atlasSpread('2', 'エルマ'), null);
  assert.equal(hasSongAtlas('6', '藍二乗 (LIVE)'), false);
  assert.equal(hasSongAtlas('15', '盗作'), false);
  assert.equal(values.size, 0);
});

test('换页不能解锁章节，已解锁的章节沿用已有故事、来源和关联曲，重置后重新隐藏', context => {
  const values = storage(context);
  applyStoryDiscovery('エルマ');
  const before = values.get(STORY_UNLOCK_STORAGE_KEY);
  const { chapter, related } = atlasSpread('6', 'エルマ');
  assert.equal(chapter.key, 'amy-journey');
  assert.ok(chapter.sources.some(source => source.url.includes('universal-music.co.jp')));
  assert.ok(related.some(item => item.track === 'だから僕は音楽を辞めた'));
  assert.equal(related.every(item => item.chapterKey === chapter.key && item.track !== 'エルマ'), true);
  assert.equal(atlasSpread('2', 'エイミー').chapter, undefined);
  assert.equal(values.get(STORY_UNLOCK_STORAGE_KEY), before);
  resetStoryUnlockState();
  assert.equal(atlasSpread('6', 'エルマ').chapter, undefined);
});

test('展签只记录合法曲目，独立于故事进度、重置和歌曲收藏', context => {
  const values = storage(context);
  toggleAtlasBookmark('2', 'エルマ');
  assert.equal(values.size, 0);
  toggleAtlasBookmark('6', 'エルマ');
  assert.equal(values.size, 1);
  assert.equal(values.has(STORY_UNLOCK_STORAGE_KEY), false);
  toggleAtlasBookmark('2', 'エイミー');
  assert.equal(atlasBookmarks().length, 2);
  toggleAtlasBookmark('6', 'エルマ');
  resetStoryUnlockState();
  assert.deepEqual(atlasBookmarks().map(item => item.track), ['エイミー']);
  const key = [...values.keys()].find(name => name !== STORY_UNLOCK_STORAGE_KEY);
  values.set(key, '{');
  assert.deepEqual(atlasBookmarks(), []);
  values.set(key, JSON.stringify([null, '__proto__', 'foreign', '["6","other"]']));
  assert.deepEqual(atlasBookmarks(), []);
});

test('首展各章节的日文与英文不回退到中文原文', async context => {
  const values = storage(context);
  const { t } = await import('../dist/browser/desktop/localization/i18n.js');
  const { chapters } = await import('../dist/browser/desktop/story/story-timeline.js');
  const pages = chapters.filter(chapter => chapter.id === '6' || chapter.id === '2');
  assert.equal(pages.length, 6);
  for (const locale of ['ja', 'en']) {
    values.set('desktop-language', locale);
    for (const { label, title, text } of pages) {
      for (const copy of [label, title, text]) assert.notEqual(t(copy), copy, copy);
    }
  }
});
