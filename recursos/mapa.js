// Dibuixa les rutes del planisferi de la portada, una darrere l'altra.
(function(){
  const svg=document.querySelector('.planisferi svg'); if(!svg)return;
  const caixa=document.querySelector('.planisferi'), pausa=document.getElementById('pausa');
  const botons=[...document.querySelectorAll('[data-ruta]')];
  const durades={colom:4500,volta:9000,flota:5500,manila:6000};
  const vies=[...svg.querySelectorAll('.via')].map(g=>{
    const cami=g.querySelector('path'), punts=[]; let total=0;
    cami.getAttribute('d').split('M').filter(Boolean).forEach(s=>{
      s.split('L').forEach((p,i)=>{
        const [x,y]=p.split(' ').map(Number), a=punts[punts.length-1];
        if(i)total+=Math.hypot(x-a.x,y-a.y);
        punts.push({x,y,l:total,salt:!i});
      });
    });
    return {k:g.dataset.k,g,cami,vaixell:g.querySelector('.vaixell'),punts,total};
  });
  function posa(v,f){
    const l=v.total*Math.min(1,Math.max(0,f)); let d='',x=v.punts[0].x,y=v.punts[0].y;
    for(let i=0;i<v.punts.length;i++){
      const p=v.punts[i],a=v.punts[i-1];
      if(p.l<=l||!i){d+=(p.salt?'M':'L')+p.x+' '+p.y;x=p.x;y=p.y;continue}
      if(p.salt)break;
      const t=(l-a.l)/(p.l-a.l); x=a.x+(p.x-a.x)*t; y=a.y+(p.y-a.y)*t; d+='L'+x.toFixed(1)+' '+y.toFixed(1); break;
    }
    v.cami.setAttribute('d',d); v.vaixell.setAttribute('cx',x); v.vaixell.setAttribute('cy',y);
  }
  let cua=vies, sola=null, t=0, abans=0, marxa=true;
  function pinta(){
    let inici=0; const fi=cua.reduce((s,v)=>s+durades[v.k],0);
    vies.forEach(v=>{
      if(!cua.includes(v)){posa(v,1);v.vaixell.style.display='none';return}
      const f=(t-inici)/durades[v.k]; inici+=durades[v.k];
      posa(v,f); v.vaixell.style.display=f>0&&f<1?'':'none';
      v.cami.style.visibility=f>0?'visible':'hidden';
    });
    return fi;
  }
  function pas(ara){
    if(marxa){ t+=Math.min(50,ara-abans); const fi=pinta(); if(t>fi+5000)t=0; }
    abans=ara; requestAnimationFrame(pas);
  }
  function estat(m){marxa=m;pausa.textContent=m?'Atura el moviment':'Mou les rutes'}
  pausa.addEventListener('click',()=>estat(!marxa));
  botons.forEach(b=>b.addEventListener('click',()=>{
    sola=sola===b.dataset.ruta?null:b.dataset.ruta;
    botons.forEach(o=>o.setAttribute('aria-pressed',String(o.dataset.ruta===sola)));
    vies.forEach(v=>{v.g.classList.toggle('apagada',!!sola&&v.k!==sola);v.cami.style.visibility='visible'});
    cua=sola?vies.filter(v=>v.k===sola):vies; t=0; estat(true);
  }));
  pausa.hidden=false;
  caixa.scrollLeft=caixa.scrollWidth*.5-caixa.clientWidth*.6;
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){t=1e9;pinta();t=0;estat(false)}
  requestAnimationFrame(a=>{abans=a;requestAnimationFrame(pas)});
})();
