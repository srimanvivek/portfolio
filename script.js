const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const store={get:k=>{try{return localStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}}};

/* ###################################################################
   EDIT ONLY THIS BLOCK: file names, music and page links
   ################################################################### */
const CONFIG={
  /* Background music: put the file inside the "music" folder, then write its name here.
     Leave '' to hide the sound button. */
  music:'soft-tune.mp3',
  musicFolder:'music/',

  /* Resume PDF: put it next to index.html and write its name. */
  resume:'Resume.pdf',

  /* Your YouTube channel link (paste the full link). */
  youtube:'https://www.youtube.com/@hitechvivek6885',

  /* Your separate pages: write the file name of each one. */
  pages:{projects:'project.html',achievements:'achievement.html',story:'404.html',playlist:'https://happyplaylist.vercel.app/'},

  /* Photos: put the images inside the "photos" folder, then write each file name here.
     Leave '' to keep the placeholder frame. */
  photoFolder:'photos/',
  photos:{
    hero:'1.jpeg',               // big photo on Home
    intro:'2.jpeg',              // round photo next to the terminal
    about:'3.jpeg',              // hexagon photo on About
    school:'4.png',             // school photo
    g1:'5.jpeg', g2:'6.jpeg', g3:'7.jpeg',   // About gallery
    resume:'11.jpeg',             // round photo on Resume
    c1:'8.jpeg', c2:'9.jpeg', c3:'10.jpeg'    // certificates
  }
};
/* ################################################################### */
const file=(folder,n)=>!n?'':(n.includes('/')||/^https?:/.test(n))?n:folder+n;

/* ================= EDIT YOUR TEXT DATA HERE ================= */
const roles=['Student','C++ and Java coder','Electronics tinkerer','Robotics enthusiast'];
const skills=[['C++',70,'Logic building, DSA and problem solving.'],['Java',60,'Object-oriented programming basics.'],['Microcontrollers',80,'Arduino Nano, Uno and Mega, ESP32 and STM32.'],['Electronics',75,'Sensors, displays, buzzers, relays, SPI and I2C.'],['Robotics',65,'Robots and prototypes for competitions.'],['Art and craft',70,'Drawing and craft keep my creative side active.'],['Problem solving',80,'Breaking big problems into small ones.']];
const tools=['Linux','Terminal','VS Code','Arduino IDE','PlatformIO','Git and GitHub','Tinkercad','Fritzing','STM32CubeIDE','Adafruit libraries'];
const road=[['DSA in C++',40],['Java OOP',35],['ESP32 and STM32',55],['Robotics',30]];
const day=[[5.5,'05:30','Boot sequence','Wake up, stretch, quick walk. No phone until the brain loads.'],[6.5,'06:30','Fuel up','Breakfast and get ready.'],[8,'08:00','School mode','Classes on the CBSE syllabus.'],[14,'14:00','Cache flush','Lunch and a short rest.'],[15,'15:00','JEE grind','Physics, chemistry and maths problems.'],[18,'18:00','Maker hour','Arduino, ESP32 and sensors on the bench.'],[20,'20:00','Code and compile','C++ and Java practice.'],[21.5,'21:30','Sketch time','Drawing, craft, or a video for the channel.'],[22.5,'22:30','Shutdown','Plan tomorrow and sleep.']];
const starters=['Hi, I liked your portfolio!','Can we talk about robotics?','Tips for JEE Main?','Let us build something together'];
/* ======================================================== */

/* Theme */
const TH=[['#38e8ff','#ffb347'],['#5dff9c','#ffd166'],['#b794ff','#ff7ab6']];let ti=+store.get('th')||0;
function theme(n){ti=n%TH.length;const r=document.documentElement.style;r.setProperty('--cy',TH[ti][0]);r.setProperty('--am',TH[ti][1]);store.set('th',ti)}
theme(ti);$('#thm').onclick=()=>theme(ti+1);

  /* Background music: the speaker button plays / pauses it. If the file is missing, nothing happens. */
