import { traditionalInterfaceText as uiTextTW } from '../localization/i18n.js';
import {scatterStoryCards} from './story-reset-motion.js';
import {resetStoryUnlockState} from './story-unlock.js';
import { translateMarkup, t } from '../localization/i18n.js';
import { releaseCover } from '../catalog/catalog-artwork.js';
import { releases } from '../catalog/catalog-data.js';
import { animateStoryTimeline } from './story-animation.js';
import { mountStoryDetails } from './story-details.js';
import { openInterviewReader } from './story-interviews.js';
import { mountStoryMaterials } from './story-materials.js';
import type { StoryGroup } from './story-material-groups.js';
import {
  KEEPSAKE_TITLES,
  loadStoryUnlockState,
  type StoryChapterKey,
} from './story-unlock.js';

type Source = { label: string; url: string };
type Chapter = { key: StoryChapterKey; label: string; title: string; text: string; note?: string; sources: Source[]; id: string };

const official = (url: string): Source => ({ label: t('官方资料'), url });
const interview = (url: string): Source => ({ label: t('创作者访谈'), url });
const amy = 'https://music.fanplus.co.jp/news/20190413321e430f7';
const elma = 'https://sp.universal-music.co.jp/yorushika/elma/';

export const chapters: readonly Chapter[] = [
  {
    key: 'prologue',
    id: '6',
    label: t('序章 · 寄往艾尔玛的木箱'),
    title: t('两张专辑，一段彼此回应的故事'),
    text: t('《だから僕は音楽を辞めた》与《エルマ》围绕艾米和艾尔玛展开。一只寄到艾尔玛手中的木箱装着离开音乐的青年写下的歌、词稿与书信，两张唱片由此以倒叙的方式形成前后呼应。'),
    sources: [interview(amy), official(elma)],
  },
  {
    key: 'meeting',
    id: '6',
    label: t('第一章 · 东京街角、咖啡与夏夜'),
    title: t('艾米与艾尔玛的相遇'),
    text: t('在东京靠打工维生却始终不被世俗认可的创作岁月里，艾米与艾尔玛在街角与咖啡馆之间因音乐结缘。关于写诗、咖啡与夏夜月光的曲目，记下了两人共同度过的时光。'),
    note: t('人物关系与相遇细节有不同读法；这里保留作品的开放性。'),
    sources: [interview(amy)],
  },
  {
    key: 'amy-departure',
    id: '6',
    label: t('第二章 · 雨后的街与告别之意'),
    title: t('五月与六月的游行'),
    text: t('告别前的五月与六月——窗边的花绿青、雨后写下的街景、白昼般的夜色与喧闹游行。艾米逐渐感到自己与世界的格格不入，萌生了抛下一切、离开音乐的念头。'),
    sources: [interview(amy)],
  },
  {
    key: 'amy-journey',
    id: '6',
    label: t('第三章 · 瑞典尽头的最后一封信'),
    title: t('离开、远行与写给她的歌'),
    text: t('踏上北欧瑞典旅途的艾米，在人生最后一段时光里把旅途风景与对过去的回望写成歌与书信寄给艾尔玛，最终以《エルマ》与《だから僕は音楽を辞めた》留下告别与回音。'),
    sources: [interview(amy), official(elma)],
  },
  {
    key: 'elma-journey',
    id: '2',
    label: t('第四章 · 沿着足迹启程的艾尔玛'),
    title: t('车窗、雨天与森林教堂'),
    text: t('视角切换至收到木箱的艾尔玛。她搭上列车穿过车窗外的风景，在雨天、街景与森林教堂之间追寻艾米曾经驻足的地方，把对“不在之人”的思念写进日记与旋律。'),
    note: t('旅途中的地点与场景可以结合日记和歌曲阅读。'),
    sources: [official(elma)],
  },
  {
    key: 'echo',
    id: '2',
    label: t('第五章 · 湖畔、鹦鹉螺与回声'),
    title: t('从《エルマ》到《エイミー》'),
    text: t('旅途走到湖畔与海边，艾尔玛不再只是追忆者，而是在模仿与追寻之中写下了属于自己的歌——以《エイミー》遥遥回应《エルマ》，最终沉入《ノーチラス》的深海与月光。'),
    note: t('“回应”和人物内心的具体解释属于听众视角，并非唯一答案。'),
    sources: [official(elma)],
  },
  {
    key: 'plagiarism',
    id: '15',
    label: t('第六章 · 2020.07.29'),
    title: t('盗作 · 音乐窃贼的自白'),
    text: t('故事转向一名盗用音乐的男子。随盘附带约 130 页独白小说与专辑曲目共同描绘他对古典与流行旋律的痴迷、窃取、自白，以及近乎毁灭一切的创作冲动。'),
    sources: [official('https://yorushika.com/news/detail/11127')],
  },
  {
    key: 'plagiarism-boy',
    id: '15',
    label: t('第七章 · 2020.07.29'),
    title: t('少年、夏夜与逃亡'),
    text: t('音乐窃贼与一位少年的相遇、关于幼年与朱夏的记忆碎片、在夜行与逃亡中挥之不去的夏日亡灵——在焦躁与暗影之下，藏着反复浮现的前世般的既视感与思念。'),
    sources: [official('https://yorushika.com/news/detail/11127')],
  },
  {
    key: 'creation',
    id: '18',
    label: t('第八章 · 2021.01.27'),
    title: t('創作 · 强盗、花束与春泥棒'),
    text: t('与《盗作》同期孕育的春季五曲 EP。从盛夏的焦躁转向樱花吹散的春天，“窃贼”的意象化作吹走春光的《春泥棒》，在花瓣落尽前凝视时光流逝。'),
    sources: [official('https://sp.universal-music.co.jp/yorushika/sousaku/')],
  },
  {
    key: 'creation-moon',
    id: '18',
    label: t('第九章 · 2021.01.27'),
    title: t('创作与谎言之月'),
    text: t('以无词器乐《創作》与静谧夜曲《嘘月》收束整段旅程——从“盗取”回到“创造”，所有未曾说尽的温柔、告别与余韵，最终沉淀在月色之下。'),
    sources: [official('https://sp.universal-music.co.jp/yorushika/sousaku/')],
  },
];

