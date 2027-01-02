"use strict";
const defs={
 back:'<path d="m15.5 4-8 8 8 8"/>',
 down:'<path d="m4 8 8 8 8-8"/>',
 search:'<circle cx="10.4" cy="10.4" r="7.2"/><path d="m16 16 5 5"/>',
 plus:'<path d="M12 4v16M4 12h16"/>',
 dots:'<g fill="currentColor" stroke="none"><circle cx="4.7" cy="12" r="1.9"/><circle cx="12" cy="12" r="1.9"/><circle cx="19.3" cy="12" r="1.9"/></g>',
 albums:'<g fill="currentColor" stroke="none"><rect x="2" y="2" rx="2" width="8.9" height="8.9"/><rect x="13.1" y="2" rx="2" width="8.9" height="8.9"/><rect x="2" y="13.1" rx="2" width="8.9" height="8.9"/><rect x="13.1" y="13.1" rx="2" width="8.9" height="8.9"/></g>',
 music:'<path stroke="none" fill="currentColor" d="M9 16.5V6.1q0-1.6 1.5-1.9L20 2.1q2-.46 2 1.26v13.22q0 3.6-4.37 3.95c-3.65.29-4.22-3.86-1.04-5.04.56-.21 1.35-.35 2.61-.63q.79-.15.79-.99v-6.7l-9 2v9.52q0 3.74-4.22 4.16c-4.04.39-4.5-3.84-1.08-5.09.73-.22 1.46-.38 2.41-.56q.9-.11.9-1.01z"/>',
 sort:'<path d="M7 4v16m-4-4 4 4 4-4m6 4V4m-4 4 4-4 4 4"/>',
 play:'<path d="M5.4 4.1q0-2.9 2.55-1.45L21 10.48q2.2 1.52 0 3L7.95 21.35Q5.4 22.8 5.4 20z" fill="currentColor" stroke="none"/>',
 pause:'<g fill="currentColor" stroke="none"><rect x="4.4" y="2" width="5.8" height="20" rx="1.33"/><rect x="13.8" y="2" width="5.8" height="20" rx="1.33"/></g>',
 skip:'<path stroke="none" fill="currentColor" d="M1 5.8q0-1.7 1.6-.8l8.8 5.65V5.8q0-1.7 1.6-.8l9.8 6.15q1.35.85 0 1.7L13 19q-1.6.9-1.6-.8v-4.85L2.6 19Q1 19.9 1 18.2z"/>',
 shuffle:'<path d="M2.5 6H5c5.7 0 6.3 12 13 12h3M18 14.8l3.2 3.2-3.2 3.2M2.5 18H5q3 0 5-3.8M14 9.7Q16.1 6 18.3 6h3M18 2.8 21.2 6 18 9.2"/>',
 repeat:'<path d="M3 11V9a3.3 3.3 0 0 1 3.3-3.3h14L17.5 3M20.4 5.7l-2.9 2.9M21 13v2a3.3 3.3 0 0 1-3.3 3.3h-14L6.5 21m-2.9-2.7 2.9-2.9"/>',
 heart:'<path fill="currentColor" stroke="none" d="M12 21C8 18 2 14.5 2 8.8 2 2.85 9 1 12 6.25 15 1 22 2.85 22 8.8 22 14.5 16 18 12 21z"/>',
 speak:'<path stroke="none" fill="currentColor" d="M2.3 9.3q0-1 1-1h3L11 4.1q1-.8 1 .5v14.8q0 1.3-1 .5l-4.7-4.2h-3q-1 0-1-1z"/>',
 loud:'<path d="M14.8 8.6q2.4 3.4 0 6.8M17.6 5.9q4.23 6.1 0 12.2M20.4 3.3q6 8.7 0 17.4" stroke-width="1.6"/>',
}
defs.loud=defs.speak+defs.loud;
defs.playlists='<path d="M3 5h17M3 11h9M3 17h7"/><path d="M15 11.7v8.2l6.6-4.1z" stroke-linejoin="round"/>';
defs.check='<path d="m5 12 4.5 4.5L20 6"/>';
defs.forward='<path d="m9 5 7 7-7 7"/>';
defs.folder='<path d="M2 7V5a1 1 0 0 1 1-1h6l2 2h10a1 1 0 0 1 1 1v13a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7ZM2 10h20"/>';
function ic(n,s=22,c=''){return '<svg class="ic '+c+'" width="'+s+'" height="'+s+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">'+defs[n]+'</svg>'}

const $=id=>document.getElementById(id), audio=$('audio');
const native=window.webkit?.messageHandlers?.music, desktop=!!window.musicDesktop;
const webPlayer=!native&&!desktop;
const canPickFolder=webPlayer&&'webkitdirectory' in $('listenFolder');
const homeApp=webPlayer&&(navigator.standalone===true||matchMedia('(display-mode: standalone)').matches);
const transfer=document.body.dataset.melo==='transfer';
const needsLaptop=webPlayer&&!!document.body.dataset.melo&&!window.isSecureContext;
const isPad=/iPad/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const appleMobile=isPad||/iPhone|iPod/.test(navigator.userAgent);
const deviceName=isPad?'아이패드':'아이폰',deviceFolder=isPad?'나의 iPad':'나의 iPhone';
const showInstall=webPlayer&&!homeApp&&appleMobile;
const copyLocation=homeApp||desktop?'이 앱':'이 브라우저';
const send=(op,data={})=>native?.postMessage({op,...data});
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const btn=(op,label,body,cls='',i='')=>'<button type="button" class="'+cls+'" data-op="'+op+'" data-i="'+i+'" aria-label="'+esc(label)+'" title="'+esc(label)+'">'+body+'</button>';
const icon=(op,title,name,n=22,cls='')=>btn(op,title,ic(name,n),'icon '+cls);
const action=(op,label,cls='')=>btn(op,label,esc(label),'action '+cls);
const fmt=v=>{if(!(v>=0)||!Number.isFinite(v))return '–:––';const s=Math.floor(v);return (s>=3600?Math.floor(s/3600)+':'+String(Math.floor(s/60)%60).padStart(2,'0'):Math.floor(s/60))+':'+String(s%60).padStart(2,'0')};
function read(k,d){try{return JSON.parse(localStorage.getItem('mp1.'+k))??d}catch{return d}}
function write(k,v){try{localStorage.setItem('mp1.'+k,JSON.stringify(v));return true}catch{notify('이 기기에 설정을 저장할 수 없습니다.');return false}}
const edits=read('edits',{}),favorites=new Set(read('favorites',[])),times=read('times',{}),coverCache=new Map();
let names=[],groups=[],shown=[],screen='albums',selected='',search='',order=read('sort',0),filtered=false;
let current=null,queue=[],original=[],playing=false,shuffle=false,repeat=0,position=0,length=0,vol=read('volume',.66),blob='',pending=0,lastScroll=0;
let pc=[],disk=[],opening=[],busy=false,db,noticeTimer,editing,loaded=false,linkedFolder='';
let offlineReady=false,offlineFailed=false;
const segments=new WeakMap();
let sequence=null;
// Draw plain HTML bars from the playback clock. A stalled clock freezes the bars
// without relying on the browser firing a matching 'playing' after 'waiting'.
const motionPref=matchMedia('(prefers-reduced-motion: reduce)');
let motionChoice=read('barMotion',null),meterTimer=0;
const motionOn=()=>motionChoice??!motionPref.matches;
const meter='<i class="playing-bars" aria-hidden="true"><b></b><b></b><b></b><b></b><b></b></i>';
function refreshMeters(){
 clearInterval(meterTimer);meterTimer=0;
 if(!playing||document.hidden||!motionOn())return;
 const bars=document.querySelectorAll('.playing-bars > b');
 if(!bars.length)return;
 let last=-1;
 function draw(){
  const t=native?performance.now()/1000:audio.currentTime;
  if(t===last)return;
  last=t;
  bars.forEach((el,i)=>{
   const k=i%5;
   const wave=Math.sin(t*(9+k*1.3)+k*2.4)*.38+Math.sin(t*5.3-k*1.6)*.12;
   el.style.height=Math.round(3+(17-Math.abs(2-k)*2)*(.5+wave))+'px';
  });
 }
 draw();meterTimer=setInterval(draw,65);
}
function syncMotion(){
 if(motionChoice===null)render(true);
}
if(motionPref.addEventListener)motionPref.addEventListener('change',syncMotion);
else motionPref.addListener?.(syncMotion);
function accessHint(){
 if(!webPlayer||transfer)return '';
 const text=needsLaptop?'이 QR 주소는 다시 열 때 노트북이 필요합니다.':offlineReady?'오프라인 실행 준비 완료':offlineFailed?'인터넷에 연결한 뒤 다시 열어 주세요.':window.isSecureContext?'오프라인 실행 준비 중':'';
 return text?'<p class="accessHint" role="status">'+text+' · v13</p>':'';
}
function folderAction(){
 return action('listenFolder','VLC 음악 불러오기','primary')+
  '<p>'+deviceFolder+' → VLC에 들어가서 <b>열기</b>를 누르세요. VLC 앱에 저장한 곡을 하위 폴더까지 한 번에 읽습니다. 음악은 따로 저장하지 않습니다.</p>';
}
function notify(message){$('toast').textContent=message;$('toast').hidden=false;clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>$('toast').hidden=true,3300)}
function modal(title,html){
 $('dlgTitle')?.blur();$('shade').hidden=false;
 $('dialog').innerHTML='<header><h2 id="dlgTitle">'+esc(title)+'</h2>'+(!busy?btn('close','닫기','×'):'')+'</header>'+html;
 $('dialog').scrollTop=0;
}
function closeModal(){if(!busy){$('shade').hidden=true;draft=null}}
function artId(name){let n=51;for(let c of name)n=(n*31+c.charCodeAt(0))>>>0;return n%16}
function cover(t,status=''){
 const x=t.art??0,u=t.image;
 const badge=status?'<span class="albumStatus">'+(playing?meter:ic('pause',14))+status+'</span>':'';
 return '<i aria-hidden="true" class="cover'+(u?' has':'')+'" style="--x:'+x%4+';--y:'+Math.floor(x/4)+(u?';background-image:url('+esc(u)+')':'')+'">'+badge+'</i>';
}
const copy=(a,b)=>'<div class="copy"><strong>'+esc(a)+'</strong><span>'+esc(b)+'</span></div>';
function track(x){
 let base=x.name.replace(/\.[^.]+$/,'').replace(/^\d{1,3}[. _]+/,'').replace(/\(official(?: lyrics)?\)|\b(official|lyrics)\b|M⧸V/ig,'').replace(/\s+/g,' ').trim();
 let [title,extra]=base.split(/\s*[｜|ㅣ]\s*|\s+-\s+|-\s+/);
 if(/^[^\s-]+\s+-\s+/.test(base)&&extra&&extra.length>title.length)[title,extra]=[extra.replace(/\s*\([^()]*타이틀곡\)$/,''),title];
 if(!extra&&/^[가-힣]+-[가-힣]+ /.test(base)){let z=base.split('-');title=z[0];extra=z[1].split(' ')[0]}
 if(!extra&&base.includes(' PPT ')&&base.includes(')(')){title=base.split(' PPT ')[0];extra=base.split(')(')[1].split(')')[0]}
 title=title.trim();
 let artist=extra?.trim()||'알 수 없는 아티스트';
 let album=title||base;
 const m=extra?.match(/^(.+?)\s*(예배캠프\s*\d{4}|찬송가\s*\d+집|\d+집)$/);
 if(m){artist=m[1];album=m[2].replace(/캠프(\d)/,'캠프 $1');if(/^\d+집$/.test(album))album=artist+' '+album}
 if(/^(.+?)\s+작곡\s+/.test(title)){artist=title.split(' 작곡')[0];title=title.replace(/^(.+?)\s+작곡\s+/,'');album=title}
 let t={...x,title:title||base,artist,album,duration:x.duration||times[x.key]||0};
 apply(t);return t;
}
function apply(t){
 Object.assign(t,t.tags||{},edits[t.key]||{});
 t.art=edits[t.key]?.art??artId(t.album);
 t.image=edits[t.key]?.art==null?coverCache.get(t.key):null;
 t.group=t.album.trim().normalize().toLocaleLowerCase();
}
function assignArt(){
 let albumArt=new Map(),used=new Set();
 for(const t of names)if(edits[t.key]?.art!=null){albumArt.set(t.group,t.art);used.add(t.art)}
 for(const t of names.slice().reverse()){
  if(!albumArt.has(t.group)){
   let preferred=t.art;
   for(let j=0;used.size<16&&j<16&&used.has(preferred);j++)preferred=(preferred+5)%16;
   albumArt.set(t.group,preferred);used.add(preferred);
  }
  t.art=albumArt.get(t.group);
 }
}
function library(){
 const map=new Map();
 for(const x of [...pc,...disk,...opening])map.set(x.key,x);
 names=[...map.values()].map(track);
 assignArt();
 const now=names.find(t=>t.key===current?.key);
 if(now){Object.assign(current,now);queue=queue.map(x=>map.has(x.key)?names.find(t=>t.key===x.key):x)}
 if(!current){
  let t=names.find(x=>x.key===read('last',''));
  if(t){current=t;queue=original=names.slice();length=t.duration;position=read('pos',0)}
 }
 render(true);bar();
 if(!native)scan(names);
}
function sorted(arr){
 if(order===0)return arr.slice().reverse();
 return arr.slice().sort((a,b)=>String(order===1?a.title:a.artist).localeCompare(order===1?b.title:b.artist,'ko',{numeric:true}));
}
const sortNames=['최근 추가순','제목순','아티스트순'];
function header(title,organizing=false){
 return '<div class="top"><img class="brand" src="icon.png?v=12" alt="" width="29" height="29"><strong>Music Player</strong><span class="appVersion">v13</span><em></em>'+
 icon('add','음악 추가','plus',26)+'</div><div class="heading"><h1>'+title+'</h1><em></em>'+
 (organizing?btn('newList','새 폴더',ic('plus',18)+'새 폴더')+'</div>':
 btn('sort','정렬 및 필터',esc(filtered?'좋아요':sortNames[order])+ic('sort',17))+'</div>');
}
function actions(album){return '<div class="'+(album?'buttons':'songactions')+'">'+btn('playAll','전체 재생',ic('play',16)+(album?'재생':'전체 재생'))+btn('shuffleAll','임의 재생',ic('shuffle',17)+'임의 재생')+'</div>'}
function row(t,i,detail){
 const active=t.key===current?.key;
 let body=detail?'<span>'+(active&&playing?meter:i+1)+'</span><strong>'+esc(t.title)+'</strong>':
 cover(t)+(active&&playing?'<i class="signal">'+meter+'</i>':'')+'<div class="line">'+copy(t.title,t.artist);
 body+='<time>'+fmt(t.duration)+'</time>'+(detail?'':'</div>');
 return '<div class="'+(active?'active':'')+'">'+btn('track',t.title+' · '+t.artist,body,'song',i)+btn('more',t.title+' 메뉴',ic('dots',17),'more',i)+'</div>';
}
// Playlists reference the existing library. A temporarily missing source must not erase membership.
let playlists=read('playlists',[]),listMode=0,activeList='',visibleLists=[],draft=null;
const defaultLiked='좋아요한 노래';
let likedName=read('likedName',defaultLiked)||defaultLiked;
const shortLiked=()=>likedName===defaultLiked?'좋아요':likedName;
function saveLists(next){
 if(!write('playlists',next))return false;
 playlists=next;return true;
}
function collectionData(){
 if(!listMode){
  const files=new Map(names.map(t=>[t.key,t]));
  return [{id:'liked',name:likedName,keys:[...favorites].reverse()},...playlists]
   .map(x=>({...x,tracks:x.keys.map(k=>files.get(k)).filter(Boolean)}));
 }
 const by=new Map();
 for(const t of sorted(names)){
  const label=listMode===1?t.artist:(t.file?.webkitRelativePath?.split('/').slice(0,-1).join(' / ')||
   ({local:'저장한 곡',pc:'PC 보관함',session:'선택한 파일',native:'보관함'}[t.source]||'기타'));
  const name=listMode===2?label.split(' / ').map(part=>part==='Documents'?'문서 (Documents)':part).join(' / '):label;
  if(!by.has(label))by.set(label,{name,id:'auto:'+label,tracks:[]});
  by.get(label).tracks.push(t);
 }
 return [...by.values()].sort((a,b)=>a.name.localeCompare(b.name,'ko',{numeric:true}));
}
function listArt(item){
 const tracks=item.tracks;
 if(!listMode&&item.id!=='liked'){
  const colors=['#edac79','#89c4bb','#9cb8e9','#c5a2e5','#eba2a6'];
  const color=colors[Math.max(0,playlists.findIndex(x=>x.id===item.id))%colors.length];
  return '<i class="list-art folder-art" style="--folder:'+color+'">'+ic('folder',32)+'</i>';
 }
 let art=item.id==='liked'?ic('heart',26):listMode===2?ic('folder',28):!tracks.length?ic('playlists',26):
  tracks.length>=4?tracks.slice(0,4).map(t=>cover(t)).join(''):cover(tracks[0]);
 return '<i class="list-art'+(item.id==='liked'?' liked':'')+'">'+art+'</i>';
}
function folderOptions(x,i){
 return btn('listMenu',x.name+' 폴더 메뉴',ic('dots',21),'folder-more',i);
}
function listEntry(x,i,op){
 const count=x.keys?.length??x.tracks.length;
 const open=btn(op,x.name,listArt(x)+copy(x.name,count+'곡')+(listMode?ic('forward',17):''),'list-entry',i);
 return listMode?open:'<div class="folder-row">'+open+folderOptions(x,i)+'</div>';
}
function folderShelf(){
 return '<section class="folder-shelf" aria-label="내 폴더 바로가기">'+
  btn('openLiked',likedName,ic('heart',16)+'<span>'+esc(shortLiked())+'</span><b>'+favorites.size+'</b>','quick-loved')+
  btn('newList','새 폴더',ic('plus',16)+'새 폴더','quick-new')+
  playlists.map((x,i)=>btn('quickFolder',x.name,ic('folder',17)+'<span>'+esc(x.name)+'</span><b>'+x.keys.length+'</b>','',i)).join('')+
  '</section>';
}
function collectionPage(){
 visibleLists=collectionData();
 const item=visibleLists.find(x=>x.id===activeList);
 if(!item){
  activeList='';shown=[];
  const modes=['내 폴더','아티스트','파일 위치'];
  return header('폴더',true)+'<div class="list-modes">'+modes.map((label,i)=>btn('listMode',label,label,listMode===i?'chosen':'',i)).join('')+'</div>'+
   (listMode===2?'<p class="list-info">음악 파일이 저장된 위치예요. 원하는 위치를 열면 그 곡들로 내 폴더를 만들 수 있어요.</p>':'')+
   '<section class="list-index">'+visibleLists.map((x,i)=>listEntry(x,i,'openList')).join('')+'</section>'+
   (!listMode&&!playlists.length?'<div class="list-guide"><h2>자주 듣는 곡을 모아 보세요</h2><p>찬양, 가요, 운전할 때처럼 이름을 짓고<br>한 곡을 여러 폴더에 담을 수 있어요.</p>'+action('newList','첫 폴더 만들기','primary')+'</div>':'')+
   (!names.length?'<div class="list-guide">'+action(canPickFolder?'listenFolder':'add',canPickFolder?'VLC 음악 불러오기':'음악 추가')+'</div>':'');
 }
 shown=item.tracks;
 const editable=!listMode&&item.id!=='liked',missing=(item.keys?.length||0)-shown.length;
 const subtitle=shown.length+'곡'+(shown.length&&shown.every(t=>t.duration)?' · '+fmt(Math.round(shown.reduce((s,t)=>s+t.duration,0))):'');
 return '<div class="list-head">'+btn('allLists','폴더로',ic('back',19)+'폴더')+'<em></em>'+
  (editable?btn('editList','곡 추가 및 편집','곡 추가·편집'):'')+
  (!listMode?folderOptions(item,visibleLists.indexOf(item)):'')+'</div>'+
  '<div class="list-title">'+listArt(item)+'<div><h1>'+esc(item.name)+'</h1><p>'+subtitle+'</p></div></div>'+
  (listMode===2?'<div class="list-info">'+btn('groupLocation','이 곡들로 새 폴더 만들기',ic('plus',18)+'이 곡들로 새 폴더 만들기')+'</div>':'')+
  (missing>0?'<aside class="list-info">'+missing+'곡을 아직 열지 못했습니다. '+btn(canPickFolder?'listenFolder':'add','음악 다시 열기',canPickFolder?'VLC 다시 열기':'음악 다시 열기')+'</aside>':'')+
  (shown.length?actions(false)+sequenceButton()+'<section class="songs">'+shown.map((t,i)=>row(t,i,false)).join('')+'</section>':
   !missing?'<div class="list-guide"><p>'+(editable?'아직 담은 곡이 없습니다.':'노래 옆의 … 메뉴에서 좋아요를 눌러 보세요.')+'</p>'+
    (editable&&names.length?action('editList','노래 담기','primary'):action('songs','노래 보기'))+'</div>':'');
}
function editList(item=null,seed=[]){
 const keys=new Set(item?.keys||seed),present=new Set(names.map(t=>t.key));
 const available=sorted(names);
 // Unavailable songs can be removed explicitly after deleting them in VLC.
 for(const key of keys)if(!present.has(key)){
  const name=key.split('/').pop().replace(/^(listen|folder):/,'').split('|')[0];
  available.push({key,title:name||'열 수 없는 곡',artist:'현재 열 수 없음',art:0});
 }
 draft={id:item?.id,keys,available};
 modal(item?'폴더 편집':'새 폴더',
  '<label>폴더 이름<input id="listName" maxlength="48" autocomplete="off" placeholder="예) 찬양, 가요" value="'+esc(item?.name||'')+'"></label>'+
  (available.length?'<input type="search" id="listSearch" placeholder="제목 또는 아티스트 검색" aria-label="폴더에 담을 곡 검색">'+
   '<div class="pick-tools"><span id="selectedCount"></span>'+btn('pickAll','표시된 곡 전체 선택','전체 선택')+'</div><section class="pick-rows" id="pickRows"></section>':
   '<p>먼저 빈 폴더를 만들고 음악을 불러온 뒤 곡을 담을 수 있습니다.</p>')+
  '<div class="pick-save">'+action('saveList','저장','primary')+'</div>');
 if(available.length)renderPicker();
 if(!item)$('listName').focus();
}
function renderPicker(){
 const q=$('listSearch').value.trim().toLocaleLowerCase();
 draft.matches=[];
 $('pickRows').innerHTML=draft.available.map((t,i)=>{
  if(![t.title,t.name,t.album,t.artist].join(' ').toLocaleLowerCase().includes(q))return '';
  draft.matches.push(i);
  return btn('pickSong',t.title,cover(t)+copy(t.title,t.artist)+'<i>'+ic('check',15)+'</i>','pick-song',i);
 }).join('')||'<p>일치하는 곡이 없습니다.</p>';
 $('pickRows').scrollTop=0;refreshPicks();
}
function refreshPicks(){
 const {matches,available,keys}=draft;
 let selected=0;
 for(const b of $('pickRows').querySelectorAll('button')){
  const on=keys.has(available[+b.dataset.i].key);if(on)selected++;
  b.setAttribute('aria-pressed',String(on));
 }
 $('selectedCount').textContent=keys.size+'곡 선택';
 const all=$('dialog').querySelector('[data-op=pickAll]');
 all.disabled=!matches.length;draft.all=selected===matches.length;
 all.textContent=draft.all&&selected?'선택 해제':'전체 선택';
 all.setAttribute('aria-label',all.textContent);
}
function folderNameError(name,id){
 if(!name)return '폴더 이름을 입력하세요.';
 const same=s=>s.normalize().toLocaleLowerCase()===name.toLocaleLowerCase();
 if(playlists.some(x=>x.id!==id&&same(x.name))||
    (id!=='liked'&&[defaultLiked,'좋아요',likedName].some(same)))return '이미 쓰는 이름이에요. 다른 이름을 입력하세요.';
 return '';
}
function renameList(item){
 if(!item||listMode)return;
 draft={renameId:item.id};
 modal('폴더 이름 변경','<label>새 이름<input id="renameName" maxlength="48" autocomplete="off" enterkeyhint="done" value="'+esc(item.name)+'"></label>'+
  '<div id="renameError" role="alert"></div>'+
  (item.id==='liked'?'<p>이름을 바꿔도 하트를 누른 곡은 여기에 모여요.</p>':'')+
  '<div class="rename-actions">'+action('close','취소')+action('saveName','저장','primary')+'</div>');
 const field=$('renameName');
 field.focus();field.setSelectionRange(0,field.value.length);
}
function saveName(){
 if(!draft?.renameId)return;
 const id=draft.renameId,name=$('renameName').value.trim().normalize();
 const problem=folderNameError(name,id);
 if(problem){$('renameError').textContent=problem;$('renameName').focus();return}
 if(id==='liked'){
  if(!write('likedName',name))return;
  likedName=name;
 }else if(!saveLists(playlists.map(x=>x.id===id?{...x,name}:x)))return;
 closeModal();render(true);notify('폴더 이름을 저장했습니다.');
}
function commitList(){
 const name=$('listName').value.trim().normalize();
 const problem=folderNameError(name,draft.id);
 if(problem)return notify(problem);
 const item={id:draft.id||'list:'+Date.now(),name,keys:[...draft.keys]};
 if(!saveLists(draft.id?playlists.map(x=>x.id===draft.id?item:x):[item,...playlists]))return;
 closeModal();draft=null;
 if($('full').hidden){screen='playlists';listMode=0;activeList=item.id;render()}
 notify('‘'+name+'’에 '+item.keys.length+'곡을 담았습니다.');
}
function listMenu(item){
 if(!item||listMode)return;
 draft={menuId:item.id};
 modal(item.name,action('renameList','폴더 이름 변경')+
  (item.id==='liked'?'':action('editList','곡 추가·편집')+action('deleteList','폴더 삭제','danger')));
}
function pickDestination(){
 modal('폴더에 담기','<p>'+esc(editing.title)+'</p>'+action('newWithSong','＋ 새 폴더','primary')+
  playlists.map((x,i)=>btn('putSong',x.name,copy(x.name,x.keys.length+'곡')+ic(x.keys.includes(editing.key)?'check':'plus',19),'destination',i)).join(''));
}
function changeList(item,remove){
 if(!item||!editing)return;
 const keys=new Set(item.keys);
 if(!remove&&keys.has(editing.key))return notify('이미 이 폴더에 있는 곡입니다.');
 if(remove)keys.delete(editing.key);else keys.add(editing.key);
 if(!saveLists(playlists.map(x=>x.id===item.id?{...x,keys:[...keys]}:x)))return;
 closeModal();render(true);notify(remove?'이 폴더에서만 뺐습니다. 원본은 그대로입니다.':'‘'+item.name+'’에 담았습니다.');
}
function render(keep=false){
 const old=$('main').scrollTop;
 const q=screen==='search'?search.trim().toLocaleLowerCase():'';
 const list=sorted(names).filter(t=>(!filtered||favorites.has(t.key))&&[t.album,t.artist,t.title].join(' ').toLocaleLowerCase().includes(q));
 let by=new Map();
 for(let t of list){if(!by.has(t.group))by.set(t.group,[]);by.get(t.group).push(t)}
 groups=[...by.values()];
 // The queue may still contain the pre-scan copy of a track. Use its stable
 // library key to locate the album after a tag edit or reopening a VLC folder.
 const activeTrack=current&&(loaded||playing)?names.find(t=>t.key===current.key):null;
 const albumStatus=t=>activeTrack&&activeTrack.group===t.group?(playing?'재생 중':'일시정지'):'';
 let out='';
 if(screen==='album'&&!names.some(t=>t.group===selected))screen='albums';
 if(screen==='playlists')out=collectionPage();
 else if(screen==='album'){
  shown=names.filter(t=>t.group===selected).sort((a,b)=>(a.number||0)-(b.number||0)||a.name.localeCompare(b.name,'ko',{numeric:true}));
  let t=shown[0],total=shown.every(x=>x.duration)?' · '+fmt(shown.reduce((s,x)=>s+x.duration,0)):'';
  out='<div class="light albumLight">'+cover(t)+'</div><div class="edge">'+icon('back','이전','back',20)+icon('albumOptions','앨범 옵션','dots',20)+'</div><section class="detail">'+cover(t,albumStatus(t))+'<h2>'+esc(t.album)+'</h2><div class="credit">'+esc(new Set(shown.map(x=>x.artist)).size===1?t.artist:'여러 아티스트')+'</div><div class="duration">'+shown.length+'곡'+total+'</div></section>'+actions(true)+'<section class="tracks">'+shown.map((t,i)=>row(t,i,true)).join('')+'</section>';
 }else{
  shown=list;
  out=header(screen==='albums'?'앨범':screen==='search'?'검색':'노래');
  if(screen!=='search')out+=folderShelf();
  else if(q&&list.length){
   const matches=groups.map(([t],i)=>t.album.toLocaleLowerCase().includes(q)?
    btn('album',t.album+' 앨범 보기',cover(t)+'<span>'+esc(t.album)+'</span>','',i):'').join('');
   if(matches)out+='<section class="album-matches" aria-label="검색한 앨범">'+matches+'</section>';
  }
  if(!list.length){
   const install=showInstall&&!names.length&&!transfer;
   const folder=canPickFolder&&!names.length&&!transfer;
   const again=folder&&String(read('last','')).startsWith('folder:');
   const tip=folder?'파일 앱에서 <b>'+deviceFolder+' → VLC</b>를 열고<br><b>열기</b>를 누르세요. '+(again?'같은 곡이 있으면<br>'+fmt(read('pos',0))+'부터 이어 들을 수 있어요.':'원본은 그대로 둡니다.'):
    install?'Safari의 공유 버튼에서 <b>홈 화면에 추가</b>를<br>누르면 이 아이콘으로 열 수 있어요.':
    native?deviceName+' 파일 앱에서 곡을 고르거나<br>노트북의 Melo QR 코드를 스캔하세요.':
    homeApp?'파일 앱에서 음악을 골라 보세요.<br>VLC 폴더에 있는 곡도 선택할 수 있어요.':'기기에 있는 음악 파일을 선택해 보세요.';
   out+='<div class="empty"><img class="brand" src="icon.png?v=12" alt=""><h2>'+(names.length?'일치하는 곡이 없습니다':folder?deviceName+'에 있는 내 음악':install?'홈 화면에서 바로 듣기':'내 음악을 추가하세요')+'</h2><p>'+(names.length?'검색어나 필터를 바꿔 보세요.':tip)+'</p>'+
    (folder?action('listenFolder',again?'VLC 다시 열기':'VLC 음악 불러오기')+action('listen','파일로 선택하기','subtle')+(install?action('installHelp','홈 화면에 추가하는 방법','subtle'):''):
     install?action('installHelp','홈 화면에 추가하는 방법')+action('add','여기서 바로 듣기','subtle'):
      action(names.length?'clear':'add',names.length?'모든 곡 보기':'음악 추가'))+(!names.length?accessHint():'')+'</div>';
  }
  else if(screen==='albums')out+='<section class="grid">'+groups.map((g,i)=>{
   const t=g[0],status=albumStatus(t);
   const label=status?t.album+', '+status+', '+activeTrack.title:t.album;
   return btn('album',label,cover(t,status)+copy(t.album,g.some(x=>x.artist!==t.artist)?'여러 아티스트':t.artist),status?'tile currentAlbum':'tile',i);
  }).join('')+'</section>';
  else out+=actions(false)+sequenceButton()+'<section class="songs">'+shown.map((t,i)=>row(t,i,false)).join('')+'</section>';
 }
 $('inner').innerHTML=out;
 refreshMeters();
 $('main').scrollTop=keep?old:0;
 bar();
}
const tabs=[['albums','앨범','albums'],['songs','노래','music'],['playlists','폴더','folder'],['search','검색','search']];
let searchOrigin=null;
function toggleSearch(){
 if(screen==='search'){
  const back=searchOrigin;
  screen=back?.screen||'albums';selected=back?.selected||'';filtered=!!back?.filtered;
  lastScroll=back?.lastScroll||0;
  searchOrigin=null;search='';render();
  $('main').scrollTop=back?.scroll||0;
  return;
 }
 searchOrigin={screen,selected,filtered,lastScroll,scroll:$('main').scrollTop};
 screen='search';search='';filtered=false;render();
 $('find').focus({preventScroll:true});
}
// Keep the field and navigation mounted during track changes and Korean IME input.
function mountDock(){
 const foot=$('foot');
 foot.innerHTML='<div class="mini glass" id="mini" hidden></div>'+
  '<div id="finder" role="search" hidden><label class="glass" for="find">'+ic('search',22)+
  '<input type="search" id="find" aria-label="음악 검색" enterkeyhint="search" autocapitalize="off" autocomplete="off" spellcheck="false" placeholder="앨범, 노래, 아티스트 검색"></label>'+
  btn('dismissSearch','검색 닫기','<svg width="19" height="19" aria-hidden="true" viewBox="0 0 20 20"><path d="M4 4l12 12M16 4L4 16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>','glass')+'</div>'+
  '<nav class="tabs glass" aria-label="음악 메뉴"><i class="droplet" aria-hidden="true"></i>'+
   tabs.map(([op,label,glyph])=>btn(op,label,ic(glyph,23)+label)).join('')+'</nav>';
 const nav=foot.querySelector('nav');
 attachGlass(nav);
 const field=$('find');
 function liftDock(){
  const v=window.visualViewport;
  const lift=(!field.closest('[hidden]')&&v&&v.scale<=1.01)?Math.max(0,innerHeight-v.height-v.offsetTop):0;
  foot.classList.toggle('raised',lift>85);
  foot.classList.toggle('compact',lift>85&&v.height<400);
  document.body.style.setProperty('--lift',lift>85?Math.round(lift)+'px':'0px');
 }
 window.visualViewport?.addEventListener('resize',liftDock);
 window.visualViewport?.addEventListener('scroll',liftDock);
 field.addEventListener('focus',liftDock);
 field.addEventListener('blur',()=>{if(composing){composing=false;search=field.value;filterView()}});
 new ResizeObserver(()=>{
  document.body.style.setProperty('--dock-height',foot.offsetHeight+'px');
  if($('finder').hidden)liftDock();
 }).observe(foot);
}
// The lens glides on a tap and tracks the finger on a drag. Commit only on release.
function attachGlass(nav){
 const buttons=[...nav.querySelectorAll('button')];
 let held=null,skipClick=false;
 const show=(i)=>buttons.forEach((b,j)=>b.classList.toggle('over',j===i));
 nav.addEventListener('pointerdown',e=>{
  if(held||!e.isPrimary||e.button!==0)return;
  skipClick=false;
  const button=e.target.closest('button');
  if(!button)return;
  held={id:e.pointerId,x:e.clientX,drag:false};
  button.setPointerCapture(e.pointerId);
  nav.style.setProperty('--finger',buttons.indexOf(button));
  nav.classList.add('touching');
  show(buttons.indexOf(button));
 });
 nav.addEventListener('pointermove',e=>{
  if(e.pointerId!==held?.id)return;
  if(!held.drag&&Math.abs(e.clientX-held.x)<6)return;
  held.drag=true;
  const start=buttons[0].getBoundingClientRect(),w=start.width;
  const x=Math.min(buttons.length-1,Math.max(0,(e.clientX-start.left)/w-.5));
  nav.style.setProperty('--finger',x);
  nav.classList.add('sliding');
  show(Math.round(x));
 });
 function finish(e){
  if(e.pointerId!==held?.id)return;
  const drag=held.drag,rect=nav.getBoundingClientRect(),start=buttons[0].getBoundingClientRect();
  held=null;
  nav.classList.remove('touching','sliding');show(-1);
  nav.style.removeProperty('--finger');
  if(!drag||e.type!=='pointerup')return;
  skipClick=true;
  if(e.clientY<rect.top-32||e.clientY>rect.bottom+32||e.clientX<rect.left-28||e.clientX>rect.right+28)return;
  const i=Math.min(buttons.length-1,Math.max(0,Math.floor((e.clientX-start.left)/start.width)));
  if(!buttons[i].hasAttribute('aria-current'))buttons[i].click();
 }
 for(const name of ['pointerup','pointercancel','lostpointercapture'])nav.addEventListener(name,finish);
 nav.addEventListener('click',e=>{
  if(skipClick&&e.detail){e.stopPropagation();skipClick=false}
 },true);
}
function bar(){
 if(!$('mini'))mountDock();
 const mini=$('mini'),nav=$('foot').querySelector('nav');
 mini.hidden=!current;
 mini.innerHTML=current?btn('expand','재생 화면',cover(current)+copy(current.title,current.artist),'open')+
  icon('toggle',playing?'일시정지':'재생',playing?'pause':'play',23)+icon('next','다음 곡','skip',25):'';
 const inSearch=screen==='search';
 if(!inSearch){
  if(document.activeElement===$('find'))$('find').blur();
  clearTimeout(searchTimer);
  if(screen!=='album'){search='';searchOrigin=null}
 }
 $('finder').hidden=!inSearch;
 const searchButton=nav.querySelector('[data-op=search]');
 searchButton.setAttribute('aria-controls','finder');
 searchButton.setAttribute('aria-expanded',String(inSearch));
 if(inSearch&&!composing&&$('find').value!==search)$('find').value=search;
 const active=screen==='album'?(searchOrigin?'search':'albums'):screen;
 nav.querySelectorAll('button').forEach((b,i)=>{
  if(b.dataset.op===active){
   b.setAttribute('aria-current','page');nav.style.setProperty('--slot',i);
  }else b.removeAttribute('aria-current');
 });
 if(!$('full').hidden)player();
}

