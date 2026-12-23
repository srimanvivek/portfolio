/* ============================================================
   Projects page: a journey through space.
   - Picture names live at the top of project.html (window.PHOTOS).
   - To add a project: copy one block in the P list below.
   ============================================================ */
"use strict";
const SITE=Object.assign({portfolio:"index.html",email:"srimanvivek@gmail.com",web3formsKey:""},window.SITE||{});
const PH=window.PHOTOS||{},PP=PH.projects||{},HERO=PH.hero||"vivek.png";
const GAL=PH.gallery&&PH.gallery.length?PH.gallery:["images/lab-1.jpg"];
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const sm=t=>{t=Math.min(1,Math.max(0,t));return t*t*(3-2*t)};
const lerp=(a,b,t)=>a+(b-a)*t;
const rnd=i=>{const t=Math.sin(i*127.1+311.7)*43758.5453;return t-Math.floor(t)};
const rm=matchMedia("(prefers-reduced-motion: reduce)").matches;
if(rm)document.documentElement.classList.add("rm");
$("backlink").href=SITE.portfolio;
$("photo").src=HERO;
/* a picture that is missing shows the hero picture instead, so nothing looks broken */
document.addEventListener("error",e=>{const t=e.target;if(t&&t.tagName==="IMG"&&!t.dataset.fb&&t.id!=="photo"&&t.id!=="lbimg"){t.dataset.fb="1";t.src=HERO;}},true);

/* ---------- Lite mode: remembered choice, or automatic on weak devices ---------- */
const LITE={on:false,user:false};
{const hash=location.hash.slice(1);let pref=null;try{pref=localStorage.getItem("vr-lite")}catch(e){}
 LITE.user=pref!==null||hash==="full"||hash==="lite";
 LITE.on=hash==="lite"||pref==="1"||(!LITE.user&&((navigator.hardwareConcurrency||8)<=2||(navigator.deviceMemory||8)<=2));
 if(LITE.on)document.documentElement.classList.add("lite");}
function toast(msg){const t=$("toast");t.textContent=msg;t.classList.add("on");setTimeout(()=>t.classList.remove("on"),6500);}
function applyLite(v,save){LITE.on=v;spaceDirty=true;document.documentElement.classList.toggle("lite",v);
 if(save){LITE.user=true;try{localStorage.setItem("vr-lite",v?"1":"0")}catch(e){}}
 const b=$("litebtn");if(b)b.lastChild.textContent=v?"Lite mode: on":"Lite mode: off";
 if(ready&&scrollY<H*.7)targets();}

/* ============================================================
   PROJECT LIST. Pictures come from window.PHOTOS (project.html).
   ============================================================ */
