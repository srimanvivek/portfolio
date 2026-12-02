const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const store={get:k=>{try{return localStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}}};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const file=(folder,n)=>!n?'':(n.includes('/')||/^https?:/.test(n))?n:folder+n;
const fmt=s=>isFinite(s)?Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0'):'0:00';

/* ---------- The 8 vibes. Colours and effects are in playlist.css ---------- */
const THEMES={
  cyber:{n:'Cyber Grid',emoji:'🛰️',vis:'bars',amp:.7,tag:'> CYBER_GRID // online',hint:'Pick a playlist and press play',sw:['#00e5ff','#ff8a3d']},
  matrix:{n:'Matrix Terminal',emoji:'💻',vis:'matrix',tag:'> root@vivek:~# play --loud',hint:'Follow the white rabbit',sw:['#00ff5a','#b6ffcb']},
  synthwave:{n:'Synthwave Sunset',emoji:'🌆',vis:'bars',amp:.34,tag:'> OUTRUN_1984.sys',hint:'Drive into the sunset',sw:['#ff3ea5','#2de2e6']},
  party:{n:'Neon Party',emoji:'🪩',vis:'bars',amp:.8,tag:'> PARTY_MODE: ON',hint:'Lights, bass, repeat',sw:['#ff2bd6','#00e5ff']},
  bihari:{n:'Bihari Tech',emoji:'🥁',vis:'rings',amp:1,tag:'> BIHAR.EXE // loading banger...',hint:'Volume badha do!',sw:['#ff9a2f','#35c759']},
  chill:{n:'Chill Aurora',emoji:'🌙',vis:'wave',amp:1,tag:'> CHILL.sys // low power mode',hint:'Slow down and breathe',sw:['#5eead4','#a5b4fc']},
  retro:{n:'Retro CRT',emoji:'📼',vis:'blocks',amp:1,tag:'> REWIND.vhs // old is gold',hint:'Press play and travel back',sw:['#ffb347','#ff7a45']},
  circuit:{n:'Circuit Board',emoji:'🔌',vis:'scope',amp:1,tag:'> PCB_v1.0 // signal OK',hint:'Powered by Arduino vibes',sw:['#ffd24a','#38ff9c']}
};
const ALIAS={tech:'cyber',nostalgic:'retro'};           // old names in CONFIG still work
const tkey=k=>THEMES[ALIAS[k]||k]?(ALIAS[k]||k):'cyber';

