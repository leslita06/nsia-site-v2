(function(){
const hd=document.querySelector('.hd');const onS=()=>hd&&hd.classList.toggle('sc',scrollY>30);addEventListener('scroll',onS);onS();
const fmt=(n,d)=>n.toLocaleString('fr-FR',{minimumFractionDigits:d,maximumFractionDigits:d}).replace(/\u202f/g,' ');
function count(el){const to=parseFloat(el.dataset.to),d=+el.dataset.dec||0,pre=el.dataset.pre||'',suf=el.dataset.suf||'';const t0=performance.now();
 (function f(t){const k=Math.min(1,(t-t0)/1400),e=1-Math.pow(1-k,3);el.textContent=pre+fmt(to*e,d)+suf;if(k<1)requestAnimationFrame(f)})(t0)}
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');e.target.querySelectorAll('.count').forEach(count);if(e.target.classList.contains('count'))count(e.target);io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.reveal,.float .count,.ph-bal .count').forEach(e=>io.observe(e));
document.querySelectorAll('.reveal').forEach((e,i)=>e.style.transitionDelay=(i%3)*90+'ms');
// before/after
const ba=document.getElementById('ba');if(ba){const r=ba.querySelector('input');r.addEventListener('input',()=>ba.style.setProperty('--x',r.value+'%'))}
// simulator
const sim=document.getElementById('sim');if(!sim)return;
const F=JSON.parse(sim.dataset.funds);let fi=0;const q=new URLSearchParams(location.search).get('f');if(q){const k=F.findIndex(x=>x.slug===q);if(k>=0)fi=k}
const $=id=>document.getElementById(id);const ri=$('r-init'),rm=$('r-mens'),rd=$('r-dur'),cv=$('sim-c'),ctx=cv.getContext('2d');
const chips=sim.querySelectorAll('.chip');
let cur=null,anim=0;
function money(n){return fmt(Math.round(n),0)+' FCFA'}
function calc(){const P=+ri.value,M=+rm.value,Y=+rd.value,r=F[fi].taux/100,m=Math.pow(1+r,1/12)-1;const pts=[];let v=P,dep=P;pts.push([v,dep]);
 for(let i=1;i<=Y*12;i++){v=v*(1+m)+M;dep+=M;if(i%12===0)pts.push([v,dep])}return pts}
function setP(el){el.style.setProperty('--p',(el.value-el.min)/(el.max-el.min)*100+'%')}
function draw(pts,k){const dpr=devicePixelRatio||1,W=cv.clientWidth,H=cv.clientHeight;cv.width=W*dpr;cv.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,W,H);
 const pl=14,pb=26,pt=12,n=pts.length,max=Math.max(...pts.map(p=>p[0]))*1.08||1;const x=i=>pl+(W-pl*2)*i/(n-1),y=v=>H-pb-(H-pb-pt)*v/max;
 ctx.strokeStyle='#eceae4';ctx.lineWidth=1;ctx.fillStyle='#8a8fa8';ctx.font='11px Inter';
 for(let g=0;g<=4;g++){const yy=y(max*g/4);ctx.beginPath();ctx.moveTo(pl,yy);ctx.lineTo(W-pl,yy);ctx.stroke()}
 const step=Math.ceil(n/(W<500?5:8));for(let i=0;i<n;i+=step){if(i>0&&n-1-i<step*.6)continue;ctx.textAlign=i===0?'left':'center';ctx.fillText(i===0?'Auj.':i+' an'+(i>1?'s':''),x(i),H-6)}
 const c=F[fi].color;
 // gains area
 const g=ctx.createLinearGradient(0,pt,0,H-pb);g.addColorStop(0,'rgba(212,158,10,.55)');g.addColorStop(1,'rgba(212,158,10,.05)');
 ctx.beginPath();ctx.moveTo(x(0),y(pts[0][1]));for(let i=0;i<n;i++)ctx.lineTo(x(i),y(pts[i][1]+(pts[i][0]-pts[i][1])*k));for(let i=n-1;i>=0;i--)ctx.lineTo(x(i),y(pts[i][1]));ctx.fillStyle=g;ctx.fill();
 // deposits area
 ctx.beginPath();ctx.moveTo(x(0),H-pb);for(let i=0;i<n;i++)ctx.lineTo(x(i),y(pts[i][1]));ctx.lineTo(x(n-1),H-pb);ctx.fillStyle='rgba(35,46,98,.9)';ctx.fill();
 // no-yield dashed
 ctx.setLineDash([5,5]);ctx.strokeStyle='#c9ccd8';ctx.lineWidth=2;ctx.beginPath();for(let i=0;i<n;i++){const yy=y(pts[i][1]);i?ctx.lineTo(x(i),yy):ctx.moveTo(x(i),yy)}ctx.stroke();ctx.setLineDash([]);
 // value line
 ctx.strokeStyle='#d49e0a';ctx.lineWidth=3;ctx.beginPath();for(let i=0;i<n;i++){const yy=y(pts[i][1]+(pts[i][0]-pts[i][1])*k);i?ctx.lineTo(x(i),yy):ctx.moveTo(x(i),yy)}ctx.stroke();
 const l=pts[n-1],ly=y(l[1]+(l[0]-l[1])*k);ctx.fillStyle='#fff';ctx.strokeStyle='#d49e0a';ctx.lineWidth=4;ctx.beginPath();ctx.arc(x(n-1),ly,7,0,7);ctx.fill();ctx.stroke()}