const P=[
 {id:"destiny",title:"Destiny of Transportation",cat:"Electronics",year:2024,award:"1st prize, all India",soft:false,
  text:"A highway lane that charges electric vehicles while they drive, using wind, solar and pressure energy collected right beside the road.",
  glance:[["Team","4 (tech member)"],["Event","Techniche 2024"],["Result","1st, all India"]],
  points:["Vertical Savonius-type wind turbines make power from only 15-20 km/h vehicle speed","Sun-tracking solar panels turn to follow the sunlight","Piezo plates in the road turn the pressure of passing vehicles into electricity","Coils in the road charge a receiver coil in the car","An auto-healing bot replaces faulty coils to cut maintenance"],
  how:["Wind, solar and pressure energy is collected beside and on the road and stored.","A pressure sensor detects a vehicle's weight and switches on the coils in that stretch.","The transmitter coil in the road charges the receiver coil in the car while it drives.","When the vehicle has passed, the sensor switches the coils off, so no energy is wasted."],
  extra:"Made for dedicated highway lanes. The auto-healing bot (about 3 km range, manual and auto mode) checks every coil and lifts out a faulty one with its electromagnetic claw. Almost every sensor and board went into this project, so I learned a huge amount. The abstract, presentation and full write-up are on the team site.",
  specs:{Event:"TechExpo, Techniche, IIT Guwahati",Year:"2024",Boards:"Arduino Nano, Uno, Mega, ESP32, ESP Wemos","Bot range":"About 3 km"},
  tech:["Arduino","ESP32","Coils","Piezo","Solar"],link:"https://themobilitymavericks.my.canva.site/"},
 {id:"agri-system",title:"Smart Agriculture System",cat:"IoT",year:2024,award:"1st prize",soft:false,
  text:"A hexacopter, farm bot and weather station that watch a field from the air and the ground and switch pumps and fertiliser on their own.",
  glance:[["Team","4"],["Event","Techlavya 2024"],["Result","1st prize"]],
  points:["The hexacopter inspects the field and sends data to a central server","A Raspberry Pi analyses it and signals the devices in the field","The pump switches on when the soil is dry and fertiliser is added where it is lacking","The weather station adds climate data for better decisions","A dam feature for hilly areas and a smart bridge that follows the monsoon water level"],
  how:["The hexacopter and farm bot scan the field.","Their data goes to a central server.","The Raspberry Pi analyses it together with the weather data.","Signals start the pump or add fertiliser exactly where needed."],
  extra:"In hilly areas the dam feature stores water so it can be used well. The smart bridge raises or lowers itself with the water level in the rainy season so remote paths are not cut off, and returns to normal afterwards. The whole system is IoT based. Other teams from my school also won at this event, with many medals and mementos.",
  specs:{Event:"Techlavya, RKMGEC",Year:"2024",Brain:"Raspberry Pi",Network:"IoT (internet based)"},
  tech:["Raspberry Pi","IoT","Hexacopter","Weather station"],link:""},
 {id:"rover-lora",title:"Hazardous-Area Rover",cat:"Robotics",year:2024,award:"Prize winner",soft:true,
  text:"A solar-powered rover that explores hazardous or unreachable places and sends me an alert when it sees something suspicious.",
  glance:[["Year","2024"],["Control","Manual + auto"],["Result","Prize winner"]],
  points:["Directional wheels let it move in any direction","Manual and autonomous modes","Solar panels keep the battery alive in the field","LoRa modules give long range without signal problems","It sends an alert on its own when the data looks suspicious"],
  how:["Drive it by hand or switch on autonomous mode.","Its sensors collect data from the area.","The rover analyses the data on board.","If something looks suspicious, it sends me an alert."],
  extra:"I used LoRa modules, an ESP32 and an Arduino Mega. Solar panels meant the battery never became the limit. I have photos from the build and the testing.",
  specs:{Radio:"LoRa",Brains:"ESP32, Arduino Mega",Power:"Solar",Modes:"Manual, autonomous"},
  tech:["LoRa","ESP32","Arduino Mega","Solar"],link:""},
 {id:"smart-room",title:"IoT Smart Room",cat:"IoT",year:2026,award:"Personal build",soft:true,
  text:"My own room made smart: lights and fans controlled from my phone, my laptop, a remote or the old manual switches.",
  glance:[["Year","2026"],["Control","App, IR, switch"],["Type","Personal build"]],
  points:["An ESP32 with relay modules switches the lights, fans and other devices","Control from the Blynk app on phone or laptop, even from far away","An IR receiver lets me use a normal remote when there is no WiFi","Manual switches on the board, so anyone can use it without knowing the tech"],
  how:["The ESP32 connects to the internet and to the Blynk app.","A tap in the app switches a relay.","The IR receiver does the same from a remote.","The manual switches still work on their own."],
  extra:"I built it to learn IoT properly in a real place I use every day. It keeps working without internet because of the remote and the manual switches.",
  specs:{Brain:"ESP32",Switching:"Relay modules",Remote:"IR receiver",App:"Blynk"},
  tech:["ESP32","Relays","IR receiver","Blynk"],link:""},
 {id:"nrf-box",title:"NRF Box & 2.4 GHz Analyzer",cat:"Electronics",year:2026,award:"Learning project",soft:true,
  text:"Two small tools I built to understand how 2.4 GHz radio signals behave: an NRF-based box and a signal analyzer.",
  glance:[["Year","2026"],["NRF range","About 70 m"],["Type","Educational"]],
  points:["The NRF box works on 2.4 GHz signals so I can study how they behave","The analyzer looks at radio frequencies and shows what is in the air","Both were built only for learning","They showed me how 2.4 GHz signals really work"],
  how:["The NRF module sends and receives on the 2.4 GHz band.","The analyzer scans the band and reads the signal strength.","I compare what I see with how I expected the signals to behave.","Every test teaches me something new about radio."],
  extra:"Both tools were made only for education. 2.4 GHz is the band that WiFi, Bluetooth and many small modules share, so understanding it helps in almost every wireless project I build.",
  specs:{Band:"2.4 GHz","NRF box range":"About 70 m",Purpose:"Education",Year:"2026"},
  tech:["NRF module","2.4 GHz","Signal analysis"],link:""},
 {id:"diwali-car",title:"Diwali Cracker Vehicle",cat:"Robotics",year:2026,award:"Just for fun",soft:true,
  text:"A fun Diwali vehicle that finds a cracker by itself, goes to it, lights it and drives away to keep its distance.",
  glance:[["Year","2026"],["Control","Bluetooth"],["Type","Just for fun"]],
  points:["Detects crackers and drives up to them on its own","Lights the cracker and keeps its distance","Omni-directional wheels let it squeeze through small gaps","A camera shows live footage so I can watch","Got good feedback from everyone who saw it"],
  how:["I send commands from my phone over Bluetooth.","The vehicle finds a cracker and drives to it.","It lights the cracker and backs away to a safe distance.","The camera shows everything live."],
  extra:"I had little lab access and fewer components at that time, so the range is short and it is Bluetooth based. Crackers are dangerous, so it was only ever used from a safe distance. It was made for fun on Diwali.",
  specs:{Control:"Bluetooth",Brain:"Arduino",Wheels:"Omni-directional",Extra:"Camera with live footage"},
  tech:["Arduino","Bluetooth","Omni wheels","Camera"],link:""},
 {id:"eco-sort",title:"Eco Sort Conveyor",cat:"Automation",year:2023,award:"Qualified for round 2",soft:true,
  text:"A conveyor that sorts solid, liquid and metal waste by itself and turns recyclable waste into strong blocks.",
  glance:[["Year","2023"],["Team","2 (tech person)"],["Event","Online contest"]],
  points:["Separate sections for solid, liquid, metal and plastic waste","A metal sensor, ultrasonic sensor and moisture sensor decide where each item goes","Recyclable waste is made into a strong, durable recycled block","Good results in testing"],
  how:["Waste is placed on the conveyor belt.","Sensors identify metal, wet and solid waste.","The belt carries each type to its own section.","Recyclable waste is turned into a recycled block."],
  extra:"It was made for an online competition at the end of 2023. We qualified for the first round and went out in the second round, but I learned a lot about sensors and sorting logic.",
  specs:{Type:"Online competition",Sensors:"Metal, ultrasonic, moisture",Board:"Arduino",Output:"Recycled block"},
  tech:["Arduino","Metal sensor","Ultrasonic","Conveyor"],link:""},
 {id:"gas-shield",title:"Gas Shield",cat:"IoT",year:2023,award:"Qualified for round 2",soft:true,
  text:"A low-cost, solar-powered gas safety device for rural areas that tracks how much gas is left and warns about leaks.",
  glance:[["Year","2023"],["Team","2"],["Event","Online contest"]],
  points:["Weighs the gas cylinder to show how much gas is left","Alerts before the gas runs out, so refills can be planned","An MQ gas sensor detects leaks and raises an alert","A solar panel and rechargeable batteries keep it running","Low budget, made for villages without costly instruments"],
  how:["The cylinder's weight is measured all the time.","From the weight, the device works out how much gas is left.","A display shows it and IoT sends it online.","If gas leaks or runs low, the buzzer and alerts warn the family."],
  extra:"Local vendors can see how long a cylinder will last and plan ahead, because running out halfway is a big problem in villages. It was low-budget and solar based so it can work in rural areas. We qualified for round 1 of an online competition and went out in round 2.",
  specs:{Sensor:"MQ gas sensor",Power:"Solar panel + rechargeable batteries",Alerts:"Buzzer, display, IoT",Type:"Online competition"},
  tech:["MQ gas sensor","IoT","Solar","Buzzer","Display"],link:""},
 {id:"agri-bot",title:"Agriculture Bot",cat:"Robotics",year:2023,award:"Prize winner",soft:true,
  text:"A Bluetooth-controlled off-road bot that checks a field for fire, soil moisture and soil makeup and sends the readings to my phone.",
  glance:[["Year","2023"],["Team","Solo"],["Control","Phone + auto"]],
  points:["Flame and gas sensors spot fire danger","Sensors check soil moisture and soil makeup","A 4-wheel off-road body for rough fields","Controlled from my phone with an app I built myself","Auto mode, and live data on the phone"],
  how:["I drive it from my own phone app over Bluetooth, or switch to auto mode.","Its sensors read the field as it moves.","The readings appear live on my phone.","Relays and a display handle the extra parts."],
  extra:"I built it alone for a school competition, with an Arduino. The custom phone app was my own work too. I have photos of the build and the tests.",
  specs:{Board:"Arduino",Control:"Bluetooth app (my own)",Body:"4-wheel, off-road",Team:"Solo"},
  tech:["Arduino","Bluetooth","Soil sensors","Flame sensor","Relays"],link:""},
 {id:"rover-arm",title:"Rover with Robotic Arm",cat:"Robotics",year:2023,award:"Prize winner",soft:true,
  text:"A rover that finds its own way around obstacles and has a robotic arm, built first on six wheels and later on four omni wheels.",
  glance:[["Year","2023"],["Team","Solo"],["Range","About 3 km"]],
  points:["Detects obstacles around it and avoids them on its own","A robotic arm that I adjust by hand and use","Manual controls and an automatic mode","First version on 6 wheels, later one on 4 omni wheels that move sideways and diagonally","Live sensor data and distances reach my phone through IoT"],
  how:["In manual mode I drive it and set the arm myself.","In auto mode it senses obstacles and finds a path.","A wireless transmitter and receiver give a range of about 3 km.","Sensor data and distances are sent to my phone through IoT."],
  extra:"I made this alone for the school science exhibition. The omni-wheel version moves more freely, which makes the rover much more mobile.",
  specs:{Wheels:"6, then 4 omni",Range:"About 3 km",Modes:"Manual + auto",Team:"Solo"},
  tech:["Arduino","Wireless TX/RX","Robotic arm","IoT","Omni wheels"],link:""},
 {id:"hexacopter",title:"Hexacopter",cat:"Drones",year:2023,award:"Prize winner",soft:true,
  text:"A custom-built six-rotor drone prototype for live monitoring and ground inspection, built while I was learning to make drones.",
  glance:[["Year","2023"],["Team","2"],["Type","Custom build"]],
  points:["Built by hand as a prototype","Used for live monitoring and ground inspection","Made for the 2023 school science exhibition","Used again in my smart agriculture project in 2024"],
  how:["Six rotors give it lift and stability.","I built and tuned the frame and controls myself.","It flies over an area and shows live video for inspection.","The same drone was later connected to the smart farming system."],
  extra:"This is where I started learning to build drones. It was a team of 2 and won a prize at school.",
  specs:{Rotors:"6",Build:"Custom prototype",Use:"Live monitoring, inspection",Range:"About 3 km"},
  tech:["Custom build","6 rotors","Live monitoring"],link:""},
 {id:"distance",title:"Sports Distance Calculator",cat:"Electronics",year:2022,award:"Prize winner",soft:true,
  text:"An Arduino and ultrasonic distance device for sports like javelin and marathon that removes the mistakes of measuring by hand.",
  glance:[["Year","2022"],["Team","Solo"],["Dept","Sports"]],
  points:["Measures distances in sports such as javelin and marathon","Uses an ultrasonic sensor with an Arduino","Avoids the errors of manual measuring","Won a prize in the school science project, sports department"],
  how:["The ultrasonic sensor sends a sound pulse and times the echo.","The Arduino turns that time into a distance.","The result shows right away, with no tape-measure errors.","It was shown in the sports department of the school science project."],
  extra:"This was my first electronics project for a school exhibition, and it showed me how useful sensors can be.",
  specs:{Board:"Arduino",Sensor:"Ultrasonic","Used for":"Javelin, marathon distances",Prize:"School science project"},
  tech:["Arduino","Ultrasonic sensor"],link:""}
];
const YEARS=(()=>{const m={};P.forEach(p=>{(m[p.year]=m[p.year]||[]).push(p.title);});return Object.keys(m).sort().map(y=>({y,n:m[y]}));})();
const NG=GAL.length,CONTACT="mailto:"+SITE.email;

const world=$("world"),hero=$("hero"),pw=$("pw"),photo=$("photo"),pc=$("pc").getContext("2d");
let W,H,m,FY,items=[],motes=[],PT=[],mx=-999,my=-999,uCur=0,px=0,py=0,ready=false,spaceDirty=true,lastMove=0,phRect=null,lastDraw=0;
const cam={x:0,y:0,z:0,yaw:0,roll:0};
const mainOf=p=>(PP[p.id]&&PP[p.id].main)||HERO,moreOf=p=>(PP[p.id]&&PP[p.id].more)||[];
const IMG=(src,alt,cls)=>`<img ${cls||""} src="${esc(src)}" alt="${esc(alt)}" data-zoom tabindex="0" role="button" loading="lazy" decoding="async">`;

