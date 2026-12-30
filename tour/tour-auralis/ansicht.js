window.TOWER_CLIPS={A_enter:{src:"assets/clips/A_enter.mp4",rev:"assets/clips/A_enter_rev.mp4",rate:1.25,from:[22],fps:24,w:1600,lead:[[1,0,-0],[1.0002,-.2,-.1],[1.0015,-1.1,-.8],[1.003,-2.3,-1.4],[1.0047,-3.7,-2.2],[1.0062,-4.9,-2.8],[1.0079,-6.2,-3.6],[1.0094,-7.4,-4.4],[1.011,-8.8,-5],[1.0128,-10.2,-5.9],[1.0146,-11.8,-6.4],[1.0159,-12.7,-7.4],[1.0173,-13.9,-7.6],[1.0196,-15.5,-9],[1.0212,-16.9,-9.7],[1.0234,-18.9,-10.5],[1.0248,-19.7,-11.2],[1.0266,-21.3,-12.2],[1.0284,-22.5,-13.1],[1.0302,-24.1,-13.8],[1.0319,-25.4,-14.5],[1.0336,-26.7,-15.4],[1.0356,-28.3,-16.1],[1.0373,-29.8,-17],[1.0389,-31,-17.9],[1.0408,-32.6,-18.5],[1.0427,-34.4,-19],[1.0446,-35.6,-20.4],[1.0463,-37.4,-20.2],[1.0483,-38.6,-22.2],[1.0504,-40.3,-23.1],[1.052,-41.8,-23.2],[1.0535,-42.5,-24.4],[1.056,-44.6,-26.1],[1.0576,-46.2,-25.8],[1.0599,-48.2,-27],[1.0617,-49.1,-28.6]]},P_enter:{src:"assets/clips/P_enter.mp4",rev:"assets/clips/P_enter_rev.mp4",rate:1.25,from:[30,31,32,33],fps:24,w:1600,lead:[[1,0,0],[1.0002,-.2,-.1],[1.0012,-1,-.4],[1.0024,-1.9,-.8],[1.0038,-3,-1.3],[1.0053,-4.2,-1.6],[1.0072,-5.7,-2.2],[1.0092,-7.3,-2.8],[1.0115,-9.2,-3.5],[1.0142,-11.3,-4.2],[1.0171,-13.6,-5.2],[1.0201,-15.9,-6],[1.0236,-18.8,-6.9],[1.0276,-22.3,-7.9],[1.0306,-24.5,-8.6],[1.036,-28.7,-10.2],[1.0406,-32.5,-11.4],[1.0455,-36.4,-12.7],[1.0521,-41.7,-14.6],[1.0573,-45.8,-15.9],[1.0629,-50.2,-17.4],[1.0688,-54.8,-19],[1.0753,-60.1,-20.6],[1.0816,-65.1,-22],[1.0882,-70.4,-24],[1.0953,-75.7,-26.3],[1.1044,-83.1,-28.4],[1.1122,-89.1,-30.7],[1.1205,-96,-32.4],[1.1305,-104.1,-34.2],[1.1412,-112.8,-36.6],[1.15,-119.5,-39.6],[1.1633,-130.7,-41.4],[1.1728,-137,-45.8],[1.1872,-149.7,-47.7],[1.1972,-156.9,-51.3],[1.2077,-165.2,-54.7]]},A_bed:{src:"assets/clips/A_bed.mp4",rev:"assets/clips/A_bed_rev.mp4",rate:1.25},A_bath:{src:"assets/clips/A_bath.mp4",rev:"assets/clips/A_bath_rev.mp4",rate:1.25},P_kitchen:{src:"assets/clips/P_kitchen.mp4",rev:"assets/clips/P_kitchen_rev.mp4",rate:1.25},P_suite:{src:"assets/clips/P_suite.mp4",rev:"assets/clips/P_suite_rev.mp4",rate:1.25},A_living:{src:"assets/clips/A_living.mp4",rev:"assets/clips/A_living_rev.mp4",rate:1.25},P_great:{src:"assets/clips/P_great.mp4",rev:"assets/clips/P_great_rev.mp4",rate:1.25},P_bath:{src:"assets/clips/P_bath.mp4",rev:"assets/clips/P_bath_rev.mp4",rate:1.25}},(()=>{const me=Math.max(0,["de","fr","it","en"].indexOf(new URLSearchParams(location.search).get("l"))),c=e=>e.split("|")[me],q=c("Etage|\xC9tage|Piano|Floor"),je=c("Wohnung A|Appartement A|Appartamento A|Apartment A"),Oe=c("Eckpenthouse|Attique d\u2019angle|Attico d\u2019angolo|Corner penthouse"),ee=c("Dachpenthouse|Attique sup\xE9rieur|Attico panoramico|Sky penthouse"),xe=c("Schlafzimmer|Chambres|Camere|Bedrooms"),Le=c("B\xE4der|Bains|Bagni|Baths"),Ae=c("Muster|Exemple|Esempio|Sample"),Pe=c("Grundriss|Plan|Pianta|Floor plan");document.documentElement.lang=["de-CH","fr","it","en"][me];const x=document.getElementById("floorChoice");x.setAttribute("aria-label",c("Etage w\xE4hlen|Choisir l\u2019\xE9tage|Scelga il piano|Choose floor")),x.add(new Option(x.getAttribute("aria-label"),"")),x.options[0].disabled=!0,x.selectedIndex=0;function F(e,t){document.querySelector(e).textContent=t}F(".ft-label",q),F(".p-price span",c("Musterpreis|Prix fictif|Prezzo di esempio|Sample price")),F("#hintText",c("W\xE4hlen Sie eine Etage|Choisissez un \xE9tage|Scelga un piano|Select a floor")),F("#note",c("Fiktives Projekt \xB7 KI-Bilder \xB7 Musterpreise|Projet fictif \xB7 Images IA \xB7 Prix fictifs|Progetto fittizio \xB7 Immagini IA \xB7 Prezzi di esempio|Fictional project \xB7 AI images \xB7 Sample prices")),F("#unitPanel [data-action=back]",c("Zum Turm|La tour|Torre|Tower")),F("#unitPanel [data-action=inquire]",c("Anfrage|Demande|Richiesta|Enquiry")),F("#roomBar [data-action=back]",Pe),document.getElementById("bands").setAttribute("aria-label",x.getAttribute("aria-label"));const m=5504,u=3072,U=2218,K=3282,te=[429,495,581,668,747,816,885,955,1022,1092,1159,1228,1298,1365,1435,1503,1572,1640,1708,1777,1843,1913,1979,2048,2115,2185,2252,2320,2388,2453],qe=247,M={A:{name:je,beds:2,baths:"2",size:135,copy:c("Bodentiefe Fenster \xF6ffnen den Blick aufs Wasser. Die K\xFCche geht in den Wohnraum \xFCber. Der Balkon misst 11 m\xB2.|De grandes baies donnent sur l\u2019eau. La cuisine s\u2019ouvre sur le salon. Le balcon mesure 11 m\xB2.|Le vetrate affacciano sull\u2019acqua. La cucina si apre sul soggiorno. Il balcone misura 11 m\xB2.|Full-height windows face the water. The kitchen opens onto the living room. The balcony measures 11 m\xB2."),img:"assets/dh_A.jpg",base:129e4,step:18e3,rooms:[{id:"living",name:c("Wohnen und K\xFCche|S\xE9jour et cuisine|Soggiorno e cucina|Living and kitchen"),x:46.5,y:40,img:"assets/A_living.jpg"},{id:"bed",name:c("Schlafzimmer|Chambre|Camera|Bedroom"),x:24,y:28,img:"assets/A_bed.jpg"},{id:"bath",name:c("Bad|Salle de bains|Bagno|Bathroom"),x:27,y:50,img:"assets/A_bath.jpg"}]},P:{name:Oe,beds:3,baths:me===3?"3.5":"3,5",size:297,copy:c("Eine 102 m\xB2 grosse Terrasse f\xFChrt um die Ecke. In der K\xFCche setzt dunkler Marmor einen Akzent. Die Suite hat eine freistehende Badewanne.|Une terrasse de 102 m\xB2 suit l\u2019angle de la fa\xE7ade. La cuisine est en marbre sombre. La suite comprend une baignoire \xEElot.|La terrazza di 102 m\xB2 segue l\u2019angolo della facciata. In cucina spicca il marmo scuro. La suite ha una vasca indipendente.|A 102 m\xB2 terrace wraps around the corner. Dark marble frames the kitchen. The suite has a freestanding bath."),img:"assets/dh_P.jpg",base:54e5,step:6e5,rooms:[{id:"great",name:c("Salon|Salon|Salone|Lounge"),x:52,y:59,img:"assets/P_great.jpg"},{id:"kitchen",name:c("K\xFCche|Cuisine|Cucina|Kitchen"),x:62.5,y:43,img:"assets/P_kitchen.jpg"},{id:"suite",name:c("Suite|Suite|Suite|Suite"),x:76,y:31,img:"assets/P_suite.jpg"},{id:"bath",name:c("Bad|Salle de bains|Bagno|Bathroom"),x:19.5,y:51,img:"assets/P_bath.jpg"}]}},$=window.TOWER_CLIPS||{},I=[];I.push({n:33,y0:qe,y1:te[0],unit:"P"});for(let e=0;e<te.length-1;e++){const t=32-e;I.push({n:t,y0:te[e],y1:te[e+1],unit:t>=30?"P":"A"})}const Ee=e=>{const t=e*2654435761%97;return t<18?"sold":t<30?"hold":"ok"},_e={ok:c("Frei|Libre|Libero|Available"),hold:c("Reserviert|R\xE9serv\xE9|Riservato|Reserved"),sold:c("Verkauft|Vendu|Venduto|Sold")},Te=e=>{const t=M[e.unit],n=e.unit==="P"?e.n-30:e.n-4;return"CHF "+(t.base+n*t.step).toLocaleString("de-CH")},o=e=>document.querySelector(e),H=o("#app"),E=o("#towerLayer"),L=o("#towerPlane"),ne=o("#bands"),f=o("#unitLayer"),_=o("#unitPlane"),Ce=o("#unitImg"),j=o("#dots"),v=o("#roomLayer"),B=o("#roomPlane"),ke=o("#roomImg"),l=o("#clip"),Se=o("#flash"),V=o("#floorTag"),se=o("#cursor"),T=o("#unitPanel"),D=o("#roomBar"),s={view:"tower",hover:null,floor:null,room:null,busy:!1},X=()=>innerWidth/innerHeight<1,De=matchMedia("(pointer: coarse)").matches;let y=matchMedia("(prefers-reduced-motion: reduce)").matches;function w(){const e=innerWidth,t=innerHeight;if(X()){const a=e*1.06,i=a*u/m;return{x:(e-a)/2,y:Math.max(64,Math.min(t*.285-i/2,t*.49-i)),w:a,h:i}}const n=Math.max(e/m,t/u);return{x:(e-m*n)/2,y:(t-u*n)/2,w:m*n,h:u*n}}function ie(){
   const e=innerWidth,t=innerHeight;
   const oben=t<=500?54:66;
   const n=Math.min((t-oben-34)/(2453-247),(e-18)/(K-U),X()?Math.max(t/(u-120),e/(K-U+360)):Math.max(e/m,t/u));
   return {s:n,tx:(e-(U+K)*n)/2,ty:Math.max(oben-247*n,(t-u*n)/2)}
  }function pe(e){const n=1700*u/m,a=e.unit==="P"?I.find(r=>r.n===31):e,i=(a.y0+a.y1)/2;return{x:(U+K)/2-1700/2,y:Math.max(0,i-n/2),w:1700,h:n}}function C(e,t){const n=t.w/e.w;return{s:n,tx:t.x-e.x*n,ty:t.y-e.y*n}}const d=(e,t,n=0,a="var(--ease)")=>{e.style.transition=n?`transform ${n}ms ${a}`:"none",e.style.transform=`translate3d(${t.tx}px, ${t.ty}px, 0) scale(${t.s})`},Ne=()=>{for(const e of[L,_,B])e.style.width=m+"px",e.style.height=u+"px"};function ae(){
   const e=innerWidth,t=innerHeight;
   if(H.classList.contains("ganz")){
    const platz=Math.max(90,t-D.offsetHeight-48),r=Math.min(e/m,platz/u);
    return {s:r,tx:(e-r*m)/2,ty:Math.max(0,(platz-r*u)/2)}
   }
   const n=Math.max(e/m,t/u);return{s:n,tx:(e-m*n)/2,ty:(t-u*n)/2}}const Ue="http://www.w3.org/2000/svg";for(const e of I){const t=document.createElementNS(Ue,"rect");t.setAttribute("x",U),t.setAttribute("width",K-U),t.setAttribute("y",e.y0+2),t.setAttribute("height",e.y1-e.y0-4),t.setAttribute("class","band"+(e.unit==="P"?" ph":"")),t.dataset.n=e.n,t.setAttribute("role","button"),t.setAttribute("tabindex",e.n===22?"0":"-1"),t.setAttribute("aria-label",q+" "+e.n+" \xB7 "+(e.n===33?ee:M[e.unit].name)),x.add(new Option(q+" "+e.n,String(e.n))),t.addEventListener("focus",()=>{!s.busy&&s.view==="tower"&&t.matches(":focus-visible")&&z(e)}),t.addEventListener("keydown",n=>{if(s.view!=="tower"||s.busy)return;if(n.key==="Enter"||n.key===" "){n.preventDefault(),ue(e);return}let a={ArrowUp:e.n+1,ArrowDown:e.n-1,Home:33,End:4}[n.key];if(!a)return;n.preventDefault();const i=I.find(r=>r.n===a);i&&(t.setAttribute("tabindex","-1"),i.el.setAttribute("tabindex","0"),i.el.focus({preventScroll:!0}),z(i))}),e.el=t,ne.appendChild(t)}x.onchange=()=>{const e=I.find(t=>t.n===Number(x.value));x.selectedIndex=0,e&&ue(e)};function Me(){const e=H.dataset.view,t=e==="unit",n=e==="room";T.inert=!t,D.inert=!n,D.setAttribute("aria-hidden",String(!n)),E.inert=e!=="tower",f.inert=!t,t&&(T.scrollTop=0),(t||n)&&fokusNachWechsel(e),e==="tower"&&s.floor&&x.focus({preventScroll:!0})}new MutationObserver(Me).observe(H,{attributes:!0,attributeFilter:["data-view"]}),Me();function Ie(e){const t=M[e.unit];etageVormerken(e);geschosseZeigen(e);o("#ftNum").textContent=e.n,o("#ftType").textContent=e.n===33?ee:t.name,o("#ftSpec").textContent=[t.beds+" "+xe,t.baths+" "+Le,t.size+" m\xB2"].join(" \xB7 ");const n=Ee(e.n),a=o("#ftStatus");if(a.textContent=[Ae,_e[n],Te(e)].join(" \xB7 "),a.className="pill"+(n==="ok"?"":" "+n),o("#ftEnter").textContent=c("Grundriss \xF6ffnen|Ouvrir le plan|Aprire la pianta|Open floor plan")+" \xB7 "+e.n,!X()){const i=A,r=K*i.s+i.tx+6,p=(e.y0+e.y1)/2*i.s+i.ty;V.style.left=Math.max(8,Math.min(r,innerWidth-V.offsetWidth-12))+"px",V.style.top=Math.max(90,Math.min(p,innerHeight-78))+"px"}V.inert=false,V.classList.add("on")}function z(e){s.hover!==e&&(s.hover&&s.hover.el.classList.remove("on"),s.hover=e,e?(e.el.classList.add("on"),Ie(e),se.classList.add("big")):(V.inert=true,V.classList.remove("on"),se.classList.remove("big")))}ne.addEventListener("pointermove",e=>{if(s.view!=="tower"||s.busy||e.pointerType==="touch")return;const t=+e.target.dataset?.n;z(t?I.find(n=>n.n===t):null)}),ne.addEventListener("pointerleave",e=>{e.pointerType!=="touch"&&s.view==="tower"&&z(null)}),ne.addEventListener("click",e=>{if(s.view!=="tower"||s.busy)return;const t=+e.target.dataset?.n,n=I.find(a=>a.n===t);if(!n){z(null);return}if((De||e.pointerType==="touch")&&s.hover!==n){z(n);return}ue(n)}),o("#ftEnter").addEventListener("click",()=>s.hover&&ue(s.hover));const b=e=>y||ueberspringen?Promise.resolve():new Promise(t=>{wartezeit=t;setTimeout(t,e)}),R=e=>e.classList.remove("hidden"),k=e=>e.classList.add("hidden"),Be=(e,t)=>new Promise(n=>{if(e.getAttribute("src")===t&&e.complete)return n();e.onload=()=>n(),e.onerror=()=>n(),e.src=t}),Re=e=>{const t=new Image;t.src=e};const he=new Map,G=e=>!e||y?null:(location.protocol==="file:"||navigator.vendor.startsWith("Apple")||(/AppleWebKit/.test(navigator.userAgent)&&!/Chrome|Chromium|Edg\//.test(navigator.userAgent)))?Promise.resolve(e):(he.has(e)||he.set(e,fetch(e).then(t=>t.blob()).then(t=>URL.createObjectURL(t)).catch(()=>e)),he.get(e)),Ve=e=>{G($[`${e}_enter`]?.rev),M[e].rooms.forEach(t=>G($[`${e}_${t.id}`]?.src))};let A=ie();const Y={x:0,y:0,w:m,h:u};function ce(){
   if(X()&&innerHeight<=650){
    const frei=Math.max(98,innerHeight-Math.min(306,innerHeight*.65)-23);
    const breite=Math.min(innerWidth*1.04,frei*m/u);
    return C(Y,{x:(innerWidth-breite)/2,y:6+(frei-breite*u/m)*.5,w:breite,h:breite*u/m});
   }
   if(X()){const p=w(),h=Math.min(innerWidth*1.07,Math.max(120,innerHeight*.49-58)*m/u);return C(Y,{x:(innerWidth-h)/2,y:Math.max(54,(innerHeight*.49+50-h*u/m)*.5),w:h,h:h*u/m})}const e=innerWidth,t=innerHeight,n=e<=760||t<=500?e*.46+12:400,a=e-n-24,i=t-96,r=Math.min(a/m,i/(u*.8));return{s:r,tx:12+a/2-m/2*r,ty:60+i/2-u/2*r}}function le(){d(_,ce())}const fe=()=>d(_,C(Y,w()));function ze(e){j.style.setProperty("--inv",1/e.s)}async function ue(e){if(s.busy||s.view!=="tower")return;wechselStart(),s.floor=e,Ce.alt=Pe+" \xB7 "+q+" "+e.n;const t=M[e.unit];z(null),H.dataset.view="zoom";const n=motivLaden(Ce,t.img);if(!sparsam()){t.rooms.forEach(h=>Re(h.img));Ve(e.unit)};const a=C(pe(e),turmFeld(e)),los=X()?420:1100;e.el.classList.add("on"),d(L,a,y?0:los),A=a;const bereit=b(y?0:los-30).then(()=>n).then(()=>{e.el.classList.remove("on"),fe(),Xe(e)});const i=$[`${e.unit}_enter`];const lief=await oe(i?.src,i?.rate,()=>$e(i,a,!1,e),"auf",e,bereit);await bereit;if(lief)f.style.transition="none",R(f),f.style.opacity=1,k(E),await re();else{const h=w(),P=C({x:0,y:0,w:m,h:u},h),W={s:P.s*1.18,tx:P.tx-m*P.s*.09,ty:P.ty-u*P.s*.09};d(_,W),f.style.transition="none",f.style.opacity=0,R(f),f.getBoundingClientRect(),f.style.transition="opacity .7s ease",f.style.opacity=1,d(_,P,y?0:1300,"var(--ease-out)"),await b(y?0:900),k(E)}const p=ce();d(_,p,y?0:900,"var(--ease)"),ze(p),H.dataset.view="unit",s.view="unit",T.classList.add("on"),T.setAttribute("aria-hidden","false"),[...j.children].forEach((h,P)=>setTimeout(()=>h.classList.add("on"),120*P)),wechselEnde()}function Xe(e){const t=M[e.unit];o("#pEyebrow").textContent=[q+" "+e.n,Ae,_e[Ee(e.n)]].join(" \xB7 "),o("#pTitle").textContent=e.n===33?ee:t.name,eckdaten(t),o("#pPrice").textContent=Te(e),o("#pCopy").textContent=t.copy;const n=o("#pRooms");n.innerHTML="",j.innerHTML="",t.rooms.forEach(a=>{const i=document.createElement("div");i.className="dot",i.style.left=a.x/100*m+"px",i.style.top=a.y/100*u+"px",i.innerHTML=`<button type="button" aria-label="${a.name}"><i></i></button><span class="dl">${a.name}</span>`,i.querySelector("button").addEventListener("click",()=>ye(a)),j.appendChild(i);const r=document.createElement("button");r.type="button",r.textContent=a.name,r.addEventListener("click",()=>ye(a)),r.addEventListener("pointerenter",()=>i.classList.add("hot")),r.addEventListener("pointerleave",()=>i.classList.remove("hot")),n.appendChild(r)}),requestAnimationFrame(de)}function de(){ze(s.view==="zoom"?C(Y,w()):ce())}async function ye(e,t=!1){if(s.busy)return;wechselStart();if(t)zimmerAnkuendigen(e);const n=s.floor,a=M[n.unit],i=t?raumWechsel(e.img):motivLaden(ke,e.img);if(s.room=e,ke.alt=e.name,G($[`${n.unit}_${e.id}`]?.rev),T.classList.remove("on"),T.setAttribute("aria-hidden","true"),t||D.classList.remove("on"),[...j.children].forEach(p=>p.classList.remove("on")),de(),t)await i,d(B,ae());else{await i;const p=$[`${n.unit}_${e.id}`],h=p?.src;if(h&&!y&&(fe(),_.style.transition="transform .6s var(--ease)"),await oe(h,p?.rate,void 0,"rein",null,b(600)))d(B,ae()),v.style.transition="none",v.style.opacity=1,R(v),k(f),await re();else{const W=ce(),O=2.6,Z=e.x/100*m,J=e.y/100*u,S={s:W.s*O,tx:innerWidth/2-Z*W.s*O,ty:innerHeight/2-J*W.s*O};d(_,S,y?0:1e3);const g=ae();d(B,{s:g.s*1.12,tx:g.tx-m*g.s*.06,ty:g.ty-u*g.s*.06}),await b(y?0:550),v.style.transition="opacity .6s ease",v.style.opacity=0,R(v),v.getBoundingClientRect(),v.style.opacity=1,d(B,g,y?0:1400,"var(--ease-out)"),await b(y?0:650),k(f),le()}}o("#rbFloor").textContent=q+" "+n.n+" \xB7 "+(n.n===33?ee:a.name),o("#rbRoom").textContent=e.name;const r=o("#rbChips");r.innerHTML="",a.rooms.forEach(p=>{const h=document.createElement("button");h.type="button",h.textContent=p.name,p===e&&h.setAttribute("aria-current","true"),h.addEventListener("click",()=>zimmerWaehlen(p)),r.appendChild(h)}),D.classList.add("on"),H.classList.contains("ganz")&&d(B,ae()),D.setAttribute("aria-hidden","false"),H.dataset.view="room",s.view="room",wechselEnde()}async function We(){if(!s.busy){if(wechselStart(),s.view==="room"){const e=s.floor,t=s.room;D.classList.remove("on");const n=$[`${e.unit}_${t.id}`]?.rev;n&&!y?(fe(),await oe(n,1.5,void 0,"raus")?(f.style.transition="none",f.style.opacity=1,R(f),k(v),await re()):(R(f),k(v)),le(),_.style.transition="transform .9s var(--ease)"):(le(),f.style.transition="none",f.style.opacity=1,R(f),v.style.transition="opacity .6s ease",v.style.opacity=0,await b(600),k(v)),H.dataset.view="unit",s.view="unit",T.classList.add("on"),T.setAttribute("aria-hidden","false"),[...j.children].forEach((a,i)=>setTimeout(()=>{a.classList.add("on"),de()},100*i))}else if(s.view==="unit"){const e=s.floor;T.classList.remove("on"),T.setAttribute("aria-hidden","true"),[...j.children].forEach(i=>i.classList.remove("on"));const t=$[`${e.unit}_enter`],n=t?.rev;let bereit;n&&!y&&(d(_,C(Y,w()),700),bereit=b(700)),A=C(pe(e),turmFeld(e)),d(L,A),n&&!y&&(E.style.opacity=0),R(E);const a=n&&await oe(n,1.5,()=>$e(t,A,!0,e),"zu",e,bereit);E.style.opacity="",a?(k(f),await re()):(f.style.transition="opacity .6s ease",f.style.opacity=0,await b(600),k(f)),bereit=schlussfahrt(A,A=ie()),d(L,A,bereit),await b(bereit),H.dataset.view="tower",s.view="tower"}wechselEnde()}}document.addEventListener("click",e=>{const t=e.target.closest("[data-action]");t&&(e.preventDefault(),t.dataset.action==="back"&&We(),t.dataset.action==="inquire"&&kontaktOeffnen())}),addEventListener("keydown",e=>{e.key==="Escape"&&!auswahl.open&&!e.defaultPrevented&&(s.busy?sprung():s.view==="tower"?z(null):We())}),addEventListener("pointermove",e=>{if(e.pointerType!=="mouse")return;se.style.transform=`translate3d(${e.clientX}px, ${e.clientY}px, 0)`;const t=e.target.closest(".dot button, button, a, .band");se.classList.toggle("big",!!t)});function Fe(){Ne(),s.view==="tower"?(A=ie(),d(L,A)):s.floor&&(A=C(pe(s.floor),turmFeld(s.floor)),d(L,A)),le(),de(),s.view==="room"&&d(B,ae()),s.hover&&Ie(s.hover)}// Ergänzt den Player. Wohnungstyp, Status und Betrag stammen immer aus dem
// gelieferten Datenmodell. Die URL enthält nur Geschoss und ggf. Raum.
const projekt='tour-auralis';
const zahlen=[xe,Le,'m²'].map(text=>{
 const zelle=element('div',o('#pSpecs')),zahl=element('strong',zelle);
 element('span',zelle,text);
 return zahl;
});
function eckdaten(t){
 const werte=[t.beds,t.baths,t.size];
 zahlen.forEach((el,i)=>{if(el.textContent!==String(werte[i]))el.textContent=werte[i]});
}
function fokusNachWechsel(ansicht){
 const ziel=o(ansicht==='unit'?'#pRooms button':'#rbChips [aria-current]');
 requestAnimationFrame(()=>{
  if(H.dataset.view!==ansicht||!ziel?.isConnected||!document.hasFocus())return;
  const aktiv=document.activeElement;
  if(aktiv!==document.body&&aktiv!==ziel&&!aktiv.closest('[inert]'))return;
  ziel.focus({preventScroll:true});
 });
}
const erlaubte=[location.origin,'https://swisseroo.ch','https://www.swisseroo.ch'];
const absender=document.referrer?new URL(document.referrer).origin:'';
let herkunft=erlaubte.includes(absender)?absender:location.origin,folge=0;
const senden=d=>{if(parent!==window)parent.postMessage({projekt,folge,...d},herkunft)};
const kontaktOeffnen=()=>{
 if(parent===window)return;
 if(herkunft===location.origin&&parent.document.getElementById('anfrage')){
  parent.document.getElementById('anfrage').click();return;
 }
 senden({swi:'kontakt',id:projekt});
};
const langsam=()=>{
 if(navigator.connection?.saveData)return true;
 const messung=performance.getEntriesByType('resource').filter(e=>e.transferSize>60000&&e.duration>0&&/\.(ttf|webp)$/.test(e.name));
 if(messung.length)return messung.some(e=>e.duration>650&&e.transferSize/e.duration<220)||messung.every(e=>e.duration>450&&e.transferSize/e.duration<265);
 return ['slow-2g','2g','3g'].includes(navigator.connection?.effectiveType);
};
const sparsam=()=>langsam()||innerWidth<940||y;
const turm=o('#towerImg');
let vorlaufEtage;
function etageVormerken(etage){
 clearTimeout(vorlaufEtage);
 if(sparsam())return;
 vorlaufEtage=setTimeout(()=>{
  if(s.busy||s.view!=='tower'||s.hover!==etage||sparsam())return;
  G($[etage.unit+'_enter']?.src);
  Re(M[etage.unit].img);
 },220);
}
let zimmerZiel=null;
// Das alte Bild ist im Ausblenden, das neue noch nicht sicher geladen.
function zimmerAnkuendigen(raum){
 o('#rbRoom').textContent=c('Wird geladen …|Chargement …|Caricamento …|Loading …');
 const tasten=o('#rbChips').children;
 for(const taste of tasten){
  taste.removeAttribute('aria-current');
  if(taste.textContent===raum.name)taste.setAttribute('aria-busy','true');
 }
}
function zimmerWaehlen(raum){
 if(s.busy){
  if(!direkt&&s.view==='room'&&D.classList.contains('on'))zimmerZiel=raum;
 }else if(raum!==s.room)ye(raum,true);
}

// Die Auswahl, der anzuzeigende Plan und die kleine Ersatzdatei haben
// stets dieselbe Kennung. Auch ein erneuter Versuch darf sie nicht ändern.
const laeufe=new WeakMap();
function zeigeFehler(img,nochmals){
 const ort=img===turm?'tower':img===Ce?'unit':'room';
 const ebene=img.closest('.layer');
 ebene.classList.add('bildfehler');
 const hinweis=element('div',ebene,null,'bildhilfe');
 hinweis.setAttribute('role','alert');
 const text=img===turm?c('Fassade nicht geladen|Façade non chargée|Facciata non caricata|Tower image unavailable'):
  img===Ce?c('Grundriss nicht geladen|Plan non chargé|Pianta non caricata|Floor plan unavailable'):
  c('Raumbild nicht geladen|Photo de la pièce non chargée|Immagine della stanza non caricata|Room image unavailable');
 element('span',hinweis,text);
 const taste=element('button',hinweis,c('Erneut laden|Réessayer|Riprova|Retry'));
 taste.onclick=async()=>{
  const fokus=taste===document.activeElement;
  await nochmals();
  if(!fokus||H.dataset.view!==ort)return;
  const ziel=ebene.querySelector('.bildhilfe button')||
    o(ort==='tower'?'#floorChoice':ort==='unit'?'#pRooms button':'#rbChips [aria-current]');
  ziel?.focus({preventScroll:true});
 };
}
async function mitErsatz(img,quellen){
 const lauf={};
 laeufe.set(img,lauf);
 const ebene=img.closest('.layer');
 ebene.querySelector('.bildhilfe')?.remove();
 for(const quelle of quellen){
  if(img.complete&&!img.naturalWidth)img.removeAttribute('src');
  let uhr;
  await Promise.race([Be(img,quelle),new Promise(r=>{uhr=setTimeout(r,6000)})]);
  clearTimeout(uhr);
  if(laeufe.get(img)!==lauf)return;
  if(img.complete&&img.naturalWidth){
   ebene.classList.remove('bildfehler');
   return;
  }
 }
 img.onload=img.onerror=null;
 img.removeAttribute('src');
 zeigeFehler(img,()=>mitErsatz(img,quellen));
}
async function motivLaden(img,url){
 const klein=url.replace('assets/','klein/').replace('.jpg','.webp');
 await mitErsatz(img,langsam()?[klein,url]:[url,klein]);
}
// Der Browser hat die Fassade eventuell bereits vor dem Skript geladen.
function turmErsatz(){
 turm.removeEventListener('error',turmErsatz);
 mitErsatz(turm,['assets/tower_sm.jpg','klein/tower.webp','assets/tower.jpg']);
}
if(turm.complete&&!turm.naturalWidth)turmErsatz();
else turm.addEventListener('error',turmErsatz,{once:true});

// Die Fassade bleibt als Gesamtansicht sichtbar. Nach der ersten Berührung
// sind alle 30 Geschosse auch einzeln mit dem Daumen wählbar.
let geschossLeiste;
function geschosseZeigen(etage){
 if(!De&&!navigator.maxTouchPoints)return;
 if(!geschossLeiste){
  const leiste=geschossLeiste=document.createElement('div');
  leiste.className='geschossleiste';
  leiste.setAttribute('role','group');
  leiste.setAttribute('aria-label',c('Etage auswählen|Choisir un étage|Scegli il piano|Choose floor'));
  for(const stock of I){
   const taste=element('button',leiste,String(stock.n));
   taste.setAttribute('aria-label',stock.el.getAttribute('aria-label'));
   taste.setAttribute('aria-pressed','false');
   taste.addEventListener('click',()=>{if(!s.busy&&s.view==='tower')z(stock)});
  }
  o('#ftEnter').before(leiste);
 }
 const leiste=geschossLeiste;
 const aktiv=leiste.children[33-etage.n];
 leiste.querySelector('[aria-pressed=true]')?.setAttribute('aria-pressed','false');
 aktiv.setAttribute('aria-pressed','true');
 if(aktiv.offsetTop<leiste.scrollTop||aktiv.offsetTop+aktiv.offsetHeight>leiste.scrollTop+leiste.clientHeight){
  leiste.scrollTop=aktiv.offsetTop;
 }
}
function element(tag,ort,name,klasse){
 const el=document.createElement(tag);if(tag==='button')el.type='button';
 if(name)el.textContent=name;
 if(klasse)el.className=klasse;
 ort.append(el);return el;
}
// Filmbühne: Turm, Film, Grundriss und Raum behalten beim Übergang dieselbe
// Lage. Im Hochformat wächst oder schrumpft der Film, statt als Streifen
// aufzuspringen. Stillstand am Anfang und Ende der Filme wird übersprungen.
const FILM={
 A_enter:{ende:3.95,ab:1.2,nacht:[2.3,3.35]},P_enter:{ende:4.42,ab:.7,nacht:[1.7,2.8]},A_bath:{ende:4.25,ab:.85},
 P_bath:{ende:2.3,ab:1.45},P_great:{ende:4.2,ab:.95},P_kitchen:{ende:3.8,ab:1.3}
};
const buehne=element('div',H,null,'layer filmbuehne hidden');
H.insertBefore(buehne,l);
const himmel=element('div',buehne,null,'himmel');
const rahmen=element('div',buehne,null,'filmrahmen');
rahmen.append(l);l.className='';l.removeAttribute('style');
const rand=element('div',rahmen,null,'filmrand');
// Neben dem Turm bleibt der Abendhimmel stehen, bis es im Film dunkel wird.
function abend(an,ms=0,warten=0){
 himmel.style.transition=ms?`opacity ${ms}ms linear ${warten}ms`:'none';himmel.style.opacity=X()?an:0;
}
const feldVon=t=>({x:t.tx,y:t.ty,w:m*t.s,h:u*t.s});
const raumFeld=()=>feldVon(ae());
// Im Hochformat bleibt der Turm so breit, wie er gerade dasteht.
function turmFeld(e){
 const f=w();if(!X())return f;
 const t=ie(),k=Math.min(1.8,Math.max(1,t.s*1700/f.w)),b=f.w*k,h=f.h*k;
 const oben=t.ty+pe(e).y*t.s;
 return {x:(innerWidth-b)/2,y:Math.min(oben,innerHeight-h),w:b,h};
}
let grund=null;
function buehnenLage(feld,ms=0,warten=0,kurve='cubic-bezier(.45,.05,.3,1)'){
 const t=C({x:0,y:0,w:grund.w,h:grund.h},feld);
 rahmen.style.transition=ms?`transform ${ms}ms ${kurve} ${warten}ms`:'none';
 rahmen.style.transform=`translate3d(${t.tx}px,${t.ty}px,0) scale(${t.s})`;
}
function kante(zu,ms=0,warten=0){
 rand.style.transition=ms?`opacity ${ms}ms linear ${warten}ms`:'none';
 rand.style.opacity=X()?zu:0;
}
const gleich=(a,b)=>Math.abs(a.w-b.w)<2&&Math.abs(a.y-b.y)<2;
// Der wahrscheinlich nächste Film steht schon auf seinem ersten Bild bereit,
// damit nach dem Antippen sofort etwas passiert.
let vorrat=null;
async function filmVorbereiten(){
 vorrat=null;
 if(y||langsam()||s.view==='tower'||!s.floor)return;
 const haus=s.floor.unit,rueck=s.view==='room'||vorher==='room';
 const film=$[`${haus}_${s.view==='room'?s.room.id:rueck?'enter':M[haus].rooms[0].id}`],url=rueck?film?.rev:film?.src;
 if(!url)return;
 const wunsch=vorrat={url,fertig:false,da:null};let melden;
 // Erst laden, wenn die Knöpfe eingeblendet sind.
 await new Promise(r=>setTimeout(r,900));
 if(vorrat!==wunsch||s.busy)return;
 const quelle=await Promise.race([G(url),b(9000).then(()=>url)]);
 if(vorrat!==wunsch||s.busy)return;
 l.oncanplaythrough=l.oncanplay=l.onerror=null;
 wunsch.da=new Promise(r=>melden=(gut=true)=>{wunsch.fertig=gut;r()});
 l.muted=true;l.src=quelle;
 const name=url.split('/').pop().replace('.mp4','').replace('_rev',''),ab=rueck?FILM[name]?.ab||0:0;
 l.onerror=()=>{l.onerror=null;melden(false)};
 l.onloadeddata=()=>{
  l.onloadeddata=null;
  if(!ab)return melden();
  l.onseeked=()=>{l.onseeked=null;melden()};l.currentTime=ab;
 };
 l.load();
}
// art: 'auf' (Turm zu Grundriss), 'zu' (zurück), 'rein' und 'raus' (Raum)
async function oe(url,rate=1.2,start,art,etage,bereit){
 if(!url||y||ueberspringen)return false;
 const name=url.split('/').pop().replace('.mp4','').replace('_rev',''),daten=FILM[name]||{};
 const rueck=art==='zu'||art==='raus',ab=rueck?daten.ab||0:0;
 grund=w();
 Object.assign(rahmen.style,{width:grund.w+'px',height:grund.h+'px'});
 // Lädt er gerade noch, wird darauf gewartet statt neu begonnen.
 const wunsch=vorrat;
 if(wunsch?.url===url&&wunsch.da&&!wunsch.fertig)await Promise.race([wunsch.da,b(1000)]);
 const steht=wunsch?.url===url&&wunsch.fertig&&l.readyState>2&&!l.error;
 vorrat=null;l.onloadeddata=l.onseeked=l.onerror=null;
 if(!steht)l.src=await Promise.race([G(url),b(4500).then(()=>url)]);
 l.muted=true;
 if(ueberspringen)return false;
 l.playbackRate=l.defaultPlaybackRate=rate;
 try{
  if(!steht)await new Promise((ja,nein)=>{
   let knapp;const uhr=setTimeout(nein,9000),gut=()=>{clearTimeout(uhr);clearTimeout(knapp);ja()};
   l.oncanplaythrough=gut;
   // Safari meldet canplaythrough manchmal erst nach dem Start.
   l.oncanplay=()=>{knapp??=setTimeout(gut,1500)};
   l.onerror=()=>{clearTimeout(uhr);clearTimeout(knapp);nein()};
   l.load();
  });
  if(ab&&!steht){
   const da=new Promise(r=>{l.onseeked=r;setTimeout(r,700)});
   l.currentTime=ab;await da;
  }
  await bereit;
  if(ueberspringen)return false;
  await l.play();
  // Erst zeigen, wenn wirklich ein Bild steht, sonst blitzt der Grund auf.
  await new Promise(r=>{const n=setTimeout(r,250);l.requestVideoFrameCallback?.(()=>{clearTimeout(n);r()})});
 }catch{return false}
 if(ueberspringen)return false;
 const schluss=!rueck&&daten.ende||l.duration,dauer=(schluss-l.currentTime)/rate*1000;
 const klein=w(),turm=etage?turmFeld(etage):klein,raum=raumFeld();
 const vorlauf=1540/rate;
 // Vor dem Himmel laufen die Filmränder durchsichtig aus, so passt jede Farbe.
 rahmen.classList.toggle('weich',X()&&(art==='auf'||art==='zu'));
 if(art==='auf'){buehnenLage(turm);kante(0)}
 else if(art==='zu'){buehnenLage(klein);kante(0)}
 else if(art==='rein'){buehnenLage(klein);kante(1)}
 else{buehnenLage(raum);kante(gleich(raum,klein)||H.classList.contains('ganz')?1:0)}
 abend(art==='auf'?1:0);buehne.dataset.haus=name[0];
 buehne.style.transition='none';buehne.style.opacity=1;R(buehne);rahmen.getBoundingClientRect();
 if(art==='auf'&&!gleich(turm,klein))buehnenLage(klein,dauer-vorlauf*.85,vorlauf*.85);
 if(art==='zu'&&!gleich(turm,klein))buehnenLage(turm,Math.max(500,dauer-vorlauf*1.1));
 if(art==='rein'&&!gleich(raum,klein)){
  buehnenLage(raum,dauer*.86,dauer*.14);if(!H.classList.contains('ganz'))kante(0,dauer*.2,dauer*.78);
 }
 if(art==='raus'&&!gleich(raum,klein)){buehnenLage(klein,dauer*.8,dauer*.1);kante(1,dauer*.16)}
 if(daten.nacht){
  // Rückwärts läuft dieselbe Zeit von hinten.
  const [von,bis]=rueck?daten.nacht.map(v=>l.duration-v).reverse():daten.nacht,ms=v=>Math.max(0,(v-l.currentTime)/rate*1000);
  abend(rueck?1:0,ms(bis)-ms(von),ms(von));
 }
 start?.();
 await new Promise(fertig=>{
  let lauf;const uhr=setTimeout(aus,Math.max(9000,dauer+4000));
  function aus(){clearTimeout(uhr);cancelAnimationFrame(lauf);l.onended=l.onerror=null;fertig()}
  const schau=()=>{if(l.currentTime>=schluss-.02)return aus();lauf=requestAnimationFrame(schau)};
  l.onended=aus;l.onerror=()=>l.dispatchEvent(new Event('ended'));
  if(schluss<l.duration)schau();
 });
 return true;
}
// Das darunter bereitstehende Bild weich übernehmen.
async function re(){
 buehne.style.transition='opacity .28s linear';buehne.style.opacity=0;
 await b(290);
 k(buehne);buehne.style.opacity='';l.pause();
}
// Das Turmbild folgt den ersten Filmbildern und blendet dabei aus. Danach
// bleibt es weg, auch neben dem Film.
function $e(e,t,n,etage){
 if(!e?.lead||(!X()&&e.from?.includes(etage.n))){if(!n)k(E);else E.style.opacity='';return}
 const i=turmFeld(etage),r=i.w/e.w,p=e.lead.length-1,h=Math.min(p,30);
 const P=S=>(S=Math.min(Math.max(S,0),1),S*S*(3-2*S));
 E.style.zIndex=2;
 const setzeTurm=zeit=>{
  const g=zeit*e.fps,Q=Math.min(n?l.duration*e.fps-1-g:g,p);
  if(Q<0||Q>p)return;
  const a=Math.floor(Q),teil=Q-a,N=e.lead[a],M2=e.lead[Math.min(a+1,p)];
  const [s0,x0,y0]=N.map((v,j)=>v+(M2[j]-v)*teil);
  d(L,{s:t.s*s0,tx:i.x+s0*(t.tx-i.x)+x0*r,ty:i.y+s0*(t.ty-i.y)+y0*r});
  E.style.opacity=1-P(Q/h);
 };
 let zu=false;
 const fertig=()=>{
  if(zu)return;zu=true;
  // Zurück deckt der Turm den Film schon ganz, die Bühne darf nicht nochmals aufscheinen.
  if(n){k(f);k(buehne)}else k(E);
  d(L,t);
  E.style.zIndex='';E.style.opacity='';
 };
 const folgen=(_,bild)=>{
  if(zu)return;
  setzeTurm(bild?bild.mediaTime:l.currentTime);
  if(l.ended||l.paused||(!n&&l.currentTime*e.fps>p))return fertig();
  l.requestVideoFrameCallback?l.requestVideoFrameCallback(folgen):requestAnimationFrame(folgen);
 };
 l.addEventListener('ended',fertig,{once:true});folgen();
}
// Raum zu Raum: das alte Bild bleibt stehen, bis das neue fertig ist.
async function raumWechsel(url){
 const alt=ke.cloneNode();alt.removeAttribute('id');alt.alt='';alt.className='altesBild';B.append(alt);
 await motivLaden(ke,url);await ke.decode?.().catch(()=>{});
 if(!y&&!ueberspringen){
  alt.getBoundingClientRect();
  const aus=new Promise(r=>alt.addEventListener('transitionend',r,{once:true}));
  alt.style.opacity=0;await Promise.race([aus,b(1200)]);
 }
 alt.remove();
}
function nachbarnLaden(){if(!langsam()&&s.view==='room')M[s.floor.unit].rooms.forEach(r=>{if(r!==s.room)Re(r.img)})}
// Steht der Turm schon richtig, gibt es am Schluss nichts abzuwarten.
function schlussfahrt(a,b){
 const weg=Math.abs(a.tx-b.tx)+Math.abs(a.ty-b.ty)+Math.abs(a.s-b.s)*u;
 return y||weg<3?0:X()?650:1200;
}
const alle=c('Alle|Tous|Tutti|All');
const liste=element('button',o('.nav'),c('Etagenliste|Liste des étages|Elenco piani|Floor list'),'liste');
o('.nav').prepend(liste);
const auswahl=element('dialog',document.body,null,'etagen');
auswahl.setAttribute('aria-labelledby','listenTitel');
const kopf=element('div',auswahl,null,'listenKopf');
element('h2',kopf,liste.textContent).id='listenTitel';
const ende=element('button',kopf,'×','schliessen');
ende.setAttribute('aria-label',c('Schliessen|Fermer|Chiudi|Close'));
ende.onclick=()=>auswahl.close();
const filter=element('div',auswahl,null,'filter');
function kriterium(text,paare){
 const label=element('label',filter,text),feld=element('select',label);
 for(const [key,wort]of [['',alle],...paare])feld.add(new Option(wort,key));
 feld.onchange=fuellen;return feld;
}
const typ=kriterium(c('Typ|Type|Tipo|Type'),[['A',je],['P',c('Penthouse|Attique|Attico|Penthouse')]]);
const lage=kriterium(c('Status|Statut|Stato|Status'),Object.entries(_e));
const zahl=element('p',auswahl,null,'zahl');zahl.setAttribute('role','status');
const filme=element('button',auswahl,'','filme');
let manuell=false;
function abspielen(){
 filme.textContent=y?c('Filme einschalten|Activer les films|Attiva i filmati|Enable videos'):c('Filme ausschalten|Désactiver les films|Disattiva i filmati|Disable videos');
 filme.setAttribute('aria-pressed',String(!y));
}
filme.onclick=()=>{manuell=true;y=!y;abspielen()};
abspielen();
addEventListener('load',()=>{
 if(!manuell&&langsam()){y=true;abspielen()}
 if(!langsam()&&innerWidth>1100){
  const bild=new Image();
  bild.onload=()=>{if(!s.busy&&s.view==='tower')turm.src=bild.src};
  bild.src='assets/tower.jpg';
 }
});
const angebot=element('div',auswahl,null,'angebot');
function fuellen(){
 const daten=I.filter(a=>(!typ.value||typ.value===a.unit)&&(!lage.value||lage.value===Ee(a.n)));
 angebot.replaceChildren();
 zahl.textContent=daten.length+' / '+I.length+' · '+c('Musterpreise|Prix fictifs|Prezzi di esempio|Sample prices');
 if(!daten.length){
  const reset=element('button',angebot,c('Filter zurücksetzen|Réinitialiser les filtres|Azzera filtri|Reset filters'));
  reset.onclick=()=>{typ.value=lage.value='';fuellen();typ.focus()};
 }
 for(const a of daten){
  const taste=element('button',angebot,null,'eintrag');
  element('b',taste,q+' '+a.n);
  element('span',taste,(a.n===33?ee:M[a.unit].name)+' · '+M[a.unit].size+' m²');
  element('strong',taste,Te(a));
  element('span',taste,_e[Ee(a.n)],Ee(a.n));
  taste.onclick=()=>{auswahl.close();ue(a)};
 }
 angebot.scrollTop=0;
}
liste.onclick=()=>{if(s.busy||s.view!=='tower')return;z(null);fuellen();auswahl.showModal()};
auswahl.addEventListener('close',()=>{if(!s.busy&&s.view==='tower')liste.focus()});
const weiter=element('button',H,c('Übergang überspringen|Passer la transition|Salta transizione|Skip transition'),'sofort');
weiter.hidden=true;
let direkt=false,vorher='',ueberspringen=false,wartezeit=null,soll=null;
function sprung(){
 if(!s.busy)return;
 ueberspringen=true;H.classList.add('direkt');wartezeit?.();
 if(!l.paused){l.pause();l.dispatchEvent(new Event('ended'))}
 else if(l.src&&l.onerror)l.onerror();
}
weiter.onclick=sprung;
// Beim Drehen passt die Lage des Films nicht mehr, darum direkt zum Ziel.
matchMedia('(orientation:portrait)').addEventListener('change',sprung);
function wechselStart(){
 if(!direkt&&!manuell&&langsam()){y=true;abspielen()}
 vorher=s.view;ueberspringen=false;wartezeit=null;
 s.busy=true;H.setAttribute('aria-busy','true');weiter.hidden=direkt||y;
}
function adresse(){
 if(s.view==='tower'||!s.floor)return '';
 return '#wohnung-'+s.floor.n+(s.view==='room'&&s.room?'-'+s.room.id:'');
}
function wechselEnde(){
 const naechstes=zimmerZiel;zimmerZiel=null;
 weiter.hidden=true;H.removeAttribute('aria-busy');
 nachbarnLaden();
 s.busy=false;wartezeit=null;ueberspringen=false;H.classList.remove('direkt');
 if(!direkt)filmVorbereiten();
 if(direkt)return;
 if(soll!==null){anwenden();return}
 const wahl=vorher==='tower'||(vorher==='unit'&&s.view==='room');
 senden({ort:adresse(),wahl});
 if(naechstes&&s.view==="room"&&naechstes!==s.room)ye(naechstes,true);
}
async function anwenden(){
 if(direkt||s.busy)return;
 direkt=true;
 const bewegung=y;y=true;
 try{
  while(soll!==null){
   const ort=soll;soll=null;
   if(ort===adresse())continue;
   const [,nr,raum]=ort.split('-');
   const et=I.find(a=>a.n===Number(nr));
   const motiv=et?M[et.unit].rooms.find(r=>r.id===raum):null;
   if(ort&&(!et||(raum&&!motiv)))continue;
   H.classList.add('einstieg');
   if(auswahl.open)auswahl.close();
   if(s.view==='room'&&(!motiv||s.floor!==et))await We();
   if(s.view==='unit'&&s.floor!==et)await We();
   if(et&&s.view==='tower')await ue(et);
   if(motiv)await ye(motiv,s.view==='room');
   Fe();
  }
 }finally{
  H.classList.remove('einstieg');direkt=false;y=bewegung;
 }
}
function setzen(h){
 if(typeof h!=='string'||(h&&!/^#wohnung-(?:[4-9]|[12]\d|3[0-3])(?:-(?:living|bed|bath|great|kitchen|suite))?$/.test(h)))return;
 soll=h;
 if(s.busy&&!direkt)sprung();
 else anwenden();
}
addEventListener('message',e=>{
 const a=e.data;
 if(e.source!==parent||!erlaubte.includes(e.origin)||a?.projekt!==projekt)return;
 herkunft=e.origin;
 if(Number.isSafeInteger(a.pruefung)){senden({antwort:a.pruefung});return}
 if(Number.isSafeInteger(a.folge)&&typeof a.setzen==='string'){
  folge=a.folge;setzen(a.setzen);
 }
});
senden({bereit:''});
const einstieg=location.hash.replace(/^#ziel-/,'#');
if(einstieg)setzen(einstieg);
const ansicht=element('button',D,'','einpassen');
D.insertBefore(ansicht,o('#rbChips'));
function ganz(wert){
 H.classList.toggle('ganz',wert);
 ansicht.textContent=wert?c('Füllen|Remplir|Riempi|Fill'):c('Ganzes Bild|Image entière|Immagine intera|Full image');
 ansicht.setAttribute('aria-pressed',String(wert));
 if(s.view==='room')d(B,ae(),y?0:450);
}
ganz(false);ansicht.onclick=()=>ganz(!H.classList.contains('ganz'));
o('#towerImg').alt=c('Verglaster Wohnturm am Wasser in der Abenddämmerung|Tour vitrée au bord de l’eau au crépuscule|Torre di vetro sul lungomare al tramonto|Glass residential tower by the water at dusk');
new MutationObserver(()=>{
 if(s.view==='room'&&!s.busy){
  const kennung=s.floor.unit+'_'+s.room.id;
  ke.alt=s.room.name+' · '+c({
   A_living:'Helle Küche mit Insel am Wohnbereich|Cuisine claire avec îlot côté séjour|Cucina chiara con isola accanto al soggiorno|Light kitchen with island beside the living area',
   A_bed:'Bett am Fenster mit Blick aufs Wasser|Lit près de la fenêtre avec vue sur l’eau|Letto vicino alla finestra con vista sull’acqua|Bed beside the window overlooking the water',
   A_bath:'Wanne und Dusche neben dem Doppelwaschtisch|Baignoire et douche près de la double vasque|Vasca e doccia accanto al lavabo doppio|Bathtub and shower beside the double vanity',
   P_great:'Sitzbereich am Panoramafenster|Coin salon devant la baie vitrée|Salotto davanti alla vetrata|Seating by the panoramic window',
   P_kitchen:'Küche mit dunklem Stein|Cuisine en pierre sombre|Cucina in pietra scura|Kitchen with dark stone surfaces',
   P_suite:'Schlafbereich im Penthouse|Chambre de l’attique|Camera dell’attico|Bedroom in the penthouse',
   P_bath:'Freistehende Wanne mit Blick aufs Wasser|Baignoire îlot avec vue sur l’eau|Vasca indipendente con vista sull’acqua|Freestanding tub overlooking the water'
  }[kennung]);
 }
}).observe(H,{attributes:true,attributeFilter:['data-view']});
addEventListener("resize",Fe),Fe();async function He(){if(y||s.busy||s.view!=="tower"||x.matches(":focus-visible"))return;const e=ie();d(L,{s:e.s*1.06,tx:e.tx-m*e.s*.03,ty:e.ty-u*e.s*.05}),L.getBoundingClientRect(),d(L,e,2600,"var(--ease-out)"),await b(1600),[...I].reverse().forEach((n,a)=>setTimeout(()=>{s.busy||s.hover||s.view!=="tower"||(n.el.classList.add("scan"),setTimeout(()=>n.el.classList.remove("scan"),260))},a*38))}o("#towerImg").decode?.().then(He,He),addEventListener("load",()=>setTimeout(()=>{if(sparsam()||s.view!=="tower")return;for(const e of Object.keys(M)){const t=$[`${e}_enter`];G(t?.src),Re(M[e].img)}},1200))})();