const bgm=CONFIG.music?new Audio(file(CONFIG.musicFolder,CONFIG.music)):null;
if(!bgm)$('#snd').style.display='none';
else{bgm.loop=true;bgm.volume=.35;bgm.preload='none';
  $('#snd').onclick=()=>{
    if(bgm.paused)bgm.play().then(()=>$('#snd').textContent='🔊').catch(()=>{});
    else{bgm.pause();$('#snd').textContent='🔇'}
  }}

/* Menu button (phones) */
$('#mnu').onclick=()=>$('.links').classList.toggle('open');
$$('.links a').forEach(a=>a.addEventListener('click',()=>$('.links').classList.remove('open')));

/* Apply the links from CONFIG */
$$('[data-page]').forEach(a=>{const u=CONFIG.pages[a.dataset.page];if(u)a.href=u});
$$('[data-resume]').forEach(a=>{if(CONFIG.resume)a.href=CONFIG.resume});
$$('[data-yt]').forEach(a=>{if(CONFIG.youtube)a.href=CONFIG.youtube});

/* Pages inside this file */
const V=['home','about','resume'];
function route(){
  const id=V.includes(location.hash.slice(1))?location.hash.slice(1):'home';
  $$('.view').forEach(v=>v.classList.toggle('active',v.id===id));
  $$('.links a[data-v]').forEach(a=>a.classList.toggle('on',a.dataset.v===id));
  scrollTo(0,0);setTimeout(()=>{animate();update()},60);
}
addEventListener('hashchange',route);

/* Typing role + clock */
let ri=0,ci=0,del=false;
(function type(){const w=roles[ri];$('#typed').textContent=w.slice(0,ci);
  if(!del&&ci++===w.length){del=true;return setTimeout(type,1400)}
  if(del&&--ci<0){del=false;ci=0;ri=(ri+1)%roles.length}
  setTimeout(type,del?40:90)})();
setInterval(()=>$('#clock').textContent=new Date().toLocaleTimeString(),1000);

/* Photo frames: the picture for each frame comes from CONFIG.photos */
const canTilt=matchMedia('(hover:hover)').matches;
$$('.pic').forEach(p=>{
  const src=file(CONFIG.photoFolder,CONFIG.photos[p.dataset.slot]);p.dataset.img=src;
  p.insertAdjacentHTML('afterbegin',`<div class="ring"></div><div class="photo">${src?`<img src="${src}" alt="${p.dataset.t||''}" onerror="this.replaceWith(document.createTextNode('${(p.dataset.t||'PHOTO').replace(/'/g,'')}'))">`:`<span>${p.dataset.t||'YOUR PHOTO'}</span>`}</div>`);
  if(p.dataset.cap)p.insertAdjacentHTML('beforeend',`<span class="cap">● ${p.dataset.cap}</span>`);
  if(canTilt){
    p.onmousemove=e=>{const r=p.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;p.style.transform=`perspective(600px) rotateY(${x*14}deg) rotateX(${-y*14}deg)`};
    p.onmouseleave=()=>p.style.transform='';
  }
});

/* Render sections */
const barRow=(n,v)=>`<div class="bar-row mono">${n} <span class="dim">${v}%</span><div class="track"><div class="fill" data-w="${v}"></div></div></div>`;
$('#bars').innerHTML=skills.map(s=>barRow(s[0],s[1])).join('');
$('#road').innerHTML=road.map(r=>barRow(r[0],r[1])).join('');
$('#flips').innerHTML=skills.map(s=>`<div class="fl"><b>${s[0]}</b><p>${s[2]}</p></div>`).join('');
$('#tools').innerHTML=tools.map(t=>`<span>${t}</span>`).join('');
$('#starters').innerHTML=starters.map(s=>`<span class="pick">${s}</span>`).join('');
(function radar(){const R=100,n=skills.length,pt=(i,r)=>[Math.sin(i*2*Math.PI/n)*r,-Math.cos(i*2*Math.PI/n)*r];
  let s=[.25,.5,.75,1].map(k=>`<polygon points="${skills.map((_,i)=>pt(i,R*k).join(',')).join(' ')}" fill="none" stroke="#1f3358"/>`).join('');
  s+=`<polygon points="${skills.map((x,i)=>pt(i,R*x[1]/100).join(',')).join(' ')}" style="fill:var(--cy);fill-opacity:.2;stroke:var(--cy)" stroke-width="2"/>`;
  s+=skills.map((x,i)=>{const[a,b]=pt(i,R+18);return `<text x="${a}" y="${b}" fill="#7f93b5" font-size="10" text-anchor="middle" font-family="monospace">${x[0]}</text>`}).join('');
  $('#radar').innerHTML=s})();