/* ---------- sky decor ---------- */
const satSVG=()=>`<svg viewBox="0 0 90 56" aria-hidden="true"><g fill="none" stroke="#9fb4d8" stroke-width="1.2"><path d="M45 8v40M45 28H10M45 28h35"/></g><rect x="4" y="14" width="26" height="28" fill="#1b3a5c" stroke="#5fe3ff"/><rect x="60" y="14" width="26" height="28" fill="#1b3a5c" stroke="#5fe3ff"/><path d="M17 14v28M4 28h26M73 14v28M60 28h26" stroke="#5fe3ff" stroke-opacity=".5"/><rect x="36" y="20" width="18" height="16" rx="2" fill="#dfe8f7"/><circle cx="45" cy="28" r="3" fill="#5fe3ff"/><circle class="bl" cx="45" cy="6" r="2.4" fill="#ff5a5a"/></svg>`;
const issSVG=`<svg viewBox="0 0 200 70" aria-hidden="true"><path d="M10 35h180" stroke="#aebbd6" stroke-width="2"/><g fill="#1b3a5c" stroke="#5fe3ff" stroke-width=".8"><rect x="4" y="6" width="22" height="24"/><rect x="30" y="6" width="22" height="24"/><rect x="4" y="40" width="22" height="24"/><rect x="30" y="40" width="22" height="24"/><rect x="148" y="6" width="22" height="24"/><rect x="174" y="6" width="22" height="24"/><rect x="148" y="40" width="22" height="24"/><rect x="174" y="40" width="22" height="24"/></g><rect x="84" y="24" width="32" height="22" rx="4" fill="#dfe8f7"/><rect x="94" y="14" width="12" height="42" rx="3" fill="#c3cfe6"/><circle class="bl" cx="100" cy="35" r="2.6" fill="#ff5a5a"/></svg>`;
$("deep").innerHTML=`<div class="galaxy"><i></i></div><div class="ringed"></div><div class="blue"></div><div class="moonfar"></div><div class="iss">${issSVG}</div><i class="sat s1"></i><i class="sat s2"></i>`;

/* ---------- where each station sits in space ---------- */
const ST=[{kind:"intro",x:0,z:0,yaw:0}];
P.forEach((p,i)=>{const side=i%2?-1:1;
 ST.push({kind:"proj",p,i,side,n:String(i+1).padStart(2,"0"),
  x:p.x!==undefined?p.x:side*(480+rnd(i)*300),
  z:p.z!==undefined?p.z:-1800*(i+1)-rnd(i+7)*220,
  yaw:-side*(4+rnd(i+3)*5),rot:-side*(5+rnd(i+5)*7)});});
{const L=ST[ST.length-1];
 ST.push({kind:"gal",x:-L.side*(170+rnd(40)*120),z:L.z-1900,yaw:L.side*5,co:700});
 const g=ST[ST.length-1];
 ST.push({kind:"end",side:-L.side,x:(rnd(60)-.5)*900,z:g.z-1900,yaw:-L.side*4,rot:L.side*6});}
const NS=ST.length,GALI=ST.findIndex(s=>s.kind==="gal"),G=1,TOTALU=(NS-1)+G;
const sFromU=u=>u<=GALI?u:(u<=GALI+G?GALI:u-G);
const spinFromU=u=>Math.min(1,Math.max(0,(u-GALI)/G))*360;
ST.forEach((s,k)=>{s.jag=Array.from({length:4},(_,i)=>[rnd(k*9+i)-.5,rnd(k*9+i+3)-.5,rnd(k*9+i+5)-.5,rnd(k*9+i+7)-.5]);s.spk=Array.from({length:7},(_,i)=>[(rnd(k*13+i)-.5)*1.4,.15+rnd(k*13+i+2)*.65,.03+rnd(k*13+i+4)*.05]);});
$("pad").style.height=(TOTALU*150+100)+"vh";
/* planets, moons, galaxies and clouds that you fly past */
const BODIES=[];
{const kinds=["gas","ice","rock","ringed","red","galaxy","nebula","gas","ice","ringed"],zEnd=ST[NS-1].z-800;
 for(let i=0;;i++){const z=-500-i*950-rnd(i+3)*400;if(z<zEnd)break;const side=i%2?-1:1,k=kinds[Math.floor(rnd(i+11)*kinds.length)],below=rnd(i+21)<.35;
  BODIES.push({k,x:side*(1500+rnd(i+31)*1700),y:below?900+rnd(i+41)*800:-(250+rnd(i+51)*900),z,r:k==="galaxy"?700+rnd(i+5)*500:k==="nebula"?900+rnd(i+6)*700:280+rnd(i+7)*420,ph:rnd(i+61)*6.28});}}

/* ---------- card content ---------- */
const award=p=>`<span class="award${p.soft?" soft":""}">${esc(p.award)}</span>`;
function cardHTML(s){const p=s.p,more=moreOf(p).slice(0,4);
 return `<div class="cin"><div class="mini">${IMG(mainOf(p),p.title+" main photo")}<small>MAIN VIEW</small></div><div class="st"><i></i>Stop ${s.n} · ${esc(p.cat)} · ${p.year}</div><h2 class="t">${esc(p.title)}</h2>${award(p)}<div class="body"><p>${esc(p.text)}</p><div class="glance">${p.glance.map(g=>`<div><b>${esc(g[0])}</b><span>${esc(g[1])}</span></div>`).join("")}</div><ul>${p.points.slice(0,4).map(x=>`<li>${esc(x)}</li>`).join("")}</ul><div class="tech">${p.tech.map(x=>`<span>${esc(x)}</span>`).join("")}</div>${more.length?`<div class="ph">${more.map(src=>IMG(src,p.title+" photo")).join("")}</div>`:""}<div class="acts"><button class="btn xp" type="button">Open details</button>${p.link?`<a class="btn ghost" href="${esc(p.link)}" target="_blank" rel="noopener">Project site</a>`:""}</div></div></div>`;}
function expandedHTML(s){const p=s.p,more=moreOf(p);
 return `<div class="st"><i></i>Stop ${s.n} · ${esc(p.cat)} · ${p.year}</div><h2 class="t">${esc(p.title)}</h2>${award(p)}<div class="cxgrid"><div>${IMG(mainOf(p),p.title+" main photo",'class="xm"')}${more.length?`<div class="xthumbs">${more.map(src=>IMG(src,p.title+" photo")).join("")}</div>`:""}</div><div><div class="sec"><h3>Overview</h3><p>${esc(p.text)}</p><p>${esc(p.extra)}</p></div><div class="sec"><h3>How it works</h3><ol class="steps">${p.how.map(x=>`<li>${esc(x)}</li>`).join("")}</ol></div><div class="sec"><h3>Highlights</h3><ul>${p.points.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></div></div></div><div class="sec"><h3>Specs</h3><dl class="specs">${Object.entries(p.specs).map(([a,b])=>`<dt>${esc(a)}</dt><dd>${esc(b)}</dd>`).join("")}</dl></div><div class="sec"><h3>Tech used</h3><div class="chips">${p.tech.map(x=>`<span>${esc(x)}</span>`).join("")}</div></div>${p.link?`<div class="acts" style="margin-top:14px"><a class="btn" href="${esc(p.link)}" target="_blank" rel="noopener">Open the project site</a></div>`:""}`;}
function chartHTML(){const mxn=Math.max(...YEARS.map(a=>a.n.length));return `<div class="chart"><p class="meta">Projects per year · tap a bar</p><div class="bars">${YEARS.map(a=>`<button class="bar" type="button" aria-pressed="false" data-y="${a.y}" aria-label="${a.y}: ${a.n.length} projects"><b>${a.n.length}</b><i style="--h:${a.n.length/mxn*100}%"></i><span>${a.y}</span></button>`).join("")}</div><p class="chartnote">Tap a bar to see that year's projects.</p></div>`;}
function pickBar(b){const ch=b.closest(".chart");ch.querySelectorAll(".bar").forEach(x=>x.setAttribute("aria-pressed",x===b));const y=YEARS.find(a=>a.y===b.dataset.y);ch.querySelector(".chartnote").textContent=`${y.y}: ${y.n.join(", ")}`;}
const GITHUB="https://github.com/srimanvivek";
const COUNTERS=`<div class="counters"><div><b>${P.length}</b><span>projects built</span></div><div><b>9+</b><span>websites live</span></div><div><b>1st</b><span>district seminar</span></div></div>`;
function endHTML(){return `<div class="cin"><div class="st"><i></i>In brief</div><h2 class="t">Beyond the projects</h2><div class="body">${COUNTERS}${chartHTML()}<p class="note">Some of my websites are confidential. The ones I can share are public on my GitHub.</p><p class="note">This is only an overview. For more details, please contact Vivek.</p><div class="acts"><button class="btn xp" type="button">Open</button><a class="btn ghost" href="${GITHUB}" target="_blank" rel="noopener">GitHub</a><a class="btn ghost" href="${CONTACT}">Contact Vivek</a></div></div></div>`;}
function endExpanded(){return `<div class="st"><i></i>In brief</div><h2 class="t">Beyond the projects</h2>${COUNTERS}<div class="cxgrid"><div>${chartHTML()}</div><div><div class="sec"><h3>Websites</h3><p>I have built 9+ websites so far, and all of them are live on the internet. Some are confidential, including private surprises for friends, so they cannot be shown here. The ones I can share are public on my GitHub profile. My portfolio is the one you came from.</p><div class="acts"><a class="btn ghost" href="${GITHUB}" target="_blank" rel="noopener">Visit github.com/srimanvivek</a></div></div><div class="sec"><h3>District Science Seminar</h3><p>1st place, in a team of 2, with a presentation on the pros and cons of AI.</p></div><div class="sec"><h3>More</h3><ul><li>${P.length} projects from ${YEARS[0].y} to ${YEARS[YEARS.length-1].y}, from sports measuring to highway charging</li><li>Prizes at school, district and all-India level</li><li>Boards used: Arduino, ESP32, ESP8266, STM32, Raspberry Pi Pico and Pi 5</li></ul></div></div></div><p class="note">This is only an overview. For more details, please contact Vivek.</p><div class="acts"><a class="btn" href="${CONTACT}">Contact Vivek</a><a class="btn ghost" href="${esc(SITE.portfolio)}">Back to portfolio</a></div>`;}

