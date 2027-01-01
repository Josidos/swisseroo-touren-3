"use strict";(()=>{const{n:B,tracks:u,img:z}=DATA,w=Math.max(0,["de","fr","it","en"].indexOf(new URLSearchParams(location.search).get("l"))),o=e=>e.includes("|")?e.split("|")[w]:e,s=e=>document.getElementById(e),d=(e,t,i="",a="")=>{const n=document.createElement(e);return a&&(n.className=a),n.textContent=i,t.append(n),n},V=(e,t,i)=>{const a=d("button",e,t);return a.type="button",a.onclick=i,a},g=(e,t)=>s(e).textContent=o(t),G=e=>"CHF "+Math.round(e).toLocaleString("de-CH"),b=e=>String(e).padStart(2,"0"),K=o("Auswahl|S\xE9lection|Selezione|Explore"),U=o("Muster|Exemple|Esempio|Demo"),X=o("Datum|Date|Data|Date"),Z=o("Uhrzeit|Heure|Ora|Time"),J=o("Zum Anfang|Au d\xE9but|All\u2019inizio|Back to top"),be=o("Vorher|Avant|Prima|Before"),ve=o("Nachher|Apr\xE8s|Dopo|After"),Q=o("Anfrage|Demande|Richiesta|Enquiry"),_=()=>parent.document.getElementById("anfrage").click();document.documentElement.lang=["de-CH","fr","it","en"][w];document.body.style.setProperty("--tone",DATA.tone);g("genre",DATA.topic[w]);g("type",DATA.title);g("sub",DATA.txt);g("stitle",DATA.topic[w]);g("hop",K+" \u2193");g("top","\u2191 "+J);let r=s("clip");const f=s("progress"),$=document.querySelector(".sticky"),C=s("film"),O=s("still"),P=s("play"),xe=matchMedia("(prefers-reduced-motion: reduce)").matches;let h=-1,A=0,v=!1,m=0;let H=!1,L=0;
  
  // Nur das unmittelbar folgende Kapitel vorladen. Bei Medien-Backends
  // ohne Zeitbereiche erst nach stabiler Wiedergabe und HAVE_ENOUGH_DATA.
  let vorrat=null;
  function vorbereiten(){
   if(!v||navigator.connection?.saveData||h>=u.length-1||r.error||
    !Number.isFinite(r.duration)||r.seeking)return;
   if(r.buffered.length){
    if(r.buffered.end(r.buffered.length-1)<r.duration-.08)return;
   }else if(!swBuffer||r.readyState!==4||r.currentTime<1.5||r.paused)return;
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
    if(v||r.seeking||zeit!==angefordert||r.readyState<1||versuche>=2)return;
    if(Math.floor(r.currentTime*25+1e-6)===Math.floor(zeit*25+1e-6)&&Math.abs(r.currentTime-zeit)<=(versuche ? .085 : .014))return;
    versuche++;r.currentTime=zeit;
   };
   if(!suchlauf){if(swBuffer)suchlauf=setTimeout(setzen,60);else setzen()}
  }
  
  const fuehrung=filmsteuerung({
    projekt:"folia-noir",erlaubt:/^(?:#film-[12](?:~(?:[1-9]\d{0,2}|1000))?|#(?:ton|folie)-[1-5]|#paket-[1-3][1-3][1-5])(?:~d[1-3][1-3][1-5][1-5]-\d{8}-[0-4](?:~v[1-5][1-5])?)?$/,t:o,el:s,btn:V,tracks:u,
    v:r,bar:f,lead:$,frame:C,still:O,stop:k,start:I,jump:S,setTrack:x,
    lesen:()=>({track:h,live:v,current:m,desired:A}),anker:()=>L=scrollY,
    original:()=>_(),speicher:()=>swBuffer,quelle:swSource
  });
  function filmsteuerung({projekt,erlaubt,t,el,btn,tracks,v,bar,lead,frame,still,stop,start,jump,setTrack,lesen,anker,original,speicher,quelle}){
 if('scrollRestoration' in history)history.scrollRestoration='manual';
 const urspruenge=[location.origin,'https://swisseroo.ch','https://www.swisseroo.ch'];
 const ref=document.referrer?new URL(document.referrer).origin:'';
 let ziel=urspruenge.includes(ref)?ref:location.origin;
 let eigeneWahl=false,ort='',folge=0,bereit=false,abgleich=0,sperre=false,letzteZeit=0;
 const gueltig=h=>typeof h==='string'&&(h===''||erlaubt.test(h));
 const ruhe=()=>sperre||performance.now()<abgleich;
 let entwurf;const melden=(h,wahl=false)=>{if(bereit&&!sperre)h=entwurf.ergaenzen(h);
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
   bereit=false;ort=h;h=entwurf.lesen(h);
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
  
const ee=u.map((e,t)=>V(s("chapters"),o(e.label),()=>{fuehrung.filmziel(t)}));function anteil(){
   return m>=.995&&m<1?(Math.min(999,Math.round(m*1000))/10).toFixed(1).replace('.',w===1||w===2?',':'.'):Math.round(m*100);
  }
  function M(e){m=Math.min(1,Math.max(0,e)),f.value=1e3*m,s("counter").textContent=b(h+1)+" / "+b(u.length)+" \xB7 "+anteil()+" %";let t=u[h],i=t.stops.length?t.stops:[0,t.count-1],a=i.filter(l=>l<=Math.min(t.count-1,Math.floor(m*t.count+1e-6))).length,n=o(t.label)+" \xB7 "+b(a)+" / "+b(i.length);B===35&&(n+=" \xB7 "+b(Math.floor(m*(t.count-1)/25))+" s"),B===37&&h===0&&(n=o("Woche|Semaine|Settimana|Week")+" "+a),s("step").textContent=n,f.setAttribute("aria-valuetext",n+" \xB7 "+anteil()+" %"),$.classList.toggle("compact",v||m>.035||h>0);f.style.setProperty("--filmstand",f.valueAsNumber/10+"%");fuehrung.fortschritt()}function F(){if(v||r.readyState<1||!Number.isFinite(r.duration)||r.seeking)return;const e=Math.max(0,Math.min(r.duration-.025,A*r.duration));const nr=Math.floor(e*25+1e-6);
   bildzeit(e===0?0:nr===u[h].count-1?r.duration-.025:swBuffer?(nr+.08)/25:Math.min((nr+.74)/25,Math.max(e,(nr+.04)/25)))}let zurueckgestellt=false;
  function x(e,t=0){
   if(h!==e||zurueckgestellt){
    zurueckgestellt=h<0&&/^#(?:ziel-)?(?:ton-|folie-|paket-|film-2)/.test(location.hash);
    h=e;const i=u[e];O.src="./"+i.cover,O.alt=o(i.label),r.poster="./"+i.cover,ee.forEach((a,n)=>a.setAttribute("aria-pressed",n===e)),r.classList.remove("ready"),zurueckgestellt||swSource(r,fuehrung.datei(e)),r.setAttribute("aria-label",o(i.label)),s("nr").textContent=b(e+1)+" / "+b(u.length)}A=t,M(t),F()}let swLocal='',swRequest=null;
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
  if(document.hidden){swResume=v&&!movie.ended;if(swResume)movie.pause()}
  else if(swResume&&v&&!movie.ended){swResume=false;const t=swEpoch;movie.play().catch(()=>{if(t===swEpoch)k()})}
 });
 document.addEventListener('pause',event=>{
  const movie=event.target;
  if(movie!==document.getElementById('clip')||document.hidden||movie.ended||!movie.paused||!swActive())return;
  const epoch=swEpoch;
  setTimeout(()=>{if(movie!==document.getElementById('clip')||epoch!==swEpoch||document.hidden||movie.ended||!movie.paused||!swActive())return;movie.play().catch(()=>{if(epoch===swEpoch)k()})},230);
 },true);
 function swActive(){return v}
}
function k(){swEpoch++;swResume=false;const lief=v;v=!1;r.pause();
   if(lief&&!r.ended&&!r.seeking&&r.readyState>=1&&Number.isFinite(r.duration)&&r.duration>0)
    A=m=Math.max(0,Math.min(1,r.currentTime/r.duration));
   clearTimeout(suchlauf);suchlauf=0;angefordert=-1;
   P.textContent="\u25B6\uFE0E "+o("Start|Lecture|Avvia|Play"),M(m)}async function I(){
   if(zurueckgestellt)x(h,m);
   if(m>=.997&&m<1){
    if(h===u.length-1){fuehrung.filmziel(h,1,false);return}
    fuehrung.filmziel(h+1,0,false);
   }else if(m>=1){
    A=0;M(0);
    if(swBuffer)swSource(r,fuehrung.datei(h));else r.currentTime=0;
   }
   P.textContent="\u2161 "+o("Pause|Pause|Pausa|Pause"),v=!0,M(m);const ticket=++swEpoch;
if(r.swReady)await r.swReady;
if(ticket!==swEpoch||!v)return;

swQuiet=performance.now()+180;
try{await r.play()}catch(err){if(v&&ticket===swEpoch){if(err.name==="AbortError"&&document.visibilityState==="visible"){try{await r.play();return}catch{}}
if(ticket===swEpoch)k()}}}function S(e){k(),scrollTo({top:Math.ceil(Math.min(1,e)*(C.offsetHeight-innerHeight)),behavior:"instant"}),L=scrollY}P.onclick=()=>v?k():I();r.oncanplay=F;r.onloadedmetadata=()=>{angefordert=-1;F()};r.onseeked=()=>{r.classList.add("ready"),F()};r.onloadeddata=()=>{r.classList.add("ready"),F()};r.ontimeupdate=()=>{v&&r.duration&&(A=r.currentTime/r.duration,M(A))};r.onended=()=>{if(!v)return;if(h<u.length-1){let e=h+1;S(e/u.length),x(e),I()}else A=1,k(),M(1)};f.setAttribute("aria-label",o("Filmposition|Position du film|Posizione del film|Film position"));f.oninput=()=>{let e=f.value/1e3,t=h;fuehrung.filmziel(t,e,false)};s("hop").onclick=()=>{fuehrung.auswahl()};s("top").onclick=()=>{fuehrung.filmziel(0)};const te=e=>{let t=Math.min(u.length-1,Math.max(0,h+e));fuehrung.filmziel(t)};addEventListener("keydown",e=>{e.target.matches("input,select,button,textarea")||scrollY>C.offsetHeight-innerHeight+10||s("light").open||[" ","ArrowRight","ArrowLeft"].includes(e.key)&&(e.preventDefault(),e.key===" "?P.click():u.length>1?te(e.key==="ArrowRight"?1:-1):(f.value=+f.value+(e.key==="ArrowRight"?50:-50),f.dispatchEvent(new Event("input"))))});function j(){H=!1;
   if(scrollY>C.offsetHeight-innerHeight+2){L=scrollY;if(v)k();return}
   if(fuehrung.ruhe()||(v&&(performance.now()<swQuiet||Math.abs(scrollY-L)<4))||Math.abs(scrollY-L)<1)return;let e=Math.min(1,scrollY/Math.max(1,C.offsetHeight-innerHeight));L=scrollY,v&&k();let t=Math.min(u.length-1,Math.max(0,Math.floor(e*u.length)));x(t,Math.min(1,Math.max(0,e*u.length-t)))}addEventListener("scroll",()=>{H||(requestAnimationFrame(j),H=!0)},{passive:!0});C.style.height=100+Math.min(620,Math.max(160,u.length*144))+"svh";x(0);k();j();function N(e,t=""){const i=d("article",s("scenes"),"","block"),a=d("div",i),n=d("div",i,"","panel");d("h3",a,o(e)),t&&d("p",a,o(t));const l=d("div",a,"","choices"),c=d("div",n,"","picture");return{left:a,right:n,choices:l,pic:c,title:o(e)}}function W(e,t,i){const a=d("img",e);return a.alt=i,a.src=typeof t=="string"?t:z[t],a.loading="lazy",a}function ne(e,t,i,a,n,l,c=1){const p=d("input",e);return Object.assign(p,{type:"range",min:t,max:i,step:c,value:a}),p.setAttribute("aria-label",n),p.oninput=()=>l(+p.value),p.oninput(),p}function ie(e,t,i,a=0){const n=t.map((c,p)=>V(e,c,()=>l(p)));function l(c){n.forEach((p,T)=>p.setAttribute("aria-pressed",c===T)),i(c,t[c])}return l(a),n}function ae(e,t,i,a=""){let n=N(e,a),l=o(t).split(","),c=W(n.pic,i[0],l[0]);return ie(n.choices,l,(p,T)=>{c.src=z[i[p]],c.alt=T}),n}const oe=o("Keine Buchung oder Zahlung. Ihre Eingaben bleiben auf dieser Seite. \xDCber \xABAnfrage\xBB \xF6ffnen Sie den Kontakt.|Aucune r\xE9servation ni paiement. Les donn\xE9es restent sur cette page. Le bouton \xAB Demande \xBB ouvre le contact.|Nessuna prenotazione o pagamento. I dati restano su questa pagina. \xABRichiesta\xBB apre il contatto.|No booking or payment takes place. Your entries remain on this page. Enquiry opens the contact option.");g("sample",U+" \xB7 Swisseroo");g("hint",oe);g("calc","Musterrechnung|Exemple de calcul|Esempio di calcolo|Sample estimate");g("ask",Q+" \u2197\uFE0E");const re=s("controls"),le=s("fields"),se=s("summary");let R=()=>{};re.onsubmit=e=>{e.preventDefault(),_()};function D(e,t,i="select"){const a=d("label",le,o(e)),n=d(i==="select"?"select":"input",a);return i==="select"?(Array.isArray(t)?t:o(t).split(",")).forEach((l,c)=>n.add(new Option(l,""+c))):(n.type=i,Object.assign(n,t)),n.oninput=n.onchange=()=>R(),n}const E=e=>e.selectedIndex;function ce(e=!1){const t=new Date,i=[];for(let l=0;l<7;l++){const c=new Date(t);c.setDate(t.getDate()+l),i.push(c)}const a=D(X,i.map(l=>l.toLocaleDateString(["de-CH","fr-CH","it-CH","en-GB"][w],{weekday:"short",day:"numeric",month:"short"}))),n=D(Z,e?["08:10","09:20","11:40","15:15","16:30"]:["08:00","10:00","13:30","16:00"]);return()=>({weekday:i[E(a)].getDay(),late:E(n)>2,value:a.selectedOptions[0].text+" \xB7 "+n.selectedOptions[0].text})}const ke=o("Musterpreis|Prix indicatif|Prezzo di esempio|Sample price"),ue=o("Fahrzeug|V\xE9hicule|Veicolo|Vehicle"),de=o("Limousine,Kombi,Gel\xE4ndewagen|Berline,Break,4\xD74|Berlina,Familiare,Fuoristrada|Saloon,Estate,SUV"),pe=o("Paket|Formule|Pacchetto|Package"),he=(e,t="")=>se.textContent=(t?t+" \xB7 ":"")+G(e);
  // Die Beispiele bieten sieben Kalendertage ab dem nächsten möglichen Tag an.
// Eine abgelaufene Zeit darf nicht still in einen anderen Termin übergehen.
function filmtermin({feld,t,sprache,tagwort,zeitwort,aenderung}){
 const region=['de-CH','fr-CH','it-CH','en-GB'][sprache];
 const ort=t('Schweiz|Suisse|Svizzera|Switzerland');
 const tag=feld(tagwort,[]),zeit=feld(zeitwort+' · '+ort,[]);
 const stunden=['08:00','10:00','13:30','16:00'];
 const zonenuhr=new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Zurich',year:'numeric',month:'2-digit',day:'2-digit',hourCycle:'h23',hour:'2-digit',minute:'2-digit'});
 const format=new Intl.DateTimeFormat(region,{timeZone:'UTC',weekday:'short',year:'numeric',month:'short',day:'numeric'});
 const bitte=t('Zeit neu wählen|Choisir une heure|Scegliere un orario|Choose a time');
 const abgelaufen=t('Der Beispieltermin ist verstrichen. Wählen Sie eine neue Zeit.|L’heure indiquée est passée. Choisissez une nouvelle heure.|L’orario indicato è passato. Scelga un nuovo orario.|The sample time has passed. Please choose a new time.');
 let stand='',wecker;
 zeit.required=true;
 function jetzt(){
  const [datum,uhr]=zonenuhr.format(new Date()).split(' ');
  const heute=datum.replaceAll('-',''),bis=stunden.filter(h=>h<=uhr).length;
  return {datum,heute,bis,kennung:heute+'-'+bis};
 }
 function aufbauen(datum,wunsch,start=false){
  const aktuell=jetzt();
  if(stand!==aktuell.kennung){
   stand=aktuell.kennung;
   const basis=Date.parse(aktuell.datum+'T12:00:00Z');
   tag.replaceChildren();
   for(let k=+(aktuell.bis===stunden.length);tag.length<7;k++){
    const d=new Date(basis+86400000*k);
    tag.add(new Option(format.format(d),d.toISOString().slice(0,10).replaceAll('-','')));
   }
  }
  if(datum&&Array.from(tag.options).some(e=>e.value===datum))tag.value=datum;
  const moeglich=stunden.slice(tag.value===aktuell.heute?aktuell.bis:0);
  const gueltig=(!datum||tag.value===datum)&&moeglich.includes(wunsch);
  const werte=moeglich.map(s=>new Option(s,s));
  if(!start&&!gueltig)werte.unshift(new Option(bitte,''));
  zeit.replaceChildren(...werte);
  if(gueltig)zeit.value=wunsch;
  zeit.setAttribute('aria-invalid',String(!zeit.value));
 }
 function pruefen(){
  if(stand===jetzt().kennung)return false;
  aufbauen(tag.value,zeit.value);return true;
 }
 function abgleich(){
  clearTimeout(wecker);
  if(pruefen())aenderung();
  wecker=setTimeout(abgleich,60030-Date.now()%60000);
 }
 aufbauen(null,null,true);
 tag.oninput=tag.onchange=()=>{aufbauen(tag.value,zeit.value);aenderung()};
 zeit.oninput=zeit.onchange=()=>{zeit.setAttribute('aria-invalid',String(!zeit.value));aenderung()};
 addEventListener('pageshow',abgleich);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)abgleich()});
 abgleich();
 return {
  pruefen,abgelaufen,zeit,
  wert:()=>[tag.value,stunden.indexOf(zeit.value)+1].join('-'),
  setzen:(datum,nr)=>aufbauen(String(datum),stunden[nr-1]),
  text:()=>zeit.value?tag.selectedOptions[0].text+' · '+zeit.value+' ('+ort+')':''
 };
}
  function folia({t,el,block,knopf,regler,wahl,liste,lang,datum,zeit,aktualisiere,fahrzeug,typen,paket,fuehrung}){
 const sprache=['de-CH','fr-CH','it-CH','en-GB'][lang];
 const kennung='swisseroo:folia-noir:beispiel';
 let alt={};
 try{alt=JSON.parse(sessionStorage.getItem(kennung))||{}}catch{}
 const index=(wert,bis,start=0)=>Number.isInteger(wert)&&wert>=0&&wert<=bis?wert:start;
 const notiz=(e,s='',css='erlaeuterung')=>{
  const p=document.createElement('p');p.textContent=t(s);p.className=css;e.append(p);return p;
 };
 const auto=liste(fahrzeug,typen);
 const art=liste(paket,'Tönung,Keramikfolie,Vollfolierung|Teinte,Film céramique,Habillage complet|Oscuramento,Film ceramico,Applicazione integrale|Tint,Ceramic film,Full wrap');
 // Ohne eigene Wahl gilt das Fahrzeug im Bild: Geländewagen bei der Tönung, Limousine bei der Folierung.
 let selbst=Number.isInteger(alt.auto);for(const e of ['input','change'])auto.addEventListener(e,()=>{selbst=true},true);
 auto.selectedIndex=index(alt.auto,2);art.selectedIndex=index(alt.art,2);
 let stufe=index(alt.stufe,4,1),farbe=index(alt.farbe,4),aktiv=false;
 const farben=t('Weiss,Schwarz,Grau,Rot,Violett|Blanc,Noir,Gris,Rouge,Violet|Bianco,Nero,Grigio,Rosso,Viola|White,Black,Grey,Red,Violet').split(',');
 const skala=t('Hellste Stufe,Hell,Mittel,Dunkel,Dunkelste Stufe|Très clair,Clair,Moyen,Foncé,Très foncé|Molto chiaro,Chiaro,Medio,Scuro,Molto scuro|Lightest,Light,Medium,Dark,Darkest').split(',');
 const ton=block('Scheibentönung|Teinte des vitres|Oscuramento vetri|Window tint','Fünf Ansichten am Geländewagen. Die Stufen zeigen den optischen Eindruck.|Cinq vues du 4×4 pour comparer l’effet visuel de chaque teinte.|Cinque viste del fuoristrada per confrontare l’effetto visivo delle tinte.|Five views of the SUV show how each tint looks.');
 const folie=block('Folierung|Habillage|Pellicola|Wrap','Wählen Sie eine Farbe an der Limousine. Die Rechnung wechselt zur Vollfolierung.|Choisissez une couleur sur la berline. Le calcul passe à l’habillage complet.|Scelga un colore sulla berlina. Il calcolo passa all’applicazione integrale.|Pick a colour on the saloon to see the full wrap estimate.');
 const stufenname=()=>skala[stufe]+' · '+(stufe+1)+' / 5';
 const bezug=[0,0];
 function motiv(sz,basis,auswahl,titel){
  const gruppe=basis?1:0;
  const name=i=>basis?farben[i]:skala[i];
  const foto=document.createElement('img');foto.loading='lazy';sz.pic.append(foto);
  if(!basis && CSS.supports('clip-path','polygon(0 0,100% 0,100% 100%)')){
   // Dieselbe Ansicht mit beiden Stossstangen. Die fünf Scheibentönungen bleiben Originalaufnahmen.
   const studio=new Image();
   studio.onload=()=>{
    const rahmen=document.createElement('span');
    rahmen.className='tonansicht';
    rahmen.style.backgroundImage='url("'+studio.src+'")';
    sz.pic.classList.add('tonweit');
    sz.pic.append(rahmen);
    rahmen.append(foto);
    ganz.textContent=t('Mehr Umgebung|Voir le décor|Mostra ambiente|Show surroundings');
   };
   const klein=innerWidth<=760;
   studio.onerror=()=>{studio.onerror=null;studio.src=klein?'media/v0.jpg':'klein/start0.webp'};
   studio.src=klein?'klein/start0.webp':'media/v0.jpg';
  }
  const leiste=document.createElement('div');leiste.className='werkzeuge';sz.right.append(leiste);
  const wert=document.createElement('output');wert.className='values';leiste.append(wert);
  let vorher=false;
  function imBlick(){
   const b=sz.right.getBoundingClientRect();
   if(b.top<0||b.bottom>innerHeight)
    sz.right.scrollIntoView({behavior:'instant',block:b.height<=innerHeight?'center':'end'});
  }
  const schalter=knopf(leiste,titel,()=>{
   vorher=!vorher;zeichnen();imBlick();
  });
  const ganz=knopf(leiste,t('Ganzes Bild|Image entière|Immagine intera|Whole image'),()=>{
   ganz.setAttribute('aria-pressed',String(sz.pic.classList.toggle('komplett')));imBlick();
  });
  ganz.setAttribute('aria-pressed','false');
  const merken=knopf(leiste,'',()=>{
   bezug[gruppe]=vorher?bezug[gruppe]:auswahl();
   vorher=false;zeichnen();imBlick();
   fuehrung.melden((basis?'#folie-':'#ton-')+(auswahl()+1),true);
  });
  function zeichnen(){
   const ref=bezug[gruppe],i=vorher?ref:auswahl(),nr=basis+i;
   const zurueck=t('Zur Auswahl|Revoir mon choix|Torna alla scelta|Back to selection');
   schalter.textContent=vorher?zurueck:ref?t('Vergleich|Comparer|Confronta|Compare')+' · '+name(ref):titel;
   merken.textContent=t('Als Vergleich merken|Garder pour comparer|Salva per confronto|Set as reference');
   merken.disabled=vorher||auswahl()===ref;
   schalter.setAttribute('aria-pressed',String(vorher));
   schalter.disabled=auswahl()===ref;
   foto.alt=(basis?t('Limousine|Berline|Berlina|Saloon'):t('Geländewagen|4×4|Fuoristrada|SUV'))+' · '+(basis?farben[i]:skala[i]);
   foto.onerror=()=>{foto.onerror=null;foto.src=DATA.img[nr]};
   foto.src='klein/b'+nr+'.webp';
   wert.textContent=vorher?t('Vergleich|Comparaison|Confronto|Reference')+' · '+name(ref)+' / '+t('Auswahl|Choix|Scelta|Selection')+' · '+name(auswahl()):(basis?farben[i]:stufenname());
  }
  return ()=>{vorher=false;zeichnen()};
 }
 const glasbild=motiv(ton,0,()=>stufe,t('Hellste Stufe zeigen|Voir la teinte la plus claire|Mostra la tinta più chiara|Show lightest tint'));
 const lackbild=motiv(folie,5,()=>farbe,t('Weiss zeigen|Voir en blanc|Mostra bianco|Show white'));
 const druecken=(e,n)=>[...e.children].forEach((b,i)=>b.setAttribute('aria-pressed',String(i===n)));
 const glas=(n,waehlen=false)=>{
  stufe=n;
  const e=ton.right.querySelector('input');
  e.value=n;e.setAttribute('aria-valuetext',stufenname());druecken(ton.choices,n);glasbild();
  if(aktiv&&waehlen){
   if(art.selectedIndex===2)art.selectedIndex=0;
   update();fuehrung.melden('#ton-'+(n+1),true);
  }
 };
 const schieber=regler(ton.right,0,4,stufe,ton.title,n=>glas(n,true));
 ton.pic.after(schieber);
 const stufen=wahl(ton.choices,skala.map((_,i)=>String(i+1)),i=>glas(i,true),stufe);
 stufen.forEach((e,i)=>e.setAttribute('aria-label',ton.title+' '+(i+1)+' · '+skala[i]));
 const lack=(n,waehlen=false)=>{
  farbe=n;druecken(folie.choices,n);lackbild();
  if(aktiv&&waehlen){
   art.selectedIndex=2;update();fuehrung.melden('#folie-'+(n+1),true);
  }
 };
 const folien=wahl(folie.choices,farben,i=>lack(i,true),farbe);
 folien.forEach((e,i)=>e.style.setProperty('--muster',['#fff','#1c1b20','#848587','#bc1d23','#6c45ae'][i]));
 const kombi=()=>100*(auto.selectedIndex+1)+10*(art.selectedIndex+1)+(art.selectedIndex===2?farbe:stufe)+1;
 const preise=[];
 for(const sz of [ton,folie]){
  const preis=knopf(sz.left,t('Musterpreis anzeigen|Voir le prix indicatif|Vedi prezzo di esempio|Show sample price'),()=>{
   if(sz===folie)art.selectedIndex=2;
   else if(art.selectedIndex===2)art.selectedIndex=0;
   update();fuehrung.vorOrt(el('plan'),'#paket-'+kombi());
   auto.focus({preventScroll:true});
  });
  preis.className='rechnen';preise.push(preis);
 }
 notiz(el('plan').querySelector('.group'),'Das Fahrzeug bestimmt die Preisklasse. Die Bilder bleiben gleich. Die Beispielzeiten gelten für die Schweiz.|Le véhicule détermine le tarif. Les images restent identiques. Les horaires sont indiqués à titre d’exemple, à l’heure suisse.|Il veicolo determina la tariffa. Le immagini restano invariate. Gli orari di esempio seguono l’ora svizzera.|Vehicle type sets the price bracket. The example images stay the same. Sample appointments use Swiss time.');
 const ausgewaehlt=e=>e.selectedOptions[0].text;
 const anzeige=notiz(el('controls'),'','auswahl');el('controls').prepend(anzeige);
 anzeige.setAttribute('aria-live','polite');
 const betrag=i=>'CHF '+Math.round([299,449,3200][i]*[1,1.1,1.2][auto.selectedIndex]).toLocaleString(sprache);
 const term=filmtermin({feld:liste,t,sprache:lang,tagwort:datum,zeitwort:zeit,aenderung:()=>{
  update();if(aktiv)fuehrung.melden('#paket-'+kombi());
 }});
 if(typeof alt.datum==='string'&&/^\d{4}-\d{1,2}-\d{1,2}$/.test(alt.datum)){
  const tag=alt.datum.split('-').map(z=>z.padStart(2,'0')).join('');
  term.setzen(tag,['','08:00','10:00','13:30','16:00'].indexOf(alt.zeit));
 }else if(typeof alt.termin==='string'&&/^\d{8}-[0-4]$/.test(alt.termin)){
  term.setzen(...alt.termin.split('-'));
 }
 function update(){
  term.pruefen();
  if(!selbst)auto.selectedIndex=art.selectedIndex===2?0:2;
  const tarif=art.selectedIndex;
  const wagen=ausgewaehlt(auto);
  // Der Preis gilt für das im Formular gewählte Fahrzeug, die Bilder zeigen je Abschnitt ein anderes.
  const klasse=t('Ihr Fahrzeug: |Votre véhicule : |Il Suo veicolo: |Your vehicle: ');
  anzeige.textContent=klasse+wagen+' · '+ausgewaehlt(art)+' · '+(tarif===2?farben[farbe]:stufenname());
  preise.forEach((taste,k)=>{
   const i=k?2:tarif===1?1:0;
   taste.textContent=t('Musterpreis|Prix indicatif|Prezzo di esempio|Sample price')+' · '+betrag(i);
   const info=klasse+wagen+' · '+art.options[i].text+' · '+(k?farben[farbe]:stufenname());
   taste.dataset.wahl=info;
   taste.setAttribute('aria-label',taste.textContent+' · '+info);
  });
  const text=term.text();
  el('summary').textContent=(text?text+'\n':'')+betrag(tarif);
  el('result').textContent=text?'':term.abgelaufen;
  try{sessionStorage.setItem(kennung,JSON.stringify({auto:selbst?auto.selectedIndex:null,art:tarif,stufe,farbe,termin:term.wert()}))}catch{}
 }
 el('controls').onsubmit=e=>e.preventDefault();
 aktualisiere(()=>{update();fuehrung.melden('#paket-'+kombi())});
 // Die Adresse speichert nur Listenpositionen und die fiktive Beispielzeit.
 // Ein altes Ziel ohne Zusatz bleibt direkt aufrufbar.
 let mitWerten=false,letzteAdresse='';
 const entwurf={
  ergaenzen(h){
   const w=[auto.selectedIndex,art.selectedIndex,stufe,farbe].map(i=>i+1).join('');
   const ref=bezug.some(Boolean)?'~v'+(bezug[0]+1)+(bezug[1]+1):'';
   letzteAdresse=h+'~d'+w+'-'+term.wert()+ref;
   return letzteAdresse;
  },
  lesen(h){
   const [ort,rest]=h.split('~d');
   mitWerten=!!rest;
   if(rest){
    const [wert,ref]=rest.split('~v'),[wahl,tag,nr]=wert.split('-');
    // Beim Drehen wird die eigene Adresse nochmals gelesen. Das ist keine Fahrzeugwahl.
    if(h!==letzteAdresse)selbst=true;
    auto.selectedIndex=wahl[0]-1;art.selectedIndex=wahl[1]-1;
    bezug[0]=ref?ref[0]-1:0;bezug[1]=ref?ref[1]-1:0;
    glas(wahl[2]-1);lack(wahl[3]-1);
    term.setzen(tag,nr);update();
   }
   return ort;
  }
 };
 update();aktiv=true;
 fuehrung.verbinden([
  {art:'ton',bereich:ton.left.parentNode,wert:()=>stufe+1,setzen:n=>{
   if(!mitWerten&&art.selectedIndex===2)art.selectedIndex=0;
   glas(n-1);update();
  }},
  {art:'folie',bereich:folie.left.parentNode,wert:()=>farbe+1,setzen:n=>{
   if(!mitWerten)art.selectedIndex=2;
   lack(n-1);update();
  }},
  {art:'paket',bereich:el('plan'),wert:kombi,setzen:n=>{
   if(!mitWerten)selbst=true;
   auto.selectedIndex=Math.floor(n/100)-1;art.selectedIndex=Math.floor(n/10)%10-1;
   if(art.selectedIndex===2)lack(n%10-1);else glas(n%10-1);
   update();
  }}
 ],entwurf);
 // In WebKit kann nach dem Zurückspulen trotz Zeit null ein späteres Bild stehen bleiben.
 // Bei Reglerstand null das zugehörige Startbild zeigen, bis der Film wieder läuft.
 const reglerFilm=el('progress'),standbild=el('still');
 function amAnfang(){
  const film=el('clip');
  film.style.opacity=film.paused&&reglerFilm.valueAsNumber===0&&standbild.complete&&standbild.naturalWidth?'0':'';
 }
 new MutationObserver(amAnfang).observe(reglerFilm,{attributes:true,attributeFilter:['aria-valuetext']});
 // Auch vorgepufferte Kapitel können das Videoelement ersetzen.
 for(const typ of ['play','pause'])document.addEventListener(typ,e=>{
  if(e.target===el('clip'))amAnfang();
 },true);
 standbild.addEventListener('load',amAnfang);
 amAnfang();
 // Beim Drehen die Ganzansicht mit derselben Taste samt Symbol und Beschriftung beenden.
 const einpassen=el('einpassen');
 matchMedia('(orientation: portrait)').addEventListener('change',e=>{
  if(e.matches&&einpassen.getAttribute('aria-pressed')==='true')einpassen.click();
 });
}
  folia({t:o,el:s,block:N,knopf:V,regler:ne,wahl:ie,liste:D,lang:w,datum:X,zeit:Z,
    aktualisiere:fn=>{R=fn},fahrzeug:ue,typen:de,paket:pe,fuehrung});
  })();
