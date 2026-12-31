"use strict";(()=>{const{n:B,tracks:u,img:j}=DATA,E=Math.max(0,["de","fr","it","en"].indexOf(new URLSearchParams(location.search).get("l"))),r=e=>e.includes("|")?e.split("|")[E]:e,l=e=>document.getElementById(e),d=(e,t,i="",a="")=>{const n=document.createElement(e);return a&&(n.className=a),n.textContent=i,t.append(n),n},Y=(e,t,i)=>{const a=d("button",e,t);return a.type="button",a.onclick=i,a},h=(e,t)=>l(e).textContent=r(t),D=e=>"CHF "+Math.round(e).toLocaleString("de-CH"),b=e=>String(e).padStart(2,"0"),J=r("Auswahl|S\xE9lection|Selezione|Explore"),Q=r("Muster|Exemple|Esempio|Demo"),_=r("Datum|Date|Data|Date"),$=r("Uhrzeit|Heure|Ora|Time"),ee=r("Zum Anfang|Au d\xE9but|All\u2019inizio|Back to top"),fe=r("Vorher|Avant|Prima|Before"),ge=r("Nachher|Apr\xE8s|Dopo|After"),te=r("Anfrage|Demande|Richiesta|Enquiry"),ne=()=>parent.document.getElementById("anfrage").click();document.documentElement.lang=["de-CH","fr","it","en"][E];document.body.style.setProperty("--tone",DATA.tone);h("genre",DATA.topic[E]);h("type",DATA.title);h("sub",DATA.txt);h("stitle",DATA.topic[E]);h("hop",J+" \u2193");h("top","\u2191 "+ee);let o=l("clip");const g=l("progress"),ae=document.querySelector(".sticky"),H=l("film"),R=l("still"),L=l("play"),be=matchMedia("(prefers-reduced-motion: reduce)").matches;let p=-1,k=0,y=!1,m=0;let O=!1,V=0;

  
  // Nur das unmittelbar folgende Kapitel vorladen. Bei Medien-Backends
  // ohne Zeitbereiche erst nach stabiler Wiedergabe und HAVE_ENOUGH_DATA.
  let vorrat=null;
  function vorbereiten(){
   if(!y||navigator.connection?.saveData||p>=u.length-1||o.error||
    !Number.isFinite(o.duration)||o.seeking)return;
   if(o.buffered.length){
    if(o.buffered.end(o.buffered.length-1)<o.duration-.08)return;
   }else if(!swBuffer||o.readyState!==4||o.currentTime<1.5||o.paused)return;
   const url=fuehrung.datei(p+1);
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
  for(const typ of signale)o.addEventListener(typ,vorbereiten);
  function wechseln(neu){
   const alt=o;
   for(const typ of signale){
    alt.removeEventListener(typ,vorbereiten);neu.addEventListener(typ,vorbereiten);
   }
   for(const typ of ['oncanplay','onloadedmetadata','onseeked','onloadeddata','ontimeupdate','onended']){
    neu[typ]=alt[typ];alt[typ]=null;
   }
   neu.id=alt.id;neu.className=alt.className;neu.classList.add('ready');
   neu.tabIndex=-1;neu.setAttribute('disablepictureinpicture','');
   neu.poster=alt.poster;angefordert=-1;
   o=neu;fuehrung.spieler(neu);alt.replaceWith(neu);leeren(alt);
  }
  let angefordert=-1,versuche=0,suchlauf=0;
  function bildzeit(zeit){
   if(zeit!==angefordert){clearTimeout(suchlauf);suchlauf=0;angefordert=zeit;versuche=0}
   const setzen=()=>{
    suchlauf=0;
    if(y||o.seeking||zeit!==angefordert||o.readyState<1||versuche>=2)return;
    if(bildnr(o.currentTime)===bildnr(zeit))return;
    o.currentTime=zeit+(versuche++ ? .003 : 0);
   };
   if(!suchlauf){if(swBuffer)suchlauf=setTimeout(setzen,60);else setzen()}
  }
  
  const bildnr=zeit=>Math.floor(zeit*25+1e-6);
  function prozent(){
   if(m<.995||m>=1)return Math.round(m*100);
   return (Math.min(999,Math.round(m*1000))/10).toFixed(1).replace('.',E===1||E===2?',':'.');
  }
  const fuehrung=filmsteuerung({
    projekt:"golfpark-lindenried",erlaubt:/^(?:#film-[12](?:~(?:[1-9]\d{0,2}|1000))?|#platz-[1-3]|#tarif-1|#zeit-\d{8}-[1-4]-(?:9|18)-[0-5])(?:~z\d{8}-[1-4]-(?:9|18)-[0-5])?$/,t:r,el:l,btn:Y,tracks:u,
    v:o,bar:g,lead:ae,frame:H,still:R,stop:x,start:N,jump:P,setTrack:v,
    lesen:()=>({track:p,live:y,current:m,desired:k}),anker:()=>V=scrollY,
    original:()=>ne(),speicher:()=>swBuffer,quelle:swSource
  });
  function filmsteuerung({projekt,erlaubt,t,el,btn,tracks,v,bar,lead,frame,still,stop,start,jump,setTrack,lesen,anker,original,speicher,quelle}){
 if('scrollRestoration' in history)history.scrollRestoration='manual';
 const urspruenge=[location.origin,'https://swisseroo.ch','https://www.swisseroo.ch'];
 const ref=document.referrer?new URL(document.referrer).origin:'';
 let ziel=urspruenge.includes(ref)?ref:location.origin;
 let eigeneWahl=false,ort='',folge=0,bereit=false,abgleich=0,sperre=false,letzteZeit=0;
 const gueltig=h=>typeof h==='string'&&(h===''||erlaubt.test(h));
 const ruhe=()=>sperre||performance.now()<abgleich;
 let entwurf;let abschlagfrist=0,abschlagmeldung;const melden=(h,wahl=false)=>{if(bereit&&!sperre)h=entwurf.ergaenzen(h);
  if(!bereit||sperre||h===ort||!gueltig(h))return;
  ort=h;eigeneWahl=true;
  
   clearTimeout(abschlagmeldung);
   const nr=folge;
   const meldenJetzt=()=>{
    if(h!==ort||nr!==folge||parent===window)return;
    abschlagfrist=performance.now()+160;
    parent.postMessage({projekt,ort,folge,wahl},ziel);
   };
   const rest=abschlagfrist-performance.now();
   if(!wahl&&h.startsWith('#zeit-')&&rest>0)abschlagmeldung=setTimeout(meldenJetzt,rest);
   else meldenJetzt();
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
 function verbinden(szenen,zustand){entwurf=zustand;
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
   clearTimeout(abschlagmeldung);bereit=false;ort=h;h=entwurf.lesen(h);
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
    const sz=szenen.filter(s=>s.bereich.getBoundingClientRect().top<(s.art==='tarif'?Math.min(innerHeight*.25,160):innerHeight*.58)).pop();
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
  
const ie=u.map((e,t)=>Y(l("chapters"),r(e.label),()=>{fuehrung.filmziel(t)}));function M(e){m=Math.min(1,Math.max(0,e)),g.value=1e3*m,l("counter").textContent=b(p+1)+" / "+b(u.length)+" \xB7 "+prozent()+" %";let t=u[p],i=t.stops.length?t.stops:[0,t.count-1],a=i.filter(s=>s<=Math.min(t.count-1,Math.floor(m*t.count+1e-6))).length,n=r(t.label)+" \xB7 "+b(a)+" / "+b(i.length);B===35&&(n+=" \xB7 "+b(Math.floor(m*(t.count-1)/25))+" s"),B===37&&p===0&&(n=r("Woche|Semaine|Settimana|Week")+" "+a),l("step").textContent=n,g.setAttribute("aria-valuetext",n+" \xB7 "+prozent()+" %"),ae.classList.toggle("compact",y||m>.035||p>0);fuehrung.fortschritt()}function z(){if(y||o.readyState<1||!Number.isFinite(o.duration)||o.seeking)return;const e=Math.max(0,Math.min(o.duration-.025,k*o.duration));const nr=bildnr(e);
   bildzeit(e===0?0:nr===u[p].count-1?o.duration-.025:swBuffer?(nr+.04)/25:Math.min((nr+.74)/25,Math.max(e,(nr+.04)/25)))}function v(e,t=0){if(p!==e){p=e;const i=u[e];R.src="./"+i.cover,R.alt=r(i.label),o.poster="./"+i.cover,ie.forEach((a,n)=>a.setAttribute("aria-pressed",n===e)),o.classList.remove("ready"),swSource(o,fuehrung.datei(e)),o.setAttribute("aria-label",r(i.label)),l("nr").textContent=b(e+1)+" / "+b(u.length)}k=t,M(t),z()}let swLocal='',swRequest=null;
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
 const movie=o;
 movie.muted=true;movie.defaultMuted=true;movie.playsInline=true;
 const coast=()=>{swQuiet=performance.now()+410};
 addEventListener('resize',coast,{passive:true});
 const wake=()=>{swQuiet=0};
 for(const name of ['wheel','touchmove','keydown','pointerdown'])addEventListener(name,wake,{passive:true});
 document.addEventListener('visibilitychange',()=>{
  const movie=document.getElementById('clip');
  if(document.hidden){swResume=y&&!movie.ended;if(swResume)movie.pause()}
  else if(swResume&&y&&!movie.ended){swResume=false;const t=swEpoch;movie.play().catch(()=>{if(t===swEpoch)x()})}
 });
 document.addEventListener('pause',event=>{
  const movie=event.target;
  if(movie!==document.getElementById('clip')||document.hidden||movie.ended||!movie.paused||!swActive())return;
  const epoch=swEpoch;
  setTimeout(()=>{if(movie!==document.getElementById('clip')||epoch!==swEpoch||document.hidden||movie.ended||!movie.paused||!swActive())return;movie.play().catch(()=>{if(epoch===swEpoch)x()})},230);
 },true);
 function swActive(){return y}
}
function x(){swEpoch++;swResume=false;const lief=y;
 y=!1;o.pause();
 if(lief&&!o.ended&&!o.seeking&&o.readyState>=1&&Number.isFinite(o.duration)&&o.duration>0){
  k=m=Math.max(0,Math.min(1,o.currentTime/o.duration));
 }
 clearTimeout(suchlauf);suchlauf=0;angefordert=-1;
 L.textContent="\u25B6\uFE0E "+r("Start|Lecture|Avvia|Play"),M(m)}async function N(){
   if(m>=.997&&m<1){
    if(p===u.length-1){fuehrung.filmziel(p,1,false);return}
    fuehrung.filmziel(p+1,0,false);
   }else if(m>=1){
    k=0;M(0);
    if(swBuffer)swSource(o,fuehrung.datei(p));else o.currentTime=0;
   }else if(suchlauf){
    clearTimeout(suchlauf);suchlauf=0;
    if(o.readyState>=1&&!o.seeking)o.currentTime=angefordert;
   }
   L.textContent="\u2161 "+r("Pause|Pause|Pausa|Pause"),y=!0,M(m);const ticket=++swEpoch;
if(o.swReady)await o.swReady;
if(ticket!==swEpoch||!y)return;

swQuiet=performance.now()+180;
try{await o.play()}catch(err){if(y&&ticket===swEpoch){if(err.name==="AbortError"&&document.visibilityState==="visible"){try{await o.play();return}catch{}}
if(ticket===swEpoch)x()}}}function P(e){x(),scrollTo({top:Math.ceil(Math.min(1,e)*(H.offsetHeight-innerHeight)),behavior:"instant"}),V=scrollY}L.onclick=()=>y?x():N();o.oncanplay=z;o.onloadedmetadata=()=>{angefordert=-1;z()};o.onseeked=()=>{o.classList.add("ready"),z()};o.onloadeddata=()=>{o.classList.add("ready"),z()};o.ontimeupdate=()=>{y&&o.duration&&(k=o.currentTime/o.duration,M(k))};o.onended=()=>{if(!y)return;if(p<u.length-1){let e=p+1;P(e/u.length),v(e),N()}else k=1,x(),M(1)};g.setAttribute("aria-label",r("Filmposition|Position du film|Posizione del film|Film position"));g.oninput=()=>{let e=g.value/1e3,t=p;fuehrung.filmziel(t,e,false)};l("hop").onclick=()=>{fuehrung.auswahl()};l("top").onclick=()=>{fuehrung.filmziel(0),L.focus({preventScroll:true})};const re=e=>{let t=Math.min(u.length-1,Math.max(0,p+e));fuehrung.filmziel(t)};addEventListener("keydown",e=>{e.target.matches("input,select,button,textarea")||scrollY>H.offsetHeight-innerHeight+10||l("light").open||[" ","ArrowRight","ArrowLeft"].includes(e.key)&&(e.preventDefault(),e.key===" "?L.click():u.length>1?re(e.key==="ArrowRight"?1:-1):(g.value=+g.value+(e.key==="ArrowRight"?50:-50),g.dispatchEvent(new Event("input"))))});function G(){O=!1;
 if(scrollY>H.offsetHeight-innerHeight+2){V=scrollY;if(y)x();return}
 if(fuehrung.ruhe()||(y&&(performance.now()<swQuiet||Math.abs(scrollY-V)<4))||Math.abs(scrollY-V)<1)return;let e=Math.min(1,scrollY/Math.max(1,H.offsetHeight-innerHeight));V=scrollY,y&&x();let t=Math.min(u.length-1,Math.max(0,Math.floor(e*u.length)));v(t,Math.min(1,Math.max(0,e*u.length-t)))}addEventListener("scroll",()=>{O||(requestAnimationFrame(G),O=!0)},{passive:!0});H.style.height=100+Math.min(620,Math.max(160,u.length*144))+"svh";v(0);x();G();function U(e,t=""){const i=d("article",l("scenes"),"","block"),a=d("div",i),n=d("div",i,"","panel");d("h3",a,r(e)),t&&d("p",a,r(t));const s=d("div",a,"","choices"),c=d("div",n,"","picture");return{left:a,right:n,choices:s,pic:c,title:r(e)}}function oe(e,t,i){const a=d("img",e);return a.alt=i,a.src=typeof t=="string"?t:j[t],a.loading="lazy",a}function se(e,t,i,a=0){const n=t.map((c,f)=>Y(e,c,()=>s(f)));function s(c){n.forEach((f,w)=>f.setAttribute("aria-pressed",c===w)),i(c,t[c])}return s(a),n}function le(e,t,i,a=""){let n=U(e,a),s=r(t).split(","),c=oe(n.pic,i[0],s[0]);return se(n.choices,s,(f,w)=>{c.src=j[i[f]],c.alt=w}),n}const ce=r("Keine Buchung oder Zahlung. Ihre Eingaben bleiben auf dieser Seite. \xDCber \xABAnfrage\xBB \xF6ffnen Sie den Kontakt.|Aucune r\xE9servation ni paiement. Les donn\xE9es restent sur cette page. Le bouton \xAB Demande \xBB ouvre le contact.|Nessuna prenotazione o pagamento. I dati restano su questa pagina. \xABRichiesta\xBB apre il contatto.|No booking or payment takes place. Your entries remain on this page. Enquiry opens the contact option.");h("sample",Q+" \xB7 Swisseroo");h("hint",ce);h("calc","Musterrechnung|Exemple de calcul|Esempio di calcolo|Sample estimate");h("ask",te+" \u2197\uFE0E");const ue=l("controls"),W=l("fields"),de=l("summary");let q=()=>{};ue.onsubmit=e=>{e.preventDefault(),ne()};function F(e,t,i="select"){const a=d("label",W,r(e)),n=d(i==="select"?"select":"input",a);return i==="select"?(Array.isArray(t)?t:r(t).split(",")).forEach((s,c)=>n.add(new Option(s,""+c))):(n.type=i,Object.assign(n,t)),n.oninput=n.onchange=()=>q(),n}
  function golfpark({t,el,bau,knopf,node,foto,namen,feld,sprache,tagwort,zeitwort,tarife,fuehrung,aktualisiere}){
 const lokal=['de-CH','fr-CH','it-CH','en-GB'][sprache];
 const kosten=n=>'CHF '+n.toLocaleString(lokal);
 const nummer=n=>String(n).padStart(2,'0');
 const platz=bau('Golfplatz|Parcours|Campo da golf|Golf course');
 const motive=t('Übersicht,Abschlag,Clubhaus|Vue aérienne,Départ,Club-house|Vista aerea,Partenza,Club house|Aerial view,First tee,Clubhouse').split(',');
 const alt=[
  'Blick über das Clubhaus zum Teich und den dahinterliegenden Fairways|Vue du club-house sur l’étang et les fairways au-delà|Vista sulla club house, lo stagno e i fairway sullo sfondo|View across the clubhouse and pond towards the fairways',
  'Abschlag der ersten Bahn am Teich mit Blick zum Fairway|Départ du premier trou près de l’étang, face au fairway|Partenza della prima buca accanto allo stagno, verso il fairway|First tee beside the pond looking down the fairway',
  'Vorfahrt und überdachter Eingang des Clubhauses|Allée et entrée couverte du club-house|Vialetto e ingresso coperto della club house|Driveway and covered entrance to the clubhouse'
 ].map(t);
 const bild=foto(platz.pic,0,alt[0]);
 let motiv=0;
 const wahl=motive.map((s,i)=>knopf(platz.choices,s,()=>zeigen(i+1,true)));
 function zeigen(n,klick=false){
  motiv=n-1;
  if(bild.getAttribute('src')!==namen[motiv])bild.src=namen[motiv];
  bild.alt=alt[motiv];
  wahl.forEach((e,i)=>e.setAttribute('aria-pressed',String(i===motiv)));
  if(klick)fuehrung.melden('#platz-'+n,true);
 }
 zeigen(1);
 const tafel=bau('Startzeiten und Preise|Départs et prix|Orari e prezzi|Tee times and prices',t('Musterpreise pro Person|Prix indicatifs par personne|Prezzi di esempio a persona|Sample prices per player'));
 tafel.pic.classList.add('preise');
 const texte=[
 '18 Löcher · Montag bis Donnerstag vor 15 Uhr|18 trous · lundi à jeudi avant 15 h|18 buche · da lunedì a giovedì prima delle 15|18 holes · Monday to Thursday before 3 pm',
 '18 Löcher · Freitag bis Sonntag vor 15 Uhr|18 trous · vendredi à dimanche avant 15 h|18 buche · da venerdì a domenica prima delle 15|18 holes · Friday to Sunday before 3 pm',
 '18 Löcher · täglich ab 15 Uhr|18 trous · tous les jours dès 15 h|18 buche · ogni giorno dalle 15|18 holes · daily from 3 pm',
 '9 Löcher · alle Startzeiten|9 trous · tous les départs|9 buche · tutti gli orari|9 holes · all tee times'
 ].map(t);
 const reihen=texte.map((s,i)=>{
  const zeile=node('div',tafel.pic,'','values');
  node('span',zeile,s);node('strong',zeile,kosten(tarife[i]));return zeile;
 });
 el('calc').textContent=t('Startzeit|Heure de départ|Orario di partenza|Tee time');
 const info=node('p',el('plan').querySelector('.group'),t('Beispielzeiten in Schweizer Ortszeit. Die Platzzahl gilt für die jeweilige Startzeit.|Départs fictifs à l’heure suisse. Le nombre de places est indiqué pour chaque départ.|Orari di esempio in ora svizzera. I posti indicati si riferiscono a ogni singola partenza.|Sample tee times in Swiss local time. The number of places applies to each tee time.'),'ort');
 const personen=feld('Personen|Personnes|Persone|Players',['1','2','3','4']);
 const loch=feld('Löcher|Trous|Buche|Holes',['18','9']);
 const datum=feld(tagwort,[]),zeit=feld(zeitwort,[]);
 const hinweis=node('p',el('controls'),'','zeitfehler');
 hinweis.id='zeitfehler';hinweis.setAttribute('role','status');
 const summe=el('summary');summe.before(hinweis);
 zeit.setAttribute('aria-describedby',hinweis.id);zeit.required=true;
 const block=node('div',info.parentNode,'','zeiten');
 const starts=[['08:10',4],['09:20',2],['11:40',3],['15:15',4],['16:30',1]];
 const zeiten=starts.map(([u,s],i)=>{
  zeit.add(new Option(u,''+(i+1)));
  const b=knopf(block,'',()=>{if(b.disabled)return;zeit.selectedIndex=i;berechnen(true)});
  node('b',b,u);node('span',b,'');node('strong',b,'');return b;
 });
 const vergleich=node('p',block.parentNode,'','zeitvergleich');
 block.before(vergleich);
 const naechster=knopf(block.parentNode,t('Nächster Tag|Jour suivant|Giorno successivo|Next day'),()=>{
  if(datum.selectedIndex+1>=termine.length)return;
  datum.selectedIndex++;zeit.value='0';grund='';
  berechnen(true);
  (zeiten.find(b=>!b.disabled)||datum).focus();
 });
 naechster.hidden=true;
 const frage=t('Startzeit wählen|Choisir un départ|Scelga un orario|Choose a tee time');
 const leer=new Option(frage,'0');leer.disabled=true;leer.hidden=true;zeit.add(leer);
 const schweiz=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Zurich',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
 const format=new Intl.DateTimeFormat(lokal,{timeZone:'UTC',weekday:'short',day:'numeric',month:'short',year:'numeric'});
 function jetzt(){
  const {year,month,day,hour,minute}=Object.fromEntries(schweiz.formatToParts(new Date()).map(k=>[k.type,k.value]));
  return {tag:year+month+day,uhr:hour+':'+minute,zeit:Date.UTC(+year,+month-1,+day)};
 }
 const kennung=d=>d.getUTCFullYear()+nummer(d.getUTCMonth()+1)+nummer(d.getUTCDate());
 const inhalt=()=>[datum.value,personen.selectedIndex+1,loch.selectedIndex?9:18,zeit.value||0].join('-');
 const termine=[];
 function kalender(n){
  const beginn=n.zeit+(n.uhr>=starts.at(-1)[0]?86400000:0);
  if(termine[0]?.getTime()===beginn)return;
  const alt=datum.value;
  datum.replaceChildren();termine.length=0;
  for(let i=0;i<7;i++){
   const d=new Date(beginn+i*86400000);
   termine.push(d);datum.add(new Option(format.format(d),kennung(d)));
  }
  if(termine.some(d=>kennung(d)===alt))datum.value=alt;
  return !!alt&&datum.value!==alt;
 }
 const klein=t('1 Platz|1 place|1 posto|1 place');
 const viele=t('Plätze|places|posti|places');
 const vorbei=t('vergangen|passé|passato|past');
 const tage=t('Anderen Tag wählen|Choisir un autre jour|Scelga un altro giorno|Choose another day');
 const spaeter=t('Diese Startzeit ist vorbei. Bitte neu wählen.|Cette heure est passée. Choisissez un autre départ.|L’orario è passato. Scelga una nuova partenza.|This tee time has passed. Choose another time.');
 const knapp=t('Für diese Gruppe reicht die Platzzahl nicht. Bitte eine andere Zeit wählen.|Il manque des places pour ce groupe. Choisissez une autre heure.|Non ci sono abbastanza posti per il gruppo. Scelga un altro orario.|There are too few places for this group. Choose another time.');
 let stand='',grund='',gewaehlt=false;
 function tarifindex(tag,kurz,n){
  const w=tag.getUTCDay();
  return kurz?3:n>=3?2:w===0||w>=5?1:0;
 }
 function berechnen(melden=false,erste=false,alt=false){
  const n=jetzt(),wechsel=kalender(n);
  const anzahl=personen.selectedIndex+1;
  const uhr=Number(zeit.value)-1;
  const tag=termine[datum.selectedIndex],kurz=loch.selectedIndex===1;
  const gruppe=anzahl+' × '+loch.selectedOptions[0].text+' '+t('Löcher|trous|buche|holes');
  const kopf=format.format(tag)+' · '+gruppe;
  if(vergleich.textContent!==kopf)vergleich.textContent=kopf;
  let frei=0;
  zeiten.forEach((b,i)=>{
   const [ab,menge]=starts[i],vorbeiHier=datum.value===n.tag&&ab<=n.uhr;
   const text=vorbeiHier?vorbei:menge===1?klein:menge+' '+viele;
   const option=zeit.options[i];
   const nicht=vorbeiHier||anzahl>menge;
   b.disabled=option.disabled=nicht;
   if(!nicht)frei++;
   const wert=ab+' · '+text;
   if(option.text!==wert){option.text=wert;b.children[1].textContent=text}
   const gesamt=nicht?'':kosten(anzahl*tarife[tarifindex(tag,kurz,i)]);
   if(b.lastChild.textContent!==gesamt)b.lastChild.textContent=gesamt;
  });
  naechster.hidden=frei!==0||datum.selectedIndex===termine.length-1;
  if(erste)zeit.selectedIndex=zeiten.findIndex(b=>!b.disabled);
  else if(wechsel||alt||zeiten[uhr]?.disabled){
   grund=wechsel||alt||(datum.value===n.tag&&starts[uhr]?.[0]<=n.uhr)?spaeter:knapp;
   zeit.value='0';
  }
  const index=Number(zeit.value)-1;
  const ok=index>=0&&index<5&&!zeiten[index].disabled;
  if(ok)grund='';
  zeiten.forEach((b,i)=>b.setAttribute('aria-pressed',String(ok&&i===index)));
  zeit.setAttribute('aria-invalid',String(!ok));
  const fehler=ok?'':frei?grund||frage:tage;
  zeit.setCustomValidity(fehler);
  if(hinweis.textContent!==fehler)hinweis.textContent=fehler;
  hinweis.hidden=ok;
  summe.hidden=!ok;
  let wert='',tarif=-1;
  if(ok){
   const d=tag;
   tarif=tarifindex(d,kurz,index);
   const preis=tarife[tarif],runde=loch.selectedOptions[0].text+' '+t('Löcher|trous|buche|holes');
   wert=format.format(d)+' · '+starts[index][0]+'\n'+runde+' · '+anzahl+' × '+kosten(preis)+'\n'+t('Musterpreis|Prix indicatif|Prezzo di esempio|Sample total')+' · '+kosten(anzahl*preis);
  }
  if(summe.textContent!==wert)summe.textContent=wert;
  reihen.forEach((b,i)=>b.classList.toggle('aktuell',i===tarif));
  stand=n.tag+n.uhr;
  if(melden){gewaehlt=true;fuehrung.melden('#zeit-'+inhalt())}
 }
 function zurZeit(tag,zahl,laenge,slot){
  gewaehlt=true;
  kalender(jetzt());
  const verfuegbar=termine.some(d=>kennung(d)===String(tag));
  if(verfuegbar)datum.value=String(tag);
  personen.selectedIndex=zahl-1;loch.selectedIndex=laenge===9?1:0;
  zeit.value=String(slot);grund='';
  berechnen(false,false,!verfuegbar);
 }
 aktualisiere(()=>{gewaehlt=true;berechnen(true)});
 el('controls').onsubmit=e=>e.preventDefault();
 berechnen(false,true);
 function zumPlan(){
  berechnen();
  fuehrung.vorOrt(el('plan'),'#zeit-'+inhalt());
  personen.focus({preventScroll:true});
  const b=personen.getBoundingClientRect();
  if(b.top<4||b.bottom>innerHeight-4)personen.scrollIntoView({block:'center',behavior:'instant'});
 }
 for(const ort of [platz.left,tafel.left]){
  knopf(ort,frage,zumPlan).className='zeitknopf';
 }
 const direkt=knopf(el('chapters'),t('Startzeit|Horaires|Orari|Tee times'),zumPlan);
 direkt.id='direkt';direkt.title=frage;
 // Eine gesetzte Musterwahl bleibt beim Wechsel von Foto oder Film
 // erhalten. Die Zahlen enthalten ausschliesslich die vier Musterfelder.
 const entwurf={
  ergaenzen:h=>gewaehlt&&h&&!h.startsWith('#zeit-')?h+'~z'+inhalt():h,
  lesen(h){
   const [ort,werte]=h.split('~z');
   if(werte)zurZeit(...werte.split('-').map(Number));
   return ort;
  }
 };
 fuehrung.verbinden([
  {art:'platz',bereich:platz.left.parentNode,wert:()=>motiv+1,setzen:zeigen},
  {art:'tarif',bereich:tafel.left.parentNode,wert:()=>1,setzen:()=>{}},
  {art:'zeit',bereich:el('plan'),wert:inhalt,setzen:zurZeit}
 ],entwurf);
 function ablauf(){
  const n=jetzt();if(stand===n.tag+n.uhr)return;
  const plan=el('plan').getBoundingClientRect();
  berechnen(plan.top<innerHeight*.58&&plan.bottom>0);
 }
 addEventListener('focusin',ablauf);
 // Die Startminute selbst ist bereits abgelaufen. Den nächsten
 // Minutenwechsel nach jedem Aufruf neu aus der Systemuhr bestimmen.
 let frist;
 function planen(){
  clearTimeout(frist);ablauf();
  frist=setTimeout(planen,60000-Date.now()%60000+10);
 }
 addEventListener('pagehide',()=>clearTimeout(frist));
 for(const art of ['pageshow','visibilitychange'])addEventListener(art,planen);
 planen();
}
  golfpark({t:r,el:l,bau:U,knopf:Y,node:d,foto:oe,namen:j,feld:F,sprache:E,
   tagwort:_,zeitwort:$,tarife:[95,125,65,55],fuehrung,aktualisiere:fn=>{q=fn}});
  })();