/* Daily routine: highlights the block that matches the current time */
function drawDay(){const d=new Date(),h=d.getHours()+d.getMinutes()/60;
  let k=day.length-1;if(h>=day[0][0])k=day.map(x=>x[0]).filter(s=>s<=h).length-1;
  $('#day').innerHTML=day.map((x,i)=>`<div class="${i==k?'now':''}"><b>${x[1]} | ${x[2]}</b><span>${x[3]}</span></div>`).join('')}
drawDay();setInterval(drawDay,60000);

/* Modal */
function modal(h){$('#mb').innerHTML=h;$('#modal').classList.add('on')}
$('#mx').onclick=()=>$('#modal').classList.remove('on');
$('#modal').onclick=e=>{if(e.target.id=='modal')$('#modal').classList.remove('on')};

/* Resume viewer: draws every page of the PDF at the card's width, so there is no sideways scrolling.
   Links inside the PDF stay clickable. If the preview cannot load, a button opens the PDF in a new tab. */
const rv=$('#rv'),rvb=$('#rvBody');let rvDone=false,pdfjsP=null;
const PDFJS='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/';
function loadPdfJs(){
  if(window.pdfjsLib)return Promise.resolve();
  return pdfjsP||(pdfjsP=new Promise((ok,no)=>{const s=document.createElement('script');
    s.src=PDFJS+'pdf.min.js';
    s.onload=()=>{pdfjsLib.GlobalWorkerOptions.workerSrc=PDFJS+'pdf.worker.min.js';ok()};
    s.onerror=()=>{pdfjsP=null;no(new Error('pdf.js failed to load'))};
    document.head.appendChild(s)}));
}
async function renderResume(){
  const url=CONFIG.resume||'Resume.pdf';
  rvb.innerHTML='<p class="mono dim" style="text-align:center;margin:30px 0">Loading resume...</p>';
  try{
    await loadPdfJs();
    const pdf=await pdfjsLib.getDocument(url).promise;
    rvb.innerHTML='';
    for(let n=1;n<=pdf.numPages;n++){
      const page=await pdf.getPage(n),box=document.createElement('div');box.className='rvpg';rvb.appendChild(box);
      const w=box.clientWidth||rvb.clientWidth,k=w/page.getViewport({scale:1}).width,
            dpr=Math.min(window.devicePixelRatio||1,2),vp=page.getViewport({scale:k*dpr}),cs=page.getViewport({scale:k}),
            cn=document.createElement('canvas');
      cn.width=vp.width;cn.height=vp.height;box.appendChild(cn);
      await page.render({canvasContext:cn.getContext('2d'),viewport:vp}).promise;
      (await page.getAnnotations()).forEach(a=>{
        if(a.subtype!=='Link'||!a.url)return;
        const r=cs.convertToViewportRectangle(a.rect),x=Math.min(r[0],r[2]),y=Math.min(r[1],r[3]),
              aw=Math.abs(r[2]-r[0]),ah=Math.abs(r[3]-r[1]),l=document.createElement('a');
        l.href=a.url;l.target='_blank';l.rel='noopener';l.setAttribute('aria-label','Open link');
        l.style.cssText=`left:${x/cs.width*100}%;top:${y/cs.height*100}%;width:${aw/cs.width*100}%;height:${ah/cs.height*100}%`;
        box.appendChild(l)});
    }
    rvDone=true;
  }catch(err){
    rvb.innerHTML=`<div class="rvfail"><p class="mono dim">The preview could not load here.</p><a class="btn" href="${url}" target="_blank" rel="noopener">Open PDF in a new tab</a></div>`;
  }
}
function rvOpen(){
  rv.classList.add('on');document.documentElement.classList.add('rv-open');
  history.pushState({rv:1},'');rvb.scrollTop=0;
  if(!rvDone)renderResume();
  $('#rvBack').focus();
}
function rvClose(fromPop){
  if(!rv.classList.contains('on'))return;
  rv.classList.remove('on');document.documentElement.classList.remove('rv-open');
  if(!fromPop&&history.state&&history.state.rv)history.back();
}
$('#viewResume').onclick=rvOpen;
$('#rvBack').onclick=()=>rvClose();
rv.addEventListener('click',e=>{if(e.target===rv)rvClose()});
addEventListener('popstate',()=>rvClose(true));
addEventListener('keydown',e=>{if(e.key==='Escape')rvClose()});

