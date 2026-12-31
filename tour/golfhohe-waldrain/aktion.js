"use strict";(()=>{const{n:R,tracks:u,img:j}=DATA,D=Math.max(0,["de","fr","it","en"].indexOf(new URLSearchParams(location.search).get("l"))),o=e=>e.includes("|")?e.split("|")[D]:e,l=e=>document.getElementById(e),d=(e,t,i="",a="")=>{const n=document.createElement(e);return a&&(n.className=a),n.textContent=i,t.append(n),n},N=(e,t,i)=>{const a=d("button",e,t);return a.type="button",a.onclick=i,a},h=(e,t)=>l(e).textContent=o(t),E=e=>"CHF "+Math.round(e).toLocaleString("de-CH"),b=e=>String(e).padStart(2,"0"),Q=o("Auswahl|S\xE9lection|Selezione|Explore"),_=o("Muster|Exemple|Esempio|Demo"),$=o("Datum|Date|Data|Date"),ee=o("Uhrzeit|Heure|Ora|Time"),te=o("Zum Anfang|Au d\xE9but|All\u2019inizio|Back to top"),fe=o("Vorher|Avant|Prima|Before"),ge=o("Nachher|Apr\xE8s|Dopo|After"),ne=o("Anfrage|Demande|Richiesta|Enquiry"),ae=()=>parent.document.getElementById("anfrage").click();document.documentElement.lang=["de-CH","fr","it","en"][D];document.body.style.setProperty("--tone",DATA.tone);h("genre",DATA.topic[D]);h("type",DATA.title);h("sub",DATA.txt);h("stitle",DATA.topic[D]);h("hop",Q+" \u2193");h("top","\u2191 "+te);let r=l("clip");const g=l("progress"),ie=document.querySelector(".sticky"),H=l("film"),V=l("still"),F=l("play"),be=matchMedia("(prefers-reduced-motion: reduce)").matches;let p=-1,A=0,y=!1,m=0;let I=!1,O=0;
  
  // Nur das unmittelbar folgende Kapitel vorladen. Bei Medien-Backends
  // ohne Zeitbereiche erst nach stabiler Wiedergabe und HAVE_ENOUGH_DATA.
  let vorrat=null;
  function vorbereiten(){
   if(!y||navigator.connection?.saveData||p>=u.length-1||r.error||
    !Number.isFinite(r.duration)||r.seeking)return;
   if(r.buffered.length){
    if(r.buffered.end(r.buffered.length-1)<r.duration-.08)return;
   }else if(!swBuffer||r.readyState!==4||r.currentTime<1.5||r.paused)return;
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
  for(const typ of signale)r.addEventListener(typ,vorbereiten);
  function wechseln(neu){
   const alt=r;
   for(const typ of signale){
    alt.removeEventListener(typ,vorbereiten);neu.addEventListener(typ,vorbereiten);
   }
   for(const typ of ['oncanplay','onloadedmetadata','onseeked','onloadeddata','ontimeupdate','onended']){
    neu[typ]=alt[typ];alt[typ]=null;
   }
   neu.id=alt.id;neu.className=alt.className;neu.classList.add('ready');
   neu.tabIndex=-1;neu.setAttribute('disablepictureinpicture','');
   neu.poster=alt.poster;angefordert=-1;
   r=neu;fuehrung.spieler(neu);alt.replaceWith(neu);leeren(alt);
  }
  let angefordert=-1,versuche=0,suchlauf=0;
  function bildzeit(zeit){
   if(zeit!==angefordert){clearTimeout(suchlauf);suchlauf=0;angefordert=zeit;versuche=0}
   const setzen=()=>{
    suchlauf=0;
    if(y||zeit!==angefordert||r.readyState<1||versuche>=2)return;
    if(bildnr(r.currentTime)===bildnr(zeit))return;
    r.currentTime=zeit+(versuche++ ? .003 : 0);
   };
   if(!suchlauf){if(swBuffer)suchlauf=setTimeout(setzen,60);else setzen()}
  }
  
  const bildnr=zeit=>Math.floor(zeit*25+1e-6);
  function prozent(){
   if(m<.995||m>=1)return Math.round(m*100);
   return (Math.min(999,Math.round(m*1000))/10).toFixed(1).replace('.',D===1||D===2?',':'.');
  }
  const fuehrung=filmsteuerung({
   projekt:"golfhohe-waldrain",erlaubt:/^(?:#film-1(?:~(?:[1-9]\d{0,2}|1000))?|#(?:platz|haus)-[1-4]|#tarif-1|#zeit-\d{8}-[1-4]-(?:9|18)-[0-5])(?:~z\d{8}-[1-4]-(?:9|18)-[0-5])?$/,t:o,el:l,btn:N,tracks:u,
   v:r,bar:g,lead:ie,frame:H,still:V,stop:x,start:Y,jump:P,setTrack:v,
   lesen:()=>({track:p,live:y,current:m,desired:A}),anker:()=>O=scrollY,
   original:()=>ae(),speicher:()=>swBuffer,quelle:swSource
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
  
const oe=u.map((e,t)=>N(l("chapters"),o(e.label),()=>{fuehrung.filmziel(t)}));function M(e){m=Math.min(1,Math.max(0,e)),g.value=1e3*m,l("counter").textContent=b(p+1)+" / "+b(u.length)+" \xB7 "+prozent()+" %";let t=u[p],i=t.stops.length?t.stops:[0,t.count-1],a=i.filter(s=>s<=Math.min(t.count-1,Math.floor(m*t.count+1e-6))).length,n=o(t.label)+" \xB7 "+b(a)+" / "+b(i.length);R===35&&(n+=" \xB7 "+b(Math.floor(m*(t.count-1)/25))+" s"),R===37&&p===0&&(n=o("Woche|Semaine|Settimana|Week")+" "+a),l("step").textContent=n,g.setAttribute("aria-valuetext",n+" \xB7 "+prozent()+" %"),ie.classList.toggle("compact",y||m>.035||p>0);fuehrung.fortschritt()}function z(){if(y||r.readyState<1||!Number.isFinite(r.duration))return;const e=Math.max(0,Math.min(r.duration-.025,A*r.duration));const nr=bildnr(e);
   bildzeit(e===0?0:nr===u[p].count-1?r.duration-.025:swBuffer?(nr+.04)/25:Math.min((nr+.74)/25,Math.max(e,(nr+.04)/25)))}function v(e,t=0){if(p!==e){p=e;const i=u[e];V.src="./"+i.cover,V.alt=o(i.label),r.poster="./"+i.cover,oe.forEach((a,n)=>a.setAttribute("aria-pressed",n===e)),r.classList.remove("ready"),swSource(r,fuehrung.datei(e)),r.setAttribute("aria-label",o(i.label)),l("nr").textContent=b(e+1)+" / "+b(u.length)}A=t,M(t),z()}let swLocal='',swRequest=null;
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
 const movie=r;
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
function x(){swEpoch++;swResume=false;const lief=y;y=!1;r.pause();
   if(lief&&!r.ended&&!r.seeking&&r.readyState>=1&&Number.isFinite(r.duration)&&r.duration>0)
    A=m=Math.max(0,Math.min(1,r.currentTime/r.duration));
   clearTimeout(suchlauf);suchlauf=0;angefordert=-1;
   F.textContent="\u25B6\uFE0E "+o("Start|Lecture|Avvia|Play"),M(m)}async function Y(){
   if(m>=.997&&m<1){
    fuehrung.filmziel(p,1,false);return;
   }else if(m>=1){
    A=0;M(0);
    // Die einzige Flugdatei ist bereits geladen. Beim Neustart den
    // vorhandenen Film zurückspulen und den Puffer erhalten.
    if(r.error||r.readyState<1)swSource(r,fuehrung.datei(p));else r.currentTime=0;
   }else if(suchlauf){
    clearTimeout(suchlauf);suchlauf=0;
    if(r.readyState>=1&&!r.seeking)r.currentTime=angefordert;
   }
   F.textContent="\u2161 "+o("Pause|Pause|Pausa|Pause"),y=!0,M(m);const ticket=++swEpoch;
if(r.swReady)await r.swReady;
if(ticket!==swEpoch||!y)return;

swQuiet=performance.now()+180;
try{await r.play()}catch(err){if(y&&ticket===swEpoch){if(err.name==="AbortError"&&document.visibilityState==="visible"){try{await r.play();return}catch{}}
if(ticket===swEpoch)x()}}}function P(e){x(),scrollTo({top:Math.ceil(Math.min(1,e)*(H.offsetHeight-innerHeight)),behavior:"instant"}),O=scrollY}F.onclick=()=>y?x():Y();r.oncanplay=z;r.onloadedmetadata=()=>{angefordert=-1;z()};r.onseeked=()=>{r.classList.add("ready"),z()};r.onloadeddata=()=>{r.classList.add("ready"),z()};r.ontimeupdate=()=>{y&&r.duration&&(A=r.currentTime/r.duration,M(A))};r.onended=()=>{if(!y)return;if(p<u.length-1){let e=p+1;P(e/u.length),v(e),Y()}else A=1,x(),M(1)};g.setAttribute("aria-label",o("Filmposition|Position du film|Posizione del film|Film position"));g.oninput=()=>{let e=g.value/1e3,t=p;fuehrung.filmziel(t,e,false)};l("hop").onclick=()=>{fuehrung.auswahl()};l("top").onclick=()=>{fuehrung.filmziel(0),F.focus({preventScroll:true})};const re=e=>{let t=Math.min(u.length-1,Math.max(0,p+e));fuehrung.filmziel(t)};addEventListener("keydown",e=>{e.target.matches("input,select,button,textarea")||scrollY>H.offsetHeight-innerHeight+10||l("light").open||[" ","ArrowRight","ArrowLeft"].includes(e.key)&&(e.preventDefault(),e.key===" "?F.click():u.length>1?re(e.key==="ArrowRight"?1:-1):(g.value=+g.value+(e.key==="ArrowRight"?50:-50),g.dispatchEvent(new Event("input"))))});function U(){I=!1;
   if(scrollY>H.offsetHeight-innerHeight+2){O=scrollY;if(y)x();return}
   if(fuehrung.ruhe()||(y&&(performance.now()<swQuiet||Math.abs(scrollY-O)<4))||Math.abs(scrollY-O)<1)return;let e=Math.min(1,scrollY/Math.max(1,H.offsetHeight-innerHeight));O=scrollY,y&&x();let t=Math.min(u.length-1,Math.max(0,Math.floor(e*u.length)));v(t,Math.min(1,Math.max(0,e*u.length-t)))}addEventListener("scroll",()=>{I||(requestAnimationFrame(U),I=!0)},{passive:!0});H.style.height=100+Math.min(620,Math.max(160,u.length*144))+"svh";v(0);x();U();function W(e,t=""){const i=d("article",l("scenes"),"","block"),a=d("div",i),n=d("div",i,"","panel");d("h3",a,o(e)),t&&d("p",a,o(t));const s=d("div",a,"","choices"),c=d("div",n,"","picture");return{left:a,right:n,choices:s,pic:c,title:o(e)}}function se(e,t,i){const a=d("img",e);return a.alt=i,a.src=typeof t=="string"?t:j[t],a.loading="lazy",a}function le(e,t,i,a=0){const n=t.map((c,f)=>N(e,c,()=>s(f)));function s(c){n.forEach((f,w)=>f.setAttribute("aria-pressed",c===w)),i(c,t[c])}return s(a),n}function G(e,t,i,a=""){let n=W(e,a),s=o(t).split(","),c=se(n.pic,i[0],s[0]);return le(n.choices,s,(f,w)=>{c.src=j[i[f]],c.alt=w}),n}const ce=o("Keine Buchung oder Zahlung. Ihre Eingaben bleiben auf dieser Seite. \xDCber \xABAnfrage\xBB \xF6ffnen Sie den Kontakt.|Aucune r\xE9servation ni paiement. Les donn\xE9es restent sur cette page. Le bouton \xAB Demande \xBB ouvre le contact.|Nessuna prenotazione o pagamento. I dati restano su questa pagina. \xABRichiesta\xBB apre il contatto.|No booking or payment takes place. Your entries remain on this page. Enquiry opens the contact option.");h("sample",_+" \xB7 Swisseroo");h("hint",ce);h("calc","Musterrechnung|Exemple de calcul|Esempio di calcolo|Sample estimate");h("ask",ne+" \u2197\uFE0E");const ue=l("controls"),K=l("fields"),de=l("summary");let q=()=>{};ue.onsubmit=e=>{e.preventDefault(),ae()};function L(e,t,i="select"){const a=d("label",K,o(e)),n=d(i==="select"?"select":"input",a);return i==="select"?(Array.isArray(t)?t:o(t).split(",")).forEach((s,c)=>n.add(new Option(s,""+c))):(n.type=i,Object.assign(n,t)),n.oninput=n.onchange=()=>q(),n}
  function waldrain({t,el,bau,knopf,node,foto,namen,feld,sprache,tagwort,zeitwort,tarife,fuehrung,aktualisiere}){
 const lokal=['de-CH','fr-CH','it-CH','en-GB'][sprache];
 const kosten=n=>'CHF '+n.toLocaleString(lokal);
 const nummer=n=>String(n).padStart(2,'0');
 function gruppe(art,titel,bezeichnungen,beginn,bilder,beschreibung){
  const ort=bau(titel),texte=t(bezeichnungen).split(',');
  const bild=foto(ort.pic,beginn,'');
  const details=node('p',ort.left,'','motivtext');
  details.setAttribute('aria-live','polite');
  const auswahl=texte.map((name,i)=>knopf(ort.choices,name,()=>zeigen(i+1,true)));
  let wahl=1;
  function zeigen(n,klick=false){
   wahl=n;
   const i=n-1,src=namen[beginn+i];
   if(bild.getAttribute('src')!==src)bild.src=src;
   bild.alt=texte[i]+' · '+t(beschreibung[i]);
   details.textContent=t(beschreibung[i]);
   auswahl.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
   if(klick)fuehrung.melden('#'+art+'-'+n,true);
  }
  zeigen(1);
  const flug=knopf(ort.left,t('Im Rundflug zeigen|Voir dans le survol|Mostra nel sorvolo|Find in the flight'),()=>{
   fuehrung.filmziel(0,bilder[wahl-1]/1000);
   el('play').focus({preventScroll:true});
  });
  flug.className='flugziel';
  return {art,bereich:ort.left.parentNode,links:ort.left,wert:()=>wahl,setzen:zeigen};
 }
 const platz=gruppe('platz','Spielbahnen|Parcours|Percorso|Course',
  'Loch 1,Loch 7,Loch 12,Loch 18|Trou 1,Trou 7,Trou 12,Trou 18|Buca 1,Buca 7,Buca 12,Buca 18|Hole 1,Hole 7,Hole 12,Hole 18',
  0,[582,699,939,999],[
  'Gerade Spielbahn zwischen zwei Baumreihen.|Fairway rectiligne entre deux rangées d’arbres.|Fairway rettilineo tra due file di alberi.|Straight fairway between two rows of trees.',
  'Abschlag über den Teich zum Grün zwischen zwei Bunkern.|Départ au-dessus de l’étang vers le green entre deux bunkers.|Tiro sopra lo stagno verso il green tra due bunker.|Tee shot over the pond towards the green between two bunkers.',
  'Sandbunker vor dem Grün am Waldrand.|Bunkers devant le green en lisière de forêt.|Bunker davanti al green al margine del bosco.|Sand bunkers in front of the green at the edge of the woods.',
  'Blick vom Clubhaus über die letzte Bahn im Abendlicht.|Vue du club-house sur le dernier trou au soleil couchant.|Vista dalla club house sull’ultima buca al tramonto.|View from the clubhouse across the last hole in the evening light.'
 ]);
 const haus=gruppe('haus','Clubhaus|Pavillon|Club house|Clubhouse',
  'Aussenansicht,Lounge,Golfshop,Terrasse|Extérieur,Salon,Boutique,Terrasse|Esterno,Salone,Negozio,Terrazza|Exterior,Lounge,Pro shop,Terrace',
  4,[0,120,161,198],[
  'Vorfahrt und überdachter Eingang des Clubhauses.|Allée et entrée couverte du pavillon.|Vialetto e ingresso coperto della club house.|Driveway and covered clubhouse entrance.',
  'Sessel am Kamin gegenüber der Bar.|Fauteuils près de la cheminée face au bar.|Poltrone accanto al camino di fronte al bar.|Armchairs by the fireplace opposite the bar.',
  'Golfschläger, Taschen und Bekleidung neben dem Ausgang zur Terrasse.|Clubs, sacs et vêtements près de la sortie sur la terrasse.|Bastoni, sacche e abbigliamento vicino all’uscita sulla terrazza.|Clubs, bags and clothing by the doors to the terrace.',
  'Tische und Sonnenschirme mit Blick auf den Übungsplatz.|Tables et parasols donnant sur le terrain d’entraînement.|Tavoli e ombrelloni affacciati sul campo pratica.|Tables and parasols overlooking the practice area.'
 ]);
 const tafel=bau('Startzeiten und Preise|Départs et prix|Orari e prezzi|Tee times and prices',t('Musterpreise pro Person|Prix indicatifs par personne|Prezzi di esempio a persona|Sample prices per player'));
 tafel.pic.classList.add('preise');
 const texte=[
 '18 Löcher · Montag bis Donnerstag vor 15 Uhr|18 trous · lundi à jeudi avant 15 h|18 buche · da lunedì a giovedì prima delle 15|18 holes · Monday to Thursday before 3 pm',
 '18 Löcher · Freitag bis Sonntag vor 15 Uhr|18 trous · vendredi à dimanche avant 15 h|18 buche · da venerdì a domenica prima delle 15|18 holes · Friday to Sunday before 3 pm',
 '18 Löcher · Montag bis Donnerstag ab 15 Uhr|18 trous · lundi à jeudi dès 15 h|18 buche · da lunedì a giovedì dalle 15|18 holes · Monday to Thursday from 3 pm',
 '18 Löcher · Freitag bis Sonntag ab 15 Uhr|18 trous · vendredi à dimanche dès 15 h|18 buche · da venerdì a domenica dalle 15|18 holes · Friday to Sunday from 3 pm',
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
  return kurz?4:(n>=3?2:0)+(w===0||w>=5?1:0);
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
  // Mehrere Eingaben desselben Vorgangs ergeben genau einen Verlaufseintrag.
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
 for(const ort of [platz.links,haus.links,tafel.left]){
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
  platz,haus,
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
  waldrain({t:o,el:l,bau:W,knopf:N,node:d,foto:se,namen:j,feld:L,sprache:D,
   tagwort:$,zeitwort:ee,tarife:[79,109,49,65,49],fuehrung,aktualisiere:fn=>{q=fn}});
  })();