/* ---------- build the world ---------- */
function mk(cls,html,o){const el=document.createElement("div");el.className="it "+cls;el.style.display="none";if(html)el.innerHTML=html;world.appendChild(el);const it={el,mode:"stand",x:0,z:0,y:0,rot:0,st:0,k:1,off:true,pulse:true,...o};it.hits=[...el.querySelectorAll("img[data-zoom],a.btn,.xp,.bar")];items.push(it);return it;}
function sz(it,w,h){it.el.style.width=w+"px";if(h)it.el.style.height=h+"px";}
function cardItem(k,s,html,x,z,rot,w,kind){const c=mk("card",html,{st:k,x,z,rot,card:true,s,kind});c.el.style.width=w+"px";c.el.style.setProperty("--mh",Math.round(H*(m?.64:.7))+"px");c.body=c.el.querySelector(".body");return c;}
function build(){
 world.innerHTML="";items=[];motes=[];
 const CW=m?Math.min(W*.9,360):Math.min(430,W*.34),GH=Math.min(500,H*.68),GW=Math.min(330,W*.24),gap=64;
 ST.forEach((s,k)=>{
  if(s.kind==="intro"){
   const D=Math.min(H*.58,520);s.rad=D*.8;
   const r=mk("ringw deco",`<svg viewBox="0 0 200 200" aria-hidden="true"><circle class="r1" cx="100" cy="100" r="97"/><circle class="r2" cx="100" cy="100" r="90"/><circle class="r3" cx="100" cy="100" r="82"/><circle class="r4" cx="100" cy="100" r="70"/><g class="sp1"><path class="arc" d="M100 3A97 97 0 0 1 188 60"/></g><g class="sp2"><circle class="dot" cx="100" cy="10" r="2.6"/></g><g class="sp3"><circle class="dot2" cx="100" cy="190" r="2.2"/></g><g class="sp4"><line class="sweep" x1="100" y1="100" x2="100" y2="22"/></g></svg>`,{st:k,z:-40});sz(r,D,D);
   const words=["I","build","things","that","<em>move,</em>","<em>fly</em>","and","<em>think.</em>"].map((w,i)=>`<span class="w" style="--i:${i}">${w}</span>`).join(" ");
   const t=mk("intro",words,{mode:"float",st:k,y:-D/2,z:-30});t.el.style.width=D*.74+"px";
  }else if(s.kind==="proj"){
   const gx=-s.side*((CW+gap)/2),cx=s.side*((GW+gap)/2);
   s.rad=m?CW/2+130:(CW+gap+GW)/2+150;
   if(!m){const pic=mk("pic",`<div class="pf">${IMG(mainOf(s.p),s.p.title+" main photo")}<span class="tag">MAIN VIEW · ${s.n}</span></div>`,{st:k,x:gx,z:-60,rot:s.rot*.5});sz(pic,GW,GH);pic.el.style.setProperty("--gw",GW+"px");pic.el.style.setProperty("--gh",GH+"px");}
   cardItem(k,s,cardHTML(s),m?0:cx,60,s.rot,CW);
   const sat=mk("satw deco",satSVG(),{mode:"float",st:k,x:m?s.side*W*.3:s.side*(CW*.2+GW*.5),y:-H*.46,z:-40});sz(sat,m?54:76);
  }else if(s.kind==="gal"){
   s.rad=m?420:640;
   mk("gtitle","Lab moments",{mode:"float",st:k,y:-(m?H*.5:H*.56),z:380});
   const ch=m?200:236;
   for(let j=0;j<NG;j++){const g=mk("gcard",IMG(GAL[j],"Lab moment "+(j+1)),{mode:"ring",st:k,j});g.el.style.setProperty("--gh",ch+"px");g.el.style.height=ch+"px";}
  }else{
   s.rad=CW*.6+120;
   cardItem(k,s,endHTML(),0,40,s.rot,Math.min(CW+40,470),"end");
  }
 });
 for(let i=0;i<(m||LITE.on?0:24);i++){const el=document.createElement("div");el.className="mote";el.style.display="none";world.appendChild(el);
  const z=-rnd(i+10)*(-ST[NS-1].z+600)+300,x=(rnd(i+30)-.5)*1900,y=FY-rnd(i+50)*H*.95;
  el.style.transform=`translate3d(${x}px,${y}px,${z}px)`;motes.push({el,z,off:true});}
}
function place(it){
 const s=ST[it.st],x=s.x+it.x,z=s.z+it.z;let t;
 if(it.mode==="stand")t=`translate3d(${x}px,${FY}px,${z}px) rotateY(${it.rot}deg) translate(-50%,-100%)`;
 else if(it.mode==="float")t=`translate3d(${x}px,${FY+it.y}px,${z}px) translate(-50%,-50%)`;
 if(t)it.el.style.transform=t;
}
function layout(){W=innerWidth;H=innerHeight;m=W<=820;FY=H*.29;build();items.forEach(place);phRect=null;spaceDirty=true;
 $("spacec").width=W;$("spacec").height=H;$("stars").width=W;$("stars").height=H;}
/* a card must never cut its text: drop the least important lines until it fits */
function fitCard(it){const c=it.el.querySelector(".cin");if(!c)return;const over=()=>c.scrollHeight>c.clientHeight+1;if(!over())return;
 const ph=c.querySelector(".ph");if(ph)ph.style.display="none";
 const lis=[...c.querySelectorAll(".body li")];let i=lis.length-1;while(over()&&i>=2){lis[i].style.display="none";i--;}
 if(over()){const gl=c.querySelector(".glance");if(gl)gl.style.display="none";}
 while(over()&&i>=1){lis[i].style.display="none";i--;}}

function camAt(s){
 const k=Math.min(Math.floor(s),NS-2),t=s-k,e=sm((t-.1)/.8),a=ST[k],b=ST[k+1],dir=k%2?-1:1,sw=Math.sin(Math.PI*e);
 cam.x=lerp(a.x,b.x,e)+sw*dir*300;cam.z=lerp(a.z+(a.co||0),b.z+(b.co||0),e);cam.y=-sw*34;
 cam.yaw=lerp(a.yaw,b.yaw,e)-dir*sw*8;cam.roll=dir*sw*2.2;
}

/* ---------- intro: dots scatter, gather into VIVEK, then the photo is scanned in ---------- */
addEventListener("pointermove",e=>{mx=e.clientX;my=e.clientY;px=(e.clientX/innerWidth-.5)*2;py=(e.clientY/innerHeight-.5)*2;lastMove=performance.now();});
function targets(){
 const o=document.createElement("canvas");o.width=W;o.height=H;const c=o.getContext("2d"),F='"Space Grotesk","IBM Plex Sans",sans-serif';
 let fs=Math.min(W*.27,H*.4);c.font=`700 ${fs}px ${F}`;
 const tw=c.measureText("VIVEK").width;if(tw>W*.9){fs*=W*.9/tw;c.font=`700 ${fs}px ${F}`;}
 c.textAlign="center";c.textBaseline="middle";c.fillStyle="#fff";c.fillText("VIVEK",W/2,m?H*.2:H*.33);
 const d=c.getImageData(0,0,W,H).data,step=LITE.on?(m?9:11):(m?8:8);PT=[];
 for(let y=0;y<H;y+=step)for(let x=0;x<W;x+=step)if(d[(y*W+x)*4+3]>128)PT.push({tx:x,ty:y,sx:Math.random()*W,sy:Math.random()*H,vx:(Math.random()-.5)*70,vy:(Math.random()-.5)*70,d:Math.random()*1.4,ph:Math.random()*6.28});
}
function drift(p,t){return [p.sx+p.vx*t+Math.sin(t*1.3+p.ph)*10,p.sy+p.vy*t+Math.cos(t*1.1+p.ph)*10];}
function drawParticles(t,now){
 if(!rm&&t>7.2&&now-lastMove>700&&now-lastDraw<150)return;
 lastDraw=now;
 pc.clearRect(0,0,W,H);pc.globalAlpha=Math.min(1,t/.9);pc.fillStyle="rgba(214,238,255,.92)";pc.beginPath();
 const T1=2.4;
 for(const p of PT){
  let x,y;
  if(rm){x=p.tx;y=p.ty;}
  else{const ts=T1+p.d;
   if(t<ts){[x,y]=drift(p,t);}
   else{const k=Math.min(1,(t-ts)/2.6),e=k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2,[bx,by]=drift(p,ts);
    x=lerp(bx,p.tx,e);y=lerp(by,p.ty,e);
    if(k>=1){x+=Math.sin(t*2+p.ph)*.7;y+=Math.cos(t*2+p.ph)*.7;
     const dx=x-mx,dy=y-my,dd=dx*dx+dy*dy;if(dd<9000){const q=(1-dd/9000)*22/Math.sqrt(dd||1);x+=dx*q;y+=dy*q;}}}}
  pc.rect(x,y,3.2,3.2);
 }
 pc.fill();
 if(!LITE.on&&!rm&&t>5.3&&t<8.4){const q=(t-5.4)/2.8;if(q>0&&q<1){if(!phRect)phRect=photo.getBoundingClientRect();const y0=phRect.top+phRect.height*(1-Math.pow(1-q,2.2));for(let i=0;i<14;i++){pc.globalAlpha=Math.random();pc.fillStyle=Math.random()<.5?"#9ff3ff":"#ffffff";pc.fillRect(phRect.left+Math.random()*phRect.width,y0-Math.random()*34,2,2);}}}
 pc.globalAlpha=1;
}

