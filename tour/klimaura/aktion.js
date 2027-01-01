"use strict";(()=>{const{n:V,tracks:p,img:W}=DATA,w=Math.max(0,["de","fr","it","en"].indexOf(new URLSearchParams(location.search).get("l"))),o=e=>e.includes("|")?e.split("|")[w]:e,u=e=>document.getElementById(e),c=(e,t,n="",a="")=>{const r=document.createElement(e);return a&&(r.className=a),r.textContent=n,t.append(r),r},K=(e,t,n)=>{const a=c("button",e,t);return a.type="button",a.onclick=n,a},m=(e,t)=>u(e).textContent=o(t),J=e=>"CHF "+Math.round(e).toLocaleString("de-CH"),b=e=>String(e).padStart(2,"0"),Q=o("Auswahl|S\xE9lection|Selezione|Explore"),_=o("Muster|Exemple|Esempio|Demo"),$=o("Datum|Date|Data|Date"),ee=o("Uhrzeit|Heure|Ora|Time"),te=o("Zum Anfang|Au d\xE9but|All\u2019inizio|Back to top"),ne=o("Vorher|Avant|Prima|Before"),ae=o("Nachher|Apr\xE8s|Dopo|After"),ie=o("Anfrage|Demande|Richiesta|Enquiry"),re=()=>parent.document.getElementById("anfrage").click();document.documentElement.lang=["de-CH","fr","it","en"][w];document.body.style.setProperty("--tone",DATA.tone);m("genre",DATA.topic[w]);m("type",DATA.title);m("sub",DATA.txt);m("stitle",DATA.topic[w]);m("hop",Q+" \u2193");m("top","\u2191 "+te);let s=u("clip");const v=u("progress"),oe=document.querySelector(".sticky"),E=u("film"),j=u("still"),P=u("play"),Ae=matchMedia("(prefers-reduced-motion: reduce)").matches;let h=-1,M=0,x=!1,g=0;let T=!1,z=0;
 
  // Nur das unmittelbar folgende Kapitel vorladen. Bei Medien-Backends
  // ohne Zeitbereiche erst nach stabiler Wiedergabe und HAVE_ENOUGH_DATA.
  let vorrat=null;
  function vorbereiten(){
   if(!x||navigator.connection?.saveData||h>=p.length-1||s.error||
    !Number.isFinite(s.duration)||s.seeking)return;
   if(s.buffered.length){
    if(s.buffered.end(s.buffered.length-1)<s.duration-.08)return;
   }else{
    if(!swBuffer||s.paused)return;
    const thermostat=h===1&&s.readyState>=3&&s.currentTime>=.65;
    if(!thermostat&&(s.readyState!==4||s.currentTime<1.5))return;
   }
   const url=fuehrung.datei(h+1);
   if(vorrat?.url===url)return;
   leeren(vorrat?.film);
   const film=document.createElement('video');
   film.playsInline=true;film.muted=true;film.defaultMuted=true;film.preload='auto';
   vorrat={url,film};film.src=url;film.load();
  }
  function leeren(film){
   if(!film)return;
   film.pause();film.removeAttribute('src');film.load();
  }
  const signale=['playing','progress','timeupdate'];
  for(const typ of signale)s.addEventListener(typ,vorbereiten);
  function wechseln(neu){
   const alt=s;
   for(const typ of signale){
    alt.removeEventListener(typ,vorbereiten);neu.addEventListener(typ,vorbereiten);
   }
   for(const typ of ['oncanplay','onloadedmetadata','onseeked','onloadeddata','ontimeupdate','onended']){
    neu[typ]=alt[typ];alt[typ]=null;
   }
   neu.id=alt.id;neu.className=alt.className;neu.classList.add('ready');
   neu.tabIndex=-1;neu.setAttribute('disablepictureinpicture','');
   neu.poster=alt.poster;angefordert=-1;
   s=neu;fuehrung.spieler(neu);alt.replaceWith(neu);leeren(alt);
  }
  let angefordert=-1,versuche=0,suchlauf=0,wiederanlauf;
  function bildzeit(zeit){
   if(zeit!==angefordert){clearTimeout(suchlauf);suchlauf=0;angefordert=zeit;versuche=0}
   const setzen=()=>{
    suchlauf=0;
    if(x||s.seeking||zeit!==angefordert||s.readyState<1)return;
    const bereit=wiederanlauf?.film===s&&wiederanlauf.track===h&&wiederanlauf.desired===M;
    if(bereit&&s.readyState<2)return;
    if(versuche>=2||Math.abs(s.currentTime-zeit)<=(versuche ? .085 : .014)){
     if(bereit){
      wiederanlauf=null;
      // Nach dem Laden direkt vor play() die Startzeit ausrichten.
      // Zeitabweichungen in WebKit sind keine Netzwerkfehler.
      if(Math.abs(s.currentTime-zeit)>.014)s.currentTime=zeit;
      U();
     }
     return;
    }
    versuche++;s.currentTime=zeit;
   };
   if(!suchlauf){if(swBuffer)suchlauf=setTimeout(setzen,60);else setzen()}
  }
  
 const fuehrung=filmsteuerung({
   projekt:"klimaura",erlaubt:/^(?:#film-[1-3](?:~(?:[1-9]\d{0,2}|1000))?|#grad-(?:1[6-9]|2[0-6])|#filter-(?:\d|[1-9]\d|100)|#(?:system|service)-[1-3])$/,t:o,el:u,btn:K,tracks:p,
   v:s,bar:v,lead:oe,frame:E,still:j,play:P,stop:k,start:U,jump:D,setTrack:A,
   lesen:()=>({track:h,live:x,current:g,desired:M}),anker:()=>z=scrollY,
   original:()=>re(),speicher:()=>swBuffer,quelle:swSource
 });
 function filmsteuerung({projekt,erlaubt,t,el,btn,tracks,v,bar,lead,frame,still,stop,start,jump,setTrack,lesen,anker,original,speicher,quelle}){
 if('scrollRestoration' in history)history.scrollRestoration='manual';
 const urspruenge=[location.origin,'https://swisseroo.ch','https://www.swisseroo.ch'];
 const ref=document.referrer?new URL(document.referrer).origin:'';
 let ziel=urspruenge.includes(ref)?ref:location.origin;
 let eigeneWahl=false,ort='',folge=0,bereit=false,abgleich=0,sperre=false,letzteZeit=0;
 const gueltig=h=>typeof h==='string'&&(h===''||erlaubt.test(h));
 const ruhe=()=>sperre||performance.now()<abgleich;
 const melden=(h,wahl=false)=>{
  if(!bereit||sperre||h===ort||!gueltig(h))return;
  ort=h;eigeneWahl=true;
  if(parent!==window)parent.postMessage({projekt,ort,folge,wahl},ziel);
 };
 const filmort=()=>'#film-'+(lesen().track+1)+(+bar.value?'~'+bar.value:'');
 const fortschritt=()=>{
  if(!bereit||sperre||scrollY>frame.offsetHeight-innerHeight+2)return;
  const {live,current}=lesen();
  if(live&&current<.997&&performance.now()-letzteZeit<220)return;
  letzteZeit=performance.now();melden(filmort());
 };
 function filmziel(k,p=0,wahl=true){
  sperre=true;
  jump((k+Math.min(.999,p))/tracks.length);setTrack(k,p);
  abgleich=performance.now()+175;sperre=false;
  melden(filmort(),wahl);
 }
 function vorOrt(bereich,h,wahl=true){
  sperre=true;stop();
  bereich.scrollIntoView({behavior:'instant',block:'start'});
  anker();abgleich=performance.now()+175;sperre=false;melden(h,wahl);
 }
 const netz=navigator.connection;
 const daten=performance.getEntriesByType('resource').filter(e=>e.transferSize>12000&&e.duration>10);
 const klein=matchMedia('(max-width:930px)').matches||netz?.saveData||netz?.downlink<4||
  ['slow-2g','2g','3g'].includes(netz?.effectiveType)||(daten.length>0&&daten.every(e=>e.transferSize/e.duration<340));
 const datei=i=>klein?'klein/kurz'+i+'.mp4':'./'+tracks[i].video;
 still.addEventListener('load',()=>el('view').removeAttribute('data-start'),{once:true});
 const bilder=tracks.map(e=>e.cover);
 tracks.forEach((e,i)=>e.cover='klein/start'+i+'.webp');
 const hinweis=document.createElement('div');
 hinweis.className='ladestand';hinweis.setAttribute('role','status');lead.append(hinweis);
 const erneut=btn(lead,t('Erneut laden|Réessayer|Riprova|Retry'),()=>{
  erneut.hidden=true;
  const {track,desired}=lesen();
  quelle(v,datei(track));
  if(!desired||desired>=1){start();return}
  wiederanlauf={film:v,track,desired};
  H();
 });
 erneut.className='nochmal';erneut.hidden=true;
 let laden,stillstand;
 function pruefeLaden(){
  clearTimeout(stillstand);
  const film=v,anfang=v.currentTime;
  stillstand=setTimeout(()=>{
   if(v===film&&v.currentTime===anfang&&!v.error&&
    (v.seeking||v.readyState<(lesen().live?3:2))&&(lesen().live||lesen().desired))fehler();
  },10000);
 }
 function fehler(){
  clearTimeout(laden);clearTimeout(stillstand);stop();hinweis.textContent='';erneut.hidden=false;
 }
 function warte(e){
  if(!erneut.hidden&&(e?.type==='pause'||e?.type==='stalled'))return;
  clearTimeout(laden);
  if(v.error)return;
  erneut.hidden=true;
  const {live,desired}=lesen();pruefeLaden();
  if(!v.seeking&&(v.readyState>=(live?3:2)||(!live&&!desired))){hinweis.textContent='';return}
  laden=setTimeout(()=>{
   if(!v.error&&(v.seeking||v.readyState<(lesen().live?3:2)))
    hinweis.textContent=t('Film lädt …|Chargement …|Caricamento …|Loading …');
  },200);
 }
 let binder;const erstesBild=v;
 function spieler(film){
  binder?.abort();binder=new AbortController();v=film;
  for(const typ of ['loadstart','seeking','seeked','playing','canplay','waiting','pause','loadeddata','stalled'])v.addEventListener(typ,warte,{signal:binder.signal});
 if(v===erstesBild)still.addEventListener('error',()=>{
  if(still.getAttribute('src')?.includes('klein/'))still.src=bilder[lesen().track];
 });
 v.addEventListener('error',()=>{
  if(!v.error)return;
  const {track,live}=lesen(),url=v.getAttribute('src'),gross='./'+tracks[track].video;
  if(url?.startsWith('klein/')){
   v.src=gross;
   if(live)v.play().catch(stop);
  }else if(url===gross&&speicher()){
   quelle(v,gross,true);
   if(live)start();
  }else fehler();
 },{signal:binder.signal});
 }
 spieler(v);
 function verbinden(szenen){
  const kn=btn(el('chapters'),'',()=>zeige(!lead.classList.contains('ganz')));
  kn.id='einpassen';
  function zeige(ganz){
   lead.classList.toggle('ganz',ganz);
   const wort=ganz?t('Bildschirm füllen|Remplir l’écran|Riempi lo schermo|Fill screen'):t('Ganzes Bild anzeigen|Voir toute l’image|Mostra tutto il fotogramma|Show whole frame');
   kn.title=wort;kn.setAttribute('aria-label',wort);kn.setAttribute('aria-pressed',String(ganz));
   const d=ganz?'M3 9h6V3m6 0v6h6M3 15h6v6m6 0v-6h6':'M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6';
   kn.innerHTML='<svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="'+d+'"/></svg>';
  }
  zeige(false);addEventListener('keydown',e=>{if(e.key==='Escape')zeige(false)});
  const setzen=h=>{
   if(!gueltig(h))return;
   bereit=false;ort=h;
   if(!h||h.startsWith('#film-')){
    const [nr,wert]=h.slice(6).split('~');filmziel((+nr||1)-1,(+wert||0)/1000,false);
   }else{
    const station=szenen.find(s=>h.startsWith('#'+s.art+'-'));
    station.setzen(...h.split('-').slice(1).map(Number));vorOrt(station.bereich,h,false);
   }
   bereit=true;
  };
  const adresse=s=>'#'+s.art+'-'+s.wert();
  steuerung.auswahl=()=>{
   const sz=szenen[0];vorOrt(el('studio'),adresse(sz));
   sz.bereich.querySelector('input,button:not([hidden])')?.focus({preventScroll:true});
  };
  let pending=0;
  addEventListener('scroll',()=>{
   if(pending)return;
   pending=requestAnimationFrame(()=>{
    pending=0;
    if(!bereit||ruhe()||!frame.offsetHeight||!innerHeight||scrollY<=frame.offsetHeight-innerHeight+2)return;
    const sz=szenen.filter(s=>s.bereich.getBoundingClientRect().top<innerHeight*.58).pop();
    if(sz)melden(adresse(sz));
   });
  },{passive:true});
  el('studio').addEventListener('focusin',e=>{
   if(!bereit||ruhe())return;
   const sz=szenen.find(s=>s.bereich.contains(e.target));
   if(sz&&sz.art!=='system')melden(adresse(sz));
  });
  addEventListener('message',e=>{
   if(!urspruenge.includes(e.origin)||e.source!==parent||e.data?.projekt!==projekt)return;
   ziel=e.origin;
   const d=e.data;
   if(Number.isSafeInteger(d.pruefung)){if(!frame.offsetHeight||!innerHeight||!innerWidth)return;parent.postMessage({projekt,antwort:d.pruefung},ziel);return}
   if(gueltig(d.setzen)){
    if(d.folge===folge&&(eigeneWahl||lesen().live||d.setzen===ort))return;
    eigeneWahl=false;folge=d.folge;setzen(d.setzen);
   }
  });
  let dreh;
  addEventListener('resize',()=>{
   if(!bereit)return;
   abgleich=performance.now()+370;clearTimeout(dreh);
   dreh=setTimeout(()=>{if(lesen().live)anker();else setzen(ort)},175);
  });
  const einstieg=location.hash.replace(/^#ziel-/,'#');
  setzen(gueltig(einstieg)?einstieg:'');
  if(parent!==window)parent.postMessage({projekt,bereit:ort,folge},ziel);
  el('ask').onclick=()=>{
   if(ziel===location.origin&&parent!==window)original();
   else if(parent!==window)parent.postMessage({swi:'kontakt',id:projekt},ziel);
  };
 }
 const steuerung={spieler,datei,ruhe,fehler,filmziel,fortschritt,vorOrt,melden,verbinden};
 return steuerung;
}
 
const se=p.map((e,t)=>K(u("chapters"),o(e.label),()=>{fuehrung.filmziel(t)}));function klimaAnteil(){
  return g>=.995&&g<1?(Math.min(999,Math.round(g*1000))/10).toFixed(1).replace('.',w===1||w===2?',':'.'):Math.round(g*100);
 }
 function S(e){g=Math.min(1,Math.max(0,e)),v.value=1e3*g,u("counter").textContent=b(h+1)+" / "+b(p.length)+" \xB7 "+klimaAnteil()+" %";let t=p[h],n=t.stops.length?t.stops:[0,t.count-1],a=n.filter(i=>i<=Math.min(t.count-1,Math.floor(g*t.count+1e-6))).length,r=o(t.label)+" \xB7 "+b(a)+" / "+b(n.length);V===35&&(r+=" \xB7 "+b(Math.floor(g*(t.count-1)/25))+" s"),V===37&&h===0&&(r=o("Woche|Semaine|Settimana|Week")+" "+a),u("step").textContent=r,v.setAttribute("aria-valuetext",r+" \xB7 "+klimaAnteil()+" %"),oe.classList.toggle("compact",x||g>.035||h>0);v.style.setProperty("--filmstand",v.valueAsNumber/10+"%");fuehrung.fortschritt()}function H(){if(x||s.readyState<1||!Number.isFinite(s.duration)||s.seeking)return;const e=Math.max(0,Math.min(s.duration-.025,M*s.duration));bildzeit(e)}function A(e,t=0){if(h!==e){h=e;const n=p[e];j.src="./"+n.cover,j.alt=o(n.label),s.poster="./"+n.cover,se.forEach((a,r)=>a.setAttribute("aria-pressed",r===e)),s.classList.remove("ready"),swSource(s,fuehrung.datei(e)),s.setAttribute("aria-label",o(n.label)),u("nr").textContent=b(e+1)+" / "+b(p.length)}M=t,S(t),H()}let swLocal='',swRequest=null;
const swBuffer=(navigator.vendor.startsWith('Apple')||(/AppleWebKit/.test(navigator.userAgent)&&!/Chrome|Chromium|Edg\//.test(navigator.userAgent)))&&location.protocol!=='file:';
function swSource(m,url,puffern=false){
 const playButton=document.getElementById('play');
 if(swRequest)swRequest.abort();
 if(swLocal){URL.revokeObjectURL(swLocal);swLocal=''}
 
   const bereit=vorrat;
   vorrat=null;playButton.removeAttribute('aria-busy');
   if(bereit){
    if(!puffern&&bereit.url===url&&bereit.film.readyState>=3&&!bereit.film.error){
     wechseln(bereit.film);return;
    }
    leeren(bereit.film);
   }
   if(!puffern||!swBuffer){m.swReady=null;m.src=url;m.load();return}
 const localAbort=new AbortController();swRequest=localAbort;
 m.removeAttribute('src');m.load();
 playButton.setAttribute('aria-busy','true');
 m.swReady=fetch(url,{signal:localAbort.signal}).then(res=>{
  if(!res.ok)throw Error('HTTP '+res.status);
  return res.blob()
 }).then(file=>{
  if(localAbort.signal.aborted)return;
  swLocal=URL.createObjectURL(file.type==='video/mp4'?file:new Blob([file],{type:'video/mp4'}));
  m.src=swLocal;m.load()
 }).catch(()=>{if(!localAbort.signal.aborted)fuehrung.fehler()})
 .finally(()=>{if(swRequest===localAbort)playButton.removeAttribute('aria-busy')})
}
let swEpoch=0,swQuiet=0,swResume=false;{
 const movie=s;
 movie.muted=true;movie.defaultMuted=true;movie.playsInline=true;
 const coast=()=>{swQuiet=performance.now()+410};
 addEventListener('resize',coast,{passive:true});
 const wake=()=>{swQuiet=0};
 for(const name of ['wheel','touchmove','keydown','pointerdown'])addEventListener(name,wake,{passive:true});
 document.addEventListener('visibilitychange',()=>{
  const movie=document.getElementById('clip');
  if(document.hidden){swResume=x&&!movie.ended;if(swResume)movie.pause()}
  else if(swResume&&x&&!movie.ended){swResume=false;const t=swEpoch;movie.play().catch(()=>{if(t===swEpoch)k()})}
 });
 document.addEventListener('pause',event=>{
  const movie=event.target;
  if(movie!==document.getElementById('clip')||document.hidden||movie.ended||!movie.paused||!swActive())return;
  const epoch=swEpoch;
  setTimeout(()=>{if(movie!==document.getElementById('clip')||epoch!==swEpoch||document.hidden||movie.ended||!movie.paused||!swActive())return;movie.play().catch(()=>{if(epoch===swEpoch)k()})},230);
 },true);
 function swActive(){return x}
}
function k(){wiederanlauf=null;swEpoch++;swResume=false;const lief=x;x=!1;s.pause();
  if(lief&&!s.ended&&!s.seeking&&s.readyState>=1&&Number.isFinite(s.duration)&&s.duration>0)
   M=g=Math.max(0,Math.min(1,s.currentTime/s.duration));
  clearTimeout(suchlauf);suchlauf=0;angefordert=-1;
  P.textContent="\u25B6\uFE0E "+o("Start|Lecture|Avvia|Play"),S(g)}async function U(){
  // WebKit meldet bei pausierter Suche teils schon das Ende.
  if(g<1&&(g>=.997||(s.ended&&g>=.99))){
   if(h===p.length-1){fuehrung.filmziel(h,1,false);return}
   fuehrung.filmziel(h+1,0,false);
  }else if(g>=1){
   M=0;S(0);
   if(swBuffer)swSource(s,fuehrung.datei(h));else s.currentTime=0;
  }
  P.textContent="\u2161 "+o("Pause|Pause|Pausa|Pause"),x=!0,S(g);const ticket=++swEpoch;
if(s.swReady)await s.swReady;
if(ticket!==swEpoch||!x)return;

swQuiet=performance.now()+180;
try{await s.play()}catch(err){if(x&&ticket===swEpoch){if(err.name==="AbortError"&&document.visibilityState==="visible"){try{await s.play();return}catch{}}
if(ticket===swEpoch)k()}}}function D(e){k(),scrollTo({top:Math.ceil(Math.min(1,e)*(E.offsetHeight-innerHeight)),behavior:"instant"}),z=scrollY}P.onclick=()=>x?k():U();s.oncanplay=H;s.onloadedmetadata=()=>{angefordert=-1;H()};s.onseeked=()=>{s.classList.add("ready"),H()};s.onloadeddata=()=>{s.classList.add("ready"),H()};s.ontimeupdate=()=>{x&&s.duration&&(M=s.currentTime/s.duration,S(M))};s.onended=()=>{if(!x)return;if(h<p.length-1){let e=h+1;D(e/p.length),A(e),U()}else M=1,k(),S(1)};v.setAttribute("aria-label",o("Filmposition|Position du film|Posizione del film|Film position"));v.oninput=()=>{let e=v.value/1e3,t=h;fuehrung.filmziel(t,e,false)};u("hop").onclick=()=>{fuehrung.auswahl();klimaFokus(document.activeElement)};u("top").onclick=()=>{fuehrung.filmziel(0);P.focus({preventScroll:true})};const le=e=>{let t=Math.min(p.length-1,Math.max(0,h+e));fuehrung.filmziel(t)};addEventListener("keydown",e=>{e.target.matches("input,select,button,textarea")||scrollY>E.offsetHeight-innerHeight+10||u("light").open||[" ","ArrowRight","ArrowLeft"].includes(e.key)&&(e.preventDefault(),e.key===" "?P.click():p.length>1?le(e.key==="ArrowRight"?1:-1):(v.value=+v.value+(e.key==="ArrowRight"?50:-50),v.dispatchEvent(new Event("input"))))});function G(){T=!1;if(scrollY>E.offsetHeight-innerHeight+2){z=scrollY;if(x)k();return}if(fuehrung.ruhe()||(x&&(performance.now()<swQuiet||Math.abs(scrollY-z)<4))||Math.abs(scrollY-z)<1)return;let e=Math.min(1,scrollY/Math.max(1,E.offsetHeight-innerHeight));z=scrollY,x&&k();let t=Math.min(p.length-1,Math.max(0,Math.floor(e*p.length)));A(t,Math.min(1,Math.max(0,e*p.length-t)))}addEventListener("scroll",()=>{T||(requestAnimationFrame(G),T=!0)},{passive:!0});E.style.height=100+Math.min(620,Math.max(160,p.length*144))+"svh";A(0);k();G();function I(e,t=""){const n=c("article",u("scenes"),"","block"),a=c("div",n),r=c("div",n,"","panel");c("h3",a,o(e)),t&&c("p",a,o(t));const i=c("div",a,"","choices"),l=c("div",r,"","picture");return{left:a,right:r,choices:i,pic:l,title:o(e)}}function L(e,t,n){const a=c("img",e);return a.alt=n,a.src=typeof t=="string"?t:W[t],a.loading="lazy",a}function X(e,t,n,a,r,i,l=1){const d=c("input",e);return Object.assign(d,{type:"range",min:t,max:n,step:l,value:a}),d.setAttribute("aria-label",r),d.oninput=()=>i(+d.value),d.oninput(),d}function ce(e,t,n,a=0){const r=t.map((l,d)=>K(e,l,()=>i(d)));function i(l){r.forEach((d,y)=>d.setAttribute("aria-pressed",l===y)),n(l,t[l])}return i(a),r}function ue(e,t,n,a=ne,r=ae){let i=I(e,o("Verschieben Sie die Trennlinie.|D\xE9placez le s\xE9parateur.|Sposti il divisore.|Drag the divider."));L(i.pic,n,r);let l=L(i.pic,t,a),d=c("div",i.pic,"","line");const y=c("div",i.right,"","values");c("span",y,a),c("span",y,r);const C=X(i.right,0,100,47,i.title,f=>{l.style.clipPath="inset(0 "+(100-f)+"% 0 0)",d.style.left=f+"%"});function B(f){let q=i.pic.getBoundingClientRect();C.value=(f.clientX-q.x)*100/q.width,C.oninput()}return i.pic.style.touchAction="pan-y",i.pic.style.cursor="ew-resize",i.pic.onpointerdown=f=>{i.pic.setPointerCapture(f.pointerId),B(f)},i.pic.onpointermove=f=>{i.pic.hasPointerCapture(f.pointerId)&&B(f)},i}function de(e,t,n,a=""){let r=I(e,a),i=o(t).split(","),l=L(r.pic,n[0],i[0]);return ce(r.choices,i,(d,y)=>{l.src=W[n[d]],l.alt=y}),r}const pe=o("Keine Buchung oder Zahlung. Ihre Eingaben bleiben auf dieser Seite. \xDCber \xABAnfrage\xBB \xF6ffnen Sie den Kontakt.|Aucune r\xE9servation ni paiement. Les donn\xE9es restent sur cette page. Le bouton \xAB Demande \xBB ouvre le contact.|Nessuna prenotazione o pagamento. I dati restano su questa pagina. \xABRichiesta\xBB apre il contatto.|No booking or payment takes place. Your entries remain on this page. Enquiry opens the contact option.");m("sample",_+" \xB7 Swisseroo");m("hint",pe);m("calc","Musterrechnung|Exemple de calcul|Esempio di calcolo|Sample estimate");m("ask",ie+" \u2197\uFE0E");const he=u("controls"),me=u("fields"),fe=u("summary");let O=()=>{};he.onsubmit=e=>{e.preventDefault(),re()};function R(e,t,n="select"){const a=c("label",me,o(e)),r=c(n==="select"?"select":"input",a);return n==="select"?(Array.isArray(t)?t:o(t).split(",")).forEach((i,l)=>r.add(new Option(i,""+l))):(r.type=n,Object.assign(r,t)),r.oninput=r.onchange=()=>O(),r}function Z(e,t,n,a){return R(e,{min:t,max:n,value:a},"number")}const F=e=>Math.min(+e.max,Math.max(+e.min,+e.value||0)),Y=e=>e.selectedIndex;function ge(e=!1){const t=new Date,n=[];for(let i=0;i<7;i++){const l=new Date(t);l.setDate(t.getDate()+i),n.push(l)}const a=R($,n.map(i=>i.toLocaleDateString(["de-CH","fr-CH","it-CH","en-GB"][w],{weekday:"short",day:"numeric",month:"short"}))),r=R(ee,e?["08:10","09:20","11:40","15:15","16:30"]:["08:00","10:00","13:30","16:00"]);return()=>({weekday:n[Y(a)].getDay(),late:Y(r)>2,value:a.selectedOptions[0].text+" \xB7 "+r.selectedOptions[0].text})}const ke=o("Musterpreis|Prix indicatif|Prezzo di esempio|Sample price"),Me=o("Fahrzeug|V\xE9hicule|Veicolo|Vehicle"),Se=o("Limousine,Kombi,Gel\xE4ndewagen|Berline,Break,4\xD74|Berlina,Familiare,Fuoristrada|Saloon,Estate,SUV"),Ce=o("Paket|Formule|Pacchetto|Package");
 // Ein Fokuswechsel darf den neuen Knopf nicht unterhalb des sichtbaren Bereichs lassen.
function klimaFokus(ziel){
 if(!ziel||ziel===document.body)return;
 ziel.focus({preventScroll:true});
 const b=ziel.getBoundingClientRect();
 if(b.top<6||b.bottom>innerHeight-6)ziel.scrollIntoView({block:'center',behavior:'instant'});
}
function klimaura({t,el,block,knopf,regler,vergleich,wahl,feld,liste,lang,datum,zeit,aktualisiere,fuehrung}){
 const sprache=['de-CH','fr-CH','it-CH','en-GB'][lang];
 const zahl=n=>n.toLocaleString(sprache);
 const kennung='swisseroo:klimaura:beispiel';
 let alt={},bereit=false;
 try{alt=JSON.parse(sessionStorage.getItem(kennung))||{}}catch{}
 const notiz=(e,inhalt,klasse='erlaeuterung')=>{
  const absatz=document.createElement('p');absatz.className=klasse;
  absatz.textContent=t(inhalt);e.append(absatz);return absatz;
 };
 // Erst eine vollständige und zur Auswahl passende Bildgruppe freigeben.
 // Auch beim Filter müssen beide Seiten geladen sein.
 function bildgruppe(pic,elemente){
  const box=document.createElement('div'),info=document.createElement('span');
  box.className='klima-hinweis';box.hidden=true;box.setAttribute('role','status');
  box.append(info);pic.append(box);
  const nochmal=knopf(box,t('Erneut laden|Réessayer|Riprova|Try again'),()=>anfangen(true));
  nochmal.hidden=true;
  for(const typ of ['pointerdown','pointermove'])box.addEventListener(typ,e=>e.stopPropagation());
  let dateien,aktiv=false,id=0,hinweis;
  const stop=()=>{clearTimeout(hinweis);id++;for(const e of elemente){clearTimeout(e.frist);e.onload=e.onerror=null}};
  const verbergen=()=>{
   if(document.activeElement===nochmal){pic.tabIndex=-1;pic.focus({preventScroll:true})}
   box.hidden=true;nochmal.hidden=true;info.textContent='';
  };
  function fehler(){
   stop();pic.setAttribute('aria-busy','false');
   info.textContent=elemente.length>1?t('Filtervergleich nicht geladen.|Comparaison des filtres indisponible.|Confronto dei filtri non disponibile.|Filter comparison unavailable.'):
    t('Bild nicht geladen.|Image indisponible.|Immagine non disponibile.|Image unavailable.');
   box.hidden=false;nochmal.hidden=false;
  }
  function anfangen(neu){
   stop();verbergen();
   const lauf=id;let offen=elemente.length;
   pic.classList.add('klima-laedt');pic.setAttribute('aria-busy','true');
   if(!aktiv)return;
   hinweis=setTimeout(()=>{
    box.hidden=false;
    info.textContent=t('Bild lädt …|Chargement de l’image…|Caricamento immagine…|Loading image…');
   },350);
   elemente.forEach((e,i)=>{
    const liste=dateien[i];
    function abruf(n){
     const pfad=liste[n]+(neu?'?erneut='+Date.now():'');
     const weiter=()=>{
      if(lauf!==id||e.getAttribute('src')!==pfad)return;
      clearTimeout(e.frist);
      if(n+1<liste.length)abruf(n+1);else fehler();
     };
     e.onload=()=>{
      if(lauf!==id||e.getAttribute('src')!==pfad)return;
      if(!e.naturalWidth){weiter();return}
      clearTimeout(e.frist);e.onload=e.onerror=null;
      if(!--offen){
       stop();pic.classList.remove('klima-laedt');pic.setAttribute('aria-busy','false');verbergen();
      }
     };
     e.onerror=weiter;
     e.frist=setTimeout(weiter,12000/liste.length);
     e.loading='eager';e.src=pfad;
    }
    abruf(0);
   });
  }
  const beobachter=new IntersectionObserver(eintraege=>{
   if(!eintraege.some(e=>e.isIntersecting))return;
   beobachter.disconnect();aktiv=true;anfangen(false);
  },{rootMargin:'350px'});
  beobachter.observe(pic);
  return liste=>{
   if(dateien&&liste.every((a,i)=>a[0]===dateien[i][0])&&nochmal.hidden)return;
   dateien=liste;
   if(!aktiv)elemente.forEach(e=>e.removeAttribute('src'));
   anfangen(false);
  };
 }
 const quellen=i=>['klein/b'+i+'.webp',DATA.img[i]];
 const raum=block(t('Thermostat|Thermostat|Termostato|Thermostat'));
 const foto=document.createElement('img');foto.loading='lazy';raum.pic.append(foto);
 const wert=document.createElement('output');wert.className='werte';raum.right.append(wert);
 notiz(raum.left,'Wählen Sie 16 bis 26 °C. Das Licht im Wohnzimmer veranschaulicht die Einstellung. Es zeigt keine Messung.|Choisissez entre 16 et 26 °C. La lumière du salon illustre le réglage. Elle ne représente pas une mesure.|Scelga una temperatura da 16 a 26 °C. La luce del soggiorno illustra il valore impostato. Non è una misurazione.|Choose 16 to 26 °C. The light in the living room illustrates the setting. It does not show a measurement.');
 const raumbild=bildgruppe(raum.pic,[foto]);
 let temperatur=21;
 const grad=regler(raum.right,16,26,21,raum.title,n=>{
  temperatur=n;wert.textContent=n+' °C';
  foto.alt=t('Wohnzimmer mit Sofa|Salon avec canapé|Soggiorno con divano|Living room with sofa')+' · '+wert.textContent;
  raumbild([['klein/grad'+n+'.webp']]);merken();
  raum.right.querySelector('input').setAttribute('aria-valuetext',wert.textContent);
  fuehrung.melden('#grad-'+n);
 });
 const aendern=(e,n)=>{e.value=n;e.oninput()};
 const minus=knopf(raum.right,'−',()=>aendern(grad,temperatur-1));
 const plus=knopf(raum.right,'+',()=>aendern(grad,temperatur+1));
 minus.setAttribute('aria-label',t('Ein Grad kälter|Un degré de moins|Un grado in meno|One degree cooler'));
 plus.setAttribute('aria-label',t('Ein Grad wärmer|Un degré de plus|Un grado in più|One degree warmer'));
 const leiste=document.createElement('div');leiste.className='temperatur';raum.right.append(leiste);
 leiste.append(minus,grad,plus);
 const schmutz=t('Verschmutzt|Encrassé|Sporco|Dirty'),sauber=t('Sauber|Propre|Pulito|Clean');
 const filter=vergleich('Luftfilter|Filtre à air|Filtro dell’aria|Air filter',0,1,schmutz,sauber);
 const trenner=filter.right.querySelector('input'),ziehen=trenner.oninput;
 const fotos=filter.pic.querySelectorAll('img');
 fotos[0].alt=t('Weisser Luftfilter mit freien Falten|Filtre à air blanc aux plis dégagés|Filtro bianco con pieghe libere|White air filter with clear pleats');
 fotos[1].alt=t('Dunkler Staub zwischen den Falten|Poussière sombre entre les plis|Polvere scura tra le pieghe|Dark dust between the pleats');
 bildgruppe(filter.pic,[...fotos])([quellen(1),quellen(0)]);
 const hilfe=notiz(filter.right,'Die Prozentwerte zeigen, wie viel von jedem Bild sichtbar ist.|Les pourcentages indiquent la part visible de chaque image.|Le percentuali indicano la parte visibile di ogni immagine.|The percentages show how much of each image is visible.','anteile');
 hilfe.id='filter-anteile';trenner.setAttribute('aria-describedby',hilfe.id);
 const anteile=filter.right.querySelectorAll('.values span');
 trenner.oninput=()=>{
  ziehen();trenner.setAttribute('aria-valuetext',schmutz+' '+trenner.value+' %, '+sauber+' '+(100-trenner.value)+' %');
  anteile[0].textContent=schmutz+' '+trenner.value+' %';
  anteile[1].textContent=sauber+' '+(100-trenner.value)+' %';
  filter.pic.style.setProperty('--trennung',trenner.value+'cqw');
  merken();fuehrung.melden('#filter-'+trenner.value);
 };
 trenner.oninput();
 const geraete=block('Systeme|Systèmes|Impianti|Systems');
 const namen=t('Heizung,Wärmepumpe,Klimagerät|Chauffage,Pompe à chaleur,Climatiseur|Riscaldamento,Pompa di calore,Climatizzatore|Heating,Heat pump,Air conditioner').split(',');
 const texte=[
  'Das hohe Gehäuse steht auf dem Boden. Die Front ist oben hell und unten dunkel.|Le boîtier vertical repose au sol. La façade est claire en haut et sombre en bas.|La struttura verticale poggia a terra. La parte anteriore è chiara in alto e scura in basso.|The tall unit stands on the floor. The front has a light upper panel and a dark lower one.',
  'Am Aussengerät ist der grosse runde Ventilator zu sehen. Im dritten Film hebt sich das Gehäuse und gibt den Blick ins Innere frei.|Le grand ventilateur rond est visible sur le bloc extérieur. Dans le troisième film, le boîtier se soulève pour dévoiler les composants.|Il grande ventilatore rotondo è visibile sull’unità esterna. Nel terzo filmato la struttura si apre e mostra i componenti.|The outdoor unit has a large round fan. In the third film, the casing lifts to reveal the components.',
  'Links steht das längliche Innengerät. Rechts sieht man das Aussengerät mit Ventilator.|Le bloc intérieur allongé est à gauche. À droite se trouve le bloc extérieur avec ventilateur.|A sinistra si vede l’unità interna allungata. A destra c’è l’unità esterna con ventilatore.|The long indoor unit is on the left. The outdoor unit with its fan is on the right.'
 ].map(t);
 const motiv=document.createElement('img');motiv.loading='lazy';geraete.pic.append(motiv);
 const erklaerung=notiz(geraete.left,'');erklaerung.setAttribute('aria-live','polite');
 const name=notiz(el('controls'),'','auswahl');el('controls').prepend(name);
 const geraetbild=bildgruppe(geraete.pic,[motiv]);
 let system=0;
 function zeigen(i){
  system=i;name.textContent=namen[i];motiv.alt=namen[i]+' · '+texte[i];
  geraetbild([quellen(i+2)]);erklaerung.textContent=texte[i];
  if(bereit)update();
 }
 const knoepfe=wahl(geraete.choices,namen,i=>{zeigen(i);fuehrung.melden('#system-'+(i+1),true)});
 const waehlen=n=>{
  knoepfe.forEach((e,i)=>e.setAttribute('aria-pressed',String(i===n-1)));
  zeigen(n-1);
 };
 const zurRechnung=knopf(geraete.left,t('Reparatur berechnen|Calculer la réparation|Calcola la riparazione|Calculate repair cost'),()=>{
  fuehrung.vorOrt(el('plan'),'#service-'+(system+1));klimaFokus(jahre);
 });
 zurRechnung.className='rechnen';
 const jahre=feld('Alter in Jahren|Âge en années|Età in anni|Age in years',1,45,12);
 const betrag=feld('Reparatur in CHF|Réparation en CHF|Riparazione in CHF|Repair in CHF',0,15000,650);
 const felder=[jahre,betrag];
 const meldungen=felder.map((e,i)=>{
  e.required=true;e.step='1';e.inputMode='numeric';
  const msg=notiz(e.parentNode,'','grenze');msg.id='hinweis-'+i;e.setAttribute('aria-describedby',msg.id);
  return msg;
 });
 const tag=liste(datum,[]),uhr=liste(zeit,[]);
 const stunden=['08:00','10:00','13:30','16:00'];
 const heute=()=>new Date();
 function tage(wunsch){
  const jetzt=heute(),liste=[];
  for(let i=0;liste.length<7;i++){
   const d=new Date(jetzt);d.setDate(d.getDate()+i);
   const zeiten=stunden.filter(s=>{
    const [h,m]=s.split(':').map(Number);d.setHours(h,m,0,0);return d>jetzt;
   });
   if(zeiten.length)liste.push({d,zeiten});
  }
  tag.replaceChildren();
  for(const {d,zeiten} of liste){
   const id=[d.getFullYear(),d.getMonth()+1,d.getDate()].join('-');
   const option=new Option(d.toLocaleDateString(sprache,{weekday:'short',day:'numeric',month:'short',year:'numeric'}),id);
   option.dataset.zeiten=zeiten.join(',');tag.add(option);
  }
  if([...tag.options].some(x=>x.value===wunsch))tag.value=wunsch;
 }
 function zeiten(wunsch){
  const frei=tag.selectedOptions[0].dataset.zeiten.split(',');
  uhr.replaceChildren(...frei.map(s=>new Option(s,s)));
  if(frei.includes(wunsch))uhr.value=wunsch;
 }
 tage(alt.datum);zeiten(alt.zeit);
 const zulaessig=(n,i)=>Number.isInteger(n)&&n>=+felder[i].min&&n<=+felder[i].max;
 if(Array.isArray(alt.eingabe)&&alt.eingabe.length===2&&alt.eingabe.every(s=>typeof s==='string'))
  felder.forEach((e,i)=>e.value=alt.eingabe[i]);
 else if(Array.isArray(alt.werte)&&alt.werte.length===2&&alt.werte.every(zulaessig))
  felder.forEach((e,i)=>e.value=alt.werte[i]);
 const hinweis=notiz(el('controls'),'','speicherhinweis');
 name.after(hinweis);hinweis.setAttribute('role','status');
 const istSystem=n=>Number.isInteger(n)&&n>=0&&n<namen.length;
 const muster=alt.vergleich;
 let vergleichswert=muster&&istSystem(muster.system)&&zulaessig(muster.a,0)&&zulaessig(muster.b,1)?muster:null;
 function merken(){
  if(!bereit)return;
  try{
   sessionStorage.setItem(kennung,JSON.stringify({
    eingabe:felder.map(e=>e.value),datum:tag.value,zeit:uhr.value,
    temperatur,filter:+trenner.value,system,vergleich:vergleichswert
   }));
   hinweis.textContent='';
  }catch{
   hinweis.textContent=t('Speichern in diesem Tab gesperrt. Beim Neuladen können Eingaben verloren gehen.|Stockage bloqué dans cet onglet. Vos saisies peuvent être perdues au rechargement.|Salvataggio bloccato in questa scheda. Ricaricando la pagina può perdere i dati inseriti.|Storage is blocked in this tab. Reloading may clear your entries.');
  }
 }
 const vergleichsbox=document.createElement('div');vergleichsbox.id='klima-vergleich';
 el('summary').after(vergleichsbox);
 const paar=document.createElement('div');paar.className='paar';paar.setAttribute('aria-live','polite');
 vergleichsbox.append(paar);
 const festhalten=knopf(vergleichsbox,t('Beispiel merken|Mémoriser cet exemple|Salva esempio|Save example'),()=>{
  vergleichswert={system,a:jahre.valueAsNumber,b:betrag.valueAsNumber};update();
  klimaFokus(entfernen);
 });
 const entfernen=knopf(vergleichsbox,t('Vergleich löschen|Effacer la comparaison|Elimina confronto|Clear comparison'),()=>{
  vergleichswert=null;update();(festhalten.disabled?jahre:festhalten).focus();
 });
 const rechnung=(a,b)=>zahl(a)+' × CHF '+zahl(b)+' = '+zahl(a*b);
 function vergleichen(gueltig){
  const v=vergleichswert;
  festhalten.hidden=!!v;festhalten.disabled=!gueltig;entfernen.hidden=!v;
  paar.replaceChildren();
  if(!v)return;
  for(const [titel,i,a,b] of [
   [t('Gemerkt|En mémoire|Salvato|Saved'),v.system,v.a,v.b],
   [t('Aktuell|Actuel|Attuale|Current'),system,jahre.valueAsNumber,betrag.valueAsNumber]
  ]){
   const spalte=document.createElement('div'),kopf=document.createElement('strong');
   kopf.textContent=titel+' · '+namen[i];spalte.append(kopf);
   spalte.append(gueltig||!paar.childElementCount?rechnung(a,b):fehler);paar.append(spalte);
  }
 }
 el('calc').textContent=t('Service und Reparatur|Service et réparation|Servizio e riparazione|Service and repair');
 el('hint').textContent=t('Rechenbeispiel ohne Buchung. Alter mal Reparaturbetrag ergibt einen Vergleichswert. Die Grenze von 5’000 dient nur der Illustration. Sie sagt nichts über den Zustand Ihrer Anlage aus.|Exemple sans réservation. Multipliez l’âge par le montant de la réparation. Le seuil de 5 000 sert à illustrer le calcul. Il ne permet pas de juger de l’état de votre installation.|Esempio senza prenotazione. L’età moltiplicata per il costo della riparazione dà un valore di confronto. La soglia di 5’000 è indicativa. Non descrive le condizioni del suo impianto.|This example does not book a visit. Age multiplied by the repair quote gives a comparison value. The 5,000 threshold illustrates the calculation. It cannot tell you the condition of your system.');
 notiz(el('plan').querySelector('.group'),'Datum und Uhrzeit sind Beispiele in Ihrer Ortszeit. Die Anfrage öffnet den Kontakt, ohne Eingaben zu senden.|La date et l’heure sont des exemples en heure locale. La demande ouvre la page de contact sans transmettre vos données.|Data e ora sono esempi nell’ora locale. La richiesta apre i contatti senza inviare i dati.|Dates and times are examples in your local time. Enquiry opens the contact page without sending your entries.');
 const summe=el('summary');
 const grenztext=notiz(el('controls'),'','grenztext');
 summe.after(grenztext);
 const beispiel=t('Die Grenze ist ein Beispiel. Sie sagt nichts über den Zustand der Anlage aus.|Le seuil est un exemple. Il ne renseigne pas sur l’état de l’installation.|La soglia è un esempio. Non indica lo stato dell’impianto.|The threshold is an example. It does not indicate the condition of the system.');
 const fehler=t('Bitte prüfen Sie die markierten Felder.|Vérifiez les champs signalés.|Controlli i campi indicati.|Check the highlighted fields.');
 function update(){
  let korrekt=true;
  felder.forEach((e,i)=>{
   const n=e.valueAsNumber,gut=e.validity.valid&&zulaessig(n,i);
   if(!gut)korrekt=false;
   e.setAttribute('aria-invalid',String(!gut));
   meldungen[i].textContent=gut?'':t('Ganze Zahl|Nombre entier|Numero intero|Whole number')+' ('+zahl(+e.min)+'–'+zahl(+e.max)+')';
  });
  merken();vergleichen(korrekt);grenztext.textContent=korrekt?beispiel:'';
  if(!korrekt){summe.textContent=fehler;return}
  const a=jahre.valueAsNumber,b=betrag.valueAsNumber,x=a*b;
  const bezug=x===5000?t('Vergleichswert genau erreicht|Seuil atteint|Soglia raggiunta|Exactly at the threshold'):
   (x>5000?t('Über|Au-dessus de|Sopra|Above'):t('Unter|En dessous de|Sotto|Below'))+' '+zahl(5000);
  summe.textContent=tag.selectedOptions[0].text+' · '+uhr.value+'\n'+rechnung(a,b)+'\n'+bezug;
 }
 const neuwahl=()=>{el('result').textContent='';update()};
 tag.oninput=tag.onchange=()=>{zeiten(uhr.value);neuwahl()};
 uhr.oninput=uhr.onchange=neuwahl;
 let geprueft='',wecker;
 const abgleichen=()=>{
  const jetzt=heute(),minute=jetzt.getHours()*60+jetzt.getMinutes();
  const abschnitt=jetzt.toDateString()+'-'+stunden.filter(s=>{
   const [h,m]=s.split(':').map(Number);return h*60+m<=minute;
  }).length;
  if(abschnitt===geprueft)return;
  const erstePruefung=!geprueft;
  geprueft=abschnitt;
  clearTimeout(wecker);
  const naechster=new Date(jetzt);
  const zeitpunkt=stunden.map(s=>s.split(':').map(Number)).find(([h,m])=>h*60+m>minute);
  if(zeitpunkt)naechster.setHours(...zeitpunkt,0,0);else naechster.setHours(24,0,0,0);
  wecker=setTimeout(abgleichen,naechster-jetzt+30);
  const bisher=tag.value,zeitwert=uhr.value;
  tage(bisher);zeiten(zeitwert);update();
  const geaendert=erstePruefung&&typeof alt.datum==='string'&&typeof alt.zeit==='string'&&
   (alt.datum!==tag.value||alt.zeit!==uhr.value);
  if(geaendert||bisher!==tag.value||zeitwert!==uhr.value)
   el('result').textContent=t('Die Beispielzeit ist verstrichen. Prüfen Sie die neue Auswahl.|L’heure proposée est passée. Vérifiez la nouvelle sélection.|L’ora indicata è trascorsa. Verifichi la nuova selezione.|The sample time has passed. Check the new selection.');
 };
 addEventListener('pageshow',abgleichen);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)abgleichen()});
 abgleichen();
 el('controls').onsubmit=e=>e.preventDefault();
 if(Number.isInteger(alt.temperatur)&&alt.temperatur>=16&&alt.temperatur<=26)aendern(grad,alt.temperatur);
 if(Number.isInteger(alt.filter)&&alt.filter>=0&&alt.filter<=100)aendern(trenner,alt.filter);
 if(istSystem(alt.system))waehlen(alt.system+1);
 bereit=true;aktualisiere(update);update();
 fuehrung.verbinden([
  {art:'grad',bereich:raum.left.parentNode,wert:()=>temperatur,setzen:n=>aendern(grad,n)},
  {art:'filter',bereich:filter.left.parentNode,wert:()=>trenner.value,setzen:n=>aendern(trenner,n)},
  {art:'system',bereich:geraete.left.parentNode,wert:()=>system+1,setzen:waehlen},
  {art:'service',bereich:el('plan'),wert:()=>system+1,setzen:waehlen}
 ]);
 // Nur den Wechsel vom Titel zum laufenden Film sanft vergrössern.
 const filmfeld=el('view');
 let anlauf;
 const beenden=()=>{clearTimeout(anlauf);filmfeld.classList.remove('klima-start')};
 el('play').addEventListener('click',()=>{
  if(filmfeld.closest('.compact,.ganz'))return;
  clearTimeout(anlauf);
  filmfeld.classList.add('klima-start');
  anlauf=setTimeout(beenden,500);
 },true);
 addEventListener('resize',beenden);
 // Beim Drehen ins Hochformat auch die zuvor gewählte Einpassung zurücknehmen.
 matchMedia('(orientation:portrait)').addEventListener('change',e=>{
  const taste=el('einpassen');
  if(e.matches&&taste.getAttribute('aria-pressed')==='true')taste.click();
 });
}
 klimaura({t:o,el:u,block:I,knopf:K,regler:X,vergleich:ue,wahl:ce,feld:Z,
   liste:R,lang:w,datum:$,zeit:ee,aktualisiere:fn=>{O=fn},fuehrung});
 })();
