"use strict";(()=>{const{n:O,tracks:d,img:W}=DATA,D=Math.max(0,["de","fr","it","en"].indexOf(new URLSearchParams(location.search).get("l"))),r=e=>e.includes("|")?e.split("|")[D]:e,c=e=>document.getElementById(e),u=(e,t,o="",n="")=>{const a=document.createElement(e);return n&&(a.className=n),a.textContent=o,t.append(a),a},j=(e,t,o)=>{const n=u("button",e,t);return n.type="button",n.onclick=o,n},m=(e,t)=>c(e).textContent=r(t);const v=e=>String(e).padStart(2,"0"),K=r("Auswahl|S\xE9lection|Selezione|Explore"),G=r("Muster|Exemple|Esempio|Demo"),X=r("Datum|Date|Data|Date"),Z=r("Uhrzeit|Heure|Ora|Time"),J=r("Zum Anfang|Au d\xE9but|All\u2019inizio|Back to top"),Q=r("Vorher|Avant|Prima|Before"),_=r("Nachher|Apr\xE8s|Dopo|After"),$=r("Anfrage|Demande|Richiesta|Enquiry"),ee=()=>parent.document.getElementById("anfrage").click();document.documentElement.lang=["de-CH","fr","it","en"][D];document.body.style.setProperty("--tone",DATA.tone);m("genre",DATA.topic[D]);m("type",DATA.title);m("sub",DATA.txt);m("stitle",DATA.topic[D]);m("hop",K+" \u2193");m("top","\u2191 "+J);let s=c("clip");const b=c("progress"),te=document.querySelector(".sticky"),T=c("film"),B=c("still"),P=c("play"),ye=matchMedia("(prefers-reduced-motion: reduce)").matches;let h=-1,A=0,x=!1,g=0;let z=!1,H=0;
  
  // Nur das unmittelbar folgende Kapitel vorladen. Bei Medien-Backends
  // ohne Zeitbereiche erst nach stabiler Wiedergabe und HAVE_ENOUGH_DATA.
  let vorrat=null;
  function vorbereiten(){
   if(!x||navigator.connection?.saveData||h>=d.length-1||s.error||
    !Number.isFinite(s.duration)||s.seeking)return;
   if(s.buffered.length){
    if(s.buffered.end(s.buffered.length-1)<s.duration-.08)return;
   }else{
    if(!swBuffer||s.paused)return;
    const einstieg=h===0&&s.readyState>=3&&s.currentTime>=.65;
    if(!einstieg&&(s.readyState!==4||s.currentTime<1.5))return;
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
   s=neu;fuehrung.spieler(neu);alt.replaceWith(neu);
   if(swBuffer&&alt.paused)setTimeout(()=>leeren(alt),250);
   else leeren(alt);
  }
  let angefordert=-1,versuche=0,suchlauf=0;
  function bildzeit(zeit){
   if(zeit!==angefordert){clearTimeout(suchlauf);suchlauf=0;angefordert=zeit;versuche=0}
   const setzen=()=>{
    suchlauf=0;
    if(x||s.seeking||zeit!==angefordert||s.readyState<1||versuche>=2)return;
    if(Math.floor(s.currentTime*25+1e-6)===Math.floor(zeit*25+1e-6)&&Math.abs(s.currentTime-zeit)<=(versuche ? .085 : .014))return;
    versuche++;s.currentTime=zeit;
   };
   if(!suchlauf){if(swBuffer)suchlauf=setTimeout(setzen,60);else setzen()}
  }
  
  const fuehrung=filmsteuerung({
    projekt:"firsthohe",erlaubt:/^(?:#film-[1-5](?:~(?:[1-9]\d{0,2}|1000))?|#lage-[1-5]|#dach-(?:\d|[1-9]\d|100)|#termin-[1-3])$/,t:r,el:c,btn:j,tracks:d,
    v:s,bar:b,lead:te,frame:T,still:B,stop:M,start:Y,jump:w,setTrack:k,
    lesen:()=>({track:h,live:x,current:g,desired:A}),anker:()=>H=scrollY,
    original:()=>ee(),speicher:()=>swBuffer,quelle:swSource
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
  erneut.hidden=true;quelle(v,datei(lesen().track));start();
 });
 erneut.className='nochmal';erneut.hidden=true;
 let laden;
 function fehler(){
  clearTimeout(laden);stop();hinweis.textContent='';erneut.hidden=false;
 }
 function warte(){
  clearTimeout(laden);
  if(v.error)return;
  erneut.hidden=true;
  const {live,desired}=lesen();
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
   sz.bereich.querySelector('input,button')?.focus({preventScroll:true});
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
  
const ne=d.map((e,t)=>j(c("chapters"),r(e.label),()=>{fuehrung.filmziel(t);if(t===0)ersterFilm()}));function S(e){g=Math.min(1,Math.max(0,e)),b.value=1e3*g,c("counter").textContent=v(h+1)+" / "+v(d.length)+" \xB7 "+Math.round(g*100)+" %";let t=d[h],o=t.stops.length?t.stops:[0,t.count-1],n=o.filter(i=>i<=Math.min(t.count-1,Math.floor(g*t.count+1e-6))).length,a=r(t.label)+" \xB7 "+v(n)+" / "+v(o.length);O===35&&(a+=" \xB7 "+v(Math.floor(g*(t.count-1)/25))+" s"),O===37&&h===0&&(a=r("Woche|Semaine|Settimana|Week")+" "+n),c("step").textContent=a,b.setAttribute("aria-valuetext",a+" \xB7 "+Math.round(g*100)+" %"),te.classList.toggle("compact",x||g>.035||h>0);fuehrung.fortschritt()}function F(){if(x||s.readyState<1||!Number.isFinite(s.duration)||s.seeking)return;const e=Math.max(0,Math.min(s.duration-.025,A*s.duration));bildzeit(swBuffer?Math.min(e,(Math.floor(e*25+1e-6)+.25)/25):e)}function k(e,t=0){if(h!==e){h=e;const o=d[e];B.src="./"+o.cover,B.alt=r(o.label),s.poster="./"+o.cover,ne.forEach((n,a)=>n.setAttribute("aria-pressed",a===e)),s.classList.remove("ready"),(!swBuffer||e!==0||s.hasAttribute("src"))&&swSource(s,fuehrung.datei(e)),s.setAttribute("aria-label",r(o.label)),c("nr").textContent=v(e+1)+" / "+v(d.length)}A=t,S(t),t&&ersterFilm(),F()}let swLocal='',swRequest=null;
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
  else if(swResume&&x&&!movie.ended){swResume=false;const t=swEpoch;movie.play().catch(()=>{if(t===swEpoch)M()})}
 });
 document.addEventListener('pause',event=>{
  const movie=event.target;
  if(movie!==document.getElementById('clip')||document.hidden||movie.ended||!movie.paused||!swActive())return;
  const epoch=swEpoch;
  setTimeout(()=>{if(movie!==document.getElementById('clip')||epoch!==swEpoch||document.hidden||movie.ended||!movie.paused||!swActive())return;movie.play().catch(()=>{if(epoch===swEpoch)M()})},230);
 },true);
 function swActive(){return x}
}
function M(){swEpoch++;swResume=false;const lief=x;
x=!1;s.pause();
if(lief&&!s.ended&&!s.seeking&&s.readyState>=1&&Number.isFinite(s.duration)&&s.duration>0){
 A=g=Math.min(1,Math.max(0,s.currentTime/s.duration));
}
clearTimeout(suchlauf);suchlauf=0;angefordert=-1;
P.textContent="\u25B6\uFE0E "+r("Start|Lecture|Avvia|Play"),S(g)}b.addEventListener('focus',ersterFilm);
function ersterFilm(){
 if(h===0&&swBuffer&&!s.hasAttribute("src")&&!s.swReady)swSource(s,fuehrung.datei(0));
}
async function Y(){ersterFilm();(g>=.997)&&(s.currentTime=0,A=0,S(0)),P.textContent="\u2161 "+r("Pause|Pause|Pausa|Pause"),x=!0,S(g);const ticket=++swEpoch;
if(s.swReady)await s.swReady;
if(ticket!==swEpoch||!x)return;

swQuiet=performance.now()+180;
if(swBuffer&&s.readyState>=1&&Number.isFinite(s.duration))s.currentTime=A*s.duration;
try{await s.play()}catch(err){if(x&&ticket===swEpoch){if(err.name==="AbortError"&&document.visibilityState==="visible"){try{await s.play();return}catch{}}
if(ticket===swEpoch)M()}}}function w(e){M(),scrollTo({top:Math.ceil(Math.min(1,e)*(T.offsetHeight-innerHeight)),behavior:"instant"}),H=scrollY}P.onclick=()=>x?M():Y();s.oncanplay=F;s.onloadedmetadata=()=>{angefordert=-1;F()};s.onseeked=()=>{s.classList.add("ready"),F()};s.onloadeddata=()=>{s.classList.add("ready"),F()};s.ontimeupdate=()=>{x&&s.duration&&(A=s.currentTime/s.duration,S(A))};s.onended=()=>{if(!x)return;if(h<d.length-1){let e=h+1;w(e/d.length),k(e),Y()}else A=1,M(),S(1)};b.setAttribute("aria-label",r("Filmposition|Position du film|Posizione del film|Film position"));b.oninput=()=>{let e=b.value/1e3,t=h;fuehrung.filmziel(t,e,false)};c("hop").onclick=()=>{fuehrung.auswahl()};c("top").onclick=()=>{fuehrung.filmziel(0)};const ae=e=>{let t=Math.min(d.length-1,Math.max(0,h+e));fuehrung.filmziel(t)};addEventListener("keydown",e=>{e.target.matches("input,select,button,textarea")||scrollY>T.offsetHeight-innerHeight+10||c("light").open||[" ","ArrowRight","ArrowLeft"].includes(e.key)&&(e.preventDefault(),e.key===" "?P.click():d.length>1?ae(e.key==="ArrowRight"?1:-1):(b.value=+b.value+(e.key==="ArrowRight"?50:-50),b.dispatchEvent(new Event("input"))))});function N(){z=!1;if(scrollY>T.offsetHeight-innerHeight+2){H=scrollY;if(x)M();return}if(fuehrung.ruhe()||(x&&(performance.now()<swQuiet||Math.abs(scrollY-H)<4))||Math.abs(scrollY-H)<1)return;let e=Math.min(1,scrollY/Math.max(1,T.offsetHeight-innerHeight));H=scrollY,x&&M();let t=Math.min(d.length-1,Math.max(0,Math.floor(e*d.length)));k(t,Math.min(1,Math.max(0,e*d.length-t)))}addEventListener("scroll",()=>{z||(requestAnimationFrame(N),z=!0)},{passive:!0});T.style.height=100+Math.min(620,Math.max(160,d.length*144))+"svh";k(0);M();N();function U(e,t=""){const o=u("article",c("scenes"),"","block"),n=u("div",o),a=u("div",o,"","panel");u("h3",n,r(e)),t&&u("p",n,r(t));const i=u("div",n,"","choices"),l=u("div",a,"","picture");return{left:n,right:a,choices:i,pic:l,title:r(e)}}function q(e,t,o){const n=u("img",e);return n.alt=o,n.src=typeof t=="string"?t:W[t],n.loading="lazy",n}function ie(e,t,o,n,a,i,l=1){const p=u("input",e);return Object.assign(p,{type:"range",min:t,max:o,step:l,value:n}),p.setAttribute("aria-label",a),p.oninput=()=>i(+p.value),p.oninput(),p}function oe(e,t,o,n=0){const a=t.map((l,p)=>j(e,l,()=>i(p)));function i(l){a.forEach((p,y)=>p.setAttribute("aria-pressed",l===y)),o(l,t[l])}return i(n),a}function re(e,t,o,n=Q,a=_){let i=U(e,r("Verschieben Sie die Trennlinie.|D\xE9placez le s\xE9parateur.|Sposti il divisore.|Drag the divider."));q(i.pic,o,a);let l=q(i.pic,t,n),p=u("div",i.pic,"","line");const y=u("div",i.right,"","values");u("span",y,n),u("span",y,a);const C=ie(i.right,0,100,47,i.title,f=>{l.style.clipPath="inset(0 "+(100-f)+"% 0 0)",p.style.left=f+"%"});function R(f){let I=i.pic.getBoundingClientRect();C.value=(f.clientX-I.x)*100/I.width,C.oninput()}return i.pic.style.touchAction="pan-y",i.pic.style.cursor="ew-resize",i.pic.onpointerdown=f=>{i.pic.setPointerCapture(f.pointerId),R(f)},i.pic.onpointermove=f=>{i.pic.hasPointerCapture(f.pointerId)&&R(f)},i}function se(e,t,o){let n=U(e),a=d[o],i=u("video",n.pic);Object.assign(i,{muted:!0,playsInline:!0,preload:"metadata",poster:a.cover,src:a.video});let l=r(t).split(","),p=0;function y(){i.readyState&&Number.isFinite(i.duration)&&(i.currentTime=Math.max(0,(a.stops[p]??Math.round((a.count-1)*p/(l.length-1)))/25))}return i.onloadedmetadata=y,oe(n.choices,l,C=>{p=C,y()}),n}const le=r("Keine Buchung oder Zahlung. Ihre Eingaben bleiben auf dieser Seite. \xDCber \xABAnfrage\xBB \xF6ffnen Sie den Kontakt.|Aucune r\xE9servation ni paiement. Les donn\xE9es restent sur cette page. Le bouton \xAB Demande \xBB ouvre le contact.|Nessuna prenotazione o pagamento. I dati restano su questa pagina. \xABRichiesta\xBB apre il contatto.|No booking or payment takes place. Your entries remain on this page. Enquiry opens the contact option.");m("sample",G+" \xB7 Swisseroo");m("hint",le);m("calc","Musterrechnung|Exemple de calcul|Esempio di calcolo|Sample estimate");m("ask",$+" \u2197\uFE0E");const ce=c("controls"),ue=c("fields"),de=c("summary");let L=()=>{};ce.onsubmit=e=>{e.preventDefault(),ee()};function E(e,t,o="select"){const n=u("label",ue,r(e)),a=u(o==="select"?"select":"input",n);return o==="select"?(Array.isArray(t)?t:r(t).split(",")).forEach((i,l)=>a.add(new Option(i,""+l))):(a.type=o,Object.assign(a,t)),a.oninput=a.onchange=()=>L(),a}function pe(e,t,o,n){return E(e,{min:t,max:o,value:n},"number")}const he=e=>Math.min(+e.max,Math.max(+e.min,+e.value||0)),V=e=>e.selectedIndex;function me(e=!1){const t=new Date,o=[];for(let i=0;i<7;i++){const l=new Date(t);l.setDate(t.getDate()+i),o.push(l)}const n=E(X,o.map(i=>i.toLocaleDateString(["de-CH","fr-CH","it-CH","en-GB"][D],{weekday:"short",day:"numeric",month:"short"}))),a=E(Z,e?["08:10","09:20","11:40","15:15","16:30"]:["08:00","10:00","13:30","16:00"]);return()=>({weekday:o[V(n)].getDay(),late:V(a)>2,value:n.selectedOptions[0].text+" \xB7 "+a.selectedOptions[0].text})}const ve=r("Musterpreis|Prix indicatif|Prezzo di esempio|Sample price"),xe=r("Fahrzeug|V\xE9hicule|Veicolo|Vehicle"),ke=r("Limousine,Kombi,Gel\xE4ndewagen|Berline,Break,4\xD74|Berlina,Familiare,Fuoristrada|Saloon,Estate,SUV"),Me=r("Paket|Formule|Pacchetto|Package");
  function beispielzeit({t,liste,datum,zeit,sprache,alt,el,anzeigen}){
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
 const update=()=>anzeigen(tag,uhr);
 tag.oninput=tag.onchange=()=>{zeiten(uhr.value);update()};
 let geprueft='',wecker;
 const abgleichen=()=>{
  const jetzt=heute(),minute=jetzt.getHours()*60+jetzt.getMinutes();
  const abschnitt=jetzt.toDateString()+'-'+stunden.filter(s=>{
   const [h,m]=s.split(':').map(Number);return h*60+m<=minute;
  }).length;
  if(abschnitt===geprueft)return;
  geprueft=abschnitt;
  clearTimeout(wecker);
  const naechster=new Date(jetzt);
  const zeitpunkt=stunden.map(s=>s.split(':').map(Number)).find(([h,m])=>h*60+m>minute);
  if(zeitpunkt)naechster.setHours(...zeitpunkt,0,0);else naechster.setHours(24,0,0,0);
  wecker=setTimeout(abgleichen,naechster-jetzt+30);
  const bisher=tag.value,zeitwert=uhr.value;
  tage(bisher);zeiten(zeitwert);update();
  if(bisher!==tag.value||zeitwert!==uhr.value)
   el('result').textContent=t('Die Beispielzeit ist verstrichen. Prüfen Sie die neue Auswahl.|L’heure proposée est passée. Vérifiez la nouvelle sélection.|L’ora indicata è trascorsa. Verifichi la nuova selezione.|The sample time has passed. Check the new selection.');
 };
 addEventListener('pageshow',abgleichen);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)abgleichen()});
 abgleichen();
 return update;
}
  function firsthohe({t,el,block,knopf,vergleich,wahl,liste,feld,lang,datum,zeit,aktualisiere,vorher,nachher,bild,fuehrung}){
 const sprache=['de-CH','fr-CH','it-CH','en-GB'][lang];
 const kennung='swisseroo:firsthohe:besichtigung';
 let alt={},speicher=true;
 try{
  alt=JSON.parse(sessionStorage.getItem(kennung))||{};
  sessionStorage.setItem(kennung,JSON.stringify(alt));
 }catch{speicher=false}
 const notiz=(e,s='',klasse='erlaeuterung')=>{
  const p=document.createElement('p');p.className=klasse;p.textContent=t(s);e.append(p);return p;
 };
 // Ein früheres Motiv darf beim Umschalten weder als neue Schicht noch
 // als Ersatz für ein fehlendes Vorher-Foto erscheinen.
 function bildgruppe(pic,bilder){
  const meldung=document.createElement('div');meldung.className='bildausfall';
  const hinweis=notiz(meldung);hinweis.setAttribute('role','status');
  let versuch=0,frist,letzteTaste,sichtbar=false;
  const erneut=knopf(meldung,t('Bild neu laden|Recharger l’image|Ricarica immagine|Reload image'),()=>{
   ++versuch;
   for(const bild of bilder)if(!bild.naturalWidth||!bild.complete){
    const url=new URL(bild.src);url.searchParams.set('versuch',String(versuch));
    bild.loading='eager';bild.src=url.href;
   }
   anzeigen();
  });
  meldung.hidden=true;pic.append(meldung);
  // Das Ziehen im Vergleich darf kein Betätigen des Knopfs abfangen.
  meldung.addEventListener('pointerdown',e=>e.stopPropagation());
  function anzeigen(zuSpaet=false){
   clearTimeout(frist);
   const kaputt=bilder.some(b=>b.complete&&!b.naturalWidth);
   const warten=bilder.some(b=>!b.complete);
   const fehler=kaputt||zuSpaet&&warten;
   const aktiv=fehler||warten;
   pic.classList.toggle('unvollstaendig',aktiv);
   pic.setAttribute('aria-busy',String(warten&&!fehler));
   if(!aktiv&&document.activeElement===erneut)letzteTaste?.focus({preventScroll:true});
   meldung.hidden=!aktiv;
   erneut.hidden=!fehler;
   if(!aktiv)return;
   hinweis.textContent=fehler?t('Das Bild ist unvollständig.|L’image est incomplète.|L’immagine è incompleta.|The image is incomplete.'):
    t('Bild wird geladen …|Chargement de l’image…|Caricamento dell’immagine…|Loading image…');
   if(!fehler&&sichtbar)frist=setTimeout(()=>anzeigen(true),12000);
  }
  for(const b of bilder){
   b.addEventListener('error',()=>anzeigen());
   b.addEventListener('load',()=>anzeigen());
  }
  // Für ein ausserhalb des Fensters wartendes Lazy-Image läuft keine Frist.
  new IntersectionObserver(([eintrag])=>{
   sichtbar=eintrag.isIntersecting;
   if(!meldung.hidden)anzeigen();
  }).observe(pic);
  pic.closest('.block').addEventListener('focusin',e=>{
   if(!meldung.contains(e.target))letzteTaste=e.target;
  });
  anzeigen();
  return ()=>anzeigen();
 }
 const bau=block('Dachaufbau|Composition du toit|Struttura del tetto|Roof layers');
 const namen=t('Untergrund,Randstreifen,Schutzbahn,Schindeln,Fertiges Dach|Support,Bande de rive,Membrane,Bardeaux,Toit fini|Base,Fascia sul bordo,Membrana,Tegole,Tetto finito|Deck,Edge strip,Membrane,Shingles,Finished roof').split(',');
 const texte=[
  'Auf dem freigelegten Dach hebt sich die helle Holzplatte von den älteren Flächen ab.|Sur la toiture dégagée, le panneau de bois clair se distingue des parties plus anciennes.|Sul tetto scoperto il pannello di legno chiaro si distingue dalle parti più vecchie.|A pale wood panel stands out against the older areas of the exposed roof.',
  'Zwei Personen rollen einen dunklen Streifen am unteren Dachrand aus.|Deux personnes déroulent une bande sombre au bas du toit.|Due persone stendono una fascia scura lungo il bordo inferiore del tetto.|Two people roll a dark strip along the lower edge of the roof.',
  'Über dem dunklen Rand liegt die helle Bahn. Die waagrechten Übergänge sind noch sichtbar.|La membrane claire couvre la surface au-dessus de la bande sombre. Les raccords horizontaux restent visibles.|La membrana chiara copre la superficie sopra la fascia scura. Si vedono ancora i giunti orizzontali.|A pale membrane covers the area above the dark strip. The horizontal seams are still visible.',
  'In der Nahaufnahme liegen die dunklen Schindeln in versetzten Reihen vor der hellen Bahn.|Le gros plan montre les rangées décalées de bardeaux foncés devant la membrane claire.|In primo piano si vedono le file sfalsate di tegole scure davanti alla membrana chiara.|The close-up shows staggered rows of dark shingles in front of the light membrane.',
  'Am Abend sind beide Dachflächen dunkel eingedeckt. Die Einfahrt vor der Garage ist frei.|Le soir, les deux pans de toit ont une couverture sombre. L’allée du garage est dégagée.|Di sera entrambe le falde hanno una copertura scura. Il vialetto davanti al garage è libero.|In the evening, both roofs have a dark finish and the driveway is clear.'
 ].map(t);
 const motiv=bild(bau.pic,'klein/lage0.webp',texte[0]);
 const bildstand=bildgruppe(bau.pic,[motiv]);
 const info=notiz(bau.right);info.setAttribute('aria-live','polite');
 const figur=document.createElement('figure');figur.className='querschnitt';bau.left.append(figur);
 const titel=document.createElement('figcaption');figur.append(titel);
 titel.textContent=t('Querschnitt · schematisch|Coupe schématique|Sezione schematica|Schematic cross section');
 const schnitt=document.createElement('div');schnitt.className='aufbau';figur.append(schnitt);
 const streifen=namen.slice(0,4).map((name,i)=>{
  const zeile=knopf(schnitt,'',()=>auswaehlen(i));zeile.dataset.nr=i;
  const farbe=document.createElement('i');farbe.setAttribute('aria-hidden','true');
  const text=document.createElement('span');text.textContent=name;
  zeile.append(farbe,text);schnitt.prepend(zeile);return zeile;
 });
 let lage=0;
 function zeigen(i){
  lage=i;
  motiv.alt=namen[i]+' · '+texte[i];
  const src='klein/lage'+i+'.webp';
  if(motiv.getAttribute('src')!==src)motiv.src=src;
  bildstand();
  info.textContent=texte[i];
  streifen.forEach((z,k)=>{
   z.classList.toggle('markiert',k===i||i===4);
   z.setAttribute('aria-pressed',String(k===i));
  });
  [...bau.choices.children].forEach((e,j)=>e.setAttribute('aria-pressed',String(j===i)));
 }
 function auswaehlen(i){zeigen(i);fuehrung.melden('#lage-'+(i+1),true)}
 wahl(bau.choices,namen,auswaehlen);
 const fotozeit=[[2,67],[2,131],[2,210],[3,206],[4,73]];
 knopf(bau.left,t('Im Film zeigen|Voir dans le film|Vedi nel film|Show in film'),()=>{
  const [i,n]=fotozeit[lage];
  // Der Positionswert hat drei Nachkommastellen. Wähle die erste
  // darstellbare Position innerhalb des gewünschten Bildes.
  fuehrung.filmziel(i,Math.ceil(n*1000/DATA.tracks[i].count)/1000);
  el('play').focus({preventScroll:true});
 }).className='rechnen';
 const dach=vergleich('Dachsanierung|Réfection du toit|Rinnovo del tetto|Roof replacement',0,1);
 const fotos=dach.pic.querySelectorAll('img');
 fotos[0].alt=texte[4];
 fotos[1].alt=t('Dunkle Spuren auf dem alten Garagendach bei Tageslicht|Traces sombres sur le toit du garage en plein jour|Tracce scure sul tetto del garage alla luce del giorno|Dark marks on the old garage roof in daylight');
 bildgruppe(dach.pic,[...fotos]);
 const reg=dach.right.querySelector('input'),ziehen=reg.oninput;
 reg.setAttribute('autocomplete','off');
 el('progress').setAttribute('autocomplete','off');
 el('controls').setAttribute('autocomplete','off');
 const vergleichsstand=kennung+':dach';
 const anteil=notiz(dach.left,'','anteil');
 const schnell=[100,50,0].map((n,i)=>knopf(dach.choices,[vorher,'50 / 50',nachher][i],()=>setzen(n,true)));
 function setzen(n,wahl=false){
  reg.value=n;ziehen();
  const wert=vorher+' '+reg.value+' % · '+nachher+' '+(100-reg.value)+' %';
  reg.setAttribute('aria-valuetext',wert);anteil.textContent=wert;
  try{sessionStorage.setItem(vergleichsstand,reg.value)}catch{}
  schnell.forEach((e,i)=>e.setAttribute('aria-pressed',String([100,50,0][i]===n)));
  fuehrung.melden('#dach-'+n,wahl);
 }
 reg.oninput=()=>setzen(+reg.value);
 let letzterAnteil=47;
 try{
  const wert=sessionStorage.getItem(vergleichsstand);
  if(wert!==null&&/^([0-9]|[1-9][0-9]|100)$/.test(wert))letzterAnteil=Number(wert);
 }catch{}
 setzen(letzterAnteil);
 const anliegen=liste('Anliegen|Objet|Intervento|Request','Sturmschaden,Sanierung,Kontrolle|Tempête,Rénovation,Contrôle|Tempesta,Ristrutturazione,Controllo|Storm damage,Replacement,Check');
 const flaeche=feld('Dachfläche in m²|Surface du toit en m²|Superficie del tetto in m²|Roof area in m²',1,5000,160);
 flaeche.required=true;flaeche.inputMode='numeric';flaeche.step='1';
 if(Number.isInteger(alt.art)&&alt.art>=0&&alt.art<=2)anliegen.selectedIndex=alt.art;
 if(!speicher)flaeche.value='';
 else if(typeof alt.eingabe==='string')flaeche.value=alt.eingabe;
 else if(alt.m2===null)flaeche.value='';
 else if(Number.isInteger(alt.m2)&&alt.m2>=1&&alt.m2<=5000)flaeche.value=alt.m2;
 const warnung=notiz(el('controls'),'Speichern im Tab ist nicht möglich. Bei Sprachwechsel oder Neuladen Fläche und Zeit neu wählen.|La mémorisation dans cet onglet est indisponible. Après un changement de langue ou un rechargement, indiquez à nouveau la surface et l’heure.|Impossibile salvare nella scheda. Dopo il cambio di lingua o il ricaricamento, reinserisca superficie e ora.|This tab cannot save your choices. Enter the area and time again after changing languages or reloading.','speicherwarnung');
 warnung.setAttribute('role','status');warnung.hidden=speicher;
 const meldung=notiz(flaeche.parentNode,'','grenze');meldung.id='flaechenhinweis';
 meldung.setAttribute('role','status');flaeche.setAttribute('aria-describedby',meldung.id);
 el('calc').textContent=t('Besichtigung|Visite|Sopralluogo|Inspection');
 notiz(el('plan').querySelector('.group'),'Die Dachfläche ist ein Beispielwert. Datum und Uhrzeit sind Beispiele in Ihrer Ortszeit.|La surface est donnée à titre d’exemple. La date et l’heure sont indiquées à titre illustratif en heure locale.|La superficie è un valore di esempio. Data e ora sono esempi nell’ora locale.|The roof area is an example. Dates and times are illustrative and use your local time.');
 function anzeigen(tag,uhr){
  const m2=flaeche.valueAsNumber,art=anliegen.selectedIndex;
  const gut=flaeche.validity.valid&&Number.isInteger(m2)&&m2>=1&&m2<=5000;
  flaeche.setAttribute('aria-invalid',String(!gut));
  meldung.textContent=gut?'':t('Ganze Zahl von 1 bis 5’000 m² eingeben.|Saisissez un nombre entier de 1 à 5 000 m².|Inserisca un numero intero da 1 a 5’000 m².|Enter a whole number from 1 to 5,000 m².');
  const ausgabe=el('summary');
  ausgabe.hidden=!gut;
  ausgabe.textContent=gut?anliegen.selectedOptions[0].text+' · '+m2.toLocaleString(sprache)+' m²\n'+tag.selectedOptions[0].text+' · '+uhr.value:'';
  if(speicher)try{
   sessionStorage.setItem(kennung,JSON.stringify({art,eingabe:flaeche.value,datum:tag.value,zeit:uhr.value}));
  }catch{speicher=false;warnung.hidden=false}
 }
 const update=beispielzeit({t,liste,datum,zeit,sprache,alt,el,anzeigen});
 const ziel=()=>'#termin-'+(anliegen.selectedIndex+1);
 aktualisiere(()=>{update();fuehrung.melden(ziel())});
 knopf(dach.left,t('Besichtigung planen|Préparer la visite|Pianifica il sopralluogo|Plan inspection'),()=>{
  fuehrung.vorOrt(el('plan'),ziel());anliegen.focus({preventScroll:true});
 }).className='rechnen';
 el('controls').onsubmit=e=>e.preventDefault();
 fuehrung.verbinden([
  {art:'lage',bereich:bau.left.parentNode,wert:()=>lage+1,setzen:n=>zeigen(n-1)},
  {art:'dach',bereich:dach.left.parentNode,wert:()=>reg.value,setzen},
  {art:'termin',bereich:el('plan'),wert:()=>anliegen.selectedIndex+1,setzen:n=>{anliegen.selectedIndex=n-1;update()}}
 ]);
}
  firsthohe({t:r,el:c,block:U,knopf:j,vergleich:re,wahl:oe,liste:E,feld:pe,
    lang:D,datum:X,zeit:Z,aktualisiere:fn=>{L=fn},vorher:Q,nachher:_,bild:q,fuehrung});
  })();
