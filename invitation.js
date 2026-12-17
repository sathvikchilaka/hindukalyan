
(function(){
"use strict";
var $ = function(id){ return document.getElementById(id); };

/* ============ DATA ============ */
var EVENTS = [
  { name:"Haldi & Mehndi", dow:"Monday", dateLabel:"November 30, 2026", iso:"20261130", endIso:"20261201",
    note:"Turmeric blessings and henna artistry",
    loc:"TR Farm Resort & Convention, Madikonda",
    venue:"TR Farm Resort & Convention, near Yellamma Temple, Madikonda, Dharmasagar, Telangana 506142, India",
    dir:"https://www.google.com/maps/dir/?api=1&destination=TR+Farm+Resort+%26+Convention%2C+near+Yellamma+Temple%2C+Madikonda%2C+Dharmasagar%2C+Telangana+506142%2C+India",
    desc:"The celebrations open in shades of yellow. Family and friends anoint Shri Hindu and Kalyan with haldi for a golden glow, while intricate mehndi winds its way across joyful hands — with music, laughter and marigolds everywhere." },
  { name:"Pellikoduku", dow:"Wednesday", dateLabel:"December 2, 2026", iso:"20261202", endIso:"20261203",
    note:"The groom is honoured at home",
    desc:"In this cherished Telugu tradition, Kalyan is ceremonially prepared as the groom — blessed by elders, adorned with turmeric and kumkum, and showered with the love of his family as the wedding draws near." },
  { name:"Pellikuthuru", dow:"Thursday", dateLabel:"December 3, 2026", iso:"20261203", endIso:"20261204",
    note:"The bride is honoured at home",
    desc:"Shri Hindu takes her turn in the spotlight as she is lovingly made the bride — surrounded by the women of her family, sacred blessings, flowers and song, as she prepares for her wedding." },
  { name:"The Wedding", dow:"Thursday", dateLabel:"December 31, 2026 · 10:32 AM", iso:"20261231T050200Z", timed:true, wedding:true,
    note:"Sumuhurtham at 10:32 AM IST, Kumbha Lagnam. Lunch follows.",
    loc:"Vasudha Convention, Karimnagar",
    venue:"Vasudha Convention, Jagityal Road, Deshrajpally X Road, Karimnagar, Telangana",
    dir:"https://www.google.com/maps/dir/?api=1&destination=Vasudha+Convention%2C+Jagityal+Road%2C+Deshrajpally+X+Road%2C+Karimnagar%2C+Telangana",
    desc:"Please join us as Shri Hindu Reddy and Kalyan Reddy exchange vows during Kumbha Lagnam. Stay for lunch with both families after the ceremony." },
  { name:"Reception", dow:"Sunday", dateLabel:"December 6, 2026 · 7:00 PM", iso:"20261206T133000Z", endIso:"20261206T163000Z", timed:true,
    note:"An evening of blessings and feast",
    loc:"Lakshmi Narasimha Gardens, Haliya",
    dir:"https://maps.app.goo.gl/jmcQPvgoagBtxGNc9?g_st=ic",
    venue:"Lakshmi Narasimha Gardens, Haliya, Nalgonda, Telangana",
    desc:"Join Shri Hindu and Kalyan for an evening of blessings, photographs and a feast in Haliya." }
];

/* ============ ICS (Add to Calendar) ============ */
function downloadICS(ev){
  function esc(s){ return s.replace(/\\/g,"\\\\").replace(/;/g,"\\;").replace(/,/g,"\\,").replace(/\n/g,"\\n"); }
  var dt = ev.timed
    ? "DTSTART:" + ev.iso + (ev.endIso ? "\r\nDTEND:" + ev.endIso : "")
    : "DTSTART;VALUE=DATE:" + ev.iso + "\r\nDTEND;VALUE=DATE:" + ev.endIso;
  var ics = [
    "BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//ShriHinduKalyan//Wedding//EN",
    "BEGIN:VEVENT",
    "DTSTAMP:"+new Date().toISOString().replace(/[-:]/g,"").split(".")[0]+"Z",
    "UID:" + ev.iso + "-shri-hindu-kalyan@wedding",
    dt,
    "SUMMARY:" + esc(ev.name + " — Shri Hindu & Kalyan's Wedding"),
    "LOCATION:" + esc(ev.venue || ev.loc || ""),
    "DESCRIPTION:" + esc(ev.note + ". Shri Hindu & Kalyan wedding celebrations."),
    "END:VEVENT","END:VCALENDAR"
  ].join("\r\n");
  var blob = new Blob([ics], { type:"text/calendar" });
  var a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = ev.name.replace(/[^a-z0-9]+/gi,"-").toLowerCase() + "-shri-hindu-kalyan.ics";
  document.body.appendChild(a); a.click();
  setTimeout(function(){ URL.revokeObjectURL(a.href); a.remove(); }, 400);
}

const reduced=matchMedia('(prefers-reduced-motion:reduce)');
const labels=['పసుపు, గోరింటాకు','పెళ్లికొడుకు','పెళ్లికూతురు','శుభ వివాహం','విందు'];
EVENTS.forEach((ev,i)=>{
 const item=document.createElement('article');
 item.className="reveal";
 item.innerHTML=`<button aria-controls="event${i}" aria-expanded="${!!ev.wedding}"><span class="whenline">${ev.dow}<br>${ev.dateLabel}</span><span class="eventname">${ev.name}<small lang="te">${labels[i]}</small></span></button>
 <div class="drawer" id="event${i}"><div><p>${ev.desc}</p>${ev.loc?'<strong>'+ev.loc+'</strong>':''}<div class="actions"><button>Add to Calendar</button>${ev.dir?'<a href="'+ev.dir+'" target="_blank" rel="noopener">Get Directions</a>':''}</div></div></div>`;
 const panel=item.querySelector('.drawer'),toggle=item.firstElementChild;
 panel.inert=!ev.wedding;
 toggle.onclick=()=>{panel.inert=!panel.inert;toggle.setAttribute('aria-expanded',String(!panel.inert))};
 item.querySelector('.actions button').onclick=()=>downloadICS(ev);
 $('events').append(item);
});
const observe=new IntersectionObserver(entries=>entries.forEach(({isIntersecting,target})=>{if(isIntersecting){target.classList.add('in');observe.unobserve(target)}}),{threshold:.08});
const song=$('song');song.volume=.55;
function sound(){if(song.paused)song.play().catch(sync);else song.pause()}
function sync(){$('sound').setAttribute('aria-pressed',String(!song.paused));$('sound').setAttribute('aria-label',song.paused?'Play music':'Pause music')}
song.onplaying=song.onpause=sync;$('sound').onclick=sound;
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
 $('enter').disabled=true;$('inside').hidden=false;window.scrollTo({top:0,behavior:'instant'});
 $('cover').classList.add('opening');sound();shower();
 document.querySelectorAll('.reveal').forEach(el=>observe.observe(el));
 setTimeout(()=>{$('cover').hidden=true;$('home').focus({preventScroll:true});$('petals').style.opacity='.32'},reduced.matches?0:1550)
};
$('replay').onclick=()=>{
 song.pause();song.currentTime=0;$('inside').hidden=true;
 document.querySelectorAll('.reveal').forEach(el=>{observe.unobserve(el);el.classList.remove('in')});
 $('cover').classList.remove('opening');$('cover').hidden=false;$('enter').disabled=false;
 $('petals').style.opacity='1';history.replaceState(null,'',location.pathname);$('enter').focus({preventScroll:true});
};

const wedding=EVENTS.find(ev=>ev.wedding);
$('save').onclick=()=>downloadICS(wedding);
$('route').href=wedding.dir;
const viewer=$('viewer');
$('portrait').onclick=()=>viewer.showModal();
viewer.onclick=e=>{if(e.target.tagName!=="IMG")viewer.close()};
})();