function upd(){[ri,rm,rd].forEach(setP);$('o-init').textContent=money(+ri.value);$('o-mens').textContent=money(+rm.value);$('o-dur').textContent=rd.value+' an'+(rd.value>1?'s':'');
 const pts=calc(),l=pts[pts.length-1];chips.forEach((c,i)=>c.classList.toggle('on',i===fi));
 $('sim-note').textContent='Taux appliqué : '+fmt(F[fi].taux,2)+' % par an ('+F[fi].src+' de '+F[fi].nom+'). Profil '+F[fi].risque.toLowerCase()+', horizon conseillé '+F[fi].horizon+'.';
 const cta=$('sim-cta');if(cta)cta.textContent='Investir dans '+F[fi].nom+' →';
 const from=cur?cur.slice():[0,0,0],to=[l[0],l[1],l[0]-l[1]];cur=to;const t0=performance.now();cancelAnimationFrame(anim);
 (function f(t){const k=Math.min(1,(t-t0)/900),e=1-Math.pow(1-k,3);$('k-tot').textContent=money(from[0]+(to[0]-from[0])*e);$('k-ver').textContent=money(from[1]+(to[1]-from[1])*e);$('k-gain').textContent='+'+money(from[2]+(to[2]-from[2])*e);draw(pts,e);if(k<1)anim=requestAnimationFrame(f)})(t0)}
[ri,rm,rd].forEach(e=>e.addEventListener('input',upd));chips.forEach((c,i)=>c.addEventListener('click',()=>{fi=i;upd()}));addEventListener('resize',()=>draw(calc(),1));
upd();
})();

