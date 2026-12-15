// Fa navegar els vaixells per les rutes de la carta nàutica de la portada.
(function(){
  const boto=document.getElementById('pausa'); if(!boto)return;
  const segons={colom:38,volta:95,flota:52,manila:60};
  const rutes={};
  document.querySelectorAll('.carta .ruta').forEach(r=>{
    const punts=[]; let l=0;
    r.getAttribute('d').split('M').filter(Boolean).forEach(s=>s.split('L').forEach((p,i)=>{
      const [x,y]=p.split(' ').map(Number), a=punts[punts.length-1];
      if(i)l+=Math.hypot(x-a.x,y-a.y);
      punts.push({x,y,l});
    }));
    rutes[r.classList[1]]={punts,total:l};
  });
  const naus=[...document.querySelectorAll('.nau[data-k]')].map(g=>({g,dins:g.firstElementChild,k:g.dataset.k,o:+g.dataset.o,costat:1}));
  function pinta(t){
    naus.forEach((n,i)=>{
      const r=rutes[n.k], l=((t/segons[n.k]+n.o+.12)%1)*r.total;
      let a=0,b=r.punts.length-1; while(b-a>1){const m=(a+b)>>1; r.punts[m].l<=l?a=m:b=m}
      const p=r.punts[a],q=r.punts[b],f=q.l>p.l?(l-p.l)/(q.l-p.l):0,dx=q.x-p.x;
      if(Math.abs(dx)>1.2&&Math.abs(dx)<700)n.costat=dx<0?-1:1;
      n.g.setAttribute('transform','translate('+(p.x+dx*f).toFixed(1)+' '+(p.y+(q.y-p.y)*f).toFixed(1)+')');
      n.dins.setAttribute('transform','scale('+(n.costat*1.2)+' 1.2) rotate('+(Math.sin(t*1.7+i)*3.5).toFixed(2)+')');
    });
  }
  let t=0,abans=0,marxa=!matchMedia('(prefers-reduced-motion: reduce)').matches;
  function estat(){boto.textContent=marxa?'Atura els vaixells':'Mou els vaixells'}
  function pas(ara){
    if(marxa){t+=Math.min(60,ara-abans)/1000;pinta(t)}
    abans=ara; requestAnimationFrame(pas);
  }
  boto.hidden=false; boto.addEventListener('click',()=>{marxa=!marxa;estat()});
  estat(); pinta(0); requestAnimationFrame(a=>{abans=a;requestAnimationFrame(pas)});
})();