const playerThemes=['검정','오션 블루','로즈 브라운','샴페인 골드'];
let playerTheme=read('playerTheme',0);
if(!Number.isInteger(playerTheme)||!playerThemes[playerTheme])playerTheme=0;
$('full').dataset.theme=playerTheme;
function seekControl(){
 return '<input type="range" min="0" max="1000" step="1" id="seek" class="range" aria-label="재생 위치">';
}
function displaySettings(){
 modal('재생 화면 설정','<div class="prefs"><div class="themeHeading">배경 색상<b id="themeName">'+playerThemes[playerTheme]+'</b></div>'+
  '<div class="themeList">'+playerThemes.map((name,i)=>'<button type="button" data-op="playerTheme" data-i="'+i+'" aria-label="'+name+'" aria-pressed="'+(i===playerTheme)+'"><i></i>'+name+'</button>').join('')+'</div>'+
  '<button class="motionChoice" type="button" data-op="barMotion" role="switch" aria-checked="'+motionOn()+'">앨범·곡 목록의 막대 움직임<i></i></button></div>');
 const done=$('dialog').querySelector('header button');
 done.textContent='완료';done.title='완료';done.setAttribute('aria-label','완료');
}
function player(){
 if(!current){$('full').hidden=true;return}
 $('full').hidden=false;
 $('full').innerHTML='<div class="light">'+cover(current)+'</div><div class="playerhead">'+icon('collapse','내리기','down',23)+'<strong>'+esc(current.album)+'</strong>'+icon('options','노래 옵션','dots',21)+'</div><section class="now">'+cover(current)+'<div class="meta">'+copy(current.title,current.artist)+icon('heart','좋아요','heart',28,favorites.has(current.key)?'on':'')+'</div>'+seekControl()+'<div class="times"><time id="elapsed"></time><time id="left"></time></div><div class="transport">'+
 icon('shuffle','임의 재생','shuffle',23,shuffle?'on':'')+btn('prev','이전 곡',ic('skip',37,'flip'))+icon('toggle',playing?'일시정지':'재생',playing?'pause':'play',48)+icon('next','다음 곡','skip',37)+btn('repeat',['반복 끔','전체 반복','한 곡 반복'][repeat],ic('repeat',23)+(repeat===2?'1':''),repeat?'on':'')+
 '</div><div class="volume">'+ic('speak',19)+'<input class="range" type="range" aria-label="음량" id="volume" min="0" max="100" value="'+Math.round(vol*100)+'" style="--pct:'+vol*100+'%">'+ic('loud',19)+'</div></section>';
 scrubbing=false;tick();
}
function updateSeek(slider,pct){
 const value=(100*Math.max(0,Math.min(1,pct)))+'%';
 slider.style.setProperty('--pct',value);
 $('elapsed').textContent=fmt(pct*length);$('left').textContent='−'+fmt(Math.max(0,(1-pct)*length));
 slider.setAttribute('aria-valuetext',fmt(pct*length)+' / '+fmt(length));
}
function tick(){
 let slider=$('seek');if(!slider||scrubbing||$('full').hidden)return;
 const pct=length>0?Math.min(position/length,1):0;
 slider.value=pct*1000;updateSeek(slider,pct);
}
let scrubbing=false;
function remember(){if(current){write('last',current.key);write('pos',position)}}
function changed(value){
 if(playing===value)return;
 if(webPlayer&&'mediaSession' in navigator)try{navigator.mediaSession.playbackState=value?'playing':'paused'}catch{}
 playing=value;if(desktop)window.chrome?.webview?.postMessage(playing);render(true);
}
function progress(p,d){
 if(d>0&&Number.isFinite(d)){length=d;if(current){current.duration=d;times[current.key]=d}}
 position=Number.isFinite(p)?p:0;
 if(Math.floor(position/4)!==pending){pending=Math.floor(position/4);remember()}
 tick()
}
function randomize(xs){let out=xs.slice();for(let i=out.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[out[i],out[j]]=[out[j],out[i]]}return out}
function start(xs,i=0,mix=false){
 if(!xs.length)return;
 original=xs.slice();shuffle=mix;queue=mix?randomize(xs):original.slice();play(queue[i]);
}
// Build a single temporary playback source from compatible local CBR MP3s.
// No encoding, writes or uploads. Unrecognised streams keep ordinary playback.
async function mp3Segment(file){
 const bytes=async (start,n)=>new Uint8Array(await file.slice(start,start+n).arrayBuffer());
 const tag=await bytes(0,10);
 let offset=0;
 if(String.fromCharCode(...tag.slice(0,3))==='ID3'){
  if(tag.length<10||tag.slice(6).some(x=>x>=128))return null;
  offset=10+tag.slice(6).reduce((n,x)=>n*128+x,0);
 }
 const head=await bytes(offset,1600);
 if(head[0]!==255||head[1]!==251)return null; // MPEG-1 Layer III, no CRC
 const rate=[44100,48000,32000][(head[2]>>2)&3];
 const kbps=[0,32,40,48,56,64,80,96,112,128,160,192,224,256,320][head[2]>>4];
 const channels=head[3]>>6===3?1:2,info=channels===1?21:36;
 if(!rate||!kbps||String.fromCharCode(...head.slice(info,info+4))!=='Info')return null;
 const view=new DataView(head.buffer);
 if((view.getUint32(info+4)&3)!==3)return null;
 const frames=view.getUint32(info+8),size=view.getUint32(info+12);
 const mean=144000*kbps/rate,first=Math.floor(mean)+((head[2]>>1)&1);
 if(frames<2||offset+size>file.size||Math.abs(size-first-frames*mean)>3)return null;
 const matches=(h,i)=>h[i]===255&&h[i+1]===251&&(h[i+2]&252)===(head[2]&252)&&
  (h[i+3]>>6===3)===(channels===1);
 if(!matches(head,first))return null;
 const tail=await bytes(offset+size-Math.floor(mean)-1,5);
 if(!matches(tail,1)&&!matches(tail,0))return null;
 return {format:[rate,kbps,channels].join('/'),duration:frames*1152/rate,
  data:file.slice(offset+first,offset+size)};
}
function sequenceTracks(){
 const byFormat=new Map();
 let longest=[];
 for(const t of shown){
  const part=segments.get(t.file);if(!part)continue;
  if(!byFormat.has(part.format))byFormat.set(part.format,[]);
  const group=byFormat.get(part.format);group.push(t);
  if(group.length>longest.length)longest=group;
 }
 return longest;
}
function sequenceButton(){
 if(!webPlayer)return '';
 const tracks=sequenceTracks();
 if(tracks.length<2)return '';
 const same=sequence&&tracks.length===queue.length&&tracks.every((x,i)=>x.key===queue[i].key);
 const continuing=tracks.some(t=>t.key===current?.key)&&position>0;
 const total=tracks.reduce((s,t)=>s+segments.get(t.file).duration,0);
 const title=same&&playing?'연속 재생 중':tracks.length+'곡 '+(continuing?'이어 듣기':'연속 재생');
 const sub=fmt(Math.round(total))+' · '+(tracks.length===shown.length?'같은 형식의 MP3':'전체 '+shown.length+'곡 중 같은 형식 '+tracks.length+'곡');
 return btn(same&&playing?'expand':'continuous',title,(same&&playing?meter:ic('play',21))+copy(title,sub),'continuous');
}
function startSequence(){
 const tracks=sequenceTracks();if(tracks.length<2)return;
 if(sequence&&tracks.length===queue.length&&tracks.every((x,i)=>x.key===queue[i].key))return resume();
 let total=0;
 const chapters=tracks.map(t=>{
  const part=segments.get(t.file),start=total;
  total+=part.duration;
  return {start,duration:part.duration};
 });
 let source;
 try{
  source=URL.createObjectURL(new Blob(tracks.map(t=>segments.get(t.file).data),{type:'audio/mpeg'}));
 }catch{return notify('연속 재생을 준비하지 못했습니다. 전체 재생을 이용하세요.')}
 const index=Math.max(0,tracks.findIndex(t=>t.key===current?.key));
 const at=tracks[index].key===current?.key&&position<chapters[index].duration?position:0;
 original=tracks.slice();queue=tracks;shuffle=false;repeat=0;
 sequence={chapters,index,total,initial:chapters[index].start+at};
 if(blob)URL.revokeObjectURL(blob);
 blob=source;loaded=true;
 current=tracks[index];length=chapters[index].duration;position=at;
 audio.src=source;audio.volume=vol;metadata(current);remember();render(true);resume();
}
function syncAudio(){
 if(!loaded||!current||audio.readyState===0)return;
 if(!sequence)return progress(audio.currentTime,audio.duration);
 if(sequence.initial!==null)return;
 const time=audio.currentTime;
 let i=sequence.chapters.length-1;
 while(i>0&&sequence.chapters[i].start>time+0.00001)i--;
 const chapter=sequence.chapters[i],moved=i!==sequence.index;
 if(moved){sequence.index=i;current=queue[i];metadata(current)}
 progress(Math.max(0,time-chapter.start),chapter.duration);
 if(moved){remember();render(true)}
}
function play(t,startAt=0){
 if(!t)return;
 sequence=null;
 current=t;length=t.duration||0;position=startAt;loaded=true;remember();render(true);
 if(native){send('play',{id:t.key,title:t.title,artist:t.artist,album:t.album,at:startAt,volume:vol,queue:queue.map(x=>x.key),labels:queue.map(x=>({key:x.key,title:x.title,artist:x.artist,album:x.album})),repeat});return}
 if(blob)URL.revokeObjectURL(blob);
 blob=t.file?URL.createObjectURL(t.file):'';
 audio.src=blob||t.url;
 audio.volume=vol;
 if(startAt)audio.currentTime=startAt;
 metadata(t);resume();
}
// Extract the same square used by .cover from the bundled 4 x 4 artwork.
// The lock screen needs an individual image, not the entire sprite sheet.
const sessionCovers=new Map();
let coverSheet,metadataVersion=0;
function sessionCover(art){
 if(sessionCovers.has(art))return sessionCovers.get(art);
 if(!coverSheet?.naturalWidth)return null;
 const canvas=document.createElement('canvas');
 canvas.width=canvas.height=512;
 const ctx=canvas.getContext('2d');
 if(!ctx)return null;
 const tile=coverSheet.naturalWidth/4,inset=tile*.0075/1.015;
 ctx.drawImage(coverSheet,(art%4)*tile+inset,Math.floor(art/4)*tile+inset,
  tile-2*inset,tile-2*inset,0,0,512,512);
 const image={src:canvas.toDataURL('image/jpeg',.91),sizes:'512x512',type:'image/jpeg'};
 sessionCovers.set(art,image);
 return image;
}
function metadata(t){
 if(native||!('mediaSession' in navigator)||!window.MediaMetadata||!loaded||!t)return;
 const revision=++metadataVersion;
 const publish=art=>{
  if(revision!==metadataVersion||!loaded||current?.key!==t.key)return;
  try{
   navigator.mediaSession.metadata=new MediaMetadata({title:t.title,artist:t.artist,album:t.album,artwork:[art||{src:new URL('icon.png?v=12',document.baseURI).href,sizes:'180x180',type:'image/png'}]});
  }catch{}
 };
 if(t.image)return publish({src:t.image});
 if(!coverSheet){coverSheet=new Image();coverSheet.src='covers.png'}
 const update=()=>{
  if(revision!==metadataVersion)return;
  try{publish(sessionCover(t.art??0))}catch{publish(null)}
 };
 if(coverSheet.complete)update();
 else{publish(null);coverSheet.onload=update}
}
function resume(){
 if(!loaded)return play(current,position);
 if(native)return send('resume');
 if(webPlayer&&navigator.audioSession)try{navigator.audioSession.type='playback'}catch{}
 audio.play().catch(e=>{if(e.name!=='AbortError'){changed(false);notify('파일 형식이나 노트북 연결을 확인하세요.')}})
}
function pause(){if(native)send('pause');else audio.pause();remember()}
function seek(v){
 position=Math.max(0,Math.min(v,length));
 if(loaded){
  if(native)send('seek',{at:position});
  else if(sequence)seekSequence(sequence.chapters[sequence.index].start+position);
  else audio.currentTime=position;
 }
 tick();remember();
}
function seekSequence(at){
 if(sequence.initial!==null){sequence.initial=at;return}
 audio.currentTime=at;syncAudio();
}
function skip(n,auto=false){
 if(!current||!queue.length)return;
 if(sequence){
  syncAudio();
  if(auto){pause();seekSequence(0);remember();return}
  if(n<0&&position>4)return seek(0);
  const i=(sequence.index+n+queue.length)%queue.length;
  seekSequence(sequence.chapters[i].start);resume();return;
 }
 if(n<0&&position>4)return seek(0);
 let i=queue.findIndex(t=>t.key===current.key)+n;
 if(auto&&repeat===2)i--;
 else if(auto&&repeat===0&&i>=queue.length){pause();seek(0);changed(false);return}
 play(queue[(i+queue.length)%queue.length]);
}
audio.onplay=()=>changed(true);
audio.onplaying=()=>{changed(true);registerPlaybackControls();refreshMeters()};
audio.onpause=()=>{changed(false);remember()};
audio.onended=()=>skip(1,true);
audio.ontimeupdate=syncAudio;
audio.onloadedmetadata=()=>{
 if(sequence&&sequence.initial!==null){
  const at=sequence.initial;sequence.initial=null;
  if(at>0)audio.currentTime=at;
 }
 syncAudio();write('times',times);render(true);
};
audio.onerror=()=>{
 if(sequence&&audio.error){play(current,position);notify('이 기기에서 연속 재생이 어려워 일반 재생으로 전환합니다.')}
 else if(audio.getAttribute('src')){changed(false);notify('이 곡을 열지 못했습니다. 파일 형식을 확인하세요.')}
};
// WebKit may replace the initial commands when the audio element becomes active.
// Reassert track navigation once playback starts, keeping direct timeline seeking.
function registerPlaybackControls(){
 if(native||!navigator.mediaSession)return;
 const actions={
  play:resume,pause,
  seekto:e=>sequence?seekSequence(e.seekTime):seek(e.seekTime),
  previoustrack:()=>skip(-1),nexttrack:()=>skip(1),
  seekbackward:null,seekforward:null
 };
 for(const [name,handler] of Object.entries(actions)){
  try{navigator.mediaSession.setActionHandler(name,handler)}catch{}
 }
}
registerPlaybackControls();