(function(){
// mots du titre
document.querySelectorAll('.split').forEach(h=>{let i=0;h.querySelectorAll('br').forEach(b=>b.replaceWith('\n'));
 const walk=(n,parent)=>{[...n.childNodes].forEach(c=>{if(c.nodeType===3){const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(w=>{if(w==='\n'){f.appendChild(document.createElement('br'))}else if(/^\s+$/.test(w)){f.appendChild(document.createTextNode(' '))}else if(w){const s=document.createElement('span');s.className='w';s.textContent=w;s.style.animationDelay=(0.15+i++*0.09)+'s';f.appendChild(s)}});c.replaceWith(f)}else walk(c)})};walk(h)});
// carrousel des épargnants
const hs=[...document.querySelectorAll('.hs')],dots=[...document.querySelectorAll('.hs-dots i')];let k=0;
if(hs.length)setInterval(()=>{hs[k].classList.remove('on');dots[k]&&dots[k].classList.remove('on');k=(k+1)%hs.length;hs[k].classList.add('on');dots[k]&&dots[k].classList.add('on')},3600);
// bouton magnétique
document.querySelectorAll('.mag').forEach(b=>{b.addEventListener('mousemove',e=>{const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.18}px,${(e.clientY-r.top-r.height/2)*.3}px)`});b.addEventListener('mouseleave',()=>b.style.transform='')});
// mega compteurs
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.querySelectorAll('.count').forEach(el=>{const to=+el.dataset.to,d=+el.dataset.dec||0,t0=performance.now();(function f(t){const q=Math.min(1,(t-t0)/1600),v=to*(1-Math.pow(1-q,3));el.textContent=(el.dataset.pre||'')+v.toLocaleString('fr-FR',{minimumFractionDigits:d,maximumFractionDigits:d}).replace(/\u202f/g,' ').replace(/(\d) (\d{3})$/,to>1900&&to<2100?'$1$2':'$1 $2')+(el.dataset.suf||'');if(q<1)requestAnimationFrame(f)})(t0)});io.unobserve(e.target)}}),{threshold:.3});
document.querySelectorAll('.mg').forEach(e=>io.observe(e));
// simulateur v3
const sim=document.getElementById('sim');if(!sim||!sim.classList.contains('sim3'))return;
const F=JSON.parse(sim.dataset.funds),$=id=>document.getElementById(id),ri=$('r-init'),rm=$('r-mens'),rd=$('r-dur');
const fmt=n=>Math.round(n).toLocaleString('fr-FR').replace(/\u202f/g,' ')+' FCFA';
const race=$('race');race.innerHTML=F.map((f,i)=>`<div class="rb" data-i="${i}"><b>${f.nom}</b><div class="bar"><i style="background:${f.color}"></i></div><em>0</em></div>`).join('');
function cur(){return [...sim.querySelectorAll('.chip')].findIndex(c=>c.classList.contains('on'))}
function fv(r){const P=+ri.value,M=+rm.value,Y=+rd.value,m=Math.pow(1+r/100,1/12)-1;let v=P;for(let i=0;i<Y*12;i++)v=v*(1+m)+M;return v}
function extra(){const fi=Math.max(0,cur()),Y=+rd.value,ver=+ri.value+(+rm.value)*Y*12,tot=fv(F[fi].taux);
 $('k-yrs').textContent=Y+' an'+(Y>1?'s':'');$('k-x').textContent='×'+(ver?(tot/ver).toLocaleString('fr-FR',{maximumFractionDigits:2}):'1');
 const g=ver?Math.max(0,(tot-ver)/tot*100):0;$('dn-g').setAttribute('stroke-dasharray',g.toFixed(1)+' '+(100-g).toFixed(1));
 const vals=F.map(f=>fv(f.taux)),mx=Math.max(...vals);race.querySelectorAll('.rb').forEach((r,i)=>{r.classList.toggle('on',i===fi);r.querySelector('i').style.width=(vals[i]/mx*100)+'%';r.querySelector('em').textContent=fmt(vals[i]).replace(' FCFA','')});
 $('sim-wa').href='https://wa.me/?text='+encodeURIComponent(`Avec ${F[fi].nom} (NSIA Asset Management), ${fmt(+ri.value)} au départ et ${fmt(+rm.value)} par mois pendant ${Y} ans : environ ${fmt(tot)} (simulation indicative). https://leslita06.github.io/nsia-site-v2/simulateur.html`)}
['input','change'].forEach(ev=>sim.addEventListener(ev,()=>setTimeout(extra,30)));sim.addEventListener('click',()=>setTimeout(extra,30));
const pres=[...sim.querySelectorAll('.pre')];
function apply(b){pres.forEach(x=>x.classList.toggle('on',x===b));ri.value=b.dataset.a;rm.value=b.dataset.m;rd.value=b.dataset.d;const i=F.findIndex(f=>f.slug===b.dataset.f);const c=sim.querySelectorAll('.chip')[i];c&&c.click();ri.dispatchEvent(new Event('input'))}
pres.forEach(b=>b.addEventListener('click',()=>apply(b)));
const qp=new URLSearchParams(location.search).get('p');if(qp){const b=pres.find(x=>x.querySelector('img').src.includes('p-'+qp+'.jpg'));if(b)apply(b)}
extra();
})();

(function(){document.querySelectorAll('.fx').forEach(c=>{c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();c.style.setProperty('--mx',(e.clientX-r.left)+'px');c.style.setProperty('--my',(e.clientY-r.top)+'px')})})})();