/* Clicks */
let likes=+store.get('likes')||0;$('#like').textContent='❤ '+likes;
document.addEventListener('click',e=>{
  const g=s=>e.target.closest(s);let x;
  if(x=g('[data-cert]'))modal(`<div class="pic sqp" style="width:100%;aspect-ratio:4/3" data-t="CERTIFICATE ${x.dataset.cert}"><div class="ring"></div><div class="photo">${x.dataset.img?`<img src="${x.dataset.img}">`:`<span>CERTIFICATE ${x.dataset.cert}: add your image</span>`}</div></div>`);
  else if(x=g('.fl'))x.classList.toggle('open');
  else if(x=g('#starters .pick'))$('#msg').value=x.textContent;
  else if(g('#like')){likes++;store.set('likes',likes);$('#like').textContent='❤ '+likes}
});

/* Contact form: sends through Web3Forms and stays on the page */
$('#cf').addEventListener('submit',async e=>{
  e.preventDefault();const f=e.target,s=$('#cfs'),b=$('button[type=submit]',f);
  b.disabled=true;s.style.color='var(--mut)';s.textContent='Sending...';
  try{
    const r=await fetch(f.action,{method:'POST',headers:{Accept:'application/json'},body:new FormData(f)}),d=await r.json();
    if(d.success){s.style.color='#5dff9c';s.textContent='Thanks! Your message is on its way. I will reply soon.';f.reset()}
    else throw new Error(d.message)
  }catch(err){s.style.color='#ff7a7a';s.textContent='Could not send. Please email srimanvivek@gmail.com directly.'}
  b.disabled=false;
});

/* Terminal */
const out=$('#tout'),say=t=>{out.textContent+=t+'\n';out.scrollTop=out.scrollHeight};
const CMD={
 help:()=>'about  school  skills  explore  contact  social  theme  clear  intro  secret',
 about:()=>'Vivek: student, coder and maker from a village in Nawada. Into C++, Java, electronics and robotics.',
 school:()=>'Ramakrishna Mission Vidyapith, Purulia. Class 10 with 96% (West Bengal Board).',
 skills:()=>skills.map(s=>s[0].padEnd(16)+'#'.repeat(s[1]/10)+' '+s[1]+'%').join('\n'),
 explore:()=>'Projects, Achievements, Story Time and Playlist: use the top menu.',
 contact:()=>'srimanvivek@gmail.com',
 social:()=>'Instagram: sriman_vivek\nYouTube: hitech vivek',
 theme:()=>{theme(ti+1);return 'Theme changed.'},
 clear:()=>{out.textContent='';return ''},
 intro:()=>{setTimeout(()=>{location.href=location.pathname+'?intro'},500);return 'Replaying intro...'},
 secret:()=>{rain();return 'Wake up, Vivek...'}
};
say('Welcome! Type "help" to see commands.');
$('#tin').addEventListener('keydown',e=>{if(e.key!='Enter')return;const c=e.target.value.trim().toLowerCase();e.target.value='';if(!c)return;say('$ '+c);const r=CMD[c]?CMD[c]():`command not found: ${c}. Type "help".`;if(r)say(r)});