const PL=CONFIG.playlists||[],au=$('#au');
let pi=0,si=0,playing=false,seeking=false,status='';
const songs=()=>(PL[pi]&&PL[pi].songs)||[];
const sname=(s,i)=>(s.title&&s.title.trim())||(s.src||'').replace(/^.*\//,'').replace(/\.[^.]+$/,'')||'Song '+(i+1);
$('#back').href=CONFIG.home||'index.html';

/* ---------- Extra page parts (added here, so index5.html stays untouched) ---------- */
$('#ddP').insertAdjacentHTML('beforebegin',
 `<div class="dd" id="ddT"><button class="ddb mono" id="tbtn" aria-haspopup="listbox">🎨 <span class="lbl">Theme</span> ▾</button><div class="ddl" id="tlist"></div></div>
  <div class="dd" id="ddO"><button class="ddb mono" id="obtn" aria-haspopup="listbox">🔈 <span class="lbl">Output</span> ▾</button><div class="ddl" id="olist"></div></div>`);
$('#screen').insertAdjacentHTML('afterbegin','<div class="fx"><i></i><i></i><i></i></div>');
$('#screen').insertAdjacentHTML('beforeend','<div class="hud"></div>');

/* ---------- Themes: auto (follows the playlist) or picked by the visitor ---------- */
let pick=store.get('theme')||'auto',c1='#00e5ff',c2='#ff8a3d';
const curTheme=()=>pick!=='auto'&&THEMES[pick]?pick:tkey((PL[pi]||{}).theme);
function applyTheme(){
  const k=curTheme();document.body.dataset.theme=k;
  const cs=getComputedStyle(document.body);c1=cs.getPropertyValue('--c1').trim();c2=cs.getPropertyValue('--c2').trim();
  $('#tlist').innerHTML=`<p class="hd">Pick a vibe</p><button class="it ${pick==='auto'?'on':''}" data-t="auto"><b>✨</b><span>Auto (match playlist)</span></button>`+
   Object.entries(THEMES).map(([id,t])=>`<button class="it ${pick===id?'on':''}" data-t="${id}"><span class="sw"><u style="background:${t.sw[0]}"></u><u style="background:${t.sw[1]}"></u></span><span>${t.emoji} ${t.n}</span></button>`).join('');
}

/* ---------- Screen updates ---------- */
function ui(){
  const k=curTheme(),T=THEMES[k],s=songs()[si];
  if(document.body.dataset.theme!==k)applyTheme();
  $('#pname').textContent=(PL[pi]||{}).name||'No playlist';
  $('#tag').textContent=T.tag;$('#emo').textContent=T.emoji;
  $('#title').textContent=s?sname(s,si):'No songs yet';
  $('#play').textContent=playing?'⏸':'▶';
  $('#screen').classList.toggle('playing',playing);
  if(!status)$('#sub').textContent=s?`${(PL[pi]||{}).name} | song ${si+1} of ${songs().length}`:T.hint;
  document.title=(playing&&s?'▶ '+sname(s,si)+' | ':'')+'Playlist | Vivek';
  $('#slist').innerHTML=songs().map((x,i)=>`<button class="it ${i==si?'on':''}" data-i="${i}"><b>${String(i+1).padStart(2,'0')}</b><span>${esc(sname(x,i))}</span><i>${i==si&&playing?'▶':''}</i></button>`).join('')||'<p class="empty">No songs yet. Add them in the CONFIG block of index5.html.</p>';
  $('#plist').innerHTML=PL.map((p,i)=>`<button class="it ${i==pi?'on':''}" data-p="${i}"><b>${THEMES[tkey(p.theme)].emoji}</b><span>${esc(p.name)}</span><small>${(p.songs||[]).length} songs</small></button>`).join('');
  if('mediaSession' in navigator&&s){
    navigator.mediaSession.metadata=new MediaMetadata({title:sname(s,si),artist:(PL[pi]||{}).name||'',album:'Vivek | Playlist'});
    navigator.mediaSession.playbackState=playing?'playing':'paused';
  }
}
function setStatus(t){status=t;$('#sub').textContent=t}

/* ---------- Player ---------- */
function load(i,go){
  const list=songs();if(!list.length){au.removeAttribute('src');playing=false;syncSrc();ui();return}
  si=(i+list.length)%list.length;status='';
  const src=file(CONFIG.songFolder,list[si].src);
  if(src)au.src=src;else au.removeAttribute('src');
  au.load();playing=false;syncSrc();ui();
  if(go)start();
}
function start(){
  if(!au.getAttribute('src')){setStatus('No file set for this song yet');ui();return}
  const p=au.play();
  if(p&&p.then)p.then(()=>{playing=true;status='';ui()}).catch(()=>{playing=false;setStatus('Cannot play this song right now');ui()});
}
function toggle(){if(playing){au.pause();playing=false;ui()}else start()}
const next=()=>load(si+1,true);
const prev=()=>{if(au.currentTime>3){au.currentTime=0}else load(si-1,true)};
function setPlaylist(i,go){pi=i;store.set('pl',i);load(0,go)}

au.addEventListener('ended',()=>{songs().length>1?next():(au.currentTime=0,start())});   // next song starts by itself
au.addEventListener('error',()=>{if(au.getAttribute('src')){playing=false;setStatus('Song file not found: '+(au.getAttribute('src')||'').replace(/^.*\//,''));ui()}});
au.addEventListener('pause',()=>{if(playing&&!au.ended&&au.paused&&document.visibilityState==='visible'){playing=false;ui()}});
au.addEventListener('timeupdate',()=>{if(!seeking&&au.duration)$('#seek').value=au.currentTime/au.duration*1000;$('#cur').textContent=fmt(au.currentTime)});
au.addEventListener('loadedmetadata',()=>$('#dur').textContent=fmt(au.duration));
$('#seek').addEventListener('input',e=>{seeking=true;if(au.duration)au.currentTime=e.target.value/1000*au.duration});
$('#seek').addEventListener('change',()=>seeking=false);

/* ---------- Volume ---------- */
const setVol=v=>{v=Math.max(0,Math.min(100,v));au.volume=v/100;$('#vol').value=v;store.set('vol',v)};
$('#vol').oninput=e=>setVol(+e.target.value);
$('#vdn').onclick=()=>setVol(+$('#vol').value-10);
$('#vup').onclick=()=>setVol(+$('#vol').value+10);
setVol(store.get('vol')!==null?+store.get('vol'):70);

/* ---------- Sound output: pick one device or several at once ---------- */
/* One audio element can only talk to one device, so extra devices get their own
   copy of the song that is kept in sync with the main one. */
const canSink='setSinkId' in HTMLMediaElement.prototype&&!!(navigator.mediaDevices&&navigator.mediaDevices.enumerateDevices);
const OUT={devs:[],sel:new Set(JSON.parse(store.get('out')||'["default"]')),ext:new Map()};
const eachExt=f=>OUT.ext.forEach(f);
function syncSrc(){eachExt(a=>{if(au.getAttribute('src')){a.src=au.src;a.load()}else a.removeAttribute('src')})}
au.addEventListener('play',()=>eachExt(a=>{a.currentTime=au.currentTime;a.play().catch(()=>{})}));
au.addEventListener('pause',()=>eachExt(a=>a.pause()));
au.addEventListener('seeked',()=>eachExt(a=>a.currentTime=au.currentTime));
au.addEventListener('volumechange',()=>eachExt(a=>a.volume=au.volume));
au.addEventListener('timeupdate',()=>eachExt(a=>{if(Math.abs(a.currentTime-au.currentTime)>.3)a.currentTime=au.currentTime}));
const devId=d=>d.deviceId||'default';
const devIcon=l=>/head|ear|bud|pod|bluetooth|bt /i.test(l)?'🎧':/speaker|boom|jbl|sound|hdmi|tv/i.test(l)?'🔊':/phone|handset/i.test(l)?'📱':'🔈';
async function applyOut(){
  if(!canSink)return;
  let ids=[...OUT.sel].filter(id=>id==='default'||OUT.devs.some(d=>devId(d)===id));if(!ids.length)ids=['default'];
  try{await au.setSinkId(ids[0]==='default'?'':ids[0])}catch(e){}
  const rest=ids.slice(1);
  OUT.ext.forEach((a,id)=>{if(!rest.includes(id)){a.pause();a.removeAttribute('src');OUT.ext.delete(id)}});
  for(const id of rest){
    if(OUT.ext.has(id))continue;
    const a=new Audio();try{await a.setSinkId(id)}catch(e){continue}
    a.volume=au.volume;if(au.getAttribute('src')){a.src=au.src;a.currentTime=au.currentTime;if(!au.paused)a.play().catch(()=>{})}
    OUT.ext.set(id,a);
  }
}
async function listDevices(){
  if(canSink){try{OUT.devs=(await navigator.mediaDevices.enumerateDevices()).filter(d=>d.kind==='audiooutput')}catch(e){OUT.devs=[]}}
  renderOut();applyOut();
}
function renderOut(){
  if(!canSink){
    $('#olist').innerHTML=`<p class="hd">Sound output</p><p class="note">This browser can't choose an output device. Use your phone's own sound panel instead: swipe down, tap the audio output switcher, and pick Bluetooth, earphones or the speaker.</p>`;return}
  const named=OUT.devs.some(d=>d.label);
  const list=OUT.devs.length?OUT.devs:[{deviceId:'default',label:''}];
  $('#olist').innerHTML=`<p class="hd">Play on (tick one or more)</p>`+list.map((d,i)=>{
    const id=devId(d),l=d.label||(id==='default'?'System default':'Audio output '+(i+1));
    return `<label class="it"><input type="checkbox" data-d="${esc(id)}" ${OUT.sel.has(id)?'checked':''}><b>${devIcon(l)}</b><span>${esc(l)}</span></label>`}).join('')+
   `<p class="note">Tick two or more to play on several devices at the same time. Bluetooth is a little slower than wired, so you may hear a small echo.</p>
    <div class="orow"><button class="mini" id="orf">↻ Refresh</button>${named?'':'<button class="mini" id="onm">Show device names</button>'}</div>`;
}
async function showNames(){
  try{
    if(navigator.mediaDevices.selectAudioOutput){const d=await navigator.mediaDevices.selectAudioOutput();if(d&&d.deviceId)OUT.sel.add(d.deviceId)}
    else{const s=await navigator.mediaDevices.getUserMedia({audio:true});s.getTracks().forEach(t=>t.stop())}
  }catch(e){}
  store.set('out',JSON.stringify([...OUT.sel]));listDevices();
}
if(canSink&&navigator.mediaDevices.addEventListener)navigator.mediaDevices.addEventListener('devicechange',listDevices);

/* ---------- Buttons, dropdowns, keyboard ---------- */
$('#play').onclick=toggle;$('#next').onclick=next;$('#prev').onclick=prev;
const closeDD=except=>$$('.dd').forEach(d=>d!==except&&d.classList.remove('open'));
[['#pbtn','#ddP'],['#sbtn','#ddS'],['#tbtn','#ddT'],['#obtn','#ddO']].forEach(([b,d])=>$(b).onclick=()=>{closeDD($(d));$(d).classList.toggle('open')});
document.addEventListener('click',e=>{
  const it=e.target.closest('.it'),g=s=>e.target.closest(s);
  if(it&&it.dataset.p!==undefined){setPlaylist(+it.dataset.p,playing);closeDD()}
  else if(it&&it.dataset.i!==undefined){load(+it.dataset.i,true);closeDD()}
  else if(it&&it.dataset.t!==undefined){pick=it.dataset.t;store.set('theme',pick);applyTheme();ui();closeDD()}
  else if(g('#orf'))listDevices();
  else if(g('#onm'))showNames();
  else if(!g('.dd'))closeDD();
});
document.addEventListener('change',e=>{
  const c=e.target.closest('input[data-d]');if(!c)return;
  if(c.checked)OUT.sel.add(c.dataset.d);else if(OUT.sel.size>1)OUT.sel.delete(c.dataset.d);else c.checked=true;
  store.set('out',JSON.stringify([...OUT.sel]));applyOut();
});
addEventListener('keydown',e=>{
  if(e.key==='Escape')return closeDD();
  if(/INPUT|TEXTAREA/.test(document.activeElement.tagName)&&document.activeElement.type!=='range'&&document.activeElement.type!=='checkbox')return;
  if(e.code==='Space'){e.preventDefault();toggle()}
  else if(e.key==='ArrowRight')next();else if(e.key==='ArrowLeft')prev();
  else if(e.key==='ArrowUp'){e.preventDefault();setVol(+$('#vol').value+10)}
  else if(e.key==='ArrowDown'){e.preventDefault();setVol(+$('#vol').value-10)}
});

/* ---------- Background play + lock-screen controls (the song is never paused when the screen turns off) ---------- */
if('mediaSession' in navigator){
  const ms=(a,f)=>{try{navigator.mediaSession.setActionHandler(a,f)}catch(e){}};
  ms('play',()=>start());ms('pause',()=>{au.pause();playing=false;ui()});
  ms('previoustrack',prev);ms('nexttrack',next);
  ms('seekto',d=>{if(d.seekTime!=null)au.currentTime=d.seekTime});
}

/* ---------- Visualizer: each theme has its own ---------- */
const cv=$('#vis'),cx=cv.getContext('2d');let W=0,H=0,E=.1,t=0;
function fit(){const r=cv.parentElement.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);W=cv.width=Math.max(1,r.width*d);H=cv.height=Math.max(1,r.height*d)}
addEventListener('resize',fit);fit();
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const lvl=(i,k=.7)=>.04+E*(.3+.7*Math.abs(Math.sin(t*3+i*k)*Math.cos(t*1.7+i*.31)));
const CH='ｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾅﾆﾇﾈ0123456789:=*+<>'.split('');
function frame(){
  E+=((playing?1:.1)-E)*.05;t+=.016*(calm?.3:1)*(.4+E*1.6);
  cx.clearRect(0,0,W,H);const T=THEMES[curTheme()],mode=T.vis,amp=T.amp||1;cx.globalAlpha=.85;
  if(mode==='bars'){
    const n=Math.max(16,Math.floor(W/(W>900?26:20))),bw=W/n,g=cx.createLinearGradient(0,H,0,H*.2);g.addColorStop(0,c1);g.addColorStop(1,c2);cx.fillStyle=g;
    for(let i=0;i<n;i++){const h=lvl(i)*H*amp;cx.fillRect(i*bw+bw*.15,H-h,bw*.7,h)}
  }else if(mode==='wave'){
    cx.lineWidth=3;for(let k=0;k<3;k++){cx.strokeStyle=k%2?c2:c1;cx.globalAlpha=.55-k*.12;cx.beginPath();
      for(let x=0;x<=W;x+=8){const y=H*(.58+k*.07)+Math.sin(x/W*6+t*(1+k*.4)+k)*H*.07*(.3+E)+Math.sin(x/W*13-t*2)*H*.02*E;x?cx.lineTo(x,y):cx.moveTo(x,y)}cx.stroke()}
  }else if(mode==='rings'){
    cx.lineWidth=3;const mx=W/2,my=H*.46,base=Math.min(W,H)*.2,m=Math.min(W,H);
    for(let k=0;k<6;k++){cx.strokeStyle=k%2?c2:c1;cx.globalAlpha=.7-k*.09;cx.setLineDash(k%2?[10,12]:[]);cx.beginPath();cx.arc(mx,my,base+k*m*.07+lvl(k,1.3)*m*.12,0,7);cx.stroke()}
    cx.setLineDash([]);
    for(let i=0;i<10;i++){const a=t*(1.2+E)+i*.628,r=base*1.7+Math.sin(t*3+i)*10;cx.fillStyle=i%2?c1:c2;cx.globalAlpha=.9;cx.beginPath();cx.arc(mx+Math.cos(a)*r*1.6,my+Math.sin(a)*r,4,0,7);cx.fill()}
  }else if(mode==='blocks'){
    const n=Math.max(10,Math.floor(W/46)),bw=W/n,bh=Math.max(8,H/30);
    for(let i=0;i<n;i++){const k=Math.floor(lvl(i,.9)*28);for(let j=0;j<k;j++){cx.fillStyle=j>20?c2:c1;cx.globalAlpha=.8;cx.fillRect(i*bw+bw*.15,H-(j+1)*bh*1.15,bw*.7,bh)}}
  }else if(mode==='scope'){     /* oscilloscope */
    cx.strokeStyle=c1;cx.globalAlpha=.14;cx.lineWidth=1;
    for(let x=0;x<=W;x+=W/12){cx.beginPath();cx.moveTo(x,0);cx.lineTo(x,H);cx.stroke()}
    for(let y=0;y<=H;y+=H/8){cx.beginPath();cx.moveTo(0,y);cx.lineTo(W,y);cx.stroke()}
    cx.strokeStyle=c2;cx.globalAlpha=.95;cx.lineWidth=2.5;cx.shadowColor=c2;cx.shadowBlur=14;cx.beginPath();
    for(let x=0;x<=W;x+=4){const u=x/W,y=H*.62+(Math.sin(u*18+t*6)*.5+Math.sin(u*41-t*9)*.3+Math.sin(u*7+t*2)*.4)*H*.13*(.15+E);x?cx.lineTo(x,y):cx.moveTo(x,y)}
    cx.stroke();cx.shadowBlur=0;
  }else{                        /* matrix code rain */
    const s=Math.max(14,Math.round(W/46)),cols=Math.ceil(W/s),rows=Math.ceil(H/s);cx.font=s+'px monospace';cx.textAlign='center';
    for(let i=0;i<cols;i++){
      const head=(t*(7+(i%7))*(.6+E)+i*37)%(rows+16);
      for(let k=0;k<16;k++){const r=Math.floor(head-k);if(r<0||r>rows)continue;
        cx.globalAlpha=(1-k/16)*(.25+.75*Math.min(1,lvl(i)*1.6));cx.fillStyle=k===0?'#e8fff0':c1;
        cx.fillText(CH[(i*7+r*3+Math.floor(t*3))%CH.length],i*s+s/2,r*s)}
    }
  }
  cx.globalAlpha=1;requestAnimationFrame(frame);
}

/* ---------- Start ---------- */
const saved=+store.get('pl');
pi=PL[saved]?saved:0;
applyTheme();load(0,false);renderOut();listDevices();frame();
