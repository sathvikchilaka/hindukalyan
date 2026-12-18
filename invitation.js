
(function(){
"use strict";
var $ = function(id){ return document.getElementById(id); };

/* ============ DATA ============ */
function downloadICS(ev){
  function esc(s){ return s.replace(/\\/g,"\\\\").replace(/;/g,"\\;").replace(/,/g,"\\,").replace(/\n/g,"\\n"); }
  var dt = ev.timed
    ? "DTSTART:" + ev.iso + (ev.endIso ? "\r\nDTEND:" + ev.endIso : "")
    : "DTSTART;VALUE=DATE:" + ev.iso + "\r\nDTEND;VALUE=DATE:" + ev.endIso;
  var ics = [
    "BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//ShriHinduKalyan//Wedding//EN",
    "BEGIN:VEVENT",
    "DTSTAMP:"+new Date().toISOString().replace(/[-:]/g,"").split(".")[0]+"Z",
    "UID:" + ev.name + ev.iso + "-shri-hindu-kalyan@wedding",
    dt,
    "SUMMARY:" + esc(ev.name + " — Shri Hindu & Kalyan's Wedding"),
    "LOCATION:" + esc(ev.venue || ev.loc || ""),
    "DESCRIPTION:" + esc("#HinduKalyanam • " + ev.dir),
    "URL:"+ev.dir,"END:VEVENT","END:VCALENDAR"
  ].join("\r\n");
  var blob = new Blob([ics], { type:"text/calendar" });
  var a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = ev.name.replace(/[^a-z0-9]+/gi,"-").toLowerCase() + "-shri-hindu-kalyan.ics";
  document.body.appendChild(a); a.click();
  setTimeout(function(){ URL.revokeObjectURL(a.href); a.remove(); }, 400);
}


const reduced=matchMedia('(prefers-reduced-motion:reduce)');
const EVENTS=JSON.parse($('dates').textContent).map(([name,te,date,time,place,address,map,iso,endIso])=>{
 const dir="https://maps.app.goo.gl/"+map;
 const ev={name,dir,iso,endIso,timed:!!time,venue:place+", "+address,wedding:name==="Pelli"};
 const item=document.createElement('article');
 item.className='reveal';
 item.innerHTML=`<div lang="te">${te}</div><h3>${name}</h3>
 <div class="day">${date}</div><strong>${time}</strong>
 <address><b>${place}</b>${address}</address>
 <div class="actions"><a href="${dir}" target="_blank" rel="noopener">Get Directions ↗</a><button>Add to Calendar</button></div>`;
 item.querySelector('button').onclick=()=>downloadICS(ev);
 $('events').append(item);
 return ev;
});
const observe=new IntersectionObserver(entries=>entries.forEach(({isIntersecting,target})=>{if(isIntersecting){target.classList.add('in');observe.unobserve(target)}}),{threshold:.08});

const song=$('song'), sound=$('sound');
song.volume=.55;
let wantsMusic=true;
function syncSound(){
 const audible=!song.paused && !song.muted && !song.error;
 sound.setAttribute('aria-pressed',String(audible));
 sound.setAttribute('aria-label',audible?'Mute music':song.muted?'Unmute music':'Play music');
}
function playSong(){
 song.muted=false;
 song.play().catch(syncSound);
}
for(const event of ['playing','pause','volumechange','error'])song.addEventListener(event,syncSound);
sound.onclick=()=>{
 wantsMusic=song.paused||song.muted;
 if(wantsMusic)playSong();
 else song.muted=true;
 syncSound();
};
let timer;
const nudge=$('next');
function idle(){
 clearTimeout(timer);
 nudge.hidden=true;
 if(!$('cover').hidden||$('viewer').open)return;
 timer=setTimeout(()=>{if(scrollY+innerHeight<document.documentElement.scrollHeight-45){nudge.hidden=false;timer=setTimeout(()=>{if(!nudge.matches(':focus'))nudge.hidden=true},4300)}},5000);
}
for(const event of ['scroll','resize','pointerdown','keydown'])window.addEventListener(event,e=>{if(!nudge.contains(e.target instanceof Node?e.target:null))idle()},{passive:true});
nudge.onclick=()=>{
 const next=[...document.querySelectorAll('.intro,section,article')].map(el=>el.getBoundingClientRect().top).find(y=>y>innerHeight*.24);
 scrollBy({top:Math.min(innerHeight*.8,(next||innerHeight)-36),behavior:reduced.matches?'instant':'smooth'});
 idle();
};
for(let i=0;i<25;i++){
 const p=document.createElement('i'),size=6+Math.random()*10;
 p.style.cssText='width:'+size+'px;height:'+size*.65+'px;left:'+(i%2?Math.random()*31:69+Math.random()*30)+'%;--time:'+(9+Math.random()*10)+'s;animation-delay:-'+Math.random()*19+'s';
 $('petals').append(p);
}
function shower(){
 if(reduced.matches)return;
 for(let i=0;i<42;i++){
 const p=document.createElement('i');p.style.cssText='animation:none;width:14px;height:9px;left:50%;top:54%';
 $('petals').append(p);
 const dx=(Math.random()-.5)*116;
 p.animate([{transform:'scale(.2)'},{transform:'translate('+dx*.7+'vw,-'+(12+Math.random()*45)+'vh) rotate(250deg)',offset:.37},{transform:'translate('+dx+'vw,58vh) rotate(720deg) rotateX(220deg)',opacity:0}],{duration:1450+Math.random()*950,easing:'ease-out',delay:Math.random()*180,fill:'both'}).onfinish=()=>p.remove();
 }
}
$('enter').onclick=()=>{
 if(wantsMusic)playSong();
 $('enter').disabled=true;$('inside').hidden=false;window.scrollTo({top:0,behavior:'instant'});
 $('cover').classList.add('opening');shower();
 document.querySelectorAll('.reveal').forEach(el=>observe.observe(el));
 setTimeout(()=>{$('cover').hidden=true;$('home').focus({preventScroll:true});$('petals').style.opacity='.32';idle()},reduced.matches?0:1550)
};
$('replay').onclick=()=>{
 song.pause();song.currentTime=0;clearTimeout(timer);$('inside').hidden=true;
 document.querySelectorAll('.reveal').forEach(el=>{observe.unobserve(el);el.classList.remove('in')});
 $('cover').classList.remove('opening');$('cover').hidden=false;$('enter').disabled=false;
 $('petals').style.opacity='1';history.replaceState(null,'',location.pathname);$('enter').focus({preventScroll:true});
};

const wedding=EVENTS.find(ev=>ev.wedding);
$('save').onclick=()=>downloadICS(wedding);
$('route').href=wedding.dir;
const viewer=$('viewer');
$('portrait').onclick=()=>{viewer.showModal();idle()};viewer.onclose=idle;
viewer.onclick=e=>{if(e.target.tagName!=="IMG")viewer.close()};
})();
