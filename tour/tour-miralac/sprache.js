window.SwLabels={"Gallery":["Galerie","Galerie","Galleria"],"Project images":["Projektbilder","Images du projet","Immagini del progetto"],"Architecture film":["Architekturfilm","Film d’architecture","Film di architettura"],"Restart film":["Film neu starten","Revoir le film","Riavvia il film"],"Film":["Film","Film","Film"],"Play clip":["Clip abspielen","Lire la séquence","Riproduci il video"],"Pause clip":["Clip anhalten","Mettre en pause","Pausa"],"Film controls":["Filmsteuerung","Commandes de lecture","Controlli video"],"Marina tower":["Wohnturm am Hafen","Tour sur le port","Torre sul porto"],"the bedroom facing the skyline":["Schlafzimmer mit Blick auf die Hochhäuser","Chambre avec vue sur les tours","la camera da letto affacciata sullo skyline"],"a toast on the terrace at dusk":["Anstossen auf der Terrasse in der Dämmerung","Toast sur la terrasse à la tombée du jour","un brindisi in terrazza al crepuscolo"],"close-up of the toast, her hand on his arm":["Nahaufnahme der Gläser und einer Hand am Arm","Gros plan sur les verres et une main posée sur un bras","primo piano del brindisi, la sua mano sul braccio di lui"],"two glasses meeting in front of the skyline":["Zwei Gläser treffen sich vor der Skyline","Deux verres se rejoignent devant les tours","due calici che si toccano davanti allo skyline"],"Full screen":["Vollbild","Plein écran","Schermo intero"],"Exit full screen":["Vollbild beenden","Quitter le plein écran","Esci da schermo intero"],"Playback position":["Abspielposition","Position de lecture","Posizione di riproduzione"],"Curved terraces above the marina at sunset":["Geschwungene Terrassen über dem Hafen im Abendlicht","Terrasses courbes au-dessus du port au coucher du soleil","Terrazze curve sul porto al tramonto"],"@664c1f29":["Vom Boot führt der Weg über die Promenade bis in die Wohnung. In der Dämmerung zeichnet die Terrasse den Bogen des Hafenbeckens nach.","Du bateau à l’appartement, le parcours longe les quais. Au crépuscule, la terrasse reprend la courbe du port.","Dalla barca all’appartamento, il percorso segue il lungomare. All’imbrunire la terrazza riprende la curva del porto."],"@c14fa040":["Ein Mann stellt zwei Gläser auf den Terrassentisch","Un homme pose deux verres sur la table de la terrasse","un uomo prepara due calici sul tavolo della terrazza, skyline nella foschia"],"@4e67b999":["Champagnerglas auf der Steinplatte","Flûte de champagne sur la table en pierre","un calice di champagne appoggiato sul tavolo in pietra"],"@0be7b832":["Tief stehende Sonne hinter der Glasbrüstung","Soleil rasant derrière le garde-corps vitré","il sole basso sullo skyline, visto oltre il parapetto in vetro"],"@2228ef56":["Blick von oben auf ein Boot zwischen den Jachten","Vue aérienne d’un bateau entre les yachts","la marina dall'alto, una barca che esce tra gli yacht"],"@ebe68614":["Eine Frau sitzt am Bug, dahinter der Wohnturm","Une femme assise à la proue, la tour en arrière-plan","una donna seduta a prua, con la torre alle spalle"],"@dcc9f60a":["Tief gebundener Haarknoten vor dem unscharfen Turm","Chignon bas devant la tour floue","primo piano dello chignon, con la torre sfocata dietro"],"@5bae53d4":["Absatzschuhe auf den weissen Bootspolstern","Chaussures à talons sur les coussins blancs du bateau","i tacchi lasciati sui cuscini bianchi della barca"],"@45943225":["Mit den Schuhen in der Hand vom Boot auf den Holzsteg","Descente du bateau sur le ponton, chaussures à la main","scende dalla barca sul pontile di legno, con le scarpe in mano"],"@cd88e20a":["Barfuss auf dem Teakdeck neben einer Festmacherleine","Pied nu sur le pont en teck près d’une amarre","un piede nudo sul ponte in teak, accanto alla cima d'ormeggio"],"@ead3a7d6":["Barfuss am Wasser entlang","Marche pieds nus au bord de l’eau","cammina scalza lungo la passeggiata sull'acqua"],"@5e08c9c9":["Schuhe in der Hand auf der Promenade aus Travertin","Chaussures à la main sur la promenade en travertin","i tacchi in mano lungo la passeggiata in travertino"],"@48dbcba5":["Raumhohe Fenster im Wohnzimmer über dem Hafen","Baies toute hauteur du séjour donnant sur le port","il soggiorno con le vetrate a tutta altezza sulla marina"],"@5c79690a":["Finger an der Scheibe, davor ein Sessel aus Bouclé","Doigts sur la vitre et fauteuil en bouclé au premier plan","le dita sul vetro, con una poltrona in bouclé in primo piano"],"@329e3ec7":["Schuhe auf dem petrolfarbenen Teppich im Wohnzimmer","Chaussures sur le tapis bleu canard du salon","i tacchi lasciati sul tappeto verde petrolio del soggiorno"],"@656587fc":["Leichter Vorhang vor der offenen Glasfront","Voilage devant la baie vitrée ouverte","una tenda leggera che si muove davanti alla vetrata aperta"],"@d0cc9ba9":["Silhouette hinter dem Vorhang im Gegenlicht","Silhouette derrière le rideau à contre-jour","la tenda in controluce, con la sua sagoma dietro"],"@e23244ce":["Bett und Nachttischleuchte vor der Stadtkulisse","Lit et lampe de chevet avec la ville en arrière-plan","il letto e la lampada sul comodino, con lo skyline dalla finestra"],"@b7bb72e8":["Terrassenbogen über dem Hafen in der blauen Stunde","Courbe de la terrasse au-dessus du port à l’heure bleue","il bordo curvo della terrazza all'ora blu, con la marina sotto"]};
// Local view adapter. Loaded only in collection 14–19. The viewer keeps every internal ID and camera state.
(()=>{
'use strict';
const labels=window.SwLabels;
const codes=['de','fr','it','en'], pref='swisseroo.14-19.language';
const attrs=['title','alt','aria-label','placeholder','aria-valuetext'];
const nodes=new WeakMap(), values=new WeakMap();
const query=new URLSearchParams(location.search);
const main=document.currentScript.dataset.mode==='shell';
const standalone=window===window.parent;
let stored='',peer='';
try{stored=localStorage.getItem(pref);peer=standalone?'':parent.SwLocale?.code}catch{}
const preferred=query.get('l')||'de';
let code=codes.includes(preferred)?preferred:'de';
const normalized=s=>s.replace(/\s+/g,' ').trim();
function key(s){
  if(s.length<=44)return s;
  let n=0;
  for(const c of s)n=(Math.imul(n,31)+c.codePointAt(0))>>>0;
  return '@'+n.toString(16).padStart(8,'0');
}
function t(s){
  if(code==='en'||!s||typeof s!=='string')return s;
  const a=normalized(s);
  if(!a||!/[\p{L}]/u.test(a))return s;
  const i=codes.indexOf(code), label=labels[key(a)]?.[i];
  if(label)return s.replace(/\S[\s\S]*\S|\S/,()=>label);
  let m=a.match(/^Level (\d+)$/);
  if(m)return t('Level')+' '+m[1];
  if(a.includes(' / yr'))return a.replace('/ yr',['/ Jahr','/ an','/ anno'][i]);
  if(a.endsWith(' (original)'))return t(a.slice(0,-11))+' ('+t('original')+')';
  if(a.includes(' · '))return a.split(' · ').map(t).join(' · ');
  if((m=/^(Exterior|Interior) (.+)$/.exec(a)))return t(m[1])+' '+t(m[2]);
  if((m=/^(.+?) (?:· )?(\d+%)$/.exec(a)))return t(m[1])+' '+m[2];
  if(a.startsWith('Saved '))return t('Saved')+' '+a.slice(6);
  if(a==='[m²]')return '·';
  if(a.toUpperCase()===a&&a!==a.toLowerCase()&&a.length<58){
    const lower=a[0]+a.slice(1).toLowerCase();
    if(labels[lower])return labels[lower][i].toUpperCase();
  }
  return s;
}
function text(n){
  if(!n.parentElement||n.parentElement.closest('style,script,noscript,textarea,code,pre,[contenteditable="true"],[data-sw-skip]'))return;
  const seen=nodes.get(n),src=seen&&n.data===seen.out?seen.src:n.data;
  if(!src.trim())return;
  const out=t(src);
  if(out!==n.data)n.data=out;
  if(src!==out||seen)nodes.set(n,{src,out});
}
function prop(el,k){
  if(!el.hasAttribute(k))return;
  const records=values.get(el)||{}, curr=el.getAttribute(k), old=records[k];
  const src=old&&old.out===curr?old.src:curr;
  const out=t(src);
  if(curr!==out)el.setAttribute(k,out);
  if(src!==out||old){records[k]={src,out};values.set(el,records)}
}
function walk(n){
  if(n.nodeType===3)return text(n);
  if(n.nodeType!==1||/^(SCRIPT|STYLE|NOSCRIPT|TEXTAREA)$/.test(n.tagName))return;
  for(const a of attrs)prop(n,a);
  for(let child=n.firstChild;child;child=child.nextSibling)walk(child);
}
function repaint(){
  document.documentElement.lang=code==='de'?'de-CH':code;
  if(document.body)walk(document.body);
  if(main){
    document.querySelectorAll('[data-language]').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.language===code)));
    const bar=document.querySelector('[data-sw-bar]');
    if(bar)bar.setAttribute('aria-label',t('Language'));
  }
}
function change(lang){
  if(!codes.includes(lang))return;
  code=lang;
  if(main){
    const url=new URL(location.href);url.searchParams.set('lang',lang);history.replaceState(null,'',url);
    try{localStorage.setItem(pref,lang)}catch{}
    try{document.querySelector('#experience')?.contentWindow?.SwLocale?.change(lang)}catch{}
  }
  repaint();
}
window.SwLocale={t,key,change,get code(){return code}};
function init(){
  repaint();
  if(main){
    document.querySelectorAll('[data-language]').forEach(el=>el.addEventListener('click',()=>change(el.dataset.language)));
    document.querySelector('#experience')?.addEventListener('load',()=>{try{document.querySelector('#experience').contentWindow.SwLocale?.change(code)}catch{}});
  }
  new MutationObserver(records=>{
    for(const r of records){
      if(r.type==='characterData')text(r.target);
      else if(r.type==='attributes')prop(r.target,r.attributeName);
      else for(const n of r.addedNodes)if(n.isConnected)walk(n);
    }
  }).observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:attrs});
}
document.documentElement.lang=code==='de'?'de-CH':code;
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
