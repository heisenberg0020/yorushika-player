import { traditionalInterfaceText as uiTextTW } from './localization/i18n.js';
import {sessionRecord,restoreSessionRecord} from './playback/playback-session.js';
import {mountPlayerLikeButton} from './playlists/liked-tracks.js';
import {canTryPlatform,sourceNames,routingReason} from './online/routing-status.js';
import {GalleryPlayback} from './gallery/gallery-playback.js';
import {mountOfficialVideo} from './online/official-video.js';
import {recoverSource,prepareSelectedSource,type RecoverySources} from './online/source-recovery.js';
import {recoverySearchQuery} from './online/track-editions.js';
import {VolumePreferences} from './playback/volume-preferences.js';
import {bookmarkMedia,resolveBookmarkMedia} from './lyrics/bookmark-playback.js';
import {displayedCardCover} from './lyrics/card-cover.js';
import {mountListeningMode} from './playback/listening-mode.js';
import {mountListenTogether} from './online/listen-together-controller.js';
import {openLyricCardModal} from './lyrics/lyric-card-modal.js';
import {parseArtistAndTitle,extractNeteaseSongId} from './online/listen-together-sync.js';
import {mountProfileView} from './shell/profile-view.js';
import {OnlinePlaybackFallback,matchOnlineTrack} from './online/playback-fallback.js';
import {mountUnifiedSearch,searchOnlineByPriority} from './shell/unified-search.js';
import {installStoryUnlockTracker} from './story/story-unlock.js';
import {loadSourceOrder,type SourceId} from './online/source-routing.js';
import {catalogCoverForName,onlineCover,rememberOnlineTracks} from './online/online-cover.js';
import {mountRainCity} from './playback/rain-city.js';
import {mountWindowTrain} from './playback/window-train.js';
import {mountFilmProjectorScene} from './playback/film-projector-scene.js';
import {mountFire451Scene} from './playback/fire-451-scene.js';
import {mountTsukiScene} from './playback/tsuki-scene.js';
import {mountTsukiFootprintSeek} from './playback/tsuki-footprints.js';
import {mountInkflowScene} from './playback/inkflow-scene.js';
import {SharedAudioAnalysis} from './playback/shared-audio-analysis.js';
import {mountSakuraPreview} from './playback/sakura-preview.js';
import {mountProfileMenu} from './shell/profile-menu.js';
import {animateSearchEye} from './shell/search-eye.js';
import {updateHomeGreeting} from './home/home-greeting.js';
import {mountHomeView,playHomeInkAnimation} from './home/home-view.js';
import {findCatalogOnlineMatch} from './online/catalog-online-match.js';
import {closeOnlinePlayer} from './online/online-player-dock.js';
import {PlaybackStatistics} from './playback/playback-statistics.js';
import {mountPersonalStory} from './story/personal-story.js';
import {syncDialogTitlebar} from './shell/dialog-titlebar.js';
import { albumForSong } from './video/film-shelf.js';
import { openSongAtlas, hasSongAtlas } from './story/song-atlas.js';
import {mountStoryCue} from './story/story-cue.js';
import {mountSidebarToggle} from './shell/sidebar-toggle.js';
import {applySeekColors} from './playback/seek-colors.js';
import {mountVolumePopup} from './playback/volume-popup.js';
import {applySeekAppearance} from './playback/seek-appearance.js';
import {mountPlayerSpectrum} from './playback/player-spectrum.js';
import {mountBookmarks,mountBookmarkManager,type Bookmark} from './lyrics/bookmarks.js';
import {createDesktopLyricsToggle} from './lyrics/desktop-lyrics-toggle.js';
import {mountGallery} from './gallery/gallery-view.js';
import {mountNbunaBookshelf} from './story/nbuna-bookshelf.js';
import {mountImportsView} from './imports/imports-view.js';
import {localizedSongName} from '../shared/song-aliases.js';
import {applyAudioPrefix} from '../shared/media-name.js';
import {removeMediaDialog} from './components/remove-media-dialog.js';
import {playlistSongMenu} from './playlists/playlist-song-menu.js';
import {localizedMarkup} from './localization/i18n.js';
import {translateMarkup} from './localization/i18n.js';
import {interfaceLanguage,t, formatText,translateStaticUI} from './localization/i18n.js';
import {mountStoryTimeline} from './story/story-timeline.js';
import {installPlaybackMode} from './playback/playback-mode.js';
import {createPlaybackMore} from './playback/playback-more.js';
import {renameDialog} from './components/rename-dialog.js';
import {applyLyricFonts} from './lyrics/lyric-font-settings.js';
import {applyLyricColor} from './lyrics/lyric-color-settings.js';
import {installAuxiliarySync} from './shell/auxiliary-sync.js';
import {LyricOffsetControl} from './lyrics/lyric-offset-control.js';
import { installVideoFullscreen } from './video/video-fullscreen.js';
import {VideoSubtitles} from './video/video-subtitles.js';
import { installCloseDialog } from './shell/close-dialog.js';
import {VideosView} from './video/videos-view.js';
import { SettingsView } from './settings/settings-view.js';
import {scheduleUpdateNotice} from './settings/update-notice.js';
import { openFilmShelf } from './video/film-shelf-view.js';
import { CatalogView } from './catalog/catalog-view.js';
import { onlineLyricsForm } from './lyrics/online-lyrics-view.js';
import { enhanceSelect } from './components/soft-select.js';
import { ThemeManager } from './settings/theme.js';
import { playIntro } from './shell/intro.js';
import { showOnboarding } from './shell/onboarding.js';
import { OnlineSourcesView } from './online/online-sources-view.js';
import type { OnlineSourcesApi } from '../shared/online-sources.js';
import { LyricsDisplay } from './lyrics/lyrics-display.js';
import { PlaybackTransition } from './playback/playback-transition.js';
import { LyricsView } from './lyrics/lyrics-view.js';
import { PlaylistsView } from './playlists/playlists-view.js';
import type { CollectionApi } from '../shared/collection.js';
import { icon } from './components/icons.js';
import { Player } from './playback/player.js';
import type { LibraryApi, MediaRecord, MediaKind } from '../shared/library.js';
declare global { interface Window { platformAccounts:import('../shared/platform-accounts.js').PlatformAccountsApi; netease:import('../shared/netease.js').NeteaseApi; storySources:{open(url:string):Promise<void>;details():Promise<Record<string,string>|null>}; homeGallery:{get():Promise<import('./home/home-gallery.js').HomeGalleryState>;set(state:import('./home/home-gallery.js').HomeGalleryState):Promise<import('./home/home-gallery.js').HomeGalleryState>}; catalogCoverCache:{get(id:string):Promise<string>;save(id:string,url:string):Promise<string>}; auxWindows:{unlockLyrics():Promise<void>;open(kind:'mini'|'lyrics'):Promise<void>;close(kind:'mini'|'lyrics'):Promise<void>;publish(state:unknown):void;onAction(callback:(action:string)=>void):void;onRequest(callback:()=>void):void;onClosed(callback:(kind:string)=>void):void}; catalogSearch:{open(title:string,artist:string):Promise<void>;official():Promise<void>}; closeDialog:{onRequest(callback:()=>void):void;respond(mode:'tray'|'quit'|'cancel',remember:boolean):Promise<void>}; windowSettings:{getCloseBehavior():Promise<'ask'|'tray'|'quit'>;setCloseBehavior(mode:'ask'|'tray'|'quit'):Promise<void>}; appearance:{setDialogBackdrops(layers:{r:number;g:number;b:number;a:number}[]):Promise<void>;setIntro(active:boolean):Promise<void>;whenVisible():Promise<void>;setColors(background:string,foreground:string):Promise<void>}; sources: OnlineSourcesApi; library: LibraryApi; collection: CollectionApi } }
const element = <T extends HTMLElement = HTMLElement>(id:string) => document.getElementById(id) as T;
syncDialogTitlebar();
translateStaticUI(document.body);
mountSidebarToggle();
const escape = (value:string) => value.replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]!));
const themes=new ThemeManager((bg,fg)=>window.appearance.setColors(bg,fg));
const player = new Player();
let bilibiliState:import('../shared/online-sources.js').BilibiliVideoState|null=null;
let stopOfficialPage:()=>void=()=>{};
player.audio.addEventListener('playing',closeOnlinePlayer);player.video.addEventListener('playing',closeOnlinePlayer);
const audioAnalysis=new SharedAudioAnalysis(player);
mountPlayerSpectrum(player,document.querySelector<HTMLElement>('.player')!,audioAnalysis);
const videoSubtitles=new VideoSubtitles(player,window.library,notify,false);
const catalogView=new CatalogView((item,queue)=>{if(item.kind==='mv'){mvOrigin=null;void player.play(item,queue);open('now');}else void player.play(item,queue);},window.collection,playCatalogOnline,playCatalogMv,showSongAtlas);
function showSongAtlas(releaseId: string, track: string) {
 openSongAtlas(releaseId,track,{
  openRelease(id) {
   catalogView.openRelease(id);
   if (route === 'catalog') {
    render();
    document.querySelector('main')!.scrollTop = 0;
   } else open('catalog');
  },
  openStory: () => open('story'),
  showFilms: (id,title) => { void playCatalogMv(title,'ヨルシカ',id); },
 });
}
const playbackTransition = new PlaybackTransition();
if(localStorage.getItem('lyrics-translation')===null)localStorage.setItem('lyrics-translation','true');
const lyricsView=new LyricsView(window.collection,notify);
const settingsView=new SettingsView(themes,player,lyricsView,notify);
async function resolveCoverUrlForId(id:string,rawName:string):Promise<string>{
 const shown=displayedCardCover(id,player.current?.id);if(shown)return shown;
 const onlineMatch=id.match(/^(netease|qq|kugou):(.+)$/);
 let url=await window.collection.cover(id).catch(()=>'');
 if(!url&&onlineMatch)url=await onlineCover(window.collection,onlineMatch[2],rawName,onlineMatch[1] as 'netease'|'qq'|'kugou');
 if(!url)url=await catalogCoverForName(window.collection,rawName);
 return url||'';
}
const lyricsDisplay=new LyricsDisplay(window.collection,time=>{if(Number.isFinite(player.media.duration))player.media.currentTime=Math.min(time,player.media.duration)},async(lyricsData,currentTime)=>{
 const item=player.current;
 if(!item)return;
 const {artist,title}=parseArtistAndTitle(item.name);
 const coverUrl=await resolveCoverUrlForId(item.id,item.name).catch(()=>'');
 const nid=extractNeteaseSongId(item.id);
 openLyricCardModal({
  title:songDisplayName(title)||title,
  artist:artist||'ヨルシカ',
  lyricsData,
  currentTimeSec:currentTime,
  durationSec:Number.isFinite(player.media.duration)?player.media.duration:0,
  coverUrl,
  shareUrl:nid?`https://music.163.com/#/song?id=${nid}`:'',
  onNotify:notify,
 });
});
const playlistsView=new PlaylistsView(window.collection,notify,(item,queue)=>{void player.play(item,queue)});
const playOnlineTracks=(tracks:import('../shared/netease.js').NeteaseTrack[],index:number)=>{rememberOnlineTracks(tracks);const queue=tracks.filter(track=>/^\d{1,20}$/.test(track.id)).map(track=>({id:'netease:'+track.id,name:track.artist+' - '+track.title,kind:'audio' as const,url:'local-media://netease/'+track.id,missing:false}));const target=tracks[index];const item=queue.find(row=>row.id==='netease:'+target?.id);if(item){void window.netease.lyrics(item.id.slice(8)).catch(()=>{});void player.play(item,queue);}};
const playOnlineByPlatform=(platform:SourceId,tracks:import('../shared/netease.js').NeteaseTrack[],index:number)=>{if(platform==='netease'){playOnlineTracks(tracks,index);return;}rememberOnlineTracks(tracks,platform);const valid=(id:string)=>platform==='qq'?/^[A-Za-z0-9]{1,80}$/.test(id):/^[a-f0-9]{32}$/i.test(id);const target=tracks[index];const queue=tracks.filter(track=>valid(track.id)).map(track=>({id:`${platform}:${track.id}`,name:`${track.artist} - ${track.title}`,kind:'audio' as const,url:`local-media://${platform}/${track.id}`,missing:false}));const item=queue.find(row=>row.id===`${platform}:${target?.id}`);if(item){void window.platformAccounts.lyrics(platform,target.id,target.title,target.artist).catch(()=>{});void player.play(item,queue);}else notify(`${platform==='qq'?uiTextTW('QQ 音乐'):uiTextTW('酷狗音乐')}${uiTextTW("这首歌曲缺少有效编号，无法直连播放。")}`);};
let openTopSearch=(initialQuery?:string)=>{void initialQuery;};
const sourcesView=new OnlineSourcesView(window.sources,notify,()=>{player.audio.pause();player.video.pause();},()=>player.current?.id,window.collection,playOnlineTracks,q=>openTopSearch(q),source=>{officialSource=source;open('now');},(platform,id,title)=>{officialSource=null;void player.play({id:platform+':'+id,name:title,kind:'audio',url:`local-media://${platform}/${id}`,missing:false},[]);open('now');});
async function playCatalogOnline(title:string,artist:string,albumHint?:string,queue?:MediaRecord[],index?:number){
 const item=queue?.[index??-1]??{id:'catalog-audio:'+title,name:`${artist} - ${title}`,routing:{title,artist,album:albumHint},kind:'audio' as const,url:'',missing:true};await player.play(item,queue??[item]);open('now');
}
async function playCatalogMv(title:string, artist:string, releaseId:string) {
 const item: MediaRecord = {
  id:'catalog-audio:'+releaseId+':'+title, name:artist+' - '+title,
  routing:{title,artist}, kind:'audio', url:'', missing:true,
 };
 openFilmShelf(player, window.collection, item, records, bilibiliState, {releaseId,track:title});
}
let videoLayout='split';
let mvAudioOnly=false;
let mvOrigin:MediaRecord|null=null;
let records:MediaRecord[]=[];
// 查找期间再次点书签或主动切歌，丢弃旧请求，避免迟到结果抢走当前播放。
let bookmarkGeneration=0;
player.addEventListener('play-session',()=>bookmarkGeneration++);
async function playBookmark(item:Bookmark){
 const generation=++bookmarkGeneration;
 const media=await resolveBookmarkMedia(item,records,{
  order:loadSourceOrder(),preferOrder:true,onFallback:message=>notify(message),
  connected:async platform=>platform==='netease'?window.netease.hasSession():window.platformAccounts.hasSession(platform),
  search:async(platform,title,artist)=>platform==='netease'?window.collection.searchPlatformLyrics('netease',title,artist):window.platformAccounts.search(platform,recoverySearchQuery(title,artist,platform)),
  linkedAudio:id=>window.collection.audioForVideo(id),
 });
 if(generation!==bookmarkGeneration)return;
 if(!media){notify(uiTextTW('书签音源暂不可用。请登录音乐账号后重试，或在搜索栏选择对应歌曲；本地文件也可重新关联。'));return;}
 // 新 MV 书签携带原音频 ID；旧 MV 直接播视频，不得把 MV 编号送到歌曲接口。
 const online=/^(netease|qq|kugou):(.+)$/.exec(media.id);
 if(online){
  if(online[1]==='netease')void window.netease.lyrics(online[2]).catch(()=>{});
  else void window.platformAccounts.lyrics(online[1] as 'qq'|'kugou',online[2]).catch(()=>{});
 }
 mvOrigin=null;
 if(media.kind==='mv'&&item.audioId){
  mvOrigin=bookmarkMedia({...item,id:item.audioId,audioId:undefined},records);
 }
 const local=records.some(row=>row===media);
 void player.play(media,local?records.filter(row=>row.kind===media.kind&&!row.missing):[media],item.time??0);
 open('now');
}

