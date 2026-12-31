"use strict";(()=>{const{n:Y,tracks:c,img:J}=DATA,F=Math.max(0,["de","fr","it","en"].indexOf(new URLSearchParams(location.search).get("l"))),a=e=>e.includes("|")?e.split("|")[F]:e,r=e=>document.getElementById(e),d=(e,t,n="",o="")=>{const i=document.createElement(e);return o&&(i.className=o),i.textContent=n,t.append(i),i},T=(e,t,n)=>{const o=d("button",e,t);return o.type="button",o.onclick=n,o},h=(e,t)=>r(e).textContent=a(t),re=e=>"CHF "+Math.round(e).toLocaleString("de-CH"),y=e=>String(e).padStart(2,"0"),se=a("Auswahl|S\xE9lection|Selezione|Explore"),Q=a("Muster|Exemple|Esempio|Demo"),le=a("Datum|Date|Data|Date"),ce=a("Uhrzeit|Heure|Ora|Time"),ue=a("Zum Anfang|Au d\xE9but|All\u2019inizio|Back to top"),Le=a("Vorher|Avant|Prima|Before"),He=a("Nachher|Apr\xE8s|Dopo|After"),de=a("Anfrage|Demande|Richiesta|Enquiry"),pe=()=>parent.document.getElementById("anfrage").click();document.documentElement.lang=["de-CH","fr","it","en"][F];document.body.style.setProperty("--tone",DATA.tone);h("genre",DATA.topic[F]);h("type",DATA.title);h("sub",DATA.txt);h("stitle",DATA.topic[F]);h("hop",se+" \u2193");h("top","\u2191 "+ue);const s=r("clip"),b=r("progress"),he=document.querySelector(".sticky"),z=r("film"),U=r("still"),I=r("play"),Oe=matchMedia("(prefers-reduced-motion: reduce)").matches;let p=-1,M=0,A=!1,m=0;let V=!1,q=0;
  let sollzeit=-1,versuche=0,suchlauf=0;
  const bildnr=sek=>Math.floor(sek*25+1e-6);
  function bildzeit(zeit){
   if(zeit!==sollzeit){clearTimeout(suchlauf);suchlauf=0;sollzeit=zeit;versuche=0}
   const setzen=()=>{
    suchlauf=0;
    // Nur eine Suche gleichzeitig. seeked übernimmt das jüngste Ziel.
    if(A||s.seeking||zeit!==sollzeit||s.readyState<1||versuche>=2)return;
    if(bildnr(s.currentTime)===bildnr(zeit))return;
    s.currentTime=zeit+(versuche++ ? .003 : 0);
   };
   if(!suchlauf){if(swBuffer)suchlauf=setTimeout(setzen,80);else setzen()}
  }
  function prozent(){
    if(m<.995||m>=1)return Math.round(m*100);
    return (Math.min(999,Math.round(m*1000))/10).toFixed(1).replace('.',F===1||F===2?',':'.');
  }
  let szene=()=>{};
  const fuehrung=filmsteuerung({
   projekt:"maison-optique",erlaubt:/^(?:#film-1(?:~(?:[1-9]\d{0,2}|1000))?|#galerie-(?:\d|1[0-3])-\d{1,3}-\d{1,3}|#raum-[1-5]|#muster-[1-6]-[1-3]{3}[1-2]-\d{1,4}-\d{8}-[0-4])(?:~d[1-6]-[1-3]{3}[1-2]-\d{1,4}-\d{8}-[0-4])?(?:~r[1-5])?(?:~g(?:\d|1[0-3])-\d{1,3})?$/,t:a,el:r,btn:T,tracks:c,
   v:s,bar:b,lead:he,frame:z,still:U,stop:P,start:_,jump:B,setTrack:k,
   lesen:()=>({track:p,live:A,current:m,desired:M}),anker:()=>q=scrollY,
   original:()=>pe(),speicher:()=>swBuffer,quelle:swSource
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
 for(const typ of ['loadstart','seeking','seeked','playing','canplay','waiting','pause','loadeddata','stalled'])v.addEventListener(typ,warte);
 still.addEventListener('error',()=>{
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
 });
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
   bereit=false;ort=h;h=entwurf.lesen(h);if(!h.startsWith('#galerie-')&&el('light').open)el('light').close();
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
   if(d.schritt&&d.folge===folge&&d.schritt===ort){steuerung.schritttaste?.(d);return}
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
 const steuerung={datei,ruhe,fehler,filmziel,fortschritt,vorOrt,melden,verbinden};
 return steuerung;
}
  
const me=c.map((e,t)=>T(r("chapters"),a(e.label),()=>{fuehrung.filmziel(t)}));function E(e){m=Math.min(1,Math.max(0,e)),b.value=1e3*m,r("counter").textContent=y(p+1)+" / "+y(c.length)+" \xB7 "+prozent()+" %";let t=c[p],n=t.stops.length?t.stops:[0,t.count-1],o=n.filter(l=>l<=Math.min(t.count-1,Math.floor(m*t.count+1e-6))).length,i=a(t.label)+" \xB7 "+y(o)+" / "+y(n.length);Y===35&&(i+=" \xB7 "+y(Math.floor(Math.min(t.count-1,m*t.count+1e-6)/25))+" s"),Y===37&&p===0&&(i=a("Woche|Semaine|Settimana|Week")+" "+o),r("step").textContent=i,b.setAttribute("aria-valuetext",i+" \xB7 "+prozent()+" %"),he.classList.toggle("compact",A||m>.035||p>0);szene(o-1,swBuffer&&!A&&Math.floor(m*t.count+1e-6)===n[o-1],A&&(s.paused||s.seeking),Math.min(t.count-1,Math.floor(m*t.count+1e-6)));fuehrung.fortschritt()}function R(){if(A||s.readyState<1||!Number.isFinite(s.duration)||s.seeking)return;const e=Math.max(0,Math.min(s.duration-.025,M*s.duration));const nr=bildnr(e);
   bildzeit(e===0?0:nr===c[p].count-1?s.duration-.025:swBuffer?(nr+.04)/25:Math.min((nr+.74)/25,Math.max(e,(nr+.04)/25)))}function k(e,t=0){if(p!==e){p=e;const n=c[e];U.src="./"+n.cover,U.alt=a(n.label),s.poster="./"+n.cover,me.forEach((o,i)=>o.setAttribute("aria-pressed",i===e)),s.classList.remove("ready"),swSource(s,fuehrung.datei(e)),s.setAttribute("aria-label",a(n.label)),r("nr").textContent=y(e+1)+" / "+y(c.length)}M=t,E(t),R()}let swLocal='',swRequest=null;
const swBuffer=(navigator.vendor.startsWith('Apple')||(/AppleWebKit/.test(navigator.userAgent)&&!/Chrome|Chromium|Edg\//.test(navigator.userAgent)))&&location.protocol!=='file:';
function swSource(m,url,puffern=false){
 const playButton=document.getElementById('play');
 if(swRequest)swRequest.abort();
 if(swLocal){URL.revokeObjectURL(swLocal);swLocal=''}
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
  if(document.hidden){swResume=A&&!movie.ended;if(swResume)movie.pause()}
  else if(swResume&&A&&!movie.ended){swResume=false;const t=swEpoch;movie.play().catch(()=>{if(t===swEpoch)P()})}
 });
 movie.addEventListener('pause',()=>{if(document.hidden||movie.ended||!movie.paused||!swActive())return;
  const epoch=swEpoch;
  setTimeout(()=>{if(epoch!==swEpoch||document.hidden||movie.ended||!movie.paused||!swActive())return;movie.play().catch(()=>{if(epoch===swEpoch)P()})},230);
 });
 function swActive(){return A}
}
function P(){swEpoch++;swResume=false;const lief=A;A=!1;s.pause();
   if(lief&&!s.ended&&!s.seeking&&s.readyState>=1&&Number.isFinite(s.duration)&&s.duration>0){
    M=m=Math.max(0,Math.min(1,s.currentTime/s.duration));
   }
   clearTimeout(suchlauf);suchlauf=0;sollzeit=-1;
   I.textContent="\u25B6\uFE0E "+a("Start|Lecture|Avvia|Play"),E(m)}async function _(){
   if(m>=.997&&m<1){fuehrung.filmziel(p,1,false);return}
   if(m>=1){
    M=0;E(0);
    if(swBuffer)swSource(s,fuehrung.datei(p));else s.currentTime=0;
   }else if(suchlauf){
    clearTimeout(suchlauf);suchlauf=0;
    if(s.readyState>=1&&!s.seeking)s.currentTime=sollzeit;
   }
   I.textContent="\u2161 "+a("Pause|Pause|Pausa|Pause"),A=!0,E(m);const ticket=++swEpoch;
if(s.swReady)await s.swReady;
if(ticket!==swEpoch||!A)return;

swQuiet=performance.now()+180;
try{await s.play()}catch(err){if(A&&ticket===swEpoch){if(err.name==="AbortError"&&document.visibilityState==="visible"){try{await s.play();return}catch{}}
if(ticket===swEpoch)P()}}}function B(e){P(),scrollTo({top:Math.ceil(Math.min(1,e)*(z.offsetHeight-innerHeight)),behavior:"instant"}),q=scrollY}I.onclick=()=>A?P():_();s.oncanplay=R;s.onloadedmetadata=()=>{sollzeit=-1;R()};s.onseeked=()=>{s.classList.add("ready"),R()};s.onloadeddata=()=>{s.classList.add("ready"),R()};s.ontimeupdate=()=>{A&&s.duration&&(M=s.currentTime/s.duration,E(M))};s.onended=()=>{if(!A)return;if(p<c.length-1){let e=p+1;B(e/c.length),k(e),_()}else M=1,P(),E(1)};b.setAttribute("aria-label",a("Filmposition|Position du film|Posizione del film|Film position"));b.oninput=()=>{let e=b.value/1e3,t=p;fuehrung.filmziel(t,e,false)};r("hop").onclick=()=>{fuehrung.auswahl()};r("top").onclick=()=>{fuehrung.filmziel(0)};const ge=e=>{let t=Math.min(c.length-1,Math.max(0,p+e));fuehrung.filmziel(t)};addEventListener("keydown",e=>{e.target.matches("input,select,button,textarea")||scrollY>z.offsetHeight-innerHeight+10||r("light").open||[" ","ArrowRight","ArrowLeft"].includes(e.key)&&(e.preventDefault(),e.key===" "?I.click():c.length>1?ge(e.key==="ArrowRight"?1:-1):(b.value=+b.value+(e.key==="ArrowRight"?50:-50),b.dispatchEvent(new Event("input"))))});function $(){V=!1;
   if(scrollY>z.offsetHeight-innerHeight+2){q=scrollY;if(A)P();return}
   if(fuehrung.ruhe()||(A&&(performance.now()<swQuiet||Math.abs(scrollY-q)<4))||Math.abs(scrollY-q)<1)return;let e=Math.min(1,scrollY/Math.max(1,z.offsetHeight-innerHeight));q=scrollY,A&&P();let t=Math.min(c.length-1,Math.max(0,Math.floor(e*c.length)));k(t,Math.min(1,Math.max(0,e*c.length-t)))}addEventListener("scroll",()=>{V||(requestAnimationFrame($),V=!0)},{passive:!0});z.style.height=100+Math.min(620,Math.max(160,c.length*144))+"svh";k(0);P();$();function ee(e,t=""){const n=d("article",r("scenes"),"","block"),o=d("div",n),i=d("div",n,"","panel");d("h3",o,a(e)),t&&d("p",o,a(t));const l=d("div",o,"","choices"),u=d("div",i,"","picture");return{left:o,right:i,choices:l,pic:u,title:a(e)}}function te(e,t,n){const o=d("img",e);return o.alt=n,o.src=typeof t=="string"?t:J[t],o.loading="lazy",o}function ne(e,t,n,o=0){const i=t.map((u,S)=>T(e,u,()=>l(S)));function l(u){i.forEach((S,j)=>S.setAttribute("aria-pressed",u===j)),n(u,t[u])}return l(o),i}function fe(e,t,n,o=""){let i=ee(e,o),l=a(t).split(","),u=te(i.pic,n[0],l[0]);return ne(i.choices,l,(S,j)=>{u.src=J[n[S]],u.alt=j}),i}const be=a("Keine Buchung oder Zahlung. Ihre Eingaben bleiben auf dieser Seite. \xDCber \xABAnfrage\xBB \xF6ffnen Sie den Kontakt.|Aucune r\xE9servation ni paiement. Les donn\xE9es restent sur cette page. Le bouton \xAB Demande \xBB ouvre le contact.|Nessuna prenotazione o pagamento. I dati restano su questa pagina. \xABRichiesta\xBB apre il contatto.|No booking or payment takes place. Your entries remain on this page. Enquiry opens the contact option.");h("sample",Q+" \xB7 Swisseroo");h("hint",be);h("calc","Musterrechnung|Exemple de calcul|Esempio di calcolo|Sample estimate");h("ask",de+" \u2197\uFE0E");const L=r("controls"),ae=r("fields"),ye=r("summary");let H=()=>{};L.onsubmit=e=>{e.preventDefault(),pe()};function x(e,t,n="select"){const o=d("label",ae,a(e)),i=d(n==="select"?"select":"input",o);return n==="select"?(Array.isArray(t)?t:a(t).split(",")).forEach((l,u)=>i.add(new Option(l,""+u))):(i.type=n,Object.assign(i,t)),i.oninput=i.onchange=()=>H(),i}function ve(e,t,n,o){return x(e,{min:t,max:n,value:o},"number")}
  function maison({t,el,bau,knopf,node,foto,namen,feld,sprache,tagwort,zeitwort,paket,extras,fuehrung,kapitel,aktualisiere}){
 const region=['de-CH','fr-CH','it-CH','en-GB'][sprache];
 const gruppe=t('Luftbild,Küche,Garten & Terrasse,Wohnen,Fassade,Bad,Schlafzimmer,Essen,Entrée,Pool,Detail,Billard & Büro,Am Wasser|Vue aérienne,Cuisine,Jardin et terrasse,Séjour,Façade,Salle de bains,Chambre,Repas,Entrée,Piscine,Détail,Billard et bureau,Au bord de l’eau|Vista aerea,Cucina,Giardino e terrazza,Soggiorno,Facciata,Bagno,Camera,Pranzo,Ingresso,Piscina,Dettaglio,Biliardo e studio,In riva all’acqua|Aerial,Kitchen,Garden and deck,Living,Exterior,Bathroom,Bedroom,Dining,Entrance,Pool,Detail,Games and office,Waterfront').split(',');
 const orte=t('Fassade,Entrée,Esszimmer,Küche,Billard,Wohnen,Büro,Schlafzimmer,Bad,Pool|Façade,Entrée,Salle à manger,Cuisine,Billard,Séjour,Bureau,Chambre,Salle de bains,Piscine|Facciata,Ingresso,Sala da pranzo,Cucina,Biliardo,Soggiorno,Studio,Camera,Bagno,Piscina|Exterior,Entrance,Dining room,Kitchen,Billiards,Living room,Office,Bedroom,Bathroom,Pool').split(',');
 const sprung=node('select',el('chapters'));
 sprung.id='filmszene';
 sprung.setAttribute('aria-label',t('Raum im Film|Pièce dans la visite|Ambiente nel filmato|Room in the tour'));
 orte.forEach((titel,i)=>sprung.add(new Option(titel,i)));
 // Zwischen den benannten Filmzielen führen Wege durch Flure und
 // Treppenhäuser. Dort keinen bereits verlassenen Raum anzeigen.
 const ausgang=[49,108,178,267,335,416,508,580,660,707];
 const unterwegs=new Option(t('Räume|Pièces|Stanze|Rooms'),'');
 unterwegs.disabled=true;
 unterwegs.hidden=true;
 sprung.add(unterwegs);
 sprung.onchange=()=>{
  if(sprung.selectedIndex<0||sprung.selectedIndex>=orte.length)return;
  const nr=DATA.tracks[0].stops[sprung.selectedIndex];
  fuehrung.filmziel(0,Math.ceil(1000*nr/DATA.tracks[0].count)/1000);
 };
 // In WebKit kann trotz seeked noch der vorherige Raum sichtbar sein.
 // Am exakten Haltepunkt gilt das Einzelbild derselben Filmposition.
 const kapitelbild=new Image();
 kapitelbild.alt='';
 kapitelbild.hidden=true;
 kapitelbild.onerror=()=>{kapitelbild.hidden=true};
 el('view').append(kapitelbild);
 kapitel((i,halten,wartet,bild)=>{
  const aktuell=bild>=ausgang[i]?orte.length:i;
  if(sprung.selectedIndex!==aktuell)sprung.selectedIndex=aktuell;
  if(wartet)return;
  if(!halten){if(kapitelbild.onload)kapitelbild.onload=null;if(!kapitelbild.hidden)kapitelbild.hidden=true;return}
  const pfad=i?'./klein/raum'+i+'.webp':'./klein/start0.webp';
  kapitelbild.onload=()=>{if(kapitelbild.getAttribute('src')===pfad)kapitelbild.hidden=false};
  if(kapitelbild.getAttribute('src')!==pfad){
   kapitelbild.hidden=true;
   kapitelbild.src=pfad;
  }else if(kapitelbild.complete&&kapitelbild.naturalWidth)kapitelbild.hidden=false;
 });
 const galerie=bau('Fotogalerie|Galerie photo|Galleria fotografica|Photo gallery');
 const {pic,choices,left,right}=galerie;
 pic.className='tiles';
 const alle=t('Alle|Tout|Tutte|All'),wort=t('Foto|Photo|Foto|Photo');
 const texte=DATA.altIndex.map(i=>t(DATA.motive[i]));
 const weitere=new Map([[9,[1,20,75,80,116,161,162,165,181]],[5,[141]],[3,[65]],[4,[58,72,155,199]]]);
 const nummern=DATA.photos.map((_,i)=>i+1);
 const listen=[nummern,...gruppe.map((_,i)=>nummern.filter(n=>DATA.photos[n-1]===i||weitere.get(i)?.includes(n)))];
 const zaehler=node('p',left);zaehler.setAttribute('role','status');
 const mehr=knopf(right,'',()=>erweitern(true));
 const licht=el('light'),gross=el('show'),info=el('info');
 const auswahl=node('label',info.parentNode,'','fotowahl');
 info.before(auswahl);auswahl.append(info);
 const direkt=node('select',auswahl);
 direkt.id='fotonummer';direkt.setAttribute('aria-label',t('Foto auswählen|Choisir une photo|Scegli una foto|Choose a photo'));
 direkt.onchange=()=>zeigen(direkt.selectedIndex);
 const ausschnitt=document.createElement('div');
 ausschnitt.className='ausschnitt';gross.replaceWith(ausschnitt);ausschnitt.append(gross);
 const zoom=knopf(licht.querySelector('.row'),'',()=>vergroessern(!ausschnitt.classList.contains('nah')));
 el('close').before(zoom);
 function vergroessern(aktiv){
  zoom.setAttribute('aria-label',aktiv?t('Verkleinern|Réduire|Riduci|Zoom out'):t('Vergrössern|Agrandir|Ingrandisci|Zoom in'));
  zoom.textContent=aktiv?'−':'+';
  zoom.setAttribute('aria-pressed',String(aktiv));
  ausschnitt.classList.toggle('nah',aktiv);
  ausschnitt.tabIndex=aktiv?0:-1;
  if(aktiv){
   ausschnitt.scrollLeft=(ausschnitt.scrollWidth-ausschnitt.clientWidth)/2;
   ausschnitt.scrollTop=(ausschnitt.scrollHeight-ausschnitt.clientHeight)/2;
   ausschnitt.focus({preventScroll:true});
  }
 }
 const legende=node('p',licht,'','legende');legende.id='legende';legende.setAttribute('aria-live','polite');
 licht.setAttribute('aria-label',t('Grossansicht|Agrandissement|Ingrandimento|Large view'));
 el('prev').setAttribute('aria-label',t('Zurück|Précédent|Indietro|Previous'));
 el('more').setAttribute('aria-label',t('Weiter|Suivant|Avanti|Next'));
 el('close').setAttribute('aria-label',t('Schliessen|Fermer|Chiudi|Close'));
 let filter=0,anzahl=0,pos=-1,ausloeser=null;
 const wert=()=>[filter,anzahl,listen[filter][pos]||0].join('-');
 const merken=(aktion=false)=>fuehrung.melden('#galerie-'+wert(),aktion);
 function zeigen(i,oeffnen=false){
  const liste=listen[filter];
  pos=(i+liste.length)%liste.length;
  const n=liste[pos];
  vergroessern(false);
  gross.alt=texte[n-1];gross.src='./bilder/g'+(n-1)+'.webp';
  if(direkt.dataset.liste!==String(filter)){
   direkt.replaceChildren(...liste.map((id,j)=>new Option((j+1)+' / '+liste.length+' · '+wort+' '+id,j)));
   direkt.dataset.liste=String(filter);
  }
  direkt.selectedIndex=pos;
  info.textContent=(pos+1)+' / '+liste.length;
  legende.textContent=wort+' '+n+' · '+texte[n-1];
  if(!licht.open)licht.showModal();
  merken(oeffnen);
 }
 function schliessen(melden=true){
  if(!licht.open)return;
  pos=-1;licht.close();
  if(melden){
   if(ausloeser?.isConnected)ausloeser.focus({preventScroll:true});
   merken();
  }
 }
 el('close').onclick=()=>schliessen();
 licht.oncancel=e=>{e.preventDefault();schliessen()};
 el('prev').onclick=()=>zeigen(pos-1);
 el('more').onclick=()=>zeigen(pos+1);
 licht.onkeydown=e=>{
  if(e.target===direkt)return;
  if(e.target===ausschnitt&&ausschnitt.classList.contains('nah'))return;
  if(e.key==='Home'||e.key==='End'){e.preventDefault();zeigen(e.key==='Home'?0:-1);return}
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();zeigen(pos+(e.key==='ArrowRight'?1:-1))}
 };
 function erweitern(aktiv=false,bis=anzahl+24){
  const liste=listen[filter],vor=anzahl;
  for(;anzahl<Math.min(bis,liste.length);anzahl++){
   const i=anzahl,n=liste[i];
   const taste=knopf(pic,'',()=>{ausloeser=taste;zeigen(i,true)});
   foto(taste,'./bilder/t'+(n-1)+'.webp',wort+' '+n+' · '+texte[n-1]);
  }
  mehr.hidden=anzahl>=liste.length;
  mehr.textContent=t('Weitere Bilder|Plus de photos|Altre foto|More photos')+' ('+(liste.length-anzahl)+')';
  zaehler.textContent=[alle,...gruppe][filter]+' · '+anzahl+' / '+liste.length;
  if(aktiv){
   const neu=pic.children[vor];
   neu?.scrollIntoView({block:'center',behavior:'instant'});neu?.focus({preventScroll:true});
   merken();
  }
 }
 const tasten=[alle,...gruppe].map((titel,i)=>knopf(choices,titel+' ('+listen[i].length+')',()=>{setzen(i);merken(true)}));
 function setzen(i,zahl=24,bild=0){
  if(!listen[i])return;
  const idx=listen[i].indexOf(bild);
  if(licht.open&&idx<0)schliessen(false);
  filter=i;pos=-1;anzahl=0;pic.replaceChildren();
  tasten.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)));
  erweitern(false,Math.max(24,zahl,idx+1));
  if(idx>=0){ausloeser=pic.children[idx];zeigen(idx)}
 }
 setzen(0);
 const raum=bau('Räume|Pièces|Ambienti|Rooms','Beispielfotos verschiedener Häuser. Springen Sie zum gleichen Raumtyp im Rundgang.|Exemples de plusieurs maisons. Retrouvez ce type de pièce dans la visite.|Esempi di case diverse. Passi allo stesso tipo di ambiente nella visita.|Examples from different homes. Jump to this type of space in the tour.');
 const titel=t('Wohnen,Küche,Schlafzimmer,Bad,Fassade|Séjour,Cuisine,Chambre,Salle de bains,Façade|Soggiorno,Cucina,Camera,Bagno,Facciata|Living,Kitchen,Bedroom,Bathroom,Exterior').split(',');
 const details=[
  'Sofas vor Kamin und hohen Fenstern|Canapés devant la cheminée et les fenêtres hautes|Divani davanti al camino e alle finestre alte|Sofas by a fireplace and tall windows',
  'Kücheninsel mit zwei Hockern vor einem Bogenfenster|Îlot et deux tabourets devant une fenêtre cintrée|Isola con due sgabelli davanti alla finestra ad arco|Kitchen island and two stools by an arched window',
  'Doppelbett neben einem hellen Sitzbereich|Lit double près d’un coin salon lumineux|Letto matrimoniale accanto a un salottino luminoso|Double bed beside a bright sitting area',
  'Freistehende Wanne vor dem Fenster und Dusche aus Glas|Baignoire devant la fenêtre et douche vitrée|Vasca davanti alla finestra e doccia in vetro|Freestanding tub by the window and a glass shower',
  'Beleuchtetes Haus am Ende eines Gartenwegs|Maison éclairée au bout de l’allée|Casa illuminata in fondo al vialetto|Illuminated house at the end of a garden path'
 ].map(s=>t(s));
 let motiv=1;
 const raumbild=foto(raum.pic,namen[0],details[0]);
 const hinweis=node('p',raum.right,'','auswahl');hinweis.setAttribute('aria-live','polite');
 const raumtasten=titel.map((name,i)=>knopf(raum.choices,name,()=>{waehlen(i+1);fuehrung.melden('#raum-'+motiv,true)}));
 const film=knopf(raum.left,'',()=>{
  const bild=[405,251,552,627,19][motiv-1];
  fuehrung.filmziel(0,bild/707);
  el('play').focus({preventScroll:true});
 });
 film.className='zumfilm';
 const passende=knopf(raum.left,'',()=>{
  setzen([4,2,7,6,5][motiv-1]);
  fuehrung.vorOrt(left.parentNode,'#galerie-'+wert());
  tasten[filter].focus({preventScroll:true});
 });
 passende.className='passende';
 function waehlen(n){
  passende.textContent=t('Beispielfotos|Exemples en photo|Foto di esempio|Sample photos')+' · '+titel[n-1]+' ↑';
  motiv=n;raumtasten.forEach((b,i)=>b.setAttribute('aria-pressed',String(i+1===motiv)));
  film.textContent=t('Im Film|Dans la visite|Nel filmato|In the tour')+' · '+titel[n-1]+' ↑';
  raumbild.src=namen[n-1];raumbild.alt=details[n-1];hinweis.textContent=details[n-1];
 }
 waehlen(1);
 const form=el('controls'),felder=el('fields'),summe=el('summary'),ask=el('ask');
 el('calc').textContent=t('Musteranfrage|Demande fictive|Richiesta di esempio|Sample request');
 form.onsubmit=e=>e.preventDefault();
 const schritte=t('Paket,Extras,Objekt,Termin,Kontakt,Übersicht|Formule,Options,Bien,Date,Contact,Récapitulatif|Pacchetto,Extra,Immobile,Data,Contatto,Riepilogo|Package,Extras,Property,Date,Contact,Summary').split(',');
 const beschriftung=liste=>liste.map((name,i)=>name+' · CHF '+paket[i]);
 const basis=feld(schritte[0],beschriftung(t('Fotografie,Fotografie Plus,Fotografie und Film|Photos,Photos Plus,Photos et film|Foto,Foto Plus,Foto e film|Photography,Photography Plus,Photography and film').split(',')));
 const extra=feld(schritte[1],t('Ohne,Luftbilder,Abendlicht|Aucun,Vues aériennes,Crépuscule|Nessuno,Foto aeree,Crepuscolo|None,Aerials,Twilight').split(',').map((name,i)=>name+' · +CHF '+extras[i]));
 const vergleich=node('ul',form,'','paketpreise');
 felder.after(vergleich);
 const preise=Array.from(basis.options,o=>{
  const zeile=node('li',vergleich);node('span',zeile,o.text.split(' · ')[0]);
  return node('strong',zeile);
 });
 const vergleichstitel=node('p',form,'','preisinfo');vergleich.before(vergleichstitel);
 const objekt=feld(schritte[2],'Wohnung,Haus,Gewerbe|Appartement,Maison,Commerce|Appartamento,Casa,Spazio commerciale|Apartment,House,Commercial');
 const fl=feld('Fläche in m²|Surface en m²|Superficie in m²|Area in m²',{min:1,max:8000,step:1,required:true,value:105},'number');
 const fehler=node('small',fl.parentNode,'','grenze');fehler.id='grenze';fehler.setAttribute('role','alert');fl.setAttribute('aria-describedby','grenze');
 const tag=feld(tagwort,[]),zeit=feld(zeitwort+' · '+t('Schweiz|Suisse|Svizzera|Switzerland'),[]);
 const kontakt=feld('Kontaktweg|Contact|Contatto|Contact method','E-Mail,Telefon|E-mail,Téléphone|E-mail,Telefono|Email,Phone');
 const stunden=['08:00','10:00','13:30','16:00'];
 const zonenuhr=new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Zurich',year:'numeric',month:'2-digit',day:'2-digit',hourCycle:'h23',hour:'2-digit',minute:'2-digit'});
 const datumsformat=new Intl.DateTimeFormat(region,{timeZone:'UTC',weekday:'short',year:'numeric',month:'short',day:'numeric'});
 const neuzeit=t('Bitte eine neue Uhrzeit wählen|Choisir une autre heure|Scegliere un nuovo orario|Choose another time');
 let stand='',wecker,schritt=0,fehlt=false;
 const zeitfenster=(wunschtag,wunschzeit,start=false)=>{
  const [datum,uhr]=zonenuhr.format(new Date()).split(' ');
  const heute=datum.replaceAll('-','');
  const bis=stunden.filter(h=>h<=uhr).length;
  stand=heute+'-'+bis;
  const anfang=Date.parse(datum+'T12:00:00Z');
  if(tag.dataset.stand!==stand){
   tag.replaceChildren();
   for(let k=+(bis===4);tag.length<7;k++){
    const d=new Date(anfang+86400000*k);
    tag.add(new Option(datumsformat.format(d),d.toISOString().slice(0,10).replaceAll('-','')));
   }
   tag.dataset.stand=stand;
  }
  if(wunschtag&&Array.from(tag.options).some(o=>o.value===wunschtag))tag.value=wunschtag;
  const ab=tag.value===heute?bis:0;
  const erlaubt=stunden.slice(ab);
  const gueltig=(!wunschtag||tag.value===wunschtag)&&erlaubt.includes(wunschzeit);
  const neu=start||gueltig?wunschzeit:'';
  if(zeit.dataset.ab!==String(ab)||!!zeit.querySelector('option[value=""]')===!!neu){
   zeit.replaceChildren(...erlaubt.map(h=>new Option(h,h)));
   if(!start&&!gueltig)zeit.add(new Option(neuzeit,''),0);
   zeit.dataset.ab=String(ab);
  }
  if(gueltig)zeit.value=wunschzeit;
  else if(!start)zeit.value='';
  fehlt=!zeit.value;
  if(fehlt&&schritt>3)schritt=3;
 };
 zeitfenster(null,null,true);
 const stufe=node('h3',form);form.prepend(stufe);stufe.tabIndex=-1;
 const teilen=node('p',form,'','teile');form.insertBefore(teilen,summe);
 const nav=node('div',form,'','choices');form.insertBefore(nav,ask);
 const zurueck=knopf(nav,t('Zurück|Retour|Indietro|Back'),()=>bewegen(-1));
 const weiter=knopf(nav,t('Weiter|Suite|Avanti|Next'),()=>bewegen(1));
 const flOK=()=>fl.validity.valid&&Number.isInteger(fl.valueAsNumber);
 let bearbeitet=false;
 const stelle=()=>[schritt+1,[basis,extra,objekt,kontakt].map(e=>e.selectedIndex+1).join(''),flOK()?fl.valueAsNumber:0,tag.value,stunden.indexOf(zeit.value)+1].join('-');
 const pruefe=()=>{const [datum,uhr]=zonenuhr.format(new Date()).split(' ');
  if(stand===datum.replaceAll('-','')+'-'+stunden.filter(h=>h<=uhr).length)return false;
  zeitfenster(tag.value,zeit.value);
  return true;
 };
 const anzeigen=(wechsel=false)=>{
  const ok=flOK();
  fl.setAttribute('aria-invalid',String(!ok));
  fehler.textContent=ok?'':t('Geben Sie eine ganze Zahl von 1 bis 8’000 m² ein.|Saisissez un nombre entier de 1 à 8 000 m².|Inserisca un numero intero da 1 a 8 000 m².|Enter a whole number from 1 to 8,000 m².');
  zeit.required=true;zeit.setAttribute('aria-invalid',String(fehlt));
  el('result').textContent=fehlt&&schritt===3?neuzeit:'';
  stufe.textContent=(schritt+1)+' / 6 · '+schritte[schritt];
  Array.from(felder.children).forEach((n,i)=>n.style.display=[0,1,2,2,3,3,4][i]===schritt?'flex':'none');
  zurueck.hidden=schritt===0;weiter.hidden=schritt===5;
  ask.hidden=schritt!==5||!ok||fehlt;
  const txt=e=>e.selectedOptions[0].text;
  vergleich.hidden=vergleichstitel.hidden=schritt>1;
  if(schritt<=1){
   vergleichstitel.textContent=t('Musterpreise|Prix indicatifs|Prezzi di esempio|Sample prices')+' · '+txt(extra);
   preise.forEach((e,i)=>{
    e.textContent='CHF '+(paket[i]+extras[extra.selectedIndex]);
    e.parentNode.setAttribute('aria-current',String(i===basis.selectedIndex));
   });
  }
  const detail=[txt(basis),txt(extra)];
  if(schritt===5&&ok&&!fehlt)detail.push(txt(objekt)+' · '+fl.valueAsNumber+' m²',txt(tag)+' · '+txt(zeit)+' ('+t('Schweiz|Suisse|Svizzera|Switzerland')+')',txt(kontakt));
  teilen.textContent=schritt?detail.join('\n'):'';
  summe.textContent=!ok||fehlt?'':t('Musterpreis|Prix indicatif|Prezzo di esempio|Sample price')+' · CHF '+(paket[basis.selectedIndex]+extras[extra.selectedIndex]);
  if(schritt===5&&ok&&!fehlt){summe.textContent=teilen.textContent+'\n'+summe.textContent;teilen.textContent=''}
  const lage=form.getBoundingClientRect();
  if(wechsel||form.contains(document.activeElement)||(lage.top<innerHeight/2&&lage.bottom>0&&!licht.open))
   fuehrung.melden('#muster-'+stelle(),wechsel);
 };
 function bewegen(delta){
  const vorher=schritt;pruefe();
  if(vorher!==schritt||delta>0&&(schritt===2&&!flOK()||schritt===3&&fehlt)){
   anzeigen();(schritt===2?fl:zeit).focus();return;
  }
  schritt=Math.min(5,Math.max(0,schritt+delta));anzeigen(true);
  stufe.focus({preventScroll:true});
  const b=form.getBoundingClientRect();
  if(b.top<0||b.bottom>innerHeight)form.scrollIntoView({block:'start',behavior:'instant'});
 }
 aktualisiere(()=>{pruefe();fehlt=!zeit.value;anzeigen()});
 tag.oninput=tag.onchange=()=>{zeitfenster(tag.value,zeit.value);anzeigen()};
 function abgleich(){
  clearTimeout(wecker);
  if(pruefe())anzeigen();
  wecker=setTimeout(abgleich,60030-Date.now()%60000);
 }
 addEventListener('pageshow',abgleich);document.addEventListener('visibilitychange',abgleich);
 abgleich();anzeigen();
 function herstellen(n,auswahl,q,datum,zeitnr){
  bearbeitet=true;
  schritt=n-1;
  [basis,extra,objekt,kontakt].forEach((e,i)=>e.selectedIndex=Number(String(auswahl)[i])-1);
  fl.value=q>=1&&q<=8000?String(q):'';
  if(!flOK()&&schritt>2)schritt=2;
  zeitfenster(String(datum),stunden[zeitnr-1]);anzeigen();
 }
 // Kein Klick wird nachgebildet. Nur der aktuell sichtbare Schritt und
 // exakt die beiden Navigationstasten kommen für den Wechsel in Frage.
 fuehrung.schritttaste=d=>{
  if(document.hidden||licht.open||d.schritt.split('~')[0]!=='#muster-'+stelle()||
    ![d.x,d.y,d.w,d.h].every(Number.isFinite)||Math.abs(d.w-innerWidth)>1||Math.abs(d.h-innerHeight)>1)return;
  const ziel=document.elementFromPoint(d.x,d.y);
  if(ziel===zurueck&&!zurueck.hidden)bewegen(-1);
  else if(ziel===weiter&&!weiter.hidden)bewegen(1);
 };
 // Auch ohne Browserspeicher bleiben bei einem Sprachwechsel die
 // anderen Ansichten erhalten. Im Fragment stehen nur Auswahlwerte.
 const entwurf={
  ergaenzen(h){
   const plan=h.startsWith('#muster-');
   if(plan)bearbeitet=true;
   else if(bearbeitet)h+='~d'+stelle();
   if(motiv!==1&&!h.startsWith('#raum-'))h+='~r'+motiv;
   if((filter||anzahl>24)&&!h.startsWith('#galerie-'))h+='~g'+filter+'-'+anzahl;
   return h;
  },
  lesen(h){
   const [ziel,...teile]=h.split(/~(?=[drg])/);
   for(const s of teile){
    const werte=s.slice(1).split('-').map(Number);
    if(s[0]==='d'&&!ziel.startsWith('#muster-'))herstellen(...werte);
    if(s[0]==='r'&&!ziel.startsWith('#raum-'))waehlen(...werte);
    if(s[0]==='g'&&!ziel.startsWith('#galerie-')&&(filter!==werte[0]||anzahl!==werte[1]))setzen(...werte);
   }
   return ziel;
  }
 };
 fuehrung.verbinden([
  {art:'galerie',bereich:left.parentNode,wert:()=>licht.open?wert():[filter,anzahl,0].join('-'),setzen},
  {art:'raum',bereich:raum.left.parentNode,wert:()=>motiv,setzen:waehlen},
  {art:'muster',bereich:el('plan'),wert:stelle,setzen:herstellen}
 ],entwurf);
 ask.addEventListener('click',e=>{
  pruefe();
  if(!flOK()||fehlt||schritt!==5){e.stopImmediatePropagation();e.preventDefault();anzeigen()}
 },true);
}
  maison({t:a,el:r,bau:ee,knopf:T,node:d,foto:te,namen:J,feld:x,sprache:F,tagwort:le,zeitwort:ce,
   paket:[295,425,590],extras:[0,90,125],fuehrung,kapitel:fn=>{szene=fn},aktualisiere:fn=>{H=fn}});
  })();