function menu(t){
 editing=t;
 const inside=screen==='playlists'&&playlists.some(x=>x.id===activeList&&x.keys.includes(t.key));
 const origin={session:'바로 듣기',local:copyLocation+'에 저장됨',pc:'노트북에서 재생'}[t.source];
 modal(t.title,'<p>'+(origin?'<b class="origin">'+origin+'</b><br>':'')+esc(t.name)+'</p>'+
 action('displaySettings','재생 화면 설정')+
 action('putInList','폴더에 담기','primary')+(inside?action('takeFromList','이 폴더에서 빼기'):'')+
 action('like',favorites.has(t.key)?'좋아요 취소':'좋아요')+action('edit','노래 정보와 표지 편집')+action('showAlbum','앨범 보기')+
 (t.source==='pc'&&!desktop?action('saveOne',copyLocation+'에 저장')+'<a class="action" href="'+t.url+'?download" download="'+esc(t.name)+'">파일로 다운로드</a>':'')+
 (!inside&&t.source==='local'?action('removeLocal',copyLocation+'의 사본 삭제','danger'):'')+
 (!inside&&t.source==='session'?action('removeSession','이번에 연 목록에서 빼기'):''));
}
function edit(t,group=false){
 editing=t;
 modal(group?'앨범 편집':'노래 정보 편집',
 (group?'':'<label>제목<input maxlength="160" id="et" value="'+esc(t.title)+'"></label><label>아티스트<input maxlength="120" id="ea" value="'+esc(t.artist)+'"></label>')+
 '<label>앨범<input id="eb" maxlength="140" value="'+esc(t.album)+'"></label><label>표지</label><div class="swatches">'+Array.from({length:16},(_,i)=>btn('art','표지 '+(i+1),cover({art:i}),(!t.image&&t.art===i?'on':''),i)).join('')+'</div><p>이 플레이어에만 저장됩니다. 원본 파일은 유지됩니다.</p>'+action(group?'updateAlbum':'update','저장','primary'));
}
function saveTags(group){
 let name=$('eb').value.trim(),chosen=$('dialog').querySelector('.swatches .on');
 if(!name||(!group&&!$('et').value.trim()))return notify('제목과 앨범 이름을 입력하세요.');
 let batch=group?names.filter(t=>t.group===editing.group):[editing];
 for(let t of batch){
  const values={...edits[t.key],album:name};
  if(!group){values.title=$('et').value.trim();values.artist=$('ea').value.trim()||'알 수 없는 아티스트'}
  if(chosen)values.art=+chosen.dataset.i;
  edits[t.key]=values;apply(t);
  for(const u of [...original,...queue,current])if(u?.key===t.key)Object.assign(u,t)
 }
 if(screen==='album')selected=editing.group;
 assignArt();write('edits',edits);closeModal();render(true);metadata(current);
}
function like(t){
 const liked=favorites.has(t.key);
 if(liked)favorites.delete(t.key);else favorites.add(t.key);
 const saved=write('favorites',[...favorites]);
 closeModal();render(true);
 if(saved)notify('♥ ‘'+shortLiked()+(liked?'’에서 뺐습니다.':'’에 담았습니다.'));
}
function installHelp(){
 modal('홈 화면에 추가하기',
  '<div class="installSteps"><img class="brand" src="icon.png?v=12" width="54" height="54" alt=""><strong>Music Player</strong></div>'+
  '<ol class="steps"><li>Safari에서 <b>공유</b>를 누르세요.</li><li><b>홈 화면에 추가</b>를 선택하세요. 보이지 않으면 <b>더 보기</b>를 누르세요.</li><li><b>웹 앱으로 열기</b>를 켜고 <b>추가</b>를 누르세요.</li></ol>'+
  '<p>홈 화면의 Music Player를 한 번 열어 두세요. '+(canPickFolder?'‘VLC 음악 불러오기’로 원본을 그대로 들을 수 있습니다.':'‘기존 파일 바로 듣기’에서 음악을 선택하세요.')+'</p>'+
  (needsLaptop?'<p>다시 열 때는 노트북에서 Melo의 QR 화면을 켜 두고 같은 Wi-Fi에 연결하세요.</p>':'<p>홈 화면에서 ‘오프라인 실행 준비 완료’를 확인하세요. 웹사이트 데이터를 지우면 다시 인터넷에 연결해야 합니다.</p>')+action('close','확인','primary'));
}
function receiveMenu(){
 modal('노트북에서 받기','<p>노트북에서 곡을 고르고 <b>파일 받기 → 전송 시작</b>을 누르세요. '+deviceName+' 카메라로 QR을 열고 Safari에서 공유 → 복사를 누른 뒤 여기로 돌아오세요.</p>'+
  '<label>이번 전송 주소<input id="receiveLink" type="url" placeholder="길게 눌러 붙여넣기" autocomplete="off" autocorrect="off" autocapitalize="none" spellcheck="false"></label>'+
  action('receiveNow','목록 확인','primary'));
}
let incoming=[];
async function checkTransfer(){
 if(busy||document.body.dataset.melo!=='home')return;
 incoming=[];
 let link;
 try{link=new URL($('receiveLink').value.trim())}catch{}
 if(!link||link.origin!==location.origin||link.username||link.password||link.search||link.hash||!/^\/[0-9a-f]{24}\/$/.test(link.pathname))
  return notify('같은 노트북에서 전송을 시작한 뒤 새 QR 주소를 복사하세요.');
 busy=true;modal('곡 목록 확인 중','<p>노트북과 연결하고 있습니다.</p>');
 try{
  const r=await fetch(link.pathname+'list',{cache:'no-store',redirect:'error',signal:AbortSignal.timeout(10000)});
  if(!r.ok)throw Error();
  const list=await r.json();
  if(!Array.isArray(list)||!list.length||!list.every((x,i)=>x.url==='song/'+i&&typeof x.key==='string'&&typeof x.name==='string'&&Number.isSafeInteger(x.size)&&x.size>0))throw Error();
  incoming=list.map(({name,key,size,url})=>({name,key,size,url:link.pathname+url}));
  busy=false;
  const total=incoming.reduce((n,x)=>n+x.size,0);
  modal('이 앱에 복사할까요?', '<p>'+incoming.length+'곡 · '+(total/1048576).toFixed(1)+' MB</p><p>'+
   incoming.slice(0,3).map(x=>esc(x.name)).join('<br>')+(incoming.length>3?'<br>외 '+(incoming.length-3)+'곡':'')+'</p>'+
   action('receiveSave','모두 복사','primary')+action('close','취소'));
 }catch{busy=false;receiveMenu();notify('전송 주소와 노트북 연결을 확인하세요.')}
}
function addMenu(){
 modal('음악 추가',
 (native?action('folder',linkedFolder?'다른 음악 폴더 선택':'기존 음악 폴더 연결','primary')+
 (linkedFolder?'<p>연결된 폴더 · '+esc(linkedFolder)+'</p>'+action('refreshFolder','곡 목록 새로 고침')+action('unlink','폴더 연결 해제'):
 '<p>파일 앱에서 ‘'+deviceFolder+'’ 아래 VLC 폴더가 보이면 선택하세요. 폴더 안의 음악은 복사하지 않습니다.</p>'):
 (canPickFolder?folderAction():'')+action('listen','기존 파일 바로 듣기',canPickFolder?'':'primary')+'<p>플레이어를 새로 열면 '+(canPickFolder?'VLC 또는 파일':'파일')+'을 다시 선택하세요. 원본은 유지됩니다.</p>')+
 action('choose',native?'파일 앱에서 복사':desktop?'PC에서 음악 추가':copyLocation+'에 복사')+
 (native?action('scan','노트북의 Melo QR 스캔')+'<p>같은 Wi-Fi에서 Melo의 파일 받기 화면에 나온 QR을 스캔하세요.</p>':
 desktop?'<p>이 PC의 Melo 보관함과 이 플레이어에 추가한 곡을 표시합니다. 파일을 창으로 끌어 놓아도 됩니다.</p>':
 (pc.length?action('saveAll','노트북 '+pc.length+'곡 모두 저장')+'<a class="action" href="all.zip" download="Melo.zip">전체 ZIP 다운로드</a>':'')+
 '<p>다음에도 듣고 싶은 곡을 저장합니다. 앱이나 웹사이트 데이터를 지우면 사본이 사라질 수 있으니 원본은 보관하세요.</p>'+
 (document.body.dataset.melo==='home'?action('receive','노트북에서 받기'):'')+
 accessHint()+
 (showInstall?(transfer?'<a class="action" href="/player/">홈 화면용 플레이어 열기</a>':action('installHelp','홈 화면에 추가하는 방법')):'')));
}
document.addEventListener('click',e=>{
 if(e.target===$('shade'))return closeModal();
 const b=e.target.closest('[data-op]');if(!b)return;
 const op=b.dataset.op,i=+b.dataset.i;
 const selectedList=playlists.find(x=>x.id===(draft?.menuId??activeList));
 if(document.activeElement===$('find')&&!['search','dismissSearch'].includes(op))$('find').blur();
 if(sequence&&(op==='shuffle'||op==='repeat'))return notify('노래 목록에서 곡을 눌러 일반 재생으로 바꾸면 사용할 수 있어요.');
 switch(op){
 case 'openLiked':case 'quickFolder':
  activeList=op==='openLiked'?'liked':playlists[i].id;listMode=0;screen='playlists';search='';render();break;
 case 'playlists':case 'allLists':
  if(op==='playlists')listMode=0;
  screen='playlists';activeList='';search='';render();break;
 case 'listMode':listMode=i;activeList='';render();break;
 case 'openList':activeList=visibleLists[i].id;render();break;
 case 'renameList':renameList(visibleLists.find(x=>x.id===draft?.menuId));break;
 case 'saveName':saveName();break;
 case 'groupLocation':editList(null,shown.map(t=>t.key));break;
 case 'newList':editList();break;
 case 'editList':if(selectedList)editList(selectedList);break;
 case 'pickSong':{
  const key=draft.available[i].key;
  if(draft.keys.has(key))draft.keys.delete(key);else draft.keys.add(key);
  refreshPicks();break;
 }
 case 'pickAll':
  for(const index of draft.matches){
   const key=draft.available[index].key;
   if(draft.all)draft.keys.delete(key);else draft.keys.add(key);
  }
  refreshPicks();break;
 case 'saveList':commitList();break;
 case 'listMenu':listMenu(visibleLists[i]);break;
 case 'deleteList':if(selectedList)modal('폴더를 삭제할까요?','<p>‘'+esc(selectedList.name)+'’ 폴더만 삭제합니다. 원본 음악과 다른 폴더는 그대로 남습니다.</p>'+action('confirmDeleteList','폴더만 삭제','danger')+action('close','취소'));break;
 case 'confirmDeleteList':if(selectedList&&saveLists(playlists.filter(x=>x.id!==selectedList.id))){activeList='';closeModal();render();notify('폴더만 삭제했습니다.')}break;
 case 'putInList':pickDestination();break;
 case 'newWithSong':editList(null,[editing.key]);break;
 case 'putSong':changeList(playlists[i],false);break;
 case 'takeFromList':changeList(selectedList,true);break;
 case 'albums':case 'songs':searchOrigin=null;screen=op;search='';render();break;
 case 'album':lastScroll=$('main').scrollTop;selected=groups[i][0].group;screen='album';render();break;
 case 'back':screen=searchOrigin?'search':'albums';render();$('main').scrollTop=lastScroll;break;
 case 'search':case 'dismissSearch':toggleSearch();break;
 case 'clear':filtered=false;search='';render();if(screen==='search')$('find').focus({preventScroll:true});break;
 case 'sort':modal('정렬 및 필터',sortNames.map((n,k)=>btn('order',n,(order===k?'✓  ':'')+n,'action',k)).join('')+action('favorites',filtered?'전체 보기':'좋아요한 곡만 보기'));break;
 case 'order':order=i;write('sort',i);closeModal();render();break;
 case 'favorites':filtered=!filtered;closeModal();render();break;
 case 'track':start(shown,i);break;
 case 'continuous':startSequence();break;
 case 'playAll':case 'shuffleAll':start(shown,0,op==='shuffleAll');break;
 case 'toggle':playing?pause():resume();break;
 case 'prev':case 'next':skip(op==='prev'?-1:1);break;
 case 'expand':player();break;
 case 'collapse':$('full').hidden=true;break;
 case 'more':menu(shown[i]);break;
 case 'options':menu(current);break;
 case 'displaySettings':displaySettings();break;
 case 'playerTheme':
  if(!playerThemes[i])break;
  playerTheme=i;$('full').dataset.theme=i;
  $('themeName').textContent=playerThemes[i];
  for(const item of $('dialog').querySelectorAll('[data-op=playerTheme]'))item.setAttribute('aria-pressed',String(item===b));
  write('playerTheme',i);break;
 case 'barMotion':
  motionChoice=!motionOn();write('barMotion',motionChoice);
  b.setAttribute('aria-checked',String(motionChoice));render(true);break;
 case 'heart':like(current);break;
 case 'like':like(editing);break;
 case 'albumOptions':edit(shown[0],true);break;
 case 'edit':edit(editing);break;
 case 'art':$('dialog').querySelectorAll('.swatches button').forEach(el=>el.classList.toggle('on',el===b));break;
 case 'update':case 'updateAlbum':saveTags(op==='updateAlbum');break;
 case 'showAlbum':closeModal();$('full').hidden=true;screen='album';selected=editing.group;render();break;
 case 'shuffle':shuffle=!shuffle;queue=shuffle?[current,...randomize(original.filter(t=>t.key!==current.key))]:original.slice();send('order',{keys:queue.map(x=>x.key),repeat});player();notify(shuffle?'임의 재생 켬':'순서대로 재생');break;
 case 'repeat':repeat=(repeat+1)%3;send('order',{keys:queue.map(x=>x.key),repeat});player();notify(['반복 끔','전체 반복','한 곡 반복'][repeat]);break;
 case 'add':addMenu();break;
 case 'installHelp':installHelp();break;
 case 'receive':receiveMenu();break;
 case 'receiveNow':checkTransfer();break;
 case 'receiveSave':save(incoming);incoming=[];break;
 case 'close':closeModal();break;
 case 'choose':closeModal();if(native)send('pick');else $('picker').click();break;
 case 'listen':case 'listenFolder':closeModal();$(op).click();break;
 case 'folder':case 'unlink':case 'refreshFolder':closeModal();send(op);break;
 case 'scan':closeModal();send('scan');break;
 case 'saveAll':save(pc);break;
 case 'saveOne':save([editing]);break;
 case 'removeLocal':case 'removeSession':confirmRemoval(editing);break;
 case 'deleteLocal':removeFromPlayer(editing,'local');break;
 case 'dropSession':removeFromPlayer(editing,'session');break;
 }
});
document.addEventListener('input',e=>{
 const s=e.target;
 if(s.id==='listSearch'){renderPicker();return}
 if(s.id==='renameName'){$('renameError').textContent='';return}
 if(s.id==='find'){search=s.value;filterView();return}
 if(s.id==='volume'){vol=s.value/100;audio.volume=vol;send('volume',{volume:vol});write('volume',vol);s.style.setProperty('--pct',s.value+'%')}
 if(s.id==='seek'){scrubbing=true;updateSeek(s,s.value/1000)}
});
let searchTimer;
function filterView(){
 clearTimeout(searchTimer);
 if(!composing&&screen==='search')searchTimer=setTimeout(()=>{if(!composing&&screen==='search')render()},120);
}
let composing=false;
document.addEventListener('compositionstart',()=>composing=true);
document.addEventListener('compositionend',e=>{composing=false;if(e.target.id==='find'){search=e.target.value;filterView()}});
document.addEventListener('change',e=>{if(e.target.id==='seek'){scrubbing=false;seek(length*e.target.value/1000)}});
document.addEventListener('pointercancel',()=>{scrubbing=false;tick()});
document.addEventListener('keydown',e=>{
 if(e.target.id==='find'){
  if(e.isComposing||composing||e.keyCode===229)return;
  if(e.key==='Enter'){e.preventDefault();clearTimeout(searchTimer);search=e.target.value;e.target.blur();render();return}
 }
 if(e.key==='Enter'&&e.target.id==='renameName'&&!e.isComposing&&!composing&&e.keyCode!==229){e.preventDefault();saveName();return}
 if(e.key==='Escape'){if(!$('shade').hidden)closeModal();else if(!$('full').hidden)$('full').hidden=true;else if(screen==='album')$('inner').querySelector('[data-op=back]')?.click();else if(screen==='search'){e.preventDefault();toggleSearch()}}
 if(e.code==='Space'&&e.target===document.body&&current&&$('shade').hidden){e.preventDefault();playing?pause():resume()}
});
function store(action,write=false){
 if(!db)db=new Promise((resolve,reject)=>{
  const req=indexedDB.open('Melo',1);
  req.onupgradeneeded=()=>req.result.createObjectStore('songs');
  req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error);
 });
 return db.then(x=>new Promise((resolve,reject)=>{
  const tx=x.transaction('songs',write?'readwrite':'readonly');
  let r=action(tx.objectStore('songs'));tx.oncomplete=()=>resolve(r.result);tx.onabort=()=>reject(tx.error)
 }));
}
async function local(){disk=(await store(s=>s.getAll())).map(x=>({...x,source:'local'}))}
function confirmRemoval(t){
 if(!t||busy||!['local','session'].includes(t.source))return;
 const saved=t.source==='local';
 const originalNote=desktop?'PC에 있는 원본 파일은 그대로 남습니다.':'VLC와 파일 앱, 노트북에 있는 원본은 그대로 남습니다.';
 const shared=saved&&pc.some(item=>item.key===t.key);
 modal(saved?copyLocation+'의 사본을 삭제할까요?':'목록에서 뺄까요?',
  '<p class="removeName">'+esc(t.name)+'</p><p>'+(saved?copyLocation+'에 저장한 사본만 지웁니다.':'바로 듣기 목록에서만 빠집니다.')+
  ' '+originalNote+(shared?' 노트북에서 공유 중인 곡은 목록에 계속 표시됩니다.':'')+'</p>'+
  action(saved?'deleteLocal':'dropSession',saved?'사본만 삭제':'목록에서 빼기',saved?'danger':'')+action('close','취소'));
}
async function removeFromPlayer(t,source){
 if(busy||!t||t.source!==source||!['local','session'].includes(source))return;
 const key=t.key;
 const left=xs=>xs.filter(x=>x.key!==key);
 busy=true;
 try{
  if(source==='local'){
   await store(s=>s.delete(key),true);
   disk=left(disk);
  }else opening=left(opening);
 }catch{
  notify('사본을 삭제하지 못했습니다. 다시 시도해 주세요.');return;
 }finally{busy=false}
 if(current?.key===key||sequence&&queue.some(x=>x.key===key)){
  stopSource();
  if(read('last','')===key){write('last','');write('pos',0)}
 }
 queue=left(queue);original=left(original);
 if(coverCache.has(key))URL.revokeObjectURL(coverCache.get(key));
 coverCache.delete(key);tagsByKey.delete(key);
 editing=null;closeModal();library();
 notify(source==='local'?'사본만 삭제했습니다. 원본은 그대로입니다.':'목록에서 뺐습니다. 원본은 그대로입니다.');
}
function stopSource(){
 remember();audio.pause();current=null;loaded=false;playing=false;sequence=null;
 if(desktop)window.chrome?.webview?.postMessage(false);
 audio.removeAttribute('src');audio.load();$('full').hidden=true;
 if(blob){URL.revokeObjectURL(blob);blob=''}
 if('mediaSession' in navigator)try{navigator.mediaSession.metadata=null;navigator.mediaSession.playbackState='none'}catch{}
}
async function save(xs){
 if(busy||!xs.length)return;busy=true;
 if(homeApp&&navigator.storage?.persist)navigator.storage.persist().catch(()=>{});
 let ok=0,skip=0,fail=0;
 let have=new Set(disk.map(x=>x.key));
 for(let [i,t] of xs.entries()){
  modal('저장 중   '+(i+1)+' / '+xs.length+'곡','<p>'+esc(t.name)+'</p>');
  if(have.has(t.key)){skip++;continue}
  try{
   let file=t.file;
   if(!file){let r=await fetch(t.url);if(!r.ok)throw Error();file=await r.blob()}
   if(file.size!==t.size||!file.size)throw Error();
   await store(s=>s.put({name:t.name,key:t.key,size:t.size,file},t.key),true);ok++;have.add(t.key);
   opening=opening.filter(x=>x.key!==t.key);
  }catch{fail++;if(t.file&&!opening.some(x=>x.key===t.key))opening.push({...t,source:'session'})}
 }
 try{await local()}catch{}
 busy=false;library();
 modal(fail?'일부 저장 실패':ok?'저장 완료':'이미 저장한 곡입니다','<p>저장 '+ok+'곡 · 중복 '+skip+'곡 · 실패 '+fail+'곡</p>'+(fail?'<p>여유 공간과 연결을 확인하세요. 저장하지 못한 로컬 파일은 현재 창에서만 재생할 수 있습니다.</p>':'')+action('close','확인','primary'))
}
function addFiles(files){
 const xs=Array.from(files).filter(f=>/\.(mp3|m4a|wav|aac|aiff?|flac)$/i.test(f.name)&&f.size).map(f=>({name:f.name,key:f.name+'|'+f.size+'|'+f.lastModified,size:f.size,file:f}));
 xs.length?save(xs):notify('재생 가능한 음악 파일을 선택하세요.');
}
$('picker').onchange=e=>{addFiles(e.target.files);e.target.value=''};
$('listenFolder').onchange=$('listen').onchange=e=>{
 const folder=e.target.id==='listenFolder';
 const chosen=Array.from(e.target.files).filter(f=>/\.(mp3|m4a|wav|aac|aiff?|flac)$/i.test(f.name)&&f.size);
 e.target.value='';
 if(!chosen.length){notify(folder?'음악을 찾지 못했습니다. VLC 안의 파일을 직접 선택해 보세요.':'재생 가능한 음악 파일을 선택하세요.');return}
 // A picker grants access only to this session. Retain the playback key, never the folder handle.
 const rows=chosen.map(f=>({name:f.name,key:folder?'folder:'+(f.webkitRelativePath||f.name)+'|'+f.size:
  'listen:'+f.name+'|'+f.size+'|'+f.lastModified,size:f.size,file:f,source:'session'}));
 const fromFolder=t=>t?.key.startsWith('folder:');
 if(folder){
  if(fromFolder(current)||sequence&&queue.some(fromFolder))stopSource();
  for(const item of opening.filter(fromFolder)){
   const url=coverCache.get(item.key);
   if(url)URL.revokeObjectURL(url);
   coverCache.delete(item.key);tagsByKey.delete(item.key);
  }
  opening=opening.filter(x=>!fromFolder(x));
  queue=queue.filter(x=>!fromFolder(x));original=original.filter(x=>!fromFolder(x));editing=null;
  // "Recent" displays the reverse of the insertion order.
  rows.sort((a,b)=>b.key.localeCompare(a.key,'ko',{numeric:true}));
 }
 const map=new Map([...opening,...rows].map(t=>[t.key,t]));
 opening=Array.from(map.values());
 if(!folder||screen!=='playlists')screen='songs';
 search='';filtered=false;order=0;
 library();$('main').scrollTop=0;
 if(folder){
  if(fromFolder(current))queue=original=sorted(names).filter(fromFolder);
  return;
 }
 const keys=new Set(rows.map(t=>t.key));
 const batch=names.filter(t=>keys.has(t.key));
 start(batch);
};
if(!native){
 window.ondragover=e=>e.preventDefault();
 window.ondrop=e=>{e.preventDefault();if(!busy)addFiles(e.dataTransfer.files)};
}

