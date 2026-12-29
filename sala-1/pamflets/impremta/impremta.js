(()=>{
  const d=document,q=s=>d.querySelector(s),qa=s=>[...d.querySelectorAll(s)];
  const quiet=matchMedia('(prefers-reduced-motion: reduce)');

  // Portada: la premsa baixa, prem el full i torna a pujar
  const entra=q('#entra'),platina=q('.platina');
  entra.addEventListener('click',e=>{
    if(quiet.matches||e.ctrlKey||e.metaKey) return;
    e.preventDefault(); platina.classList.add('baixa');
    setTimeout(()=>{
      const m=q('#taller'); m.scrollIntoView({behavior:'instant'}); history.pushState(null,'','#taller'); m.focus({preventScroll:true});
      d.body.classList.add('impresa'); platina.classList.replace('baixa','puja');
      setTimeout(()=>platina.classList.remove('puja'),850);
    },560);
  });

  // Qui ve de la Sala 1 ja ha triat entrar: ni portada ni segon clic, només la premsa que s'aixeca
  if(location.hash&&d.documentElement.classList.contains('directe')&&!quiet.matches&&location.hash==='#taller'){
    platina.classList.add('posada'); setTimeout(()=>platina.classList.replace('posada','puja'),260); setTimeout(()=>platina.classList.remove('puja'),1150);
  }

  // Les armes de tinta i les fonts: una part cada vegada
  qa('.passa').forEach(passa=>{
    const parts=[...passa.closest('.full').querySelectorAll('.peca')];
    const mostra=i=>{parts.forEach((p,n)=>p.hidden=n!==i);bs.forEach((b,n)=>b.setAttribute('aria-pressed',n===i));};
    const bs=parts.map((p,i)=>{const b=d.createElement('button');b.type='button';b.textContent=p.dataset.nom;b.onclick=()=>mostra(i);passa.append(b);return b;});
    mostra(0);
  });

  // Les fonts: el número de l'encàrrec només ensenya les veus que hi parlen
  const veus=q('.veus');
  qa('[data-fonts]').forEach(b=>b.addEventListener('click',()=>{
    const k=b.dataset.fonts.split(' '); veus.hidden=false; q('#fonts').classList.add('triat');
    qa('[data-tema]').forEach(t=>t.hidden=t.dataset.tema!==b.dataset.n);
    qa('[data-fonts]').forEach(x=>x.setAttribute('aria-pressed',x===b));
    veus.querySelectorAll('li').forEach(l=>l.hidden=!k.includes(l.dataset.v));
  }));

  // Mirar un gravat a pantalla completa
  const lupa=q('.lupa'),li=lupa.querySelector('img');
  qa('.veu').forEach(b=>b.addEventListener('click',()=>{const i=b.querySelector('img');li.src=i.src;li.alt=i.alt;q('.peu-lupa').textContent=i.dataset.peu||'';lupa.showModal();}));
  lupa.addEventListener('click',()=>lupa.close());

  // La maqueta: cada requisit assenyala el seu lloc al full
  qa('.requisits li').forEach(l=>{const z=qa('.zona[data-n~="'+l.dataset.n+'"]'),f=v=>()=>z.forEach(x=>x.classList.toggle('toca',v));
    l.addEventListener('mouseenter',f(true));l.addEventListener('mouseleave',f(false));l.addEventListener('focus',f(true));l.addEventListener('blur',f(false));});

  // Les finestres: cada peça de la taula s'obre a sobre. El botó enrere del navegador també la tanca
  const fin=q('.finestra'),cos=q('.cos-finestra'),main=q('main'),[enr,seg]=[q('.enrere'),q('.endavant')];
  const ordre=['missio','armes','encarrec','fonts','apunts','paper','gravats','normes','tancament','batalla','exemple','prepara','pregunta','valoracio'];
  let oberta=null;
  const guarda=()=>{ if(oberta){ main.append(oberta); oberta=null; } };
  const ruta=()=>{
    const s=d.getElementById(location.hash.slice(1));
    if(!s||!s.matches('.full')){ if(fin.open) fin.close(); return; }
    if(s===oberta) return;
    guarda(); oberta=s; cos.append(s); cos.scrollTop=0;
    const h=s.querySelector('h2,h3'); if(h) fin.setAttribute('aria-label',h.textContent);
    const i=ordre.indexOf(s.id); enr.disabled=i<1; seg.disabled=i<0||i===ordre.length-1;
    if(!fin.open){ q('#taller').scrollIntoView({behavior:'instant'}); fin.showModal(); }
  };
  const salta=n=>()=>{ location.hash=ordre[ordre.indexOf(oberta.id)+n]; };
  enr.addEventListener('click',salta(-1)); seg.addEventListener('click',salta(1));
  q('.tanca').addEventListener('click',()=>fin.close());
  fin.addEventListener('click',e=>{ if(e.target===fin) fin.close(); });
  fin.addEventListener('close',()=>{ if(oberta&&location.hash==='#'+oberta.id) history.pushState(null,'','#taller'); guarda(); });
  addEventListener('hashchange',ruta); addEventListener('popstate',ruta); ruta();
})();