/* Easter egg: click the logo 5 times, or enter the Konami code */
function rain(){const c=$('#rain'),x=c.getContext('2d');c.width=innerWidth;c.height=innerHeight;const cols=Array(Math.floor(c.width/16)).fill(0);let n=0;
  const t=setInterval(()=>{x.fillStyle='rgba(7,13,26,.12)';x.fillRect(0,0,c.width,c.height);x.fillStyle=TH[ti][0];x.font='14px monospace';
    cols.forEach((y,i)=>{x.fillText(String.fromCharCode(0x30A0+Math.random()*96),i*16,y*16);cols[i]=y*16>c.height&&Math.random()>.97?0:y+1});
    if(++n>180){clearInterval(t);x.clearRect(0,0,c.width,c.height)}},33)}
let lc=0;$('#logo').addEventListener('click',()=>{if(++lc==5){lc=0;rain()}});
const K=[38,38,40,40,37,39,37,39,66,65];let ki=0;addEventListener('keydown',e=>{ki=e.keyCode==K[ki]?ki+1:0;if(ki==K.length){ki=0;rain()}});

/* Scroll effects */
function animate(){$$('.view.active .fill').forEach(f=>{f.style.width='0';setTimeout(()=>f.style.width=f.dataset.w+'%',100)})}
function update(){
  const vh=innerHeight,y=scrollY,h=$('#heroIn'),sm=innerWidth<800;
  if(h){const k=Math.min(y/vh,1);h.style.transform=`scale(${1-k*.25})`;h.style.opacity=1-k*.8}
  $$('.view.active .zoom').forEach(e=>{const r=e.getBoundingClientRect(),d=Math.min(Math.abs(r.top+r.height/2-vh/2)/vh,1);e.style.transform=`scale(${1-d*(sm?.05:.14)})`;e.style.opacity=1-d*(sm?.3:.7)});
  $$('.view.active .timeline').forEach(t=>{const r=t.getBoundingClientRect();t.style.setProperty('--p',Math.max(0,Math.min(100,(vh*.7-r.top)/r.height*100))+'%')});
}
addEventListener('scroll',update,{passive:true});addEventListener('resize',update);

/* Network background */
const cv=$('#bg'),cx=cv.getContext('2d');let PT=[],m={x:-999,y:-999};
function size(){cv.width=innerWidth;cv.height=innerHeight;PT=Array.from({length:Math.min(90,innerWidth/14)},()=>({x:Math.random()*cv.width,y:Math.random()*cv.height,vx:(Math.random()-.5)*.5,vy:(Math.random()-.5)*.5}))}
addEventListener('resize',size);addEventListener('mousemove',e=>{m.x=e.clientX;m.y=e.clientY});size();
(function loop(){cx.clearRect(0,0,cv.width,cv.height);
  PT.forEach((p,i)=>{p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>cv.width)p.vx*=-1;if(p.y<0||p.y>cv.height)p.vy*=-1;
    cx.fillStyle=cx.strokeStyle=TH[ti][0];cx.globalAlpha=.8;cx.fillRect(p.x,p.y,2,2);
    for(let j=i+1;j<PT.length;j++){const q=PT[j],d=Math.hypot(p.x-q.x,p.y-q.y);if(d<120){cx.globalAlpha=.18*(1-d/120);cx.beginPath();cx.moveTo(p.x,p.y);cx.lineTo(q.x,q.y);cx.stroke()}}
    const dm=Math.hypot(p.x-m.x,p.y-m.y);if(dm<150){cx.strokeStyle=TH[ti][1];cx.globalAlpha=.5*(1-dm/150);cx.beginPath();cx.moveTo(p.x,p.y);cx.lineTo(m.x,m.y);cx.stroke()}});
  requestAnimationFrame(loop)})();

route();