const tagsByKey=new Map();
async function id3(t){
 if(!/\.mp3$/i.test(t.name))return {};
 async function first(end){
  if(t.file)return new Uint8Array(await t.file.slice(0,end).arrayBuffer());
  const r=await fetch(t.url,{headers:{Range:'bytes=0-'+(end-1)}});
  if(r.status!==206)throw Error();
  return new Uint8Array(await r.arrayBuffer())
 }
 const h=await first(10),tag=(b,i)=>String.fromCharCode(...b.slice(i,i+4));
 if(tag(h,0).slice(0,3)!=='ID3'||![3,4].includes(h[3]))return {};
 const num=(b,i,s)=>b.slice(i,i+4).reduce((v,k)=>v*(s?128:256)+k,0);
 const len=num(h,6,true)+10;if(len>3500000||len>t.size)return {};
 const b=await first(len),tags={};
 for(let i=10;i+10<=b.length;){
  let code=tag(b,i),n=num(b,i+4,h[3]===4);
  if(!n||n>len-i-10)break;
  const f=b.subarray(i+10,i+10+n);i+=10+n;
  if(/^(TIT2|TPE1|TALB|TRCK)$/.test(code)){
   const enc=['latin1',f[1]===254?'utf-16be':'utf-16le','utf-16be','utf-8'][f[0]];
   const str=new TextDecoder(enc).decode(f.subarray(1)).replace(/\0.*$/s,'').trim().slice(0,180);
   if(str)tags[({TIT2:'title',TPE1:'artist',TALB:'album',TRCK:'number'})[code]]=code==='TRCK'?parseInt(str)||0:str;
  }else if(code==='APIC'&&!coverCache.has(t.key)){
   let p=1;
   while(p<n-3&&!(f[p]===255&&f[p+1]===216&&f[p+2]===255||f[p]===137&&f[p+1]===80&&f[p+2]===78))p++;
   if(p<n-3)coverCache.set(t.key,URL.createObjectURL(new Blob([f.slice(p)],{type:f[p]===137?'image/png':'image/jpeg'})));
  }
 }
 return tags
}
function duration(t){
 return new Promise(resolve=>{
  const a=new Audio(),u=t.file?URL.createObjectURL(t.file):null;
  const end=()=>{clearTimeout(timer);a.onloadedmetadata=a.onerror=null;if(isFinite(a.duration)&&a.duration>0)t.duration=times[t.key]=a.duration;
   a.removeAttribute('src');a.load();if(u)URL.revokeObjectURL(u);resolve()};
  const timer=setTimeout(end,6500);
  a.onloadedmetadata=a.onerror=end;a.preload='metadata';a.src=u||t.url;
 })
}
let round=0;
async function scan(list){
 const r=++round,todo=list.slice();
 async function worker(){
  while(todo.length&&r===round){
   let t=todo.shift();
   if(webPlayer&&t.file&&/\.mp3$/i.test(t.name)){
    if(!segments.has(t.file))segments.set(t.file,await mp3Segment(t.file).catch(()=>null));
    const part=segments.get(t.file);
    if(part)t.duration=times[t.key]=part.duration;
   }
   if(!tagsByKey.has(t.key))tagsByKey.set(t.key,await id3(t).catch(()=>({})));
   t.tags=tagsByKey.get(t.key);apply(t);
   if(!t.duration)await duration(t);
  }
 }
 await Promise.all([worker(),worker(),worker()]);
 if(r===round){
  assignArt();write('times',times);
  if(current){
   const t=names.find(x=>x.key===current.key);
   if(t){Object.assign(current,t);metadata(current)}
  }
  if(!composing)render(true);
 }
}
window.musicEvent=function(e){
 switch(e.event){
 case 'library':
  linkedFolder=e.folder||'';
  pc=e.items.map(x=>({...x,source:'native'}));
  if(current&&!pc.some(x=>x.key===current.key)){
   current=null;original=[];queue=[];loaded=false;playing=false;$('full').hidden=true;
  }
  library();break;
 case 'progress':busy=true;modal('음악 가져오는 중','<p>'+esc(e.message)+'</p>');break;
 case 'message':busy=false;modal(e.title||'Music Player','<p>'+esc(e.message)+'</p>'+action('close','확인','primary'));break;
 case 'error':busy=false;closeModal();notify(e.message);break;
 case 'change':{
  const item=names.find(x=>x.key===e.id);if(item){current=item;length=item.duration;position=0;playing=e.playing;remember();render(true)}break
 }
 case 'tick':if(e.id===current?.key){progress(e.position,e.duration);changed(e.playing)}break;
 }
};
// An installed player can stay open for days. Never discard selected files or
// interrupt playback when a newer offline shell takes control.
function watchPlayerUpdates(reg,cacheName){
 let lastCheck=0;
 const check=()=>{
  if(document.hidden||!navigator.onLine||Date.now()-lastCheck<300000)return;
  lastCheck=Date.now();
  reg.update().catch(()=>{});
 };
 navigator.serviceWorker.addEventListener('controllerchange',async()=>{
  if(await caches.has(cacheName))return;
  const badge=document.querySelector('.appVersion');
  if(badge)badge.textContent='업데이트 준비됨';
  notify('새 버전이 준비됐어요. 앱을 완전히 닫고 다시 열어 주세요.');
 });
 document.addEventListener('visibilitychange',check);
 window.addEventListener('online',check);
}
async function prepareOffline(){
 try{
  const reg=await navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'});
  await navigator.serviceWorker.ready;
  const shell=['index.html?v=13','music.css?v=13','music.js?v=13','covers.png','icon.png?v=12','icon-192.png?v=12','icon-512.png?v=12','manifest.webmanifest?v=12'];
  const cacheName='music-player:'+reg.scope+':13';
  // The previous worker can be ready before the browser begins checking for the new one.
  if(!reg.installing&&!reg.waiting&&!await caches.has(cacheName))await reg.update();
  // During an upgrade ready can still point at the previous active worker.
  const installing=reg.installing||reg.waiting;
  if(installing&&installing.state!=='activated'&&installing.state!=='redundant'){
   await new Promise(resolve=>{
    const done=()=>{clearTimeout(limit);installing.removeEventListener('statechange',check);resolve()};
    const check=()=>{if(['activated','redundant'].includes(installing.state))done()};
    const limit=setTimeout(done,20000);
    installing.addEventListener('statechange',check);check();
   });
  }
  if(await caches.has(cacheName)){
   const cache=await caches.open(cacheName);
   const urls=new Set((await cache.keys()).map(req=>req.url));
   offlineReady=shell.every(file=>urls.has(new URL(file,reg.scope).href));
  }
  if(!offlineReady)throw Error();
  if(homeApp)watchPlayerUpdates(reg,cacheName);
  for(const hint of document.querySelectorAll('.accessHint'))hint.textContent='오프라인 실행 준비 완료 · v13';
 }catch{
  offlineFailed=true;
  for(const hint of document.querySelectorAll('.accessHint'))hint.textContent='인터넷에 연결한 뒤 다시 열어 주세요. · v13';
  notify('오프라인 실행을 준비하지 못했습니다. 연결을 확인하세요.');
 }
}
async function boot(){
 render();
 if(native){send('ready');return}
 if(webPlayer&&!transfer&&window.isSecureContext&&'serviceWorker' in navigator){
  prepareOffline();
 }
 const results=await Promise.allSettled([transfer?fetch('list',{cache:'no-store'}).then(r=>{if(!r.ok)throw Error();return r.json()}).then(xs=>pc=xs.filter(x=>/^song\/[0-9]+$/.test(x.url)).map(x=>({...x,source:'pc'}))):null,local()]);
 library();
 if(results[0].status==='rejected')notify('노트북에 연결하지 못했습니다. 저장한 곡을 표시합니다.');
 else if(results[1].status==='rejected')notify('저장한 곡을 열지 못했습니다. 기존 파일 바로 듣기를 이용하세요.');
}
function restorePlayback(){
 if(document.hidden)return;
 if(loaded&&current&&!native){
  syncAudio();
  changed(!audio.paused&&!audio.ended);
  if(playing)registerPlaybackControls();
 }
 if(current&&(screen==='albums'||screen==='album'))render(true);
 else refreshMeters();
}
document.addEventListener('visibilitychange',()=>{
 if(document.hidden){remember();refreshMeters()}
 else restorePlayback();
});
window.addEventListener('pagehide',()=>{remember();clearInterval(meterTimer);meterTimer=0});
window.addEventListener('pageshow',restorePlayback);
boot();
