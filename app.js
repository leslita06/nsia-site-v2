(function(){
const F=window.FUNDS,$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const n=x=>Math.round(x).toLocaleString('fr-FR').replace(/\u202f|\u00a0/g,' ');
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});
$$('.reveal,.bar').forEach(el=>io.observe(el));
$$('.filters button').forEach(b=>b.onclick=()=>{$$('.filters button').forEach(x=>x.classList.remove('on'));b.classList.add('on');const k=b.dataset.f;
 $$('.fcard').forEach(c=>{const cat=c.querySelector('.chip').textContent;c.style.display=(k=='all'||cat.includes(k)||(k=='Divers'&&cat.includes('Divers')))?'':'none'})});
const t=$('#vlt');if(t){$$('#vlt th').forEach((th,i)=>{let asc=false;th.onclick=()=>{asc=!asc;const rows=[...t.tBodies[0].rows];const v=r=>{const s=r.cells[i].innerText.replace(/\s/g,'').replace(',','.').replace('%','');const x=parseFloat(s);return isNaN(x)?(i?-1e9:r.cells[i].innerText):x};
 rows.sort((a,b)=>{const A=v(a),B=v(b);return (A>B?1:A<B?-1:0)*(asc?1:-1)});rows.forEach(r=>t.tBodies[0].appendChild(r))}})}
const q=new URLSearchParams(location.search);
const sim=$('#sim');if(sim){const sel=sim.fonds;F.forEach(f=>sel.add(new Option(f.nom,f.slug)));if(q.get('f'))sel.value=q.get('f');
 const run=()=>{const ini=+sim.ini.value,men=+sim.men.value,ans=+sim.ans.value,r=+sim.taux.value/100;
  sim.ini.nextElementSibling.value=n(ini);sim.men.nextElementSibling.value=n(men);sim.ans.nextElementSibling.value=ans+' an'+(ans>1?'s':'');sim.taux.nextElementSibling.value=(''+sim.taux.value).replace('.',',')+' %';
  const rm=Math.pow(1+r,1/12)-1;let c=ini,pts=[[0,ini,ini]],v=ini;for(let m=1;m<=ans*12;m++){c=c*(1+rm)+men;v+=men;if(m%12==0)pts.push([m/12,c,v])}
  $('#res').textContent=n(c)+' FCFA';$('#verse').textContent=n(v)+' FCFA';$('#gain').textContent='+'+n(c-v)+' FCFA';
  const mx=Math.max(...pts.map(p=>p[1]))||1,X=i=>i/ans*600,Y=y=>210-y/mx*190;
  const l=k=>pts.map((p,i)=>(i?'L':'M')+X(p[0]).toFixed(1)+' '+Y(p[k]).toFixed(1)).join(' ');
  $('#chart').innerHTML=`<path d="${l(1)} L600 210 L0 210Z" fill="rgba(242,193,78,.18)"/><path d="${l(1)}" stroke="#f2c14e" stroke-width="3" fill="none"/><path d="${l(2)}" stroke="rgba(255,255,255,.55)" stroke-width="2" stroke-dasharray="6 6" fill="none"/>`;
  $('#go').href='souscrire.html?f='+sel.value+'&m='+(ini||men)};
 sim.oninput=run;run()}
const sub=$('#sub');if(sub){let s=1;const pick=$('#pick');F.forEach((f,i)=>pick.insertAdjacentHTML('beforeend',`<label><input type=radio name=fonds value="${f.slug}" ${i==0?'checked':''}><b>${f.nom}</b><small>${f.cat} · VL ${n(f.vl)} FCFA</small></label>`));
 if(q.get('f')){const r=sub.querySelector(`[value="${q.get('f')}"]`);if(r)r.checked=true}if(q.get('m'))sub.montant.value=q.get('m');
 const fd=()=>F.find(f=>f.slug==sub.fonds.value);
 const side=()=>{const f=fd(),m=+sub.montant.value||0;$('#side').innerHTML=`<div><small>Fonds</small><b>${f.nom}</b></div><div><small>Montant</small><b>${n(m)} FCFA</b></div><div><small>Parts estimées à la VL du jour</small><b>${(m/f.vl).toFixed(2).replace('.',',')}</b></div><small>Le nombre de parts définitif dépend de la VL appliquée à la date d'exécution, après frais.</small>`;
  $('#parts').textContent=`Soit environ ${(m/f.vl).toFixed(2).replace('.',',')} parts à la VL de ${n(f.vl)} FCFA.`};
 sub.oninput=side;side();
 const show=()=>{$$('.pane').forEach(p=>p.classList.toggle('on',+p.dataset.s==s));$$('.prog li').forEach((l,i)=>l.classList.toggle('on',i<s));$('#prev').style.visibility=s>1&&s<5?'visible':'hidden';$('#next').style.display=s<5?'':'none';$('#next').textContent=s==4?'Valider ma souscription':'Continuer';
  if(s==4){const f=fd();$('#recap').innerHTML=[['Fonds',f.nom],['Montant',n(sub.montant.value)+' FCFA'],['Versement',sub.type.value],['Souscripteur',sub.nom.value],['Contact',sub.tel.value+' · '+sub.mail.value],['Frais de souscription',f.fs]].map(r=>`<div><span>${r[0]}</span><b>${r[1]}</b></div>`).join('')}
  window.scrollTo({top:document.querySelector('.subw').offsetTop-100,behavior:'smooth'})};
 $('#prev').onclick=()=>{s--;show()};
 $('#next').onclick=()=>{const p=$(`.pane[data-s="${s}"]`);const bad=[...p.querySelectorAll('[required]')].filter(i=>!i.checkValidity());p.querySelector('.err')?.remove();
  if(bad.length){p.insertAdjacentHTML('beforeend','<p class=err>Merci de compléter les champs indiqués.</p>');bad[0].focus();return}
  if(s==4){$('#ref').textContent='Référence de votre demande : NSIA-'+Date.now().toString(36).toUpperCase().slice(-6)+' · paiement : '+sub.pay.value}s++;show()};show()}
})();