const storyAdditions: Record<StoryChapterKey, string> = {
  prologue: '专辑以艾尔玛打开木箱、开始阅读的瞬间作为叙事起点，听众也由此顺着信件与曲目步入两张唱片的镜像结构。',
  meeting: '两人的相处并没有被官方解释成一段完整的传记。可以从书信、歌曲与后来留下的日记里，感受音乐如何将他们的记忆连接起来。',
  'amy-departure': '从《五月は花緑青の窓辺から》到《六月は雨上がりの街を書く》，季节与情绪一路下沉，为青年的远行埋下伏笔。',
  'amy-journey': '青年在瑞典旅行时写下最后的音乐与信件。那些明亮而急促的旋律背后，写信的人早已走到了旅途的尽头。',
  'elma-journey': '艾尔玛受到青年书信的影响，追寻他曾到过的地方。限定版中的照片与日记，让这段重走北欧的旅途有了触手可及的质感。',
  echo: '两首以对方名字命名的歌曲彼此咬合，《ノーチラス》则为艾米与艾尔玛的旅途画下深沉而安静的休止符。',
  plagiarism: '在《音楽泥棒の自白》与同名曲《盗作》中，主角毫不掩饰自己对“原创性”的质疑与艺术至上主义式的偏执。',
  'plagiarism-boy': '《思想犯》《夜行》《花に亡霊》交织出夏天的透明光线与暗夜逃亡，让整张专辑在阴郁之外仍保有刺眼的夏日余晖。',
  creation: '《強盗と花束》《春泥棒》《風を食む》延续了“盗作”与“创作”的一体两面，把失去写成一场绚烂的春吹雪。',
  'creation-moon': '当《嘘月》的月光落下，关于艾米、艾尔玛与盗作之人的记忆回声，也留给每一位听众在旋律里继续回味。',
};

const ALL_KEEPSAKES: StoryGroup[] = [];

function sourceButton(source: Source, index: number, count: number) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'quiet';
  button.textContent = source.label + (count > 1 ? ' ' + (index + 1) : '');
  button.onclick = () => void window.storySources.open(source.url);
  return button;
}

let showAllChapters = false;