/* ---------- the space layer: platforms, planets, portals, light path (one cheap canvas) ---------- */
const sp=$("spacec").getContext("2d");let cm=null;
function setCam(){const tl=LITE.on?0:1,A=(-py*1.1*tl)*Math.PI/180,B=(cam.yaw+px*1.5*tl)*Math.PI/180,R=cam.roll*Math.PI/180;cm={ca:Math.cos(A),sa:Math.sin(A),cb:Math.cos(B),sb:Math.sin(B),cr:Math.cos(R),sr:Math.sin(R),ox:W/2,oy:H*.46};}
function pr3(X,Y,Z){const x=X-cam.x,y=Y-cam.y,z=Z-cam.z,x1=x*cm.cb+z*cm.sb,z1=-x*cm.sb+z*cm.cb,y2=y*cm.ca-z1*cm.sa,z2=y*cm.sa+z1*cm.ca,x3=x1*cm.cr-y2*cm.sr,y3=x1*cm.sr+y2*cm.cr,den=1-z2/900;return den<.12?null:[cm.ox+(W/2+x3-cm.ox)/den,cm.oy+(H/2+y3-cm.oy)/den,den];}
const COLS={gas:["#ffe2b0","#d28b45","#5a3216"],ice:["#d6f1ff","#4b92d1","#10294a"],rock:["#ececf0","#8e909c","#2c2e38"],ringed:["#f7d9a8","#c58a4e","#4a2c14"],red:["#ffc2a6","#c5553a","#3b140d"]};
function drawBody(b,q,al,now){
 const R=b.r/q[2],x=q[0],y=q[1];
 if(b.k==="nebula"){const c=b.ph>3?"150,90,255":"60,200,220",g=sp.createRadialGradient(x,y,0,x,y,R);g.addColorStop(0,`rgba(${c},.2)`);g.addColorStop(1,`rgba(${c},0)`);sp.globalAlpha=al;sp.fillStyle=g;sp.fillRect(x-R,y-R,R*2,R*2);return;}
 if(b.k==="galaxy"){sp.save();sp.globalAlpha=al*.9;sp.translate(x,y);sp.rotate(b.ph+now/30000);sp.scale(1,.4);for(let i=0;i<2;i++){sp.rotate(1.5708);const g=sp.createRadialGradient(0,0,0,0,0,R);g.addColorStop(0,"rgba(200,210,255,.55)");g.addColorStop(.5,"rgba(140,160,255,.18)");g.addColorStop(1,"rgba(140,160,255,0)");sp.fillStyle=g;sp.fillRect(-R,-R,R*2,R*2);}const g2=sp.createRadialGradient(0,0,0,0,0,R*.18);g2.addColorStop(0,"rgba(255,245,225,.95)");g2.addColorStop(1,"rgba(255,230,200,0)");sp.fillStyle=g2;sp.fillRect(-R*.2,-R*.2,R*.4,R*.4);sp.restore();return;}
 const c=COLS[b.k]||COLS.gas;sp.globalAlpha=al;
 if(b.k==="ringed"){sp.strokeStyle="rgba(240,214,170,.55)";sp.lineWidth=Math.max(1.5,R*.07);sp.beginPath();sp.ellipse(x,y,R*1.9,R*.45,-.35,Math.PI,Math.PI*2);sp.stroke();}
 const g=sp.createRadialGradient(x-R*.35,y-R*.35,R*.1,x,y,R);g.addColorStop(0,c[0]);g.addColorStop(.55,c[1]);g.addColorStop(1,c[2]);sp.fillStyle=g;sp.beginPath();sp.arc(x,y,R,0,6.2832);sp.fill();
 if(b.k==="rock"){sp.fillStyle="rgba(0,0,0,.18)";for(let i=0;i<3;i++){sp.beginPath();sp.arc(x+(rnd(b.ph*9+i)-.5)*R*1.1,y+(rnd(b.ph*9+i+4)-.5)*R*1.1,R*(.08+rnd(i+b.ph)*.1),0,6.2832);sp.fill();}}
 if(b.k==="ringed"){sp.beginPath();sp.ellipse(x,y,R*1.9,R*.45,-.35,0,Math.PI);sp.stroke();}
}
function drawPlatform(k,al,now){
 const st=ST[k],R=st.rad,c=pr3(st.x,FY,st.z);if(!c)return;
 const l=pr3(st.x-R,FY,st.z),r=pr3(st.x+R,FY,st.z),f=pr3(st.x,FY,st.z-R),n=pr3(st.x,FY,st.z+R);if(!l||!r||!f||!n)return;
 const rx=Math.abs(r[0]-l[0])/2,ry=Math.max(3,Math.abs(n[1]-f[1])/2),cx0=c[0],cy0=c[1],rd=R*.9/c[2],ay=cy0+rd,ax=cx0,J=st.jag,mm=J.length;
 sp.globalAlpha=al;
 const g=sp.createLinearGradient(0,cy0,0,ay);g.addColorStop(0,"#5b667d");g.addColorStop(.45,"#2c3342");g.addColorStop(1,"#0f1218");
 sp.fillStyle=g;sp.beginPath();sp.moveTo(cx0-rx,cy0);
 for(let i=0;i<mm;i++){const t=(i+1)/(mm+1);sp.lineTo(lerp(cx0-rx,ax,t)+J[i][0]*rx*.09,lerp(cy0,ay,t*t*.55+t*.45)+J[i][1]*rd*.04);}
 sp.lineTo(ax,ay);
 for(let i=mm-1;i>=0;i--){const t=(i+1)/(mm+1);sp.lineTo(lerp(cx0+rx,ax,t)+J[i][2]*rx*.09,lerp(cy0,ay,t*t*.55+t*.45)+J[i][3]*rd*.04);}
 sp.lineTo(cx0+rx,cy0);sp.closePath();sp.fill();
 if(!LITE.on){sp.fillStyle="rgba(0,0,0,.22)";for(const q of st.spk){sp.beginPath();sp.ellipse(ax+q[0]*rx*(1-q[1]),cy0+q[1]*rd,rx*q[2],rx*q[2]*.55,0,0,6.2832);sp.fill();}
  const tg=sp.createRadialGradient(ax,ay,0,ax,ay,ry*2.6+10);tg.addColorStop(0,"rgba(95,227,255,.55)");tg.addColorStop(1,"rgba(95,227,255,0)");sp.fillStyle=tg;sp.fillRect(ax-ry*3-10,ay-ry*3-10,ry*6+20,ry*6+20);
  sp.save();sp.globalCompositeOperation="lighter";sp.translate(cx0,cy0);sp.scale(1,ry/rx);const hg=sp.createRadialGradient(0,0,rx*.3,0,0,rx*1.18);hg.addColorStop(0,"rgba(95,227,255,.2)");hg.addColorStop(1,"rgba(95,227,255,0)");sp.fillStyle=hg;sp.beginPath();sp.arc(0,0,rx*1.18,0,6.2832);sp.fill();sp.restore();}
 const tg2=sp.createLinearGradient(0,cy0-ry,0,cy0+ry);tg2.addColorStop(0,"#4a556e");tg2.addColorStop(1,"#222735");
 sp.fillStyle=tg2;sp.beginPath();sp.ellipse(cx0,cy0,rx,ry,0,0,6.2832);sp.fill();
 sp.strokeStyle="rgba(95,227,255,.75)";sp.lineWidth=2;sp.stroke();
 sp.lineWidth=1.4;sp.strokeStyle="rgba(95,227,255,.38)";sp.setLineDash([14,10]);sp.lineDashOffset=-now/70;sp.beginPath();sp.ellipse(cx0,cy0,rx*.7,ry*.7,0,0,6.2832);sp.stroke();
 sp.setLineDash([]);sp.strokeStyle="rgba(220,245,255,.35)";sp.beginPath();sp.ellipse(cx0,cy0,rx*.4,ry*.4,0,0,6.2832);sp.stroke();
 if(!LITE.on){const pa=pr3(st.x,-H*.6,st.z-90);if(pa){sp.globalCompositeOperation="lighter";const cg=sp.createLinearGradient(0,pa[1],0,cy0);cg.addColorStop(0,"rgba(200,235,255,.22)");cg.addColorStop(1,"rgba(200,235,255,.03)");sp.fillStyle=cg;sp.beginPath();sp.moveTo(pa[0]-rx*.12,pa[1]);sp.lineTo(pa[0]+rx*.12,pa[1]);sp.lineTo(cx0+rx*.85,cy0);sp.lineTo(cx0-rx*.85,cy0);sp.closePath();sp.fill();sp.globalCompositeOperation="source-over";}}
}
function drawSpace(now,s,g0){
 setCam();sp.clearRect(0,0,W,H);const lite=LITE.on;
 if(g0>.02){
  const vis=[];for(const b of BODIES){if(lite&&(b.k==="galaxy"||b.k==="nebula"))continue;const q=pr3(b.x,b.y,b.z);if(!q||q[2]<1.5||q[2]>13)continue;vis.push([b,q]);}
  vis.sort((a,b)=>b[1][2]-a[1][2]);
  for(let i=Math.max(0,vis.length-(lite?2:6));i<vis.length;i++){const b=vis[i][0],q=vis[i][1];drawBody(b,q,g0*sm((13-q[2])/5)*sm((q[2]-1.5)/1.2),now);}
  if(!lite){
   const k0=Math.max(0,Math.floor(s)-1),k1=Math.min(NS-2,Math.floor(s)+1);
   for(let k=k0;k<=k1;k++){
    const a=ST[k],b=ST[k+1],dir=k%2?-1:1;
    sp.fillStyle="#9ff3ff";
    for(let t=.1;t<.92;t+=.055){const e=sm((t-.1)/.8),q=pr3(lerp(a.x,b.x,e)+Math.sin(Math.PI*e)*dir*300,FY,lerp(a.z+(a.co||0),b.z+(b.co||0),e));if(!q||q[2]<1.25||q[2]>7)continue;sp.globalAlpha=g0*.55*sm((7-q[2])/3)*(.6+.4*Math.sin(now/260+t*40));const rr=Math.max(1.1,4/q[2]);sp.fillRect(q[0]-rr,q[1]-rr*.5,rr*2,rr);}
    const q=pr3(lerp(a.x,b.x,.5)+dir*300,FY-H*.2,lerp(a.z+(a.co||0),b.z+(b.co||0),.5));
    if(q&&q[2]>1.35&&q[2]<8){const Rr=330/q[2];sp.globalAlpha=g0*sm((8-q[2])/3)*sm((q[2]-1.35)/.5);
     const gg=sp.createRadialGradient(q[0],q[1],Rr*.1,q[0],q[1],Rr);gg.addColorStop(0,"rgba(95,227,255,0)");gg.addColorStop(1,"rgba(95,227,255,.16)");sp.fillStyle=gg;sp.beginPath();sp.arc(q[0],q[1],Rr,0,6.2832);sp.fill();
     sp.lineWidth=2;[[1,"rgba(95,227,255,.85)",[]],[.78,"rgba(234,241,255,.55)",[8,10]],[.56,"rgba(255,180,90,.5)",[2,8]]].forEach((r,i)=>{sp.strokeStyle=r[1];sp.setLineDash(r[2]);sp.lineDashOffset=(now/50)*(i===1?-1:1);sp.beginPath();sp.arc(q[0],q[1],Rr*r[0],0,6.2832);sp.stroke();});sp.setLineDash([]);}
   }
  }
 }
 const order=[];for(let k=0;k<NS;k++){const d=Math.abs(s-k);if(d>.85)continue;let al=1-sm((d-.3)/.5);if(k===0)al*=g0;if(al>.02)order.push([k,al]);}
 order.sort((u,v)=>ST[u[0]].z-ST[v[0]].z);
 for(const o of order)drawPlatform(o[0],o[1],now);
 sp.globalAlpha=1;sp.globalCompositeOperation="source-over";
}