let officialSource:import('../shared/online-sources.js').OnlineSource|null=null;
player.addEventListener('play-session',()=>{const hadOfficial=officialSource;officialSource=null;if(hadOfficial&&route==='now')render();});
let route='home';
let storyMenuExpanded=false;
let storyMenuAnimate=false;
const playbackStats=new PlaybackStatistics(player,()=>{if(route==='home')render();});
let importKind:MediaKind='audio';
let query='';
let browseState={route:'home',query:'',scroll:0};
let noticeTimer:ReturnType<typeof setTimeout>;
const videosView=new VideosView(window.library,(item,queue)=>{mvOrigin=null;void player.play(item,queue);open('now');},items=>{if(player.current?.kind==='mv'&&!items.some(item=>item.id===player.current?.id)){player.media.pause();player.current=null;player.queue=[];player.dispatchEvent(new Event('change'));}else player.queue=player.queue.filter(item=>items.some(record=>record.id===item.id));updateRecords(items);render();},notify,()=>void importFiles('mv'));
const routes=[['home','home','首页'],['catalog','disc','专辑'],['videos','video','MV 与现场'],['playlists','folder','我的歌单'],['imports','import','导入与整理'],['online','music','在线链接'],['story','book','故事时间线'],['bookshelf','bookshelf','n-buna 的书架'],['gallery','gallery','画廊']];
document.addEventListener('toggle',event=>{const menu=event.target;if(!(menu instanceof HTMLDetailsElement)||!menu.open||!menu.classList.contains('catalog-more'))return;document.querySelectorAll<HTMLDetailsElement>('details.catalog-more[open]').forEach(other=>{if(other!==menu&&!other.contains(menu)&&!menu.contains(other))other.open=false;});},true);
document.addEventListener('pointerdown',event=>{const target=event.target as Node;document.querySelectorAll<HTMLDetailsElement>('details.catalog-more[open]').forEach(menu=>{if(!menu.contains(target))menu.open=false;});});
function songDisplayName(name:string){let language=localStorage.getItem('song-title-language')??'ja';if(language==='interface')language=interfaceLanguage();return localizedSongName(name,language.startsWith('zh-')?'zh':language as 'ja'|'en'|'zh');}
window.addEventListener('song-title-language-changed',()=>{render();if(player.current)element('track-title').textContent=songDisplayName(player.current.name);});
const time=(value:number)=>Number.isFinite(value)?`${Math.floor(value/60)}:${String(Math.floor(value%60)).padStart(2,'0')}`:'0:00';
function notify(message:string,duration=6500){element('notice').textContent=message;element('notice').hidden=false;clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>element('notice').hidden=true,duration)}
let animateStoryOnRender=false;
function open(next:string){
 if(next!=='story'&&next!=='personal-story'){storyMenuExpanded=false;storyMenuAnimate=false;}
 if(next===route){if(next==='catalog'){catalogView.reset();render();document.querySelector('main')!.scrollTop=0;}if(next==='story'){animateStoryOnRender=true;render();}return;}
 const update=()=>{
  if(next==='now')browseState={route,query,scroll:document.querySelector('main')!.scrollTop};
  route=next;animateStoryOnRender=next==='story';query='';render();document.querySelector('main')!.scrollTop=0;
 };
 if(next==='now')void playbackTransition.run('open',update);
 else {
  update();
  if(next==='home')animateHome();
  else if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
   const page=element('page');page.getAnimations().forEach(animation=>animation.cancel());
   page.animate([{opacity:.82,transform:'translateY(8px)'},{opacity:1,transform:'translateY(0)'}],{duration:280,easing:'cubic-bezier(.22,1,.36,1)'});
  }
 }
}
let homeEntrancePlayed=false;
function animateHome(){
 const mode=localStorage.getItem('home-entrance-mode')??'once';
 if(mode==='off'||(mode!=='always'&&homeEntrancePlayed)||route!=='home'||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 homeEntrancePlayed=true;
 const elements=document.querySelectorAll<HTMLElement>('#page .home-top-meta,#page .home-cal-zone,#page .home-photo-col,#page .home-quote-col,#page .home-wire,#page .home-recent-section,#page .home-index-section');
 elements.forEach((el,index)=>el.animate([{opacity:0,filter:'blur(7px)',transform:'translateY(8px) scale(.99)'},{opacity:1,filter:'blur(0)',transform:'translateY(0) scale(1)'}],{duration:750,delay:Math.min(index*90,360),easing:'cubic-bezier(.22,1,.36,1)',fill:'both'}));
}
function closePlayer(){
 void playbackTransition.run('close',()=>{
  route=browseState.route;query=browseState.query;render();
  document.querySelector('main')!.scrollTop=browseState.scroll;element('open-player').focus();
 });
}

function rows(items:MediaRecord[]){return localizedMarkup`<div class="media-list">${items.map((item,index)=>localizedMarkup`<div class="track"><button data-play="${item.id}" aria-label="播放 ${escape(item.name)}" >${icon('play')}</button><button class="name" data-play="${item.id}" >${escape(item.name)}</button><small>${item.missing?t('文件不可用'):item.kind==='audio'?(route==='home'||route==='imports'?formatText('播放 {1} 次',playbackStats.count(item.id)):t('本地音频')):mvAudioOnly?t('MV 音频'):/^(netease|qq|kugou)-mv:/.test(item.id)?(onlineLabel(item.id)+' MV'):t('本地视频')}</small><details class="catalog-more"><summary>更多</summary><div class="catalog-more-panel"><button data-rename="${item.id}">重命名</button><button data-relink="${item.id}">重新关联</button>${route==='imports'?localizedMarkup`<button data-remove-media="${item.id}">从播放器移除</button>`:''}${item.kind==='audio'?`<span data-song-menu="${item.id}"></span>`:''}</div></details></div>`).join('')}</div>`}
function empty(kind:MediaKind){return localizedMarkup`<div class="empty"><h3>${kind==='audio'?t('把喜欢的声音留在这里'):t('把音乐的画面收进来')}</h3><p>${kind==='audio'?t('导入你持有的本地音乐，随时翻阅、聆听。文件会保留在原来的位置。'):t('导入本地 MV 或现场视频，在完整播放页中观看。')}</p><button class="primary" data-import="${kind}">${kind==='audio'?t('导入音乐'):t('导入视频')}</button>${kind==='audio'?localizedMarkup`<button class="quiet" data-import-folder>导入文件夹</button>`:''}</div>`}
let stopSakuraPreview:()=>void=()=>{};
function render(){
 stopOfficialPage();stopOfficialPage=()=>{};
 stopSakuraPreview();stopSakuraPreview=()=>{};
 document.body.classList.toggle('playback-page',route==='now');
 element('navigation').innerHTML=routes.map(([id,symbol,title])=>`<button data-route="${id}" ${route===id?'aria-current="page"':''} ${id==='story'?`aria-expanded="${storyMenuExpanded}"`:''}>${icon(symbol)}${t(title)}${id==='story'?'<span class="story-beta">Beta</span>':''}</button>${id==='story'?`<div class="story-submenu ${storyMenuExpanded?'is-open':''}" ${storyMenuExpanded?'':'hidden inert'}><button data-route="personal-story" ${route==='personal-story'?'aria-current="page"':''}>${t('书写你的故事')}</button></div>`:''}`).join('');
 storyMenuAnimate=false;
 element('breadcrumb').textContent=route==='catalog'?t('专辑与作品'):t(routes.find(item=>item[0]===route)?.[2]??(route==='now'?'正在播放':route==='bookmarks'?'歌词书签':route==='personal-story'?'书写你的故事':route==='profile'?'我的主页':'设置'));element('breadcrumb').classList.toggle('catalog-breadcrumb',route==='catalog');
 // 视频元素始终由播放器持有，页面重绘只移动挂载位置。
 element('media-host').append(player.video);
 const page=element('page');page.classList.remove('profile-page');page.classList.toggle('home-page',route==='home');
 if(route==='home'){
  mountHomeView(page,{
   playback:player,
   playbackOrigin:()=>mvOrigin?.id,
   records,
   recent:playbackStats.recent(records),
   currentTrackName:player.current?.name??'',
   playCount:id=>playbackStats.count(id),
   displayName:raw=>songDisplayName(raw),
   collection:window.collection,
   onPlayTrack:(item,queue)=>{if(item.kind==='mv')mvOrigin=null;void player.play(item,queue);if(item.kind==='mv')open('now');},
   onPlayBookmark:item=>playBookmark(item),
   onOpenRoute:(next,audioSource)=>{if(audioSource)importKind='audio';open(next);},
   onOpenRelease:id=>{catalogView.openRelease(id);open('catalog');},
   onNotify:notify,
  });
 }
 else if(route==='story'){page.innerHTML='<div id="story-page"></div>';mountStoryTimeline(element('story-page'),id=>{catalogView.openRelease(id);open('catalog');},animateStoryOnRender,()=>player.current,player);animateStoryOnRender=false;}
 else if(route==='bookshelf'){page.innerHTML='<div id="bookshelf-page"></div>';mountNbunaBookshelf(element('bookshelf-page'),window.collection,(title,artist,album)=>{void playCatalogOnline(title,artist,album);},id=>{catalogView.openRelease(id);open('catalog');});}
 else if(route==='personal-story'){page.innerHTML='<div id="personal-story"></div>';mountPersonalStory(element('personal-story'),records,player,notify);}
 else if(route==='gallery'){page.innerHTML='<div id="gallery-page"></div>';void mountGallery(element('gallery-page'),galleryPlayback.play);}
 else if(route==='catalog'){page.innerHTML='<div id="catalog-page"></div>';catalogView.mount(element('catalog-page'),records);}
 else if(route==='videos'){page.innerHTML='<div id="videos-page"></div>';videosView.mount(element('videos-page'),records);}

 else if(route==='online'){page.innerHTML=translateMarkup('<div id="online-sources"></div><section class="lyrics-settings"><h2>在线歌词与封面</h2><div id="online-lyrics"></div></section>');void sourcesView.mount(element('online-sources'));const target=element('online-lyrics');if(player.current)target.append(onlineLyricsForm(window.collection,player.current.id,player.current.name,()=>{window.dispatchEvent(new Event('lyrics-updated'));notify(t('歌词已保存'));}));else target.textContent=t('先播放一首歌曲，再查找或替换对应歌词。');}
 else if(route==='imports'){
  mountImportsView(page,{
   records,
   kind:importKind,
   query,
   currentTrackId:player.current?.id??null,
   collection:window.collection,
   playCount:id=>playbackStats.count(id),
   getPrefix:()=>localStorage.getItem('audio-import-prefix')??'ヨルシカ',
   onChangeKind:nextKind=>{importKind=nextKind;query='';render();},
   onChangeQuery:nextQuery=>{query=nextQuery;},
   onImportFiles:kind=>void importFiles(kind),
   onImportFolder:btn=>void importAudioFolder(btn),
   onRefresh:()=>void load(),
   onEditPrefix:()=>renameDialog(t('歌曲前缀'),localStorage.getItem('audio-import-prefix')??'ヨルシカ',async value=>{localStorage.setItem('audio-import-prefix',value);render();},true),
   onPlay:(item,queue)=>{if(item.kind==='mv')mvOrigin=null;void player.play(item,queue);if(item.kind==='mv')open('now');},
   onRename:item=>renameDialog(uiTextTW('重命名')+(item.kind==='audio'?t('歌曲'):t('视频')),item.name,async name=>{updateRecords(await window.library.rename(item.id,item.kind==='audio'?applyAudioPrefix(name,localStorage.getItem('audio-import-prefix')??'ヨルシカ'):name));render();}),
   onRelink:async item=>{try{records=await window.library.relink(item.id);render();}catch(error){notify((error as Error).message);}},
   onRemove:item=>removeMediaDialog(item.name,async()=>{const items=await window.library.removeMedia(item.id);if(player.current?.id===item.id){player.media.pause();player.current=null;player.queue=[];player.dispatchEvent(new Event('change'));}else player.queue=player.queue.filter(row=>row.id!==item.id);updateRecords(items);render();}),
   onBatchRemove:targets=>new Promise<void>(resolve=>{
    removeMediaDialog(formatText('所选 {1} 个文件',targets.length),async()=>{
     let latest=records;
     for(const item of targets){
      latest=await window.library.removeMedia(item.id);
      if(player.current?.id===item.id){player.media.pause();player.current=null;player.queue=[];player.dispatchEvent(new Event('change'));}
      else player.queue=player.queue.filter(row=>row.id!==item.id);
     }
     updateRecords(latest);notify(formatText('已从播放器移除 {1} 个文件',targets.length));render();resolve();
    });
   }),
   notify,
  });
 }
 else if(route==='playlists'){page.innerHTML='<div id="playlists-page"></div>';void playlistsView.mount(element('playlists-page'),records);}
 else if(route==='bookmarks'){mountBookmarkManager(page,playBookmark,()=>open('home'),async item=>{
  const {artist,title}=parseArtistAndTitle(item.title||item.id);
  // MV 书签优先沿用关联歌曲的封面，兼容旧书签没有 audioId。
  const coverUrl=await resolveCoverUrlForId(item.audioId||item.id,item.title).catch(()=>'');
  const nid=extractNeteaseSongId(item.id);
  openLyricCardModal({
   title:songDisplayName(title)||title,
   artist:artist||'ヨルシカ',
   initialLyricsText:item.text,
   currentTimeSec:item.time??undefined,
   coverUrl,
   shareUrl:nid?`https://music.163.com/#/song?id=${nid}`:'',
   onNotify:notify,
  });
 });}
 else if(route==='profile'){page.innerHTML='';mountProfileView(page,playOnlineByPlatform,{api:window.collection,records,displayName:raw=>songDisplayName(raw),onPlayTrack:(item,queue)=>{if(item.kind==='mv')mvOrigin=null;void player.play(item,queue);if(item.kind==='mv')open('now');},onNotify:notify});}
 else if(route==='settings'){page.innerHTML='<div id="settings-page"></div>';settingsView.mount(element('settings-page'));}
 else if(route==='now'&&officialSource){stopOfficialPage=mountOfficialVideo(page,officialSource,window.sources,closePlayer);}
 else if(route==='now'){const item=player.current;page.innerHTML=localizedMarkup`<div class="section-heading"><h1>正在播放</h1><button class="icon-button" id="close-player" aria-label="收起播放页，返回浏览" title="返回浏览（Esc）">${icon('down')}</button></div>${item?localizedMarkup`<section class="listening ${item.kind==='mv'&&!mvAudioOnly&&videoLayout==='background'?'background-video':''}"><div id="visual" class="${item.kind==='audio'||mvAudioOnly?'listening-art':''}">${item.kind==='audio'||mvAudioOnly?'<img src="../renderer/yorushika-official-mark.svg" alt="夜鹿">':''}</div><div><h1>${escape(item.kind==='audio'?songDisplayName(item.name):item.name)}</h1><p>${item.kind==='audio'?(onlineLabel(item.id)||t('本地音频')):mvAudioOnly?t('MV 音频'):/^(netease|qq|kugou)-mv:/.test(item.id)?(onlineLabel(item.id)+' MV'):t('本地视频')}</p><div id="lyrics-panel"></div></div></section>`:empty('audio')}`;if(item){if(item.kind==='audio'||mvAudioOnly){const scene=page.querySelector<HTMLElement>('.listening')!;const stopPetals=mountSakuraPreview(scene,player,audioAnalysis);const stopRain=mountRainCity(scene,player);const stopTrain=mountWindowTrain(scene,player,()=>records,audioAnalysis);const stopFilm=mountFilmProjectorScene(scene,player,()=>lyricsDisplay.currentLyrics);const stopInkflow=mountInkflowScene(scene,player,()=>lyricsDisplay.currentLyrics);const stopTsuki=mountTsukiScene(scene,player,()=>lyricsDisplay.currentLyrics);const stop451=mountFire451Scene(scene,player,()=>lyricsDisplay.currentLyrics,audioAnalysis);stopSakuraPreview=()=>{stopPetals();stopRain();stopTrain();stopFilm();stopInkflow();stopTsuki();stop451();};}void updateCover();void lyricsDisplay.mount(element('lyrics-panel'),item.id,item.kind==='mv'?mvOrigin?.id:undefined,item.kind==='mv',item.name);if(item.kind==='mv'&&!mvAudioOnly){element('visual').append(player.video);const subtitlesHost=document.createElement('aside');subtitlesHost.className='video-subtitles-host';page.querySelector('.listening')!.append(subtitlesHost);if(!/^(netease|qq|kugou)-mv:/.test(item.id))videoSubtitles.mount(subtitlesHost);if(videoLayout==='background'){const info=page.querySelector('#visual + div')!;const title=info.querySelector('h1')!;const subtitle=info.querySelector('p')!;const centered=document.createElement('div');centered.className='background-track-title';centered.title=item.name;centered.append(title,subtitle);page.querySelector('.section-heading')!.append(centered);}const layouts=document.createElement('button');layouts.className='quiet mv-layout-toggle';layouts.textContent=videoLayout==='split'?t('切换为背景视频'):t('切换为左右布局');layouts.onclick=()=>{videoLayout=videoLayout==='split'?'background':'split';render()};page.querySelector('.section-heading')!.append(layouts,installVideoFullscreen(page.querySelector<HTMLElement>('.listening')!,player.video,notify));}}}
 document.querySelectorAll<HTMLButtonElement>('[data-route]').forEach(button=>button.onclick=()=>{if(button.hasAttribute('data-audio-source'))importKind='audio';const next=button.dataset.route!;if(next==='catalog'&&route!=='catalog'&&button.closest('#navigation'))catalogView.reset();if(next==='story'){storyMenuExpanded=route==='story'?!storyMenuExpanded:true;storyMenuAnimate=storyMenuExpanded;if(route==='story'){render();return;}}if(next==='personal-story')storyMenuExpanded=true;open(next);});
 if(route!=='imports'){
  document.querySelectorAll<HTMLButtonElement>('[data-import]').forEach(button=>button.onclick=()=>void importFiles(button.dataset.import as MediaKind));
  document.querySelectorAll<HTMLButtonElement>('[data-import-folder]').forEach(button=>button.onclick=()=>void importAudioFolder(button));
  bindRows();
  const search=document.getElementById('search') as HTMLInputElement|null;
  if(search)search.oninput=()=>{query=search.value;const kind=importKind;const items=records.filter(item=>item.kind===kind&&item.name.toLowerCase().includes(query.toLowerCase()));element('results').innerHTML=items.length?rows(items):localizedMarkup`<p>没有找到匹配的文件。</p>`;bindRows()};
 }
 if(route==='now')element('close-player').onclick=closePlayer;
 if(route==='now'&&player.current){
  const heading=page.querySelector<HTMLElement>('.section-heading')!;
  mountStoryCue(heading,player.current.id,player.current.name);
  const song=albumForSong(player.current);
  if(song && hasSongAtlas(song.releaseId,song.track)){
   const atlas=document.createElement('button');
   atlas.className='quiet now-atlas';
   atlas.textContent=t('作品图录');
   atlas.setAttribute('aria-haspopup','dialog');
   atlas.onclick=()=>showSongAtlas(song.releaseId,song.track);
   heading.insertBefore(atlas,heading.querySelector('#close-player'));
  }
 }
 if(route==='now'&&player.current){mountListeningMode(page);}
 if(route==='now'){const button=document.createElement('button');button.className='icon-button playback-settings';button.innerHTML=icon('settings');button.title=t('歌词设置');button.setAttribute('aria-label',t('歌词设置'));button.onclick=()=>{settingsView.category='lyrics';open('settings');};page.append(button);}

}
function updateRecords(items:MediaRecord[]){records=items;if(player.current){const updated=items.find(item=>item.id===player.current!.id);if(updated)player.current.name=updated.name;}for(const item of player.queue){const updated=items.find(row=>row.id===item.id);if(updated)item.name=updated.name;}}
function bindRows(){document.querySelectorAll<HTMLButtonElement>('[data-remove-media]').forEach(button=>button.onclick=()=>{const item=records.find(row=>row.id===button.dataset.removeMedia)!;removeMediaDialog(item.name,async()=>{const items=await window.library.removeMedia(item.id);if(player.current?.id===item.id){player.media.pause();player.current=null;player.queue=[];player.dispatchEvent(new Event('change'));}else player.queue=player.queue.filter(row=>row.id!==item.id);updateRecords(items);render();});});document.querySelectorAll<HTMLElement>('[data-song-menu]').forEach(host=>{host.replaceChildren(playlistSongMenu(window.collection,host.dataset.songMenu!,notify,'移动至列表'));});document.querySelectorAll<HTMLButtonElement>('[data-rename]').forEach(button=>button.onclick=()=>{const item=records.find(row=>row.id===button.dataset.rename)!;renameDialog(uiTextTW('重命名')+(item.kind==='audio'?t('歌曲'):t('视频')),item.name,async name=>{updateRecords(await window.library.rename(item.id,item.kind==='audio'?applyAudioPrefix(name,localStorage.getItem('audio-import-prefix')??'ヨルシカ'):name));render();});});document.querySelectorAll<HTMLButtonElement>('[data-play]').forEach(button=>button.onclick=()=>{const item=records.find(item=>item.id===button.dataset.play)!;if(item.kind==='mv')mvOrigin=null;void player.play(item,records.filter(row=>row.kind===item.kind));if(item.kind==='mv')open('now')});document.querySelectorAll<HTMLButtonElement>('[data-relink]').forEach(button=>button.onclick=async()=>{try{records=await window.library.relink(button.dataset.relink!);render()}catch(error){notify((error as Error).message)}})}
async function load(){try{records=await window.library.list();if(!player.current){const saved=localStorage.getItem('playback-session');if(saved){try{const session=JSON.parse(saved);const queue=(Array.isArray(session.queue)?session.queue:[]).slice(0,1000).map((row:unknown)=>restoreSessionRecord(row,records)).filter((row:MediaRecord|null):row is MediaRecord=>!!row);const item=restoreSessionRecord(session.item??session.id,records);if(item&&!item.missing)player.restore(item,queue.length?queue:[item],Number.isFinite(session.position)?Math.max(0,session.position):0);}catch{localStorage.removeItem('playback-session');}}}render()}catch(error){notify(formatText("无法读取收藏：{1}",(error as Error).message))}}
const metadataInFlight=new Set<string>();const playbackMetadataAttempted=new Set<string>();
async function autoFindMetadata(ids:string[],announce=true){let lyrics=0,cover=0;for(const id of ids){if(metadataInFlight.has(id))continue;metadataInFlight.add(id);try{const result=await window.collection.autoMetadata(id);if(result.lyrics)lyrics++;if(result.cover)cover++;if(result.cover)window.dispatchEvent(new CustomEvent('cover-changed',{detail:id}));if(result.lyrics){window.dispatchEvent(new Event('lyrics-updated'));if(route==='now'&&player.current?.id===id)void lyricsDisplay.mount(element('lyrics-panel'),id);}}catch(error){console.warn('自动查找失败',error);}finally{metadataInFlight.delete(id);}}if(announce)notify(formatText("自动查找完成：{1} 首歌词、{2} 张封面；未匹配的可在在线链接手动查找。",lyrics,cover),6000);}
async function importAudioFolder(button:HTMLButtonElement){
 button.disabled=true;const originalLabel=button.textContent;button.textContent=t('正在扫描…');
 try{
  const result=await window.library.importAudioFolder(localStorage.getItem('audio-import-prefix')??'ヨルシカ');if(!result)return;
  records=result.items;render();if(result.importedIds?.length)void autoFindMetadata(result.importedIds,false);
  const scan=result.scan!;const summary=formatText('扫描到 {1} 首，导入 {2} 首，跳过 {3} 首已导入。',scan.found,result.importedIds?.length??0,scan.duplicates);
  const failures=result.failures.length?formatText('另有 {1} 项未能读取：{2}',result.failures.length,result.failures.slice(0,3).map(item=>item.name).join('、')):'';
  notify(summary+(failures?' '+failures:'')+(result.importedIds?.length?' '+t('正在后台查找歌词与封面。'):''),8000);
 }catch(error){notify(t('导入失败：')+(error as Error).message.replace(/^Error invoking remote method '[^']+': Error: /,''));}
 finally{button.disabled=false;button.textContent=originalLabel;}
}
async function importFiles(kind:MediaKind){try{const result=await window.library.importFiles(kind,localStorage.getItem('audio-import-prefix')??'ヨルシカ');records=result.items;render();if(kind==='audio'&&result.importedIds?.length)void autoFindMetadata(result.importedIds);if(result.cache){const summary=formatText("找到 {1} 组缓存，成功导入 {2} 个视频，可在“MV 与现场”查看。",result.cache.found,result.cache.converted);notify(result.failures.length?summary+' '+result.failures.map(item=>`${item.name}：${item.message}`).join('；'):summary);}else if(result.failures.length)notify(result.failures.map(item=>`${item.name}：${item.message}`).join('；'))}catch(error){notify(uiTextTW('导入失败：')+(error as Error).message.replace(/^Error invoking remote method '[^']+': Error: /,''))}}
const lyricOffsetControl=new LyricOffsetControl(window.collection,offset=>lyricsDisplay.setOffset(offset),notify);
const mvButton = document.createElement('button');
mvButton.className = 'player-mv';
mvButton.textContent = 'MV';
mvButton.title = t('歌曲影像');
mvButton.setAttribute('aria-label', mvButton.title);
mvButton.setAttribute('aria-haspopup','dialog');
document.querySelector('.volume')!.before(mvButton,lyricOffsetControl.element,createDesktopLyricsToggle());
mvButton.onclick = () => {
 if (player.current?.kind === 'mv') {
  mvAudioOnly = !mvAudioOnly;
  mvButton.innerHTML = mvAudioOnly ? 'MV' : icon('music');
  mvButton.title = mvAudioOnly ? t('恢复 MV 画面') : t('切换为音频画面');
  mvButton.setAttribute('aria-label',mvButton.title);
  if(route==='now') render();
  return;
 }
 if (!player.current) { notify(t('请先播放一首歌曲，再选择关联视频。'),2000); return; }
 openFilmShelf(player,window.collection,player.current,records,bilibiliState);
};
const playbackMore=createPlaybackMore(player,window.collection,()=>mvOrigin?.id,notify);document.querySelector('.volume')!.before(playbackMore);
const queueButton=document.createElement('button');queueButton.className='queue-toggle';queueButton.innerHTML=icon('queue');queueButton.title=t('播放列表');queueButton.setAttribute('aria-label',t('播放列表'));queueButton.setAttribute('aria-expanded','false');queueButton.setAttribute('aria-controls','current-queue');const queuePanel=document.createElement('div');queuePanel.id='current-queue';queuePanel.className='current-queue';queuePanel.hidden=true;document.body.append(queuePanel);document.querySelector('.volume')!.before(queueButton);
function renderQueue(){queuePanel.replaceChildren();const heading=document.createElement('strong');heading.textContent=t('播放列表');queuePanel.append(heading);if(!player.queue.length){const empty=document.createElement('p');empty.textContent=t('还没有播放的歌曲');queuePanel.append(empty);}for(const item of player.queue){const button=document.createElement('button');button.type='button';button.textContent=item.name;button.setAttribute('aria-current',String(item.id===player.current?.id));button.onclick=()=>{void player.play(item,player.queue);renderQueue();};queuePanel.append(button);}}
let queueDismiss:ReturnType<typeof setTimeout>|undefined;
function closeQueue(){clearTimeout(queueDismiss);queuePanel.hidden=true;queueButton.setAttribute('aria-expanded','false');}
function scheduleQueueClose(){clearTimeout(queueDismiss);queueDismiss=setTimeout(()=>{if(!queuePanel.matches(':hover')&&!queueButton.matches(':hover'))closeQueue();},1000);}
queuePanel.addEventListener('pointerleave',scheduleQueueClose);queueButton.addEventListener('pointerleave',scheduleQueueClose);queuePanel.addEventListener('pointerenter',()=>clearTimeout(queueDismiss));queueButton.addEventListener('pointerenter',()=>clearTimeout(queueDismiss));queuePanel.addEventListener('focusout',()=>setTimeout(()=>{if(!queuePanel.contains(document.activeElement)&&document.activeElement!==queueButton&&!queuePanel.matches(':hover')&&!queueButton.matches(':hover'))scheduleQueueClose();},0));
playbackMore.addEventListener('click',closeQueue);queueButton.onclick=()=>{playbackMore.dispatchEvent(new Event('close-playback-more'));clearTimeout(queueDismiss);queuePanel.hidden=!queuePanel.hidden;queueButton.setAttribute('aria-expanded',String(!queuePanel.hidden));if(!queuePanel.hidden)renderQueue();};let queueTrack:string|undefined;player.addEventListener('change',()=>{if(!queuePanel.hidden&&queueTrack!==player.current?.id){queueTrack=player.current?.id;renderQueue();}});
animateSearchEye();
const unifiedSearch=mountUnifiedSearch({
 container:element('title-search'),
 toggle:element<HTMLButtonElement>('search-toggle'),
 field:element<HTMLInputElement>('title-search-field'),
 closeButton:element<HTMLButtonElement>('search-close'),
 results:element('title-search-results'),
 getRecords:()=>records,
 collection:window.collection,
 sourcesApi:window.sources,
 onPlayLocal:(item,queue)=>{void player.play(item,queue);},
 onPlayOnline:(platform,tracks,index)=>playOnlineByPlatform(platform,tracks,index),
 onNotify:notify,
});
openTopSearch=q=>unifiedSearch.open(q);
mountListenTogether({
 toggleButton:element<HTMLButtonElement>('listen-together-toggle'),
 player,
 getRecords:()=>records,
 collection:window.collection,
 onOpenProfile:()=>open('profile'),
 onNotify:notify,
});
installStoryUnlockTracker(player,()=>open('story'));
mountProfileMenu(()=>open('profile'));
element('settings').innerHTML=icon('settings');element('settings').setAttribute('aria-label',t('设置'));
installPlaybackMode(player);element('previous').innerHTML=icon('previous');element('next').innerHTML=icon('next');element('toggle').innerHTML=icon('play');
element('previous').onclick=()=>player.next(-1);element('next').onclick=()=>player.next(1);element('toggle').onclick=()=>{if(bilibiliState?.active)void window.sources.bilibiliVideoControl('toggle').catch(()=>notify(uiTextTW('视频暂未就绪，请稍后重试。')));else player.toggle();};element('open-player').onclick=()=>open('now');const syncPlayerLike=mountPlayerLikeButton(element('open-player'),player,window.collection,notify,()=>Boolean(bilibiliState?.active));element('settings').onclick=()=>open('settings');scheduleUpdateNotice(()=>{settingsView.category='general';open('settings');});element('mini-mode').onclick=()=>{void window.auxWindows.open('mini')};mountBookmarks(document.querySelector<HTMLElement>('.sidebar-bottom')!,()=>open('bookmarks'));
const playerControls=document.createElement('div');playerControls.className='player-side-controls';const playerBar=document.querySelector<HTMLElement>('.player')!;const desktopLyricsButton=playerBar.querySelector<HTMLElement>('.desktop-lyrics-toggle')!;playerControls.append(document.querySelector<HTMLElement>('.volume')!,desktopLyricsButton,lyricOffsetControl.element,playbackMore,mvButton,queueButton);playerBar.append(playerControls);
mountVolumePopup(document.querySelector<HTMLElement>('.volume')!);const syncTsukiFootprints=mountTsukiFootprintSeek(element<HTMLInputElement>('seek'));applySeekAppearance();applySeekColors();
const volumeInput=element<HTMLInputElement>('volume');const volumeToggle=element<HTMLButtonElement>('volume-toggle');const volumePreferences=new VolumePreferences(localStorage);
function updateVolume(value:number){player.volume(value/100);if(bilibiliState?.active)void window.sources.bilibiliVideoControl('volume',value/100).catch(()=>{});volumeInput.value=String(value);element('volume-value').textContent=value+'%';volumeToggle.innerHTML=icon(value===0?'mute':'volume');element('volume-open').innerHTML=icon(value===0?'mute':'volume');volumeToggle.setAttribute('aria-label',value===0?t('恢复音量'):t('静音'));volumeToggle.title=value===0?t('恢复音量'):t('静音');}
// 启动时先恢复有效音量；滑到 0 和点击静音都不会丢失静音前音量。
volumeInput.oninput=()=>updateVolume(volumePreferences.setVolume(Number(volumeInput.value)).volume);
volumeToggle.onclick=()=>updateVolume(volumePreferences.toggleMute().volume);
updateVolume(volumePreferences.state.volume);
let seekAdjusting=false;
player.addEventListener('play-session',()=>{seekAdjusting=false;});
element<HTMLInputElement>('seek').addEventListener('pointercancel',()=>{seekAdjusting=false;});
element<HTMLInputElement>('seek').addEventListener('blur',()=>{seekAdjusting=false;});
// 拖动时仅预览进度，释放鼠标/键盘提交后才定位，避免连续Range请求互相取消。
element<HTMLInputElement>('seek').oninput=event=>{seekAdjusting=true;const seek=event.target as HTMLInputElement;seek.style.setProperty('--seek-progress',Number(seek.value)/10+'%');};
element<HTMLInputElement>('seek').onchange=event=>{seekAdjusting=false;const seek=event.target as HTMLInputElement;if(bilibiliState?.active)void window.sources.bilibiliVideoControl('seek',(bilibiliState.duration??0)*Number(seek.value)/1000).catch(()=>{});else player.seek(Number(seek.value)/1000);};
for(const media of [player.audio,player.video])media.addEventListener('play',()=>document.querySelector('.online-video')?.replaceChildren());
let coverRevision=0;
async function updateCover(){const revision=++coverRevision;if(bilibiliState?.active)return;const id=player.current?.id;const mini=document.querySelector<HTMLImageElement>('.mini-art img')!;const fallback='../renderer/yorushika-official-mark.svg';if(!id){mini.src=fallback;return;}const onlineMatch=id.match(/^(netease|qq|kugou):(.+)$/);let url=await window.collection.cover(id);if(!url&&onlineMatch)url=await onlineCover(window.collection,onlineMatch[2],player.current?.name??'',onlineMatch[1] as 'netease'|'qq'|'kugou');if(!url&&player.current?.kind==='mv'){const audio=mvOrigin?.id??await window.collection.audioForVideo(id);if(audio)url=await window.collection.cover(audio);}if(revision!==coverRevision||player.current?.id!==id||bilibiliState?.active)return;for(const img of [mini,document.querySelector<HTMLImageElement>('.listening-art img')])if(img){img.onerror=()=>{img.onerror=null;img.src=fallback;img.classList.remove('cover-image');};img.src=url||fallback;img.classList.toggle('cover-image',!!url);}}
window.addEventListener('cover-changed',()=>void updateCover());
let lastSessionSave=0;
function saveSession(){if(player.current&&!player.restoring)localStorage.setItem('playback-session',JSON.stringify({item:sessionRecord(player.current),queue:player.queue.map(sessionRecord),position:Number.isFinite(player.media.currentTime)?player.media.currentTime:0}));}
// 集齐 10 篇故事时间线后弹出「451」隐藏主题启封仪式弹窗
window.addEventListener('theme-451-unlocked',()=>{
 if(document.querySelector('.unlock-451-dialog'))return;
 const dialog=document.createElement('dialog');dialog.className='unlock-451-dialog';
 dialog.innerHTML='<span class="u451-eyebrow">ALL 10 CHAPTERS COLLECTED · 451°F</span><h2>纸页已尽，余烬亮起</h2><p>你已拾得艾米、艾尔玛与《盗作》《創作》的全部 10 篇故事。温度抵达 451°F，隐藏主题「451 · 紙が燃える温度」现已为你点亮。</p><div class="u451-actions"><button type="button" class="primary" data-apply-451>启封并切换 451 主题</button><button type="button" class="quiet" data-close-451>稍后再看</button></div>';
 dialog.querySelector('[data-apply-451]')?.addEventListener('click',()=>{const p=themes.all.find(x=>x.id==='451');if(p)themes.apply(p);dialog.close();if(route==='now')render();});
 dialog.querySelector('[data-close-451]')?.addEventListener('click',()=>dialog.close());
 dialog.addEventListener('close',()=>dialog.remove());
 document.body.append(dialog);dialog.showModal();
});
window.addEventListener('beforeunload',saveSession);
const onlineLabel=(id?:string)=>/^qq(?:-mv)?:/.test(id??'')?'QQ 音乐':/^kugou(?:-mv)?:/.test(id??'')?'酷狗音乐':/^netease(?:-mv)?:/.test(id??'')?'网易云音乐':'';
const recoveryOrigins=new Map<string,MediaRecord>();
const connectedPlatforms=new Set<SourceId>();
let lastRoutingDiagnostic='',lastPlaybackFailure='';
const recoverySources:RecoverySources={
 records:()=>records,order:loadSourceOrder,
 onFallback:message=>{lastRoutingDiagnostic=message;notify(message);},
 relatedIds:async item=>{if(item.kind!=='mv')return [];const audioId=await window.collection.audioForVideo(item.id);return audioId?window.collection.videos(audioId):[];},
 connected:async p=>{const ok=p==='netease'?await window.netease.hasSession():await window.platformAccounts.hasSession(p);if(ok)connectedPlatforms.add(p);return ok;},
 search:async(p,title,artist)=>p==='netease'?window.collection.searchPlatformLyrics('netease',title,artist):window.platformAccounts.search(p,recoverySearchQuery(title,artist,p)),
 // 主进程按平台歌曲 ID 解析关联 MV。
 mv:async(p,track)=>{const id=p==='netease'?await window.netease.songMv(track.id):await window.platformAccounts.songMv(p,track.id,recoverySearchQuery(track.title,track.artist));if(id){recoveryOrigins.set(p+'-mv:'+id,{id:p+':'+track.id,name:`${track.artist} - ${track.title}`,kind:'audio',url:`local-media://${p}/${track.id}`,missing:false});if(recoveryOrigins.size>100)recoveryOrigins.delete(recoveryOrigins.keys().next().value!);}return id||null;},
 prefetch:(p,track)=>{if(p==='netease')void window.netease.lyrics(track.id).catch(()=>{});else void window.platformAccounts.lyrics(p,track.id,track.title,track.artist).catch(()=>{});},
};
const galleryPlayback=new GalleryPlayback(player,recoverySources,notify);
let recoveryTicket=0,plannedRetry='';let attemptedSources=new Set<string>();let recovering=false;
const recoveryMessage=()=>notify(lastPlaybackFailure?lastPlaybackFailure+uiTextTW('；其余候选未能接续播放，请稍后重试。'):lastRoutingDiagnostic?lastRoutingDiagnostic+uiTextTW(' 暂未能选出可播放曲目，请重试或手动选曲。'):connectedPlatforms.size?uiTextTW('匹配曲目暂时无法播放，请重试或手动选曲。'):uiTextTW('未找到可连接的音乐账号，请先连接音乐平台后重试。'));
player.addEventListener('play-request',event=>{
 const item=(event as CustomEvent<MediaRecord>).detail;++recoveryTicket;
 if(plannedRetry!==item.id){attemptedSources=new Set();connectedPlatforms.clear();lastRoutingDiagnostic='';lastPlaybackFailure='';}
 plannedRetry='';recovering=false;attemptedSources.add(item.id);
});
player.addEventListener('playback-blocked',()=>notify(uiTextTW('播放被浏览器暂时阻止，请点击播放按钮继续；未切换您选择的音源。')));
player.prepare=async item=>{
 const ticket=recoveryTicket;
 // 不在播放前用登录探测或同名本地匹配否决明确选择的源。
 const result=await prepareSelectedSource(item,recoverySources,attemptedSources);
 if(ticket!==recoveryTicket)return null;
 if(!result){recoveryMessage();return null;}
 attemptedSources.add(result.id);if(result.kind==='mv')mvOrigin=recoveryOrigins.get(result.id)??mvOrigin;
 return result;
};
player.addEventListener('failure',event=>{if(recovering||!player.current)return;recovering=true;
 const ticket=recoveryTicket,item=player.current;attemptedSources.add(item.id);
 const failedPlatform=/^(netease|qq|kugou)(?:-mv)?:/.exec(item.id)?.[1] as SourceId|undefined;
 if(failedPlatform){lastPlaybackFailure=`${sourceNames[failedPlatform]}${routingReason(new Error(String((event as CustomEvent).detail??'')))}`;notify(lastPlaybackFailure+uiTextTW('，正在按音源顺位尝试其他完整音源。'));}
 const position=Math.max(player.startPosition,Number.isFinite(player.media.currentTime)?player.media.currentTime:0);
 void recoverSource(item,recoverySources,attemptedSources).then(result=>{
  if(ticket!==recoveryTicket)return;recovering=false;
  if(!result){recoveryMessage();return;}
  plannedRetry=result.id;if(result.kind==='mv')mvOrigin=recoveryOrigins.get(result.id)??mvOrigin;
  void player.play(result,player.queue.map(row=>row.id===item.id?result:row),position);
 }).catch(()=>{if(ticket===recoveryTicket){recovering=false;recoveryMessage();}});
});
/** 视频元信息与底栏来自当前官方视频，而不是暂停在后台的上一首歌曲。 */
function updateBilibiliBar(){
 const state=bilibiliState;if(!state?.active)return;
 element('track-title').textContent=state.title||officialSource?.title||uiTextTW('B站视频');
 element('track-description').textContent=uiTextTW('哔哩哔哩')+(state.ready&&state.height?' · '+state.height+'p':state.ready?uiTextTW(' · 官方视频'):uiTextTW(' · 正在加载'));
 element('toggle').innerHTML=icon(state.paused?'play':'pause');
 element('elapsed').textContent=time(state.position??0);element('duration').textContent=time(state.duration??0);
 const seek=element<HTMLInputElement>('seek');seek.value=String(state.duration?(state.position??0)/state.duration*1000:0);seek.style.setProperty('--seek-progress',Number(seek.value)/10+'%');seek.disabled=!state.ready;syncTsukiFootprints();
 for(const id of ['previous','next'])element<HTMLButtonElement>(id).disabled=true;
 const image=document.querySelector<HTMLImageElement>('.mini-art img');if(image){image.src='./assets/bili-video.svg';image.classList.remove('cover-image');}syncPlayerLike();
}
function clearBilibiliBar(){
 bilibiliState=null;document.body.classList.remove('bilibili-playing');
 for(const id of ['previous','next','seek'])element<HTMLButtonElement>(id).disabled=false;
 void updateCover();syncPlayerLike();
}
window.sources.onBilibiliVideoState(state=>{
 if(!state.active){if(bilibiliState?.key===state.key){clearBilibiliBar();player.dispatchEvent(new Event('change'));}return;}
 if(officialSource&&officialSource.key!==state.key)return;
 const firstReady=state.ready&&(!bilibiliState?.ready||bilibiliState.key!==state.key);
 bilibiliState={...bilibiliState,...state,title:state.title||bilibiliState?.title||officialSource?.title};
 document.body.classList.add('bilibili-playing');player.audio.pause();player.video.pause();updateBilibiliBar();
 if(firstReady)void window.sources.bilibiliVideoControl('volume',volumePreferences.state.volume/100).catch(()=>{});
 if(state.ready&&state.volume!==undefined&&!firstReady){const value=Math.round(state.volume*100);if(value!==volumePreferences.state.volume)volumePreferences.setVolume(value);volumeInput.value=String(value);element('volume-value').textContent=value+'%';volumeToggle.innerHTML=element('volume-open').innerHTML=icon(value===0?'mute':'volume');}
});
player.addEventListener('play-request',()=>{
 if(!bilibiliState?.active&&!officialSource)return;
 officialSource=null;clearBilibiliBar();void window.sources.bilibiliVideoStop().catch(()=>{});
 if(route==='now')queueMicrotask(()=>render());
});
let displayedTrack:string|null=null;
player.addEventListener('change',()=>{if(bilibiliState?.active){updateBilibiliBar();return;}lyricOffsetControl.sync(player.current?.id??null);if(player.current&&(Date.now()-lastSessionSave>1500||displayedTrack!==player.current.id)){saveSession();lastSessionSave=Date.now();}if(displayedTrack!==player.current?.id){mvAudioOnly=false;mvButton.setAttribute('aria-haspopup',player.current?.kind==='mv'?'false':'dialog');mvButton.innerHTML=player.current?.kind==='mv'?icon('music'):'MV';mvButton.title=player.current?.kind==='mv'?t('切换为音频画面'):t('歌曲影像');mvButton.setAttribute('aria-label',mvButton.title);displayedTrack=player.current?.id??null;if(player.current?.kind==='audio'&&!/^(?:netease|qq|kugou):/.test(player.current.id)&&!playbackMetadataAttempted.has(player.current.id)){playbackMetadataAttempted.add(player.current.id);void autoFindMetadata([player.current.id],false);}if(route==='now'||route==='settings'||route==='online')render();void updateCover();}const media=player.media;lyricsDisplay.update(media.currentTime);element('track-title').textContent=player.current?(player.current.kind==='audio'?songDisplayName(player.current.name):player.current.name):uiTextTW('选择一首，开始聆听');element('track-description').textContent=onlineLabel(player.current?.id)||(player.current?.kind==='mv'?t('本地视频'):t('本地音乐 · Yorushika'));element('toggle').innerHTML=icon(media.paused?'play':'pause');element('elapsed').textContent=time(media.currentTime);element('duration').textContent=time(media.duration);if(!seekAdjusting){element<HTMLInputElement>('seek').value=String(Number.isFinite(media.duration)&&media.duration>0?media.currentTime/media.duration*1000:0);element<HTMLInputElement>('seek').style.setProperty('--seek-progress',Number(element<HTMLInputElement>('seek').value)/10+'%');syncTsukiFootprints();}});
setInterval(updateHomeGreeting,60000);document.addEventListener('visibilitychange',updateHomeGreeting);applyLyricFonts();applyLyricColor();document.documentElement.lang=interfaceLanguage();window.interfacePreferences?.setLanguage?.(document.documentElement.lang);document.body.dataset.font=localStorage.getItem('desktop-font')??'sans';render();void load();

document.addEventListener('keydown',event=>{if(event.key==='Escape'&&document.fullscreenElement){event.preventDefault();void document.exitFullscreen();}else if(event.key==='Escape'&&route==='now'){event.preventDefault();closePlayer();}});

void (async()=>{await window.appearance.whenVisible();const demo=(window.appearance as typeof window.appearance & {recordingDemo?:boolean}).recordingDemo===true;const intro=playIntro(demo);document.body.classList.remove('boot-pending');const played=await intro;document.body.classList.add('brand-ready');if(played&&route==='home')homeEntrancePlayed=true;else animateHome();if(route==='home')playHomeInkAnimation();if(demo)setTimeout(()=>showOnboarding(false),1800);})();

installCloseDialog();
installAuxiliarySync(player,window.collection,()=>mvOrigin?.id);
