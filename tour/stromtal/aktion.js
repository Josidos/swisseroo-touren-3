"use strict";(()=>{const{n:H,tracks:l,img:V}=DATA,S=Math.max(0,["de","fr","it","en"].indexOf(new URLSearchParams(location.search).get("l"))),n=e=>e.includes("|")?e.split("|")[S]:e,s=e=>document.getElementById(e),c=(e,t,a="",i="")=>{const r=document.createElement(e);return i&&(r.className=i),r.textContent=a,t.append(r),r},B=(e,t,a)=>{const i=c("button",e,t);return i.type="button",i.onclick=a,i},h=(e,t)=>s(e).textContent=n(t),j=e=>"CHF "+Math.round(e).toLocaleString("de-CH"),f=e=>String(e).padStart(2,"0"),N=n("Auswahl|S\xE9lection|Selezione|Explore"),Y=n("Muster|Exemple|Esempio|Demo"),G=n("Datum|Date|Data|Date"),W=n("Uhrzeit|Heure|Ora|Time"),K=n("Zum Anfang|Au d\xE9but|All\u2019inizio|Back to top"),ce=n("Vorher|Avant|Prima|Before"),ue=n("Nachher|Apr\xE8s|Dopo|After"),U=n("Anfrage|Demande|Richiesta|Enquiry"),X=()=>parent.document.getElementById("anfrage").click();document.documentElement.lang=["de-CH","fr","it","en"][S];document.body.style.setProperty("--tone",DATA.tone);h("genre",DATA.topic[S]);h("type",DATA.title);h("sub",DATA.txt);h("stitle",DATA.topic[S]);h("hop",N+" \u2193");h("top","\u2191 "+K);let o=s("clip");const g=s("progress"),Z=document.querySelector(".sticky"),E=s("film"),I=s("still"),C=s("play"),de=matchMedia("(prefers-reduced-motion: reduce)").matches;let d=-1,A=0,y=!1,p=0;let P=!1,z=0;
  
  // Nur das unmittelbar folgende Kapitel vorladen. Bei Medien-Backends
  // ohne Zeitbereiche erst nach stabiler Wiedergabe und HAVE_ENOUGH_DATA.
  let vorrat=null;
  function vorbereiten(){
   if(!y||navigator.connection?.saveData||d>=l.length-1||o.error||
    !Number.isFinite(o.duration)||o.seeking)return;
   if(o.buffered.length){
    if(o.buffered.end(o.buffered.length-1)<o.duration-.08)return;
   }else if(!swBuffer||o.readyState!==4||o.currentTime<1.5||o.paused)return;
   const url=fuehrung.datei(d+1);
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
   o=neu;fuehrung.spieler(neu);alt.replaceWith(neu);
   if(swBuffer&&alt.paused)setTimeout(()=>leeren(alt),250);
   else leeren(alt);
  }
  let angefordert=-1,versuche=0,suchlauf=0;
  function bildzeit(zeit){
   if(zeit!==angefordert){clearTimeout(suchlauf);suchlauf=0;angefordert=zeit;versuche=0}
   const setzen=()=>{
    suchlauf=0;
    if(y||o.seeking||zeit!==angefordert||o.readyState<1||versuche>=2)return;
    if(Math.floor(o.currentTime*25+1e-6)===Math.floor(zeit*25+1e-6)&&Math.abs(o.currentTime-zeit)<=(versuche ? .085 : .014))return;
    versuche++;o.currentTime=zeit;
   };
   if(!suchlauf){if(swBuffer)suchlauf=setTimeout(setzen,60);else setzen()}
  }
  
  const fuehrung=filmsteuerung({
   projekt:"stromtal",erlaubt:/^(?:#film-[1-3](?:~(?:[1-9]\d{0,2}|1000))?(?:![0-7](?:-[1-4]-\d{8}-[0-4])?)?|#strom-[0-7](?:![1-4]-\d{8}-[0-4])?|#termin-[1-4]-\d{8}-[0-4](?:![0-7])?)$/,t:n,el:s,btn:B,tracks:l,
   v:o,bar:g,lead:Z,frame:E,still:I,stop:b,start:O,jump:w,setTrack:v,
   lesen:()=>({track:d,live:y,current:p,desired:A}),anker:()=>z=scrollY,
   original:()=>X(),speicher:()=>swBuffer,quelle:swSource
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
  if(!bereit||sperre)return;
  h+=steuerung.zusatz(h);
  if(h===ort||!gueltig(h))return;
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
   const [ziel,werte]=h.split('!');
   steuerung.beispiel(ziel,werte);
   h=ziel;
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
  
const Q=l.map((e,t)=>B(s("chapters"),n(e.label),()=>{fuehrung.filmziel(t)}));function k(e){p=Math.min(1,Math.max(0,e)),g.value=1e3*p,s("counter").textContent=f(d+1)+" / "+f(l.length)+" \xB7 "+Math.round(p*100)+" %";let t=l[d],a=t.stops.length?t.stops:[0,t.count-1],i=a.filter(u=>u<=Math.min(t.count-1,Math.floor(p*t.count+1e-6))).length,r=n(t.label)+" \xB7 "+f(i)+" / "+f(a.length);H===35&&(r+=" \xB7 "+f(Math.floor(p*(t.count-1)/25))+" s"),H===37&&d===0&&(r=n("Woche|Semaine|Settimana|Week")+" "+i),s("step").textContent=r,g.setAttribute("aria-valuetext",r+" \xB7 "+Math.round(p*100)+" %"),Z.classList.toggle("compact",y||p>.035||d>0);fuehrung.fortschritt()}function D(){if(y||o.readyState<1||!Number.isFinite(o.duration)||o.seeking)return;const e=Math.max(0,Math.min(o.duration-.025,A*o.duration));bildzeit(e)}function v(e,t=0){if(d!==e){d=e;const a=l[e];I.src="./"+a.cover,I.alt=n(a.label),o.poster="./"+a.cover,Q.forEach((i,r)=>i.setAttribute("aria-pressed",r===e)),o.classList.remove("ready"),swSource(o,fuehrung.datei(e)),o.setAttribute("aria-label",n(a.label)),s("nr").textContent=f(e+1)+" / "+f(l.length)}A=t,k(t),D()}let swLocal='',swRequest=null;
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
  else if(swResume&&y&&!movie.ended){swResume=false;const t=swEpoch;movie.play().catch(()=>{if(t===swEpoch)b()})}
 });
 document.addEventListener('pause',event=>{
  const movie=event.target;
  if(movie!==document.getElementById('clip')||document.hidden||movie.ended||!movie.paused||!swActive())return;
  const epoch=swEpoch;
  setTimeout(()=>{if(movie!==document.getElementById('clip')||epoch!==swEpoch||document.hidden||movie.ended||!movie.paused||!swActive())return;movie.play().catch(()=>{if(epoch===swEpoch)b()})},230);
 },true);
 function swActive(){return y}
}
function b(){swEpoch++;swResume=false;const lief=y;y=!1;o.pause();
   if(lief&&!o.ended&&!o.seeking&&o.readyState>=1&&Number.isFinite(o.duration)&&o.duration>0)
    A=p=Math.max(0,Math.min(1,o.currentTime/o.duration));
   clearTimeout(suchlauf);suchlauf=0;angefordert=-1;
   C.textContent="\u25B6\uFE0E "+n("Start|Lecture|Avvia|Play"),k(p)}async function O(){(o.ended||p>=.997)&&(o.currentTime=0,A=0,k(0)),C.textContent="\u2161 "+n("Pause|Pause|Pausa|Pause"),y=!0,k(p);const ticket=++swEpoch;
if(o.swReady)await o.swReady;
if(ticket!==swEpoch||!y)return;

swQuiet=performance.now()+180;
try{await o.play()}catch(err){if(y&&ticket===swEpoch){if(err.name==="AbortError"&&document.visibilityState==="visible"){try{await o.play();return}catch{}}
if(ticket===swEpoch)b()}}}function w(e){b(),scrollTo({top:Math.ceil(Math.min(1,e)*(E.offsetHeight-innerHeight)),behavior:"instant"}),z=scrollY}C.onclick=()=>y?b():O();o.oncanplay=D;o.onloadedmetadata=()=>{angefordert=-1;D()};o.onseeked=()=>{o.classList.add("ready"),D()};o.onloadeddata=()=>{o.classList.add("ready"),D()};o.ontimeupdate=()=>{y&&o.duration&&(A=o.currentTime/o.duration,k(A))};o.onended=()=>{if(!y)return;if(d<l.length-1){let e=d+1;w(e/l.length),v(e),O()}else A=1,b(),k(1)};g.setAttribute("aria-label",n("Filmposition|Position du film|Posizione del film|Film position"));g.oninput=()=>{let e=g.value/1e3,t=d;fuehrung.filmziel(t,e,false)};s("hop").onclick=()=>{fuehrung.auswahl()};s("top").onclick=()=>{fuehrung.filmziel(0)};const J=e=>{let t=Math.min(l.length-1,Math.max(0,d+e));fuehrung.filmziel(t)};addEventListener("keydown",e=>{e.target.matches("input,select,button,textarea")||scrollY>E.offsetHeight-innerHeight+10||s("light").open||[" ","ArrowRight","ArrowLeft"].includes(e.key)&&(e.preventDefault(),e.key===" "?C.click():l.length>1?J(e.key==="ArrowRight"?1:-1):(g.value=+g.value+(e.key==="ArrowRight"?50:-50),g.dispatchEvent(new Event("input"))))});function q(){P=!1;
   if(scrollY>E.offsetHeight-innerHeight+2){z=scrollY;if(y)b();return}
   if(fuehrung.ruhe()||(y&&(performance.now()<swQuiet||Math.abs(scrollY-z)<4))||Math.abs(scrollY-z)<1)return;let e=Math.min(1,scrollY/Math.max(1,E.offsetHeight-innerHeight));z=scrollY,y&&b();let t=Math.min(l.length-1,Math.max(0,Math.floor(e*l.length)));v(t,Math.min(1,Math.max(0,e*l.length-t)))}addEventListener("scroll",()=>{P||(requestAnimationFrame(q),P=!0)},{passive:!0});E.style.height=100+Math.min(620,Math.max(160,l.length*144))+"svh";v(0);b();q();function _(e,t=""){const a=c("article",s("scenes"),"","block"),i=c("div",a),r=c("div",a,"","panel");c("h3",i,n(e)),t&&c("p",i,n(t));const u=c("div",i,"","choices"),x=c("div",r,"","picture");return{left:i,right:r,choices:u,pic:x,title:n(e)}}function R(e,t,a){const i=c("img",e);return i.alt=a,i.src=typeof t=="string"?t:V[t],i.loading="lazy",i}const $=n("Keine Buchung oder Zahlung. Ihre Eingaben bleiben auf dieser Seite. \xDCber \xABAnfrage\xBB \xF6ffnen Sie den Kontakt.|Aucune r\xE9servation ni paiement. Les donn\xE9es restent sur cette page. Le bouton \xAB Demande \xBB ouvre le contact.|Nessuna prenotazione o pagamento. I dati restano su questa pagina. \xABRichiesta\xBB apre il contatto.|No booking or payment takes place. Your entries remain on this page. Enquiry opens the contact option.");h("sample",Y+" \xB7 Swisseroo");h("hint",$);h("calc","Musterrechnung|Exemple de calcul|Esempio di calcolo|Sample estimate");h("ask",U+" \u2197\uFE0E");const ee=s("controls"),te=s("fields"),ne=s("summary");let F=()=>{};ee.onsubmit=e=>{e.preventDefault(),X()};function L(e,t,a="select"){const i=c("label",te,n(e)),r=c(a==="select"?"select":"input",i);return a==="select"?(Array.isArray(t)?t:n(t).split(",")).forEach((u,x)=>r.add(new Option(u,""+x))):(r.type=a,Object.assign(r,t)),r.oninput=r.onchange=()=>F(),r}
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
  function stromtal({t,el,bau,knopf,node,foto,feld,sprache,tagwort,zeitwort,watt,preis,fuehrung,aktualisiere}){
 const haus=bau('Verteiler|Tableau électrique|Quadro elettrico|Electrical panel',
  'Schalten Sie die drei Bereiche einzeln. Die Leistungswerte sind simuliert.|Commandez chaque zone séparément. Les puissances sont simulées.|Accenda e spenga le tre zone separatamente. Le potenze sono simulate.|Switch each area separately. Power values are simulated.');
 const namen=t('Wohnbereich,Eingang,Garage|Séjour,Entrée,Garage|Soggiorno,Ingresso,Garage|Living area,Entrance,Garage').split(',');
 const bit=[4,2,1],an=t('Ein|Allumé|Acceso|On'),aus=t('Aus|Éteint|Spento|Off');
 const hell=t('Beleuchtet|Éclairage|Luci accese|Lights on');
 const dunkel=t('Alle Bereiche dunkel|Toutes les zones éteintes|Tutte le zone spente|All areas dark');
 const leistung=t('Leistung|Puissance|Potenza|Power');
 let stand=6;
 const tasten=namen.map((name,i)=>{
  const b=knopf(haus.choices,name,()=>schalten(stand^bit[i]));
  node('span',b,watt[i]+' W','watt');
  node('span',b,'','zustand').setAttribute('aria-hidden','true');
  return b;
 });
 const gruppe=node('div',haus.left,'','anlage');
 knopf(gruppe,t('Alle an|Tout allumer|Accendi tutto|All on'),()=>schalten(7));
 knopf(gruppe,t('Alle aus|Tout éteindre|Spegni tutto|All off'),()=>schalten(0));
 // Zwei ausgerichtete Originalfotos. Die Schichten wechseln gemeinsam,
 // damit Restlicht nicht bis zum nächsten Bildaufbau stehen bleibt.
 const grund=foto(haus.pic,0,''),licht=foto(haus.pic,1,'');
 const tuer=foto(haus.pic,0,''),tor=foto(haus.pic,0,'');
 haus.pic.setAttribute('role','img');haus.pic.classList.add('hausbild');
 licht.className='wohnlicht';tuer.className='tuerlicht';tor.className='torlicht';
 const ausgabe=node('output',haus.right,'','values');
 const status=node('p',haus.right,'','auswahl');status.setAttribute('aria-live','polite');
 const vorlage=t('Haus in der Abenddämmerung|Maison au crépuscule|Casa al crepuscolo|House at dusk');
 // Die vier Ebenen müssen zueinander passen. Ein fehlendes Foto würde
 // sonst ein dunkles Haus mit der Beschriftung „Alle an“ zeigen.
 const ebenen=[grund,licht,tuer,tor];
 const ausfall=node('div',haus.pic,'','bildausfall');ausfall.hidden=true;
 const warnung=node('span',ausfall,t('Das Hausbild ist unvollständig.|L’image de la maison est incomplète.|L’immagine della casa è incompleta.|The house image is incomplete.'));
 warnung.setAttribute('role','status');
 let versuch=0;
 const erneut=knopf(ausfall,t('Bild neu laden|Recharger l’image|Ricarica immagine|Reload image'),()=>{
  // WebKit kann einen fehlgeschlagenen Abruf unter derselben Adresse
  // behalten. Für alle betroffenen Ebenen denselben neuen Abruf verwenden.
  ++versuch;
  for(const bild of ebenen)if(bild.complete&&!bild.naturalWidth){
   const url=new URL(bild.src);
   url.searchParams.set('versuch',String(versuch));
   bild.loading='eager';bild.src=url.href;
  }
  pruefen();
 });
 let beschreibung='',letzteTaste=tasten[0];
 function pruefen(){
  const fehlt=ebenen.some(bild=>bild.complete&&!bild.naturalWidth);
  const laden=ebenen.some(bild=>!bild.complete);
  const zeigen=fehlt||(!ausfall.hidden&&laden);
  if(!zeigen&&document.activeElement===erneut)letzteTaste.focus({preventScroll:true});
  haus.pic.setAttribute('role',zeigen?'group':'img');
  haus.pic.setAttribute('aria-label',zeigen?vorlage:beschreibung);
  ausfall.hidden=!zeigen;
  erneut.setAttribute('aria-busy',String(zeigen&&laden));
 }
 for(const bild of ebenen){
  bild.addEventListener('load',pruefen);
  bild.addEventListener('error',pruefen);
 }
 const gesamt=watt.reduce((a,b)=>a+b,0);
 const anteil=node('div',haus.right,'','anteil');
 const balken=node('span',anteil);balken.setAttribute('aria-hidden','true');
 const vergleich=node('span',anteil);
 const quellwechsel=(e,i)=>{const pfad=el('scenes').querySelectorAll('.hausbild img')[i].getAttribute('src');if(e.getAttribute('src')!==pfad)e.src=pfad};
 function schalten(wert,merken=true){
  stand=wert;
  const aktiv=[],wohnen=!!(stand&4);
  let summe=0;
  tasten.forEach((b,i)=>{
   const aktivJetzt=!!(stand&bit[i]);
   b.setAttribute('aria-pressed',String(aktivJetzt));
   b.querySelector('.zustand').textContent=aktivJetzt?an:aus;
   if(aktivJetzt){aktiv.push(namen[i]);summe+=watt[i]}
  });
  grund.style.opacity='1';licht.style.opacity=wohnen?'1':'0';
  for(const [ebene,aktivJetzt] of [[tuer,!!(stand&2)],[tor,!!(stand&1)]]){
   quellwechsel(ebene,+aktivJetzt);
   ebene.style.opacity=wohnen===aktivJetzt?'0':'1';
  }
  const text=aktiv.length?hell+' · '+aktiv.join(', '):dunkel;
  beschreibung=vorlage+'. '+text;
  pruefen();
  if(haus.left.contains(document.activeElement)&&document.activeElement.tagName==='BUTTON')letzteTaste=document.activeElement;
  balken.style.setProperty('--anteil',100*summe/gesamt+'%');
  vergleich.textContent=summe===gesamt?t('Alle Bereiche an|Toutes les zones allumées|Tutte le zone accese|All areas on'):
   (gesamt-summe)+' W '+t('weniger als bei voller Beleuchtung|de moins que si tout était allumé|in meno rispetto a tutte le luci accese|less than with all lights on');
  status.textContent=aktiv.length+' / 3 · '+text;
  ausgabe.textContent=leistung+' · '+summe+' W';
  if(merken)fuehrung.melden('#strom-'+stand,true);
 }
 schalten(stand,false);
 const form=el('controls'),angebot=feld('Leistung|Service|Intervento|Service','Hausanschluss,Notstrom,Ladestation,Kontrolle|Raccordement,Alimentation de secours,Borne de recharge,Contrôle|Allacciamento,Alimentazione di emergenza,Stazione di ricarica,Controllo|Connection,Backup power,Charging station,Inspection');
 const kosten=p=>'CHF '+p.toLocaleString('de-CH');
 const tarif=node('ul',el('plan').querySelector('.group'),'','tarife');
 const reihen=preis.map((p,i)=>{
  const li=node('li',tarif);
  const wahl=knopf(li,'',()=>{
   angebot.selectedIndex=i;gewaehlt=true;anzeigen();
   angebot.focus({preventScroll:true});
   form.scrollIntoView({block:'nearest',behavior:'instant'});
  });
  node('span',wahl,angebot.options[i].text);node('b',wahl,kosten(p));
  return li;
 });
 tarif.setAttribute('aria-label',t('Leistung wählen|Choisir un service|Scegliere un intervento|Choose a service'));
 const muster=t('Musterpreis|Prix indicatif|Prezzo di esempio|Sample price');
 const summe=el('summary'),info=el('result'),fragen=el('ask');
 const termin=filmtermin({feld,t,sprache,tagwort,zeitwort,aenderung:()=>anzeigen()});
 const adresse=()=>[angebot.selectedIndex+1,termin.wert()].join('-');
 // Nur die zulässigen Nummern der Simulation mitführen. So bleiben
 // Licht und Mustertermin auch ohne Zugriff auf Browserspeicher erhalten.
 let gewaehlt=false;
 form.addEventListener('input',()=>{gewaehlt=true},true);
 form.addEventListener('change',()=>{gewaehlt=true},true);
 function eintragen(nr,d,u){
  gewaehlt=true;
  angebot.selectedIndex=nr-1;termin.setzen(d,u);anzeigen(false);
 }
 fuehrung.zusatz=h=>{
  if(h.startsWith('#termin-'))return stand===6?'':'!'+stand;
  if(h.startsWith('#strom-'))return gewaehlt?'!'+adresse():'';
  if(!h||(!gewaehlt&&stand===6))return '';
  return '!'+stand+(gewaehlt?'-'+adresse():'');
 };
 fuehrung.beispiel=(ziel,werte)=>{
  if(ziel.startsWith('#strom-')){
   if(werte)eintragen(...werte.split('-').map(Number));
   return;
  }
  const [licht,nr,d,u]=(werte||'6').split('-').map(Number);
  schalten(licht,false);
  if(nr)eintragen(nr,d,u);
 };
 let auftrag;
 function anzeigen(merken=true){
  termin.pruefen();
  const i=angebot.selectedIndex,zeit=termin.text();
  reihen.forEach((li,j)=>{
   li.classList.toggle('aktiv',i===j);
   li.firstElementChild.setAttribute('aria-pressed',String(i===j));
  });
  info.textContent=zeit?'':termin.abgelaufen;
  fragen.disabled=!zeit;
  summe.textContent=zeit?angebot.options[i].text+' · '+zeit+'\n'+muster+' · '+kosten(preis[i]):'';
  cancelAnimationFrame(auftrag);
  if(merken)auftrag=requestAnimationFrame(()=>{
   const box=form.getBoundingClientRect();
   if(form.contains(document.activeElement)||(box.top<innerHeight*.65&&box.bottom>0))fuehrung.melden('#termin-'+adresse());
  });
 }
 form.onsubmit=e=>e.preventDefault();
 aktualisiere(()=>anzeigen());anzeigen(false);
 knopf(haus.left,t('Zur Musterrechnung|Voir le calcul|Vai al calcolo|Sample estimate'),()=>{
  fuehrung.vorOrt(el('plan'),'#termin-'+adresse());angebot.focus({preventScroll:true});
 }).className='rechnen';
 fuehrung.verbinden([
  {art:'strom',bereich:haus.left.parentNode,wert:()=>stand,setzen:n=>schalten(n,false)},
  {art:'termin',bereich:el('plan'),wert:adresse,setzen:eintragen}
 ]);
 fragen.addEventListener('click',e=>{
  if(termin.pruefen())anzeigen();
  if(!termin.text()){e.stopImmediatePropagation();e.preventDefault();termin.zeit.focus()}
 },true);
}
  stromtal({t:n,el:s,bau:_,knopf:B,node:c,foto:R,feld:L,sprache:S,tagwort:G,zeitwort:W,
    watt:[240,80,120],preis:[2900,9800,1450,165],fuehrung,aktualisiere:fn=>{F=fn}});
  })();
