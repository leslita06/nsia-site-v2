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