/** 挂载故事时间线：默认按「听歌解锁」方式逐步显影篇章与小特典，并保留全部预览入口。 */
export function mountStoryTimeline(
  host: HTMLElement,
  open: (id: string) => void,
  animate = false,
  current?: () => { id: string; name: string } | null,
  changes?: EventTarget
) {
  let activeKeepsake: StoryGroup | null = null;
  let resetting=false;

  const renderTimeline = (runEntrance: boolean) => {
    if (!host.isConnected) return;
    const unlockState = loadStoryUnlockState();
    const unlockedChapters = chapters.filter(c => Boolean(unlockState.chapters[c.key]));
    const unlockedKeepsakes = ALL_KEEPSAKES.filter(g => Boolean(unlockState.keepsakes[g]));
    const visibleChapters = showAllChapters ? chapters : unlockedChapters;

    host.innerHTML = translateMarkup(
      '<h1>故事时间线 <span class="story-beta">Beta</span></h1><p>根据官方作品资料与创作者采访，沿人物经历阅读。含剧情信息；人物关系与故事细节保留想象空间。</p><p class="story-disclaimer">免责声明：本内容为非官方粉丝整理，与ヨルシカ及相关权利方无官方关联或背书。内容可能不准确，请勿以此为标准。资料及解读仅供交流，作品、图片与文字的权利归原权利人所有。</p>'
    );

    const progressBar = document.createElement('div');
    progressBar.className = 'story-controls story-unlock-bar';
    const progressText = document.createElement('span');
    progressText.textContent = `已拾得 ${unlockedChapters.length} / ${chapters.length} 篇章`;

    const actionGroup = document.createElement('div');
    const toggleAll = document.createElement('button');
    toggleAll.type = 'button';
    toggleAll.className = 'quiet story-preview-toggle';
    toggleAll.textContent = showAllChapters ? uiTextTW('仅看已拾得篇章') : uiTextTW('预览全部篇章');
    toggleAll.onclick = () => {
      showAllChapters = !showAllChapters;
      renderTimeline(false);
    };
    const options=document.createElement('details');options.className='story-options';
    const summary=document.createElement('summary');summary.textContent='···';summary.title=uiTextTW('故事阅读选项');summary.setAttribute('aria-label',uiTextTW('故事阅读选项'));
    options.append(summary,toggleAll);actionGroup.append(options);
    const reset=document.createElement('button');reset.type='button';reset.className='icon-button story-reset';reset.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 10a8 8 0 1 1 1 7M4 4v6h6"/></svg>';reset.title=uiTextTW('重置探索进度，让卡片随风散去');reset.setAttribute('aria-label',reset.title);
    reset.disabled=!unlockedChapters.length&&!unlockedKeepsakes.length;
    reset.onclick=async()=>{if(resetting)return;resetting=true;reset.disabled=true;try{await scatterStoryCards(host);showAllChapters=false;activeKeepsake=null;resetStoryUnlockState();}finally{resetting=false;if(host.isConnected)renderTimeline(false);}};
    actionGroup.append(reset);

    if (visibleChapters.length) {
      const focusButton = document.createElement('button');
      focusButton.type = 'button';
      focusButton.className = 'quiet';
      focusButton.dataset.storyFocus = 'true';
      focusButton.textContent = '◎';focusButton.title=t('调整阅读位置');focusButton.setAttribute('aria-label',focusButton.title);
      const prevBtn = document.createElement('button');
      prevBtn.type = 'button';
      prevBtn.className = 'quiet';
      prevBtn.dataset.direction = 'previous';
      prevBtn.setAttribute('aria-label', uiTextTW('向左浏览时间线'));
      prevBtn.textContent = '←';
      const nextBtn = document.createElement('button');
      nextBtn.type = 'button';
      nextBtn.className = 'quiet';
      nextBtn.dataset.direction = 'next';
      nextBtn.setAttribute('aria-label', uiTextTW('向右浏览时间线'));
      nextBtn.textContent = '→';
      actionGroup.append(focusButton, prevBtn, nextBtn);
    }
    progressBar.append(progressText, actionGroup);
    host.append(progressBar);

    // 1. 尚未解锁任何篇章且未开启全部预览时，展示静谧的留白手账空态
    if (!visibleChapters.length) {
      const emptyBox = document.createElement('section');
      emptyBox.className = 'story-unopened';
      emptyBox.innerHTML =
        '<span class="story-unopened-eyebrow">UNOPENED LETTERS</span><h2>' + uiTextTW('故事藏在旋律里') + '</h2><p>' + uiTextTW('此刻这本手账仍是空白。去播放一首属于') + '《だから僕は音楽を辞めた》《エルマ》《盗作》' + uiTextTW('或') + '《創作》' + uiTextTW('的歌曲，静静听上一小段，对应的故事篇章与小特典便会在这里缓缓显影。') + '</p>';
      const emptyActions = document.createElement('div');
      emptyActions.className = 'story-unopened-actions';
      const goListen = document.createElement('button');
      goListen.type = 'button';
      goListen.className = 'primary';
      goListen.textContent = uiTextTW('去专辑挑一首歌');
      goListen.onclick = () => open('6');
      const peekAll = document.createElement('button');
      peekAll.type = 'button';
      peekAll.className = 'quiet';
      peekAll.textContent = uiTextTW('先预览全部篇章');
      peekAll.onclick = () => {
        showAllChapters = true;
        renderTimeline(true);
      };
      emptyActions.append(goListen, peekAll);
      emptyBox.append(emptyActions);
      host.append(emptyBox);
    } else {
      // 2. 渲染已解锁（或全部预览）的横向故事时间线
      const viewport = document.createElement('div');
      viewport.className = 'story-viewport';
      viewport.tabIndex = 0;
      viewport.setAttribute('aria-label', uiTextTW('故事时间线，可左右滚动'));
      const track = document.createElement('div');
      track.className = 'story-track';
      viewport.append(track);
      host.append(viewport);

      const focusBtn = host.querySelector<HTMLButtonElement>('[data-story-focus]');
      if (focusBtn) {
        focusBtn.onclick = () => {
          const main = host.closest('main');
          if (!main) return;
          const target =
            main.scrollTop +
            viewport.getBoundingClientRect().top -
            main.getBoundingClientRect().top -
            Math.max(12, (main.clientHeight - viewport.offsetHeight) / 2);
          main.scrollTo({
            top: Math.max(0, target),
            behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
          });
        };
      }

      for (const [index, node] of visibleChapters.entries()) {
        const record = unlockState.chapters[node.key];
        const article = document.createElement('article');
        article.className = 'story-node ' + (index % 2 ? 'below' : 'above') + (record ? ' unlocked' : ' preview-only');
        const marker = document.createElement('span');
        marker.className = 'story-marker';
        marker.setAttribute('aria-hidden', 'true');
        const body = document.createElement('div');
        body.className = 'story-node-body';
        const label = document.createElement('span');
        label.className = 'story-label';
        label.textContent = node.label;
        const inner = document.createElement('div');
        inner.className = 'story-node-inner';
        const artwork = document.createElement('div');
        artwork.className = 'story-artwork';
        const image = document.createElement('img');
        image.draggable = false;
        image.src = '../renderer/yorushika-official-mark.svg';
        image.alt = '';
        artwork.append(image);
        const release = releases.find(item => item.id === node.id);
        if (release) {
          void releaseCover(window.collection, release).then(url => {
            if (url && image.isConnected) {
              image.src = url;
              image.classList.add('has-artwork');
            }
          });
        }

        const copy = document.createElement('div');
        copy.className = 'story-copy';
        const heading = document.createElement('h2');
        heading.textContent = node.title;
        copy.append(heading);
        if (release) {
          const released = document.createElement('p');
          released.className = 'story-release-date';
          released.textContent = t('专辑发行 ·') + ' ' + release.date;
          copy.append(released);
        }
        const paragraph = document.createElement('p');
        paragraph.textContent = node.text;
        copy.append(paragraph);
        const extra = document.createElement('p');
        extra.textContent = t(storyAdditions[node.key]);
        copy.append(extra);
        if (node.note) {
          const note = document.createElement('p');
          note.className = 'story-note';
          note.textContent = t('阅读提示：') + node.note;
          copy.append(note);
        }

        const stamp = document.createElement('p');
        stamp.className = 'story-unlock-stamp';
        stamp.textContent = record
          ? `${uiTextTW("听《")}${record.songTitle}${uiTextTW("》时拾得 · ")}${record.unlockedAt}`
          : uiTextTW('预览模式 · 聆听该专辑曲目即可正式点亮');
        copy.append(stamp);

        const actions = document.createElement('div');
        actions.className = 'story-actions';
        const browse = document.createElement('button');
        browse.type = 'button';
        browse.className = 'quiet';
        browse.textContent = t('浏览作品');
        browse.disabled = !release;
        browse.onclick = () => open(node.id);
        actions.append(browse);
        // 内嵌创作者访谈实录入口，支持在应用内直接通读完整问答
        const readInterview = document.createElement('button');
        readInterview.type = 'button';
        readInterview.className = 'quiet story-interview-trigger';
        readInterview.textContent = t('阅读访谈实录');
        readInterview.onclick = () => openInterviewReader(actions, node.key, readInterview);
        actions.append(readInterview);
        node.sources.forEach(source => {
          const same = node.sources.filter(item => item.label === source.label);
          actions.append(sourceButton(source, same.indexOf(source), same.length));
        });
        mountStoryDetails(actions, node.key, node.title, node.label, node.text);
        copy.append(actions);

        inner.append(artwork, copy);
        body.append(label, inner);
        article.append(marker, body);
        track.append(article);
      }

      if (runEntrance) animateStoryTimeline(viewport, track);
      viewport.addEventListener('dragstart', event => event.preventDefault());
      let pointer: number | null = null;
      let startX = 0;
      let startScroll = 0;
      let dragging = false;
      viewport.addEventListener('pointerdown', event => {
        if (event.button !== 0 || (event.target as HTMLElement).closest('button,a,input,select')) return;
        pointer = event.pointerId;
        startX = event.clientX;
        startScroll = viewport.scrollLeft;
        dragging = false;
      });
      viewport.addEventListener('pointermove', event => {
        if (pointer !== event.pointerId) return;
        const distance = event.clientX - startX;
        if (!dragging && Math.abs(distance) > 5) {
          dragging = true;
          viewport.setPointerCapture(event.pointerId);
          viewport.classList.add('dragging');
        }
        if (dragging) {
          event.preventDefault();
          viewport.scrollLeft = startScroll - distance;
        }
      });
      const finish = (event: PointerEvent) => {
        if (pointer !== event.pointerId) return;
        pointer = null;
        viewport.classList.remove('dragging');
      };
      viewport.addEventListener('pointerup', finish);
      viewport.addEventListener('pointercancel', finish);
      for (const button of host.querySelectorAll<HTMLButtonElement>('[data-direction]')) {
        button.onclick = () =>
          viewport.scrollBy({
            left: (button.dataset.direction === 'next' ? 1 : -1) * Math.max(320, viewport.clientWidth * 0.7),
            behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
          });
      }
    }

    // 3. 拾得的小特典陈列柜（点击已拾得的特典可直接展开照片与手记）
    const keepsakeSection = document.createElement('section');
    keepsakeSection.className = 'story-keepsakes';
    const ksHeading = document.createElement('div');
    ksHeading.className = 'story-keepsakes-head';
    ksHeading.innerHTML = ("<h2>拾得的小特典</h2><p>" + uiTextTW("在听歌的途中偶然留下的信笺、手稿与旅途照片。") + "</p>");
    const ksGrid = document.createElement('div');
    ksGrid.className = 'story-keepsake-grid';
    const ksReader = document.createElement('div');
    ksReader.className = 'story-keepsake-reader';

    for (const group of ALL_KEEPSAKES) {
      const meta = KEEPSAKE_TITLES[group];
      const record = unlockState.keepsakes[group];
      const unlocked = Boolean(record) || showAllChapters;
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'story-keepsake-card' + (unlocked ? ' unlocked' : ' locked');
      card.setAttribute('aria-pressed', String(activeKeepsake === group));
      card.disabled = !unlocked;
      const dateSpan = document.createElement('span');
      dateSpan.className = 'story-keepsake-date';
      dateSpan.textContent = unlocked ? meta.date : '未拆封';
      const titleEl = document.createElement('strong');
      titleEl.textContent = unlocked ? meta.title : uiTextTW('待从旋律中拾起');
      const sub = document.createElement('small');
      sub.textContent = record
        ? `${uiTextTW("听《")}${record.songTitle}${uiTextTW("》时拾得 · ")}${record.unlockedAt}`
        : unlocked
          ? uiTextTW('预览模式 · 点击翻阅')
          : meta.hint;
      card.append(dateSpan, titleEl, sub);
      card.onclick = () => {
        activeKeepsake = activeKeepsake === group ? null : group;
        renderTimeline(false);
      };
      ksGrid.append(card);
    }

    if (activeKeepsake && (unlockState.keepsakes[activeKeepsake] || showAllChapters)) {
      mountStoryMaterials(ksReader, current, changes, false, activeKeepsake);
    }

    keepsakeSection.append(ksHeading, ksGrid, ksReader);
    if (ALL_KEEPSAKES.length) host.append(keepsakeSection);
  };

  renderTimeline(animate);

  // 若用户停留在故事时间线页面听歌，解锁瞬间自动显影更新
  const onUnlocked = () => {
    if (!host.isConnected) {
      window.removeEventListener('story-unlock-updated', onUnlocked);
      return;
    }
    if(!resetting)renderTimeline(false);
  };
  window.addEventListener('story-unlock-updated', onUnlocked);
}