/* ---------- stars and radar ---------- */
const sx=$("stars").getContext("2d"),STARS=Array.from({length:200},()=>({x:Math.random(),y:Math.random()*.7,z:Math.random(),tw:Math.random()*6}));
let shoot=null;
function drawStars(t){
 sx.clearRect(0,0,W,H);sx.fillStyle="#e1eeff";const off=cam.x*.03+cam.yaw*14,n=LITE.on?80:STARS.length;
 for(let i=0;i<n;i++){const s=STARS[i],x=(((s.x*W-off*(.3+s.z))%W)+W)%W,r=s.z*1.8+.4;sx.globalAlpha=.25+.55*s.z*(.6+.4*Math.sin(t/900+s.tw));sx.fillRect(x,s.y*H,r,r);}
 sx.globalAlpha=1;
 if(LITE.on)return;
 if(!shoot&&Math.random()<.01)shoot={x:Math.random()*W*.7+W*.15,y:Math.random()*H*.25,l:0};
 if(shoot){shoot.l+=40;const g=sx.createLinearGradient(shoot.x+shoot.l,shoot.y+shoot.l*.45,shoot.x+shoot.l-90,shoot.y+(shoot.l-90)*.45);g.addColorStop(0,"rgba(220,245,255,.95)");g.addColorStop(1,"rgba(220,245,255,0)");sx.strokeStyle=g;sx.lineWidth=1.6;sx.beginPath();sx.moveTo(shoot.x+shoot.l,shoot.y+shoot.l*.45);sx.lineTo(shoot.x+shoot.l-90,shoot.y+(shoot.l-90)*.45);sx.stroke();if(shoot.l>420)shoot=null;}
}
const rc=$("radar"),rx=rc.getContext("2d");
let bx0,bx1,bz0,bz1;
(()=>{const xs=ST.map(s=>s.x),zs=ST.map(s=>s.z+(s.co||0));bx0=Math.min(...xs)-250;bx1=Math.max(...xs)+250;bz0=Math.min(...zs)-250;bz1=Math.max(...zs)+250;})();
function rpos(x,z){const R=rc.width,pad=14;return [pad+(x-bx0)/(bx1-bx0)*(R-pad*2),pad+(z-bz1)/(bz0-bz1)*(R-pad*2)];}
function drawRadar(t,active){
 const R=rc.width;rx.clearRect(0,0,R,R);rx.save();rx.beginPath();rx.arc(R/2,R/2,R/2-1,0,7);rx.clip();
 rx.strokeStyle="rgba(95,227,255,.16)";rx.lineWidth=1;[.25,.5,.75].forEach(f=>{rx.beginPath();rx.arc(R/2,R/2,R/2*f,0,7);rx.stroke();});
 const a=t/1400;rx.strokeStyle="rgba(95,227,255,.4)";rx.beginPath();rx.moveTo(R/2,R/2);rx.lineTo(R/2+Math.cos(a)*R/2,R/2+Math.sin(a)*R/2);rx.stroke();
 rx.strokeStyle="rgba(95,227,255,.3)";rx.beginPath();ST.forEach((s,k)=>{const [x,y]=rpos(s.x,s.z);k?rx.lineTo(x,y):rx.moveTo(x,y);});rx.stroke();
 ST.forEach((s,k)=>{const [x,y]=rpos(s.x,s.z);rx.fillStyle=k===active?"#fff":"rgba(150,225,245,.6)";rx.beginPath();rx.arc(x,y,k===active?3.6:2.4,0,7);rx.fill();if(k===active){rx.strokeStyle="rgba(255,255,255,.5)";rx.beginPath();rx.arc(x,y,5+Math.sin(t/300)*1.5,0,7);rx.stroke();}});
 const [cx2,cy2]=rpos(cam.x,cam.z);rx.save();rx.translate(cx2,cy2);rx.rotate(cam.yaw*Math.PI/180);rx.fillStyle="#ffb45a";rx.beginPath();rx.moveTo(0,-5);rx.lineTo(3.4,4);rx.lineTo(-3.4,4);rx.closePath();rx.fill();rx.restore();
 rx.restore();
}
rc.addEventListener("click",e=>{const b=rc.getBoundingClientRect(),mxr=(e.clientX-b.left)*rc.width/b.width,myr=(e.clientY-b.top)*rc.height/b.height;let best=-1,bd=18;ST.forEach((s,k)=>{if(k===0)return;const [x,y]=rpos(s.x,s.z),d=Math.hypot(x-mxr,y-myr);if(d<bd){bd=d;best=k;}});if(best>0)jump(best);});

/* ---------- top bar, menu, help and feedback ---------- */
const menu=$("menu"),pbtn=$("pbtn");
function sy0(){return H*.85}
function jump(k){
 if(rm){const it=items.find(i=>i.st===k&&(i.card||i.mode==="ring"));if(it)it.el.scrollIntoView();return;}
 const u=k<=GALI?k:k+G,max=document.documentElement.scrollHeight-H;
 scrollTo({top:sy0()+(u/TOTALU)*(max-sy0()),behavior:"smooth"});
}
menu.innerHTML=ST.slice(1).map((s,j)=>{const k=j+1;return `<button type="button" data-k="${k}"><b>${s.kind==="proj"?s.n:s.kind==="gal"?"&#9670;":"&#9679;"}</b>${s.kind==="proj"?esc(s.p.title):s.kind==="gal"?"Gallery: lab moments":"In brief"}</button>`;}).join("")+`<hr><button type="button" data-home><b>&#8962;</b>Home (start of this page)</button><button type="button" data-help><b>?</b>Help and feedback</button><button type="button" data-lite id="litebtn"><b>&#9889;</b>${LITE.on?"Lite mode: on":"Lite mode: off"}</button><a href="${esc(SITE.portfolio)}"><b>&larr;</b>Back to portfolio</a>`;
function setMenu(o){menu.hidden=!o;pbtn.setAttribute("aria-expanded",o);}
function goHome(){setMenu(false);scrollTo({top:0,behavior:rm?"auto":"smooth"});}
pbtn.onclick=()=>setMenu(menu.hidden);
$("homebtn").onclick=goHome;
menu.onclick=e=>{const b=e.target.closest("button");if(!b)return;
 if(b.dataset.lite!==undefined){applyLite(!LITE.on,true);return;}
 if(b.dataset.home!==undefined){goHome();return;}
 if(b.dataset.help!==undefined){openHelp("how");return;}
 jump(+b.dataset.k);setMenu(false);};
document.addEventListener("click",e=>{if(!menu.hidden&&!menu.contains(e.target)&&e.target!==pbtn)setMenu(false);});
const help=$("help");let helpOpen=false,helpFrom=null;
function setTab(t){const how=t==="how";$("pane-how").hidden=!how;$("pane-fb").hidden=how;$("tab-how").setAttribute("aria-selected",how);$("tab-fb").setAttribute("aria-selected",!how);}
function openHelp(tab){if(helpOpen||lbSrc||cxOpen)return;helpOpen=true;helpFrom=document.activeElement;setMenu(false);help.className="on";document.body.style.overflow="hidden";setTab(tab||"how");requestAnimationFrame(()=>requestAnimationFrame(()=>{help.classList.add("show");$("hx").focus({preventScroll:true});}));}
function closeHelp(){if(!helpOpen)return;help.classList.remove("show");setTimeout(()=>{help.className="";document.body.style.overflow="";helpOpen=false;try{helpFrom&&helpFrom.focus({preventScroll:true})}catch(e){}},420);}
$("helpbtn").onclick=()=>openHelp("how");$("hx").onclick=closeHelp;$("hbg").onclick=closeHelp;
$("tab-how").onclick=()=>setTab("how");$("tab-fb").onclick=()=>{setTab("fb");$("fbmsg").focus({preventScroll:true});};
$("pane-fb").addEventListener("submit",async e=>{
 e.preventDefault();const msg=$("fbmsg").value.trim();if(!msg)return;
 const name=$("fbname").value.trim()||"Anonymous",st=$("fbstatus"),btn=$("fbsend"),key=SITE.web3formsKey;btn.disabled=true;st.textContent="Sending...";
 if(!key||/PASTE/i.test(key)){location.href=`mailto:${SITE.email}?subject=${encodeURIComponent("Projects page feedback")}&body=${encodeURIComponent(msg+"\n\n- "+name)}`;st.textContent="Your email app should open with the message ready to send.";btn.disabled=false;return;}
 try{const r=await fetch("https://api.web3forms.com/submit",{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify({access_key:key,subject:"Projects page feedback",from_name:name,name,message:msg})});const j=await r.json();
  if(j.success){st.textContent="Thank you! Your feedback has been sent.";$("fbmsg").value="";}else st.textContent="Could not send it. Please try again, or write to "+SITE.email;}
 catch(err){st.textContent="No connection right now. Please try again later.";}
 btn.disabled=false;});

/* ---------- own hit-testing for the 3D scene ---------- */
function inR(r,x,y){return x>=r.left&&x<=r.right&&y>=r.top&&y<=r.bottom;}
function childHit(it,x,y){for(const c of it.hits){if(inR(c.getBoundingClientRect(),x,y))return c;}return null;}
function liveItem(it,minO){return !it.off&&it.el.style.visibility==="visible"&&parseFloat(it.el.style.opacity)>=minO;}
function manualHit(x,y){
 let best=null,bz=-1e9;
 for(const it of items){
  if(!liveItem(it,.3))continue;
  const zz=it.cz!==undefined?it.cz:ST[it.st].z+it.z;
  if(zz<bz)continue;
  if(it.card){if(parseFloat(it.body.style.opacity)<.5)continue;if(inR(it.el.getBoundingClientRect(),x,y)){best=childHit(it,x,y)||it.el;bz=zz;}}
  else if(it.mode!=="lie"){const c=childHit(it,x,y);if(c){best=c;bz=zz;}}
 }
 return best;
}
function act(h,e){
 if(h.tagName==="IMG")openZoom(h);
 else if(h.classList.contains("bar"))pickBar(h);
 else if(h.classList.contains("xp")||h.classList.contains("card"))openCard(items.find(i=>i.el===h||i.el.contains(h)));
 else if(h.tagName==="A"&&e&&e.target.closest("a")!==h)h.click();
}
document.addEventListener("click",e=>{
 if(!e.isTrusted||lbSrc||helpOpen||e.target.closest(".nav,.menu,.radar,#lb,#help"))return;
 if(cxOpen){const t=e.target;if(t.closest("#cxin")){const b=t.closest(".bar"),i=t.closest("img[data-zoom]");if(b)pickBar(b);else if(i)openZoom(i);}return;}
 const nb=e.target.closest(".bar,.xp");
 if(nb){act(nb,e);return;}
 const h=manualHit(e.clientX,e.clientY);
 if(h)act(h,e);
});
let cq=0,lastCur=0;addEventListener("pointermove",e=>{if(cq||lbSrc||cxOpen||helpOpen||e.timeStamp-lastCur<100)return;lastCur=e.timeStamp;cq=requestAnimationFrame(()=>{cq=0;document.querySelector(".stage").style.cursor=manualHit(mx,my)?"pointer":"";});});

/* ---------- enlarge a picture / open a card ---------- */
const lb=$("lb"),lbBox=$("lbbox"),lbImg=$("lbimg");let lbSrc=null;
function setBox(b,r){b.style.left=r.left+"px";b.style.top=r.top+"px";b.style.width=r.width+"px";b.style.height=r.height+"px";}
/* arrows: a project's photos stay inside that project; Lab moments go round forever */
const lbPrev=$("lbprev"),lbNext=$("lbnext");let lbSet=[],lbAt=0,lbLoop=false,lbReq=0;
function setOf(el){
 if(el.closest(".gcard"))return{list:GAL,at:Math.max(0,(parseInt(el.alt.replace(/\D/g,""),10)||1)-1),loop:true};
 const p=P.find(x=>el.alt===x.title+" photo"||el.alt===x.title+" main photo");
 if(!p)return{list:[el.getAttribute("src")],at:0,loop:false};
 const list=[...new Set([mainOf(p),...moreOf(p)])];
 return{list,at:Math.max(0,list.indexOf(el.getAttribute("src"))),loop:false};
}
function arrows(){
 lbPrev.hidden=lbNext.hidden=lbSet.length<2;
 lbPrev.disabled=!lbLoop&&lbAt===0;lbNext.disabled=!lbLoop&&lbAt===lbSet.length-1;
}
function fit(img){
 const ar=(img.naturalWidth||567)/(img.naturalHeight||1009);let h=innerHeight*.84,w=h*ar;if(w>innerWidth*.88){w=innerWidth*.88;h=w/ar;}
 return{left:(innerWidth-w)/2,top:(innerHeight-h)/2,width:w,height:h};
}
function step(d){
 if(!lbSrc||!lb.classList.contains("show")||lbSet.length<2)return;
 let n=lbAt+d;if(lbLoop)n=(n+lbSet.length)%lbSet.length;else if(n<0||n>=lbSet.length)return;
 lbAt=n;arrows();const req=++lbReq,img=new Image();
 const show=()=>{if(req!==lbReq||!lb.classList.contains("show"))return;lbImg.src=img.src;setBox(lbBox,fit(img));};
 img.onload=show;img.onerror=()=>{img.onerror=null;img.src=HERO;};img.src=lbSet[n];
}
lbPrev.onclick=()=>step(-1);lbNext.onclick=()=>step(1);
let tx=null,ty=0;
lb.addEventListener("touchstart",e=>{tx=e.touches.length===1?e.touches[0].clientX:null;ty=e.touches[0].clientY;},{passive:true});
lb.addEventListener("touchend",e=>{if(tx===null)return;const dx=e.changedTouches[0].clientX-tx,dy=e.changedTouches[0].clientY-ty;tx=null;if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy))step(dx<0?1:-1);},{passive:true});
function openZoom(el){
 if(lbSrc)return;lbSrc=el;const s=setOf(el);lbSet=s.list;lbAt=s.at;lbLoop=s.loop;lbReq++;arrows();const r=el.getBoundingClientRect();
 lbImg.src=el.currentSrc||el.src;lbImg.alt=el.alt||"";
 lbBox.style.transition="none";setBox(lbBox,r);lbBox.offsetWidth;lbBox.style.transition="";
 lb.className="on";el.style.visibility="hidden";document.body.style.overflow="hidden";
 requestAnimationFrame(()=>requestAnimationFrame(()=>{lb.classList.add("show");setBox(lbBox,fit(el));$("lbx").focus({preventScroll:true});}));
}
function closeZoom(){
 if(!lbSrc)return;const src=lbSrc;lb.classList.remove("show");setBox(lbBox,src.getBoundingClientRect());
 setTimeout(()=>{lb.className="";src.style.visibility="";if(!cxOpen)document.body.style.overflow="";lbSrc=null;try{src.focus({preventScroll:true})}catch(e){}},680);
}
$("lbx").onclick=closeZoom;$("lbbg").onclick=closeZoom;
const cx=$("cx"),cxBox=$("cxbox");let cxOpen=null;
function openCard(it){
 if(!it||cxOpen||lbSrc||helpOpen)return;cxOpen=it;const r=it.el.getBoundingClientRect();
 $("cxin").innerHTML=it.kind==="end"?endExpanded():expandedHTML(it.s);$("cxin").scrollTop=0;
 cxBox.style.transition="none";setBox(cxBox,r);cxBox.offsetWidth;cxBox.style.transition="";
 cx.className="on";it.hold=true;document.body.style.overflow="hidden";
 const w=Math.min(920,innerWidth*.94),h=Math.min(innerHeight*.88,800);
 requestAnimationFrame(()=>requestAnimationFrame(()=>{cx.classList.add("show");setBox(cxBox,{left:(innerWidth-w)/2,top:(innerHeight-h)/2,width:w,height:h});$("cxx").focus({preventScroll:true});}));
}
function closeCard(){
 if(!cxOpen||lbSrc)return;const it=cxOpen;cx.classList.remove("show");setBox(cxBox,it.el.getBoundingClientRect());
 setTimeout(()=>{cx.className="";it.hold=false;document.body.style.overflow="";cxOpen=null;const b=it.el.querySelector(".xp");try{b&&b.focus({preventScroll:true})}catch(e){}},680);
}
$("cxx").onclick=closeCard;$("cxbg").onclick=closeCard;
document.addEventListener("keydown",e=>{
 if(e.key==="Escape"){if(lbSrc)closeZoom();else if(cxOpen)closeCard();else if(helpOpen)closeHelp();else{setMenu(false);pbtn.focus();}}
 else if(lbSrc&&(e.key==="ArrowLeft"||e.key==="ArrowRight")){e.preventDefault();step(e.key==="ArrowLeft"?-1:1);}
 else if((e.key==="Enter"||e.key===" ")&&document.activeElement&&document.activeElement.matches&&document.activeElement.matches("img[data-zoom]")){e.preventDefault();openZoom(document.activeElement);}
});

/* ---------- animation loop ---------- */
const t0=performance.now();
const lblEl=$("lbl"),teleEl=$("tele"),deepEl=$("deep"),hintEl=$("hint");
let lastNow=0,dtSum=0,dtN=0,slow=0,frame=0,worldStr="",deepStr="",photoDone=false,lblTxt="",teleTxt="",hintOn=false;
const pad4=v=>String(Math.abs(Math.round(v))).padStart(4,"0");
function loop(now){
 frame++;
 if(lastNow){const dt=now-lastNow;if(dt<250){dtSum+=dt;dtN++;}}lastNow=now;
 if(dtN>=90){const fps=1000/(dtSum/dtN);dtSum=0;dtN=0;
  if(!LITE.on&&!LITE.user&&now-t0>3500){if(fps<34){if(++slow>=2){applyLite(true,false);toast("Switched to Lite mode so scrolling stays smooth. You can change it in the Projects menu.");}}else slow=0;}}
 const sy=scrollY,max=Math.max(1,document.documentElement.scrollHeight-H);
 const u=Math.min(1,Math.max(0,(sy-sy0())/(max-sy0())))*TOTALU;
 uCur+=(u-uCur)*.08;
 const s=sFromU(uCur),spin=spinFromU(uCur);
 const f=Math.min(1,sy/(H*.7)),hs=(now-t0)/1000;
 if(f<1){hero.style.opacity=1-f;hero.style.visibility="visible";pw.style.transform=`translateX(-50%) scale(${1+f*.4}) translateY(${f*5}vh)`;drawParticles(hs,now);
  if(!photoDone&&hs>9.8){photoDone=true;photo.style.animation="none";photo.style.clipPath="none";photo.style.filter="none";}}
 else if(hero.style.visibility!=="hidden")hero.style.visibility="hidden";
 camAt(s);
 const g0=sm((sy-H*.45)/(H*.35));
 const tl=LITE.on?0:1,ws=`rotateZ(${cam.roll.toFixed(2)}deg) rotateX(${(-py*1.1*tl).toFixed(2)}deg) rotateY(${(cam.yaw+px*1.5*tl).toFixed(2)}deg) translate3d(${(-cam.x).toFixed(1)}px,${(-cam.y).toFixed(1)}px,${(-cam.z).toFixed(1)}px)`;
 const moved=ws!==worldStr;
 if(moved){worldStr=ws;world.style.transform=ws;}
 if(moved||spaceDirty||frame%3===0){spaceDirty=false;drawSpace(now,s,g0);}
 let best=0,bd=9;
 for(let k=0;k<NS;k++){const d=Math.abs(s-k);if(d<bd){bd=d;best=k;}}
 for(let i=0;i<items.length;i++){
  const it=items[i],d=Math.abs(s-it.st);
  if(d>.62&&!it.hold){if(!it.off){it.off=true;it.el.style.display="none";}continue;}
  if(it.off){it.off=false;it.el.style.display="";if(it.card&&!it.fit){it.fit=true;fitCard(it);}}
  let vis=1-sm((d-.22)/.3);
  if(it.st===0)vis*=g0;
  const reveal=1-sm((d-.05)/.12);
  let o=vis*it.k;
  if(it.mode==="ring"){
   const gf=sm(1-d/.45),R=(m?230:470)*gf,a=(it.j*360/NG+spin)*Math.PI/180,c=Math.cos(a),st=ST[it.st],zc=st.z+R*c,aw=Math.atan2(Math.sin(a),c);
   const bob=LITE.on?0:Math.sin(now/900+it.j)*9,yy=FY-H*(m?.3:.33)+bob;
   it.cz=zc;
   it.el.style.transform=`translate3d(${st.x+R*Math.sin(a)}px,${yy}px,${zc}px) rotateY(${(-aw*180/Math.PI*.3).toFixed(1)}deg) translate(-50%,-50%)`;
   o=vis*gf*sm((cam.z-zc-110)/200)*sm((c-.2)/.25);
  }
  if(it.hold)o=0;
  const os=o<.01?"0":o.toFixed(3);
  if(it._o!==os){it._o=os;it.el.style.opacity=os;const v=o<.01?"hidden":"visible";if(it._v!==v){it._v=v;it.el.style.visibility=v;}const pe=o>.3?"auto":"none";if(it._p!==pe){it._p=pe;it.el.style.pointerEvents=pe;}}
  if(it.card){const rs=reveal.toFixed(3);if(it._r!==rs){it._r=rs;it.body.style.opacity=rs;it.body.style.transform=`translateY(${((1-reveal)*14).toFixed(1)}px)`;}}
  if(it.pulse){if(reveal>.5)it.el.classList.add("on");else if(reveal<.1)it.el.classList.remove("on");}
 }
 for(const mo of motes){let op=0;if(!LITE.on&&f>=1){const dep=cam.z-mo.z;op=sm(dep/300)*(1-sm((dep-1700)/700))*.6;}
  if(op<.02){if(!mo.off){mo.off=true;mo.el.style.display="none";}}else{if(mo.off){mo.off=false;mo.el.style.display="";}mo.el.style.opacity=op.toFixed(2);}}
 if(frame%6===0){
  const near=bd<.3?ST[best]:null;
  const lt=near?(near.kind==="proj"?`Stop ${near.n} / ${String(P.length).padStart(2,"0")} · ${near.p.title}`:near.kind==="gal"?"Gallery · Lab moments":near.kind==="end"?"In brief":""):"";
  if(lt!==lblTxt){lblTxt=lt;lblEl.textContent=lt;}
  const tt=`X ${cam.x<0?"-":"+"}${pad4(cam.x)}  Z ${pad4(-cam.z)}  HDG ${String(Math.round((cam.yaw+360)%360)).padStart(3,"0")}`;
  if(tt!==teleTxt){teleTxt=tt;teleEl.textContent=tt;}
  drawRadar(now,best);
  const ho=f>=1&&uCur<.35;if(ho!==hintOn){hintOn=ho;hintEl.classList.toggle("on",ho);}
 }
 if(frame%(LITE.on?6:3)===0)drawStars(now);
 const dsr=`translate(${(-cam.x*.015-cam.yaw*3).toFixed(1)}px,${(cam.z*.003).toFixed(1)}px)`;if(dsr!==deepStr){deepStr=dsr;deepEl.style.transform=dsr;}
 requestAnimationFrame(loop);
}
let rt;addEventListener("resize",()=>{clearTimeout(rt);rt=setTimeout(()=>{$("pc").width=innerWidth;$("pc").height=innerHeight;layout();targets();},150);});
$("pc").width=innerWidth;$("pc").height=innerHeight;
W=innerWidth;H=innerHeight;m=W<=820;
layout();targets();ready=true;
if(document.fonts&&document.fonts.load){Promise.race([document.fonts.load('700 120px "Space Grotesk"'),new Promise(r=>setTimeout(r,1500))]).then(()=>{if((performance.now()-t0)<2200)targets();});}
if(rm){const g=1;setCam();drawParticles(99,0);drawStars(0);drawRadar(0,0);}else requestAnimationFrame(loop);
