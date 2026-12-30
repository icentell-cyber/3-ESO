/* Una corona, dues reines · un camí de passos: mira, copia i respon a la llibreta, i següent. Tot es desa només en aquest navegador. */
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const IM="imatges/",CLAU="una-corona-v3";
let E={fet:{},like:[],prova:[],llista:{},mida:1};
try{Object.assign(E,JSON.parse(localStorage.getItem(CLAU)||"{}"))}catch(e){}
const guarda=()=>{try{localStorage.setItem(CLAU,JSON.stringify(E))}catch(e){}};
const TOTS=BLOCS.flatMap(b=>b.posts),POST=Object.fromEntries(TOTS.map(p=>[p.id,p]));
const PER_H=Object.fromEntries(Object.entries(PERFILS).map(([k,v])=>[v.h,k]));
/* el camí sencer, en ordre: cinc activitats i quatre pantalles d'informe */
const CAMI=[...PASSOS.map((_,b)=>`bloc/${b+1}`),...INFORME.map((_,i)=>`informe/${i+1}`),`informe/${INFORME.length+1}`],NA=PASSOS.length,NI=INFORME.length+1;
const fet=r=>!!E.fet[r],blocFet=n=>n<=NA?fet(`bloc/${n}`):CAMI.slice(NA).every(fet);
const seguent=()=>CAMI.find(r=>!fet(r))||CAMI[CAMI.length-1],comencat=()=>CAMI.some(fet);
const nomPas=r=>{const [a,b]=r.split("/");return a=="bloc"?`activitat ${b}`:"l’informe"};
const VER='<svg class="ver" viewBox="0 0 24 24" role="img" aria-label="Compte verificat"><path fill="#2f86ff" d="M12 1l2.9 2.3 3.7-.1 1 3.6 3 2.2-1.3 3.5 1.3 3.5-3 2.2-1 3.6-3.7-.1L12 23l-2.9-2.3-3.7.1-1-3.6-3-2.2 1.3-3.5L1.4 8l3-2.2 1-3.6 3.7.1z"/><path fill="none" stroke="#fff" stroke-width="2.6" d="M7.5 12.2l3 3 6-6.2"/></svg>';
const ICO={cor:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5S3 15 3 8.8A4.8 4.8 0 0 1 12 6.6a4.8 4.8 0 0 1 9 2.2C21 15 12 20.5 12 20.5z"/></svg>',com:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 11.5a8.5 8.5 0 0 1-12.6 7.4L3.5 20.5l1.6-4.4a8.5 8.5 0 1 1 15.4-4.6z"/></svg>',des:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5.5 3.5h13v17L12 15.6 5.5 20.5z"/></svg>'};
const mil=n=>n.toLocaleString("ca-ES");
const av=(k,c="")=>{const p=PERFILS[k];return p?(p.av?`<img class="av ${c}" src="${IM+p.av}" alt="" loading="lazy">`:`<span class="av ${p.fic?"fic":""} ${c}" aria-hidden="true">${p.ico}</span>`):`<span class="av" aria-hidden="true">${["🧑","👩","🧔","👵"][k.length%4]}</span>`};
const enll=t=>t.replace(/@([a-z.]+[a-z])/g,(m,h)=>PER_H[h]?`<button class="men" data-qui="${PER_H[h]}">${m}</button>`:m).replace(/#([\p{L}\d]+)/gu,(m,x)=>`<span class="tag">${m}</span>`);
const adh=s=>`<div class="adh c-${s.c} ${s.g?"ambpol":""}">${s.g?`<span class="pol" aria-hidden="true"><img src="${IM+PERFILS[s.g].av}" alt=""></span>`:""}<span class="em" aria-hidden="true">${s.e||""}</span><b>${s.x}</b></div>`;
const foto=m=>`<figure class="foto"><button data-lupa="${m.i}" data-alt="${m.alt}" aria-label="Amplia la imatge: ${m.alt}"><img src="${IM+m.i}" alt="${m.alt}" loading="lazy"></button><figcaption>${m.peu}</figcaption></figure>`;

const mc=p=>`Mostra els ${p.com.length} comentaris`;

/* ---------- ginys ---------- */
const GINY={
arbre(){const p=(x,y,k,n,t,c="")=>`<div class="pers ${c}" style="left:${x}%;top:${y}em">${k.endsWith(".webp")?`<img class="av" src="${IM+k}" alt="">`:`<span class="av" aria-hidden="true">${k}</span>`}<b>${n}</b>${t?`<small>${t}</small>`:""}</div>`,l=(x,y,w,h,c)=>`<i class="lin ${c}" style="left:${x}%;top:${y}em;${w?`width:${w}%`:`height:${h}em`}"></i>`,an=(x,y)=>`<i class="anella" style="left:${x}%;top:${y}em"><span>💍</span></i>`;
return `<div class="giny"><div class="arbre" role="img" aria-label="Arbre genealògic. Joan II i Maria d’Aragó són els pares d’Enric IV. Joan II i Isabel de Portugal són els pares d’Isabel i d’Alfons. Enric IV i Joana de Portugal són els pares de Joana."><div aria-hidden="true">
${l(18,2.2,32,0,"l1")}${l(50,2.2,32,0,"l2")}${l(34,2.2,0,9,"l1")}${l(66,2.2,0,6.6,"l2")}${l(62,8.6,26,0,"l2")}${l(62,8.6,0,3,"l2")}${l(88,8.6,0,3,"l2")}${l(11,13,23,0,"l3")}${l(22.5,13,0,8.6,"l3")}
${an(34,2.2)}${an(66,2.2)}${an(22.5,13)}
${p(18,0,"👩","Maria d’Aragó","1a dona")}${p(50,0,"👑","Joan II","rei de Castella")}${p(82,0,"👩","Isabel de Portugal","2a dona")}
${p(11,10.8,"👩","Joana<br>de Portugal","la reina")}${p(34,10.8,"enric.webp","Enric IV","rei, mor el 1474","rei")}${p(62,10.8,"isabel.webp","ISABEL","candidata","prot")}${p(88,10.8,"infant-alfons.webp","Alfons","germà d’Isabel, mor el 1468")}
${p(22.5,21.4,"joana.webp","JOANA","candidata","prot")}
</div></div><ul class="resum"><li><b>Joana</b> és <mark>filla</mark> d’Enric IV.</li><li><b>Isabel</b> és <mark>germanastra</mark> d’Enric IV: tenen el mateix pare, però mares diferents.</li></ul></div>`},
equips:()=>`<div class="giny equips">${EQUIPS.map(([k,h,c,l])=>`<section class="c-${c}">${av(k)}<h3>${h}</h3><ul>${l.map(x=>`<li>${x}</li>`).join("")}</ul></section>`).join("")}</div>`,
etiquetes:()=>`<div class="giny"><div class="etqs">${ETIQUETES.map((x,i)=>`<button class="c-${x[1]}" data-etq="${i}" aria-pressed="false">${x[0]}</button>`).join("")}</div><div class="exp" aria-live="polite">👆 Toca una etiqueta.</div></div>`,
eix:()=>`<div class="giny"><div class="eix">${EIX.map((x,i)=>`<button data-eix="${i}" aria-pressed="false"><b class="c-${x[4]}">${x[0]}</b>${x[1]}</button>`).join("")}</div><div class="exp" style="margin:0 0 16px" aria-live="polite">👆 Toca un any.</div><button data-lupa="mapa-guerra.svg" data-alt="Mapa de la guerra" aria-label="Amplia el mapa" style="width:100%;cursor:zoom-in"><img class="mapa" src="${IM}mapa-guerra.svg" alt="Mapa de la península Ibèrica amb els quatre llocs clau: Segòvia, Plasència, Toro i Alcáçovas" width="1180" height="900"></button><p class="clau-mapa"><span><i style="color:#2f6fd0"></i>Exèrcit d’Alfons V</span><span><i style="color:#d63a7a;border-top-style:dashed"></i>Suport d’Aragó a Isabel</span></p></div>`,
quadre:()=>`<div style="border-block:2.5px solid var(--t)"><div class="quadre"><img src="${IM}verge.webp" alt="La Mare de Déu dels Reis Catòlics: la Mare de Déu al centre, en un tron, i els reis agenollats a banda i banda" width="1032" height="1135">${PUNTS.map((x,i)=>`<button class="pt" data-pt="${i}" aria-pressed="false" hidden style="display:none;left:${x[0]}%;top:${x[1]}%" aria-label="Personatge ${i+1}">${i+1}</button>`).join("")}</div><div class="giny" style="border:0"><div class="exp" style="margin-top:0" aria-live="polite">👀 Primer mira. Després mostra els números i toca’ls per saber qui és cadascú.</div><div class="fila"><button class="bt b2" data-lupa="verge.webp" data-alt="La Mare de Déu dels Reis Catòlics">🔍 Amplia el quadre</button><button class="bt b2" data-punts>Mostra els números</button></div></div></div>`
};

/* ---------- publicació ---------- */
const quiAgrada=p=>{const k={isabel:"ferran",ferran:"isabel",joana:"alfons",alfons:"joana",enric:"castillo",castillo:"enric",palencia:"isabel",beltran:"enric",news:"check"}[p.de]||"news";return `Agrada a <button data-qui="${k}">${PERFILS[k].h}</button> i <b class="nlk">${mil(p.lk+(E.like.includes(p.id)?1:0))}</b> persones més`};
const coment=([k,t])=>`<li>${av(k)}<span>${PERFILS[k]?`<button data-qui="${k}">${PERFILS[k].h}</button>${VER}`:`<b>${k}</b>`} ${enll(t)}</span></li>`;
function post(p){const u=PERFILS[p.de],f=p.f&&FONTS[p.f],n=p.med?p.med.length:0,li=E.like.includes(p.id),[c1,...cr]=p.com,tg=p.tags.filter(t=>!p.txt.includes("#"+t));
return `<article class="post" id="p-${p.id}" data-post="${p.id}">
<header><span class="anell">${av(p.de)}</span><div class="qui"><button data-qui="${p.de}">${u.h}</button>${VER}<small>${p.lloc?p.lloc+" · ":""}${p.data}</small></div></header>
<div class="media">${p.w?GINY[p.w]():`<div class="carr"><div class="pista" tabindex="0" aria-label="Carrusel de ${n} imatges">${p.med.map(m=>m.i?foto(m):adh(m)).join("")}</div>${n>1?`<span class="compta" aria-hidden="true">1/${n}</span><button class="fl ant" data-mou="-1" aria-label="Anterior" disabled>‹</button><button class="fl seg" data-mou="1" aria-label="Següent">›</button>`:""}</div>`}</div>
<div class="accions"><button class="like ${li?"on":""}" data-like aria-pressed="${li}" aria-label="M’agrada">${ICO.cor}</button><button ${cr.length?"data-obre-com":"disabled"} aria-label="Comentaris">${ICO.com}</button>${n>1?`<span class="punts" aria-hidden="true">${p.med.map((_,i)=>`<i class="${i?"":"on"}"></i>`).join("")}</span>`:""}</div>
<p class="agrada">${quiAgrada(p)}</p>
<div class="cos"><p><button data-qui="${p.de}">${u.h}</button> ${enll(p.txt)} ${tg.map(t=>enll("#"+t)).join(" ")}</p></div>
${f?`<button class="proves ${f.sec?"sec":""}" data-font="${p.f}"><span class="ico" aria-hidden="true">📜</span><span><b>VEURE LES PROVES</b><small>${f.t}</small></span><span class="vist">${E.prova.includes(p.f)?"✓ Vista":""}</span></button>`:""}
<div class="coments"><ul>${coment(c1)}</ul>${cr.length?`<ul class="mes" hidden>${cr.map(coment).join("")}</ul><button class="obre-com" data-obre-com aria-expanded="false">${mc(p)}</button>`:""}</div></article>`}

/* ---------- marc ---------- */
const ruta=()=>{const [a,b,c]=location.hash.replace(/^#\/?/,"").split("/");return [a||"inici",+b||1,+c||1]};
const barraDalt=`<header class="dalt"><a class="logo" href="#/">#GuerraPelTron</a><div><button class="bt b2" data-dlg="glossari"><span aria-hidden="true">📖</span> Glossari</button><button class="bt b2" data-dlg="menu"><span aria-hidden="true">☰</span> Menú</button></div></header>`;
const CURT=["Candidates","Documents","Rumors","Guerra","Quadre"],IMG=["isabel.webp","doc-1470.webp","beltran.webp","alfons.webp","verge.webp"];
const PARADES=[...BLOCS.map((b,i)=>({n:b.n,t:b.t,s:CURT[i],r:`bloc/${b.n}`,i:IMG[i]})),{n:6,t:"L’informe",s:"Informe",r:"informe/1"}];
const cami=ara=>`<nav class="cami" aria-label="El teu camí"><ol>${PARADES.map(x=>`<li class="${blocFet(x.n)?"fet":""} ${x.n==ara?"ara":""}"><a href="#/${x.r}" ${x.n==ara?'aria-current="step"':""} aria-label="${x.n<6?`Activitat ${x.n}. `:""}${x.t}${blocFet(x.n)?". Fet":""}"><span class="anell">${x.i?`<img class="av" src="${IM+x.i}" alt="">`:'<span class="av c-blau">⚖️</span>'}<i>${blocFet(x.n)?"✓":x.n<6?x.n:"✏️"}</i></span><b>${x.s}</b></a></li>`).join("")}</ol></nav>`;
const pips=i=>`<ol class="pips" aria-label="Apartat ${i} de ${NI}">${Array.from({length:NI},(_,k)=>{const r=`informe/${k+1}`;return `<li><a class="${fet(r)?"fet":""} ${k+1==i?"ara":""}" href="#/${r}" aria-label="Apartat ${k+1}${fet(r)?", fet":""}" ${k+1==i?'aria-current="step"':""}>${k+1==i||!fet(r)?k+1:"✓"}</a></li>`}).join("")}</ol>`;
const instr=(n,t)=>`<h2 class="instr"><i>${n}</i><span>${t}</span></h2>`;
const llibreta=(n,cos,boto,enrere)=>`<aside class="full-ll" aria-label="A la llibreta"><h2 class="instr"><i>${n}</i><span>✏️ Fes-ho a la llibreta</span></h2><div class="paper">${cos}</div><button class="bt fet-bt" data-fet>${boto}</button>${enrere?`<a class="enrere" href="#/${enrere}">← Enrere</a>`:""}</aside>`;
const inicis=l=>l?`<p class="et">Pots començar així:</p><ul class="inicis">${l.map(x=>`<li>${x}</li>`).join("")}</ul>`:"";
const taula=t=>`<table class="model"><tr>${t[0].map(x=>`<th scope="col">${x}</th>`).join("")}</tr>${t[1].map(x=>`<tr><th scope="row">${x}</th>${t[0].slice(1).map(()=>"<td>✏️</td>").join("")}</tr>`).join("")}</table>`;
const abans=r=>{const i=CAMI.indexOf(r);return i>0?CAMI[i-1]:""};
const lliura=t=>`<section class="lliura"><h2>📥 Lliurament</h2><p><b>Treball individual.</b> ${t}</p><p>Comprova que a les fotografies es llegeix tot.</p></section>`;
const llest=()=>{const n=LLISTA.filter((_,i)=>E.llista[i]).length;return n==LLISTA.length?"🎉 Tot a punt. Ja pots lliurar l’informe!":`${n} de ${LLISTA.length} fets`};
const rub=()=>`<table class="rub"><thead><tr><th>Criteri</th><th colspan="4">Punts</th></tr></thead><tbody>${RUBRICA.map(([c,p,n])=>`<tr><th scope="row">${c}<br><span style="font-weight:600">${p} ${p==1?"punt":"punts"}</span></th>${n.map(([x,t])=>`<td><b>${x}</b>${t}</td>`).join("")}</tr>`).join("")}</tbody></table><p style="margin-top:14px;font-weight:700">Total: 10 punts. Els «m’agrada» no compten. 😉</p>`;


/* ---------- pantalles ---------- */
const V={
inici(){const s=seguent(),nou=!comencat(),tot=CAMI.every(fet);
const casella=(r,n,t,img,c,k,ara,sub)=>`<li><a class="c-${c} ${k?"fet":ara?"ara":""}" href="#/${r}">${img?`<img src="${IM+img}" alt="">`:'<span class="gros" aria-hidden="true">⚖️</span>'}<span class="nb">${k?"✓":n}</span>${k||ara?`<em>${k?"Fet":"Ara toca"}</em>`:""}<span class="tx"><b>${t}</b><small>${sub}</small></span></a></li>`;
return `<div class="benv"><header><span class="logo">#GuerraPelTron</span><a class="bt b2" href="../#reis-catolics">🏛️ Torna a la Sala II</a></header><main id="contingut" tabindex="-1">
<section class="perfil"><div class="duo anell" aria-hidden="true"><div><img src="${IM}isabel.webp" alt=""><img src="${IM}joana.webp" alt=""></div><span>VS</span></div>
<div class="info"><p class="usu">guerra.pel.tron${VER}</p><h1 class="crit">Una corona, dues reines</h1><ul class="xif"><li><b>5</b> activitats</li><li><b>1</b> informe</li><li><b>2</b> reines</li></ul>
<p>👑 <b>Castella, 1474.</b> El rei ha mort. Isabel, la germana, i Joana, la filla, volen el tron.</p><p>🔎 <b>La teva missió:</b> qui tenia arguments més sòlids?</p>
<a class="bt gran" href="#/${s}">${nou?"Comença la investigació →":tot?"Torna a l’informe →":`Continua: ${nomPas(s)} →`}</a></div></section>
<ol class="desta" aria-label="Cada activitat es fa igual"><li><span class="rod c-menta" aria-hidden="true">👀</span><b>1. Mira</b>les publicacions i les proves</li><li><span class="rod c-groc" aria-hidden="true">✏️</span><b>2. Escriu</b>a la llibreta</li><li><span class="rod c-lila" aria-hidden="true">✅</span><b>3. Marca</b>«Fet» i ves a la següent</li></ol>
<h2 class="ocult">Les activitats</h2><ol class="graella">${BLOCS.map((b,i)=>casella(`bloc/${b.n}`,b.n,b.t,["isabel-retrat.webp","doc-1470.webp","beltran-escut.webp","alfons-retrat.webp","verge.webp"][i],b.c,blocFet(b.n),s=="bloc/"+b.n,`Sessió 4 · ${b.min} min`)).join("")}${casella(s.startsWith("informe")?s:"informe/1","✏️","El veredicte de l’historiador","","blau",blocFet(6),s.startsWith("informe"),"Sessió 5 · informe")}</ol>
<p class="avis-fic">⏱️ Sessió 4: 40 minuts de treball. La resta és per a l’explicació, els dubtes i la posada en comú.</p>
<p class="avis-fic">🎭 La xarxa social és inventada. Els personatges, les imatges i les proves són reals.</p></main></div>`},
bloc(n){n=Math.min(n,NA);const b=BLOCS[n-1],p=PASSOS[n-1];let k=0;
return `${barraDalt}${cami(n)}<main id="contingut" class="pas" tabindex="-1"><header class="cap-pas c-${b.c}"><div><p>Activitat ${n} de ${NA} · ${b.min} minuts</p><h1>${b.t}</h1></div></header><div class="cols"><div>${p.v.map(([id,t])=>`<section class="tasca">${instr(++k,t)}${post(POST[id])}</section>`).join("")}</div>
${llibreta(++k,`<p class="et">${b.taula?"Copia la pregunta i completa la taula:":"Copia la pregunta i respon:"}</p><p class="enun">${b.q}</p>${b.taula?taula(b.taula):""}${inicis(p.ini)}`,n<NA?"✓ Fet! Següent activitat →":"✓ Fet! Acaba la sessió →",n>1?`bloc/${n-1}`:"")}</div></main>`},
fi(){const falta=PASSOS.findIndex((_,i)=>!blocFet(i+1))+1,us=PASSOS.flatMap(p=>p.v.map(x=>x[0]));
return `${barraDalt}${cami(0)}<main id="contingut" class="fi" tabindex="-1"><section class="targeta c-groc"><h1>${falta?`Encara et falta l’activitat ${falta}`:"🎉 Sessió 4 acabada!"}</h1></section><section class="targeta"><h2>Comprova que tens a la llibreta:</h2><ol class="tinc">${TINC.map(x=>`<li>${x}</li>`).join("")}</ol>${falta?`<a class="bt gran" href="#/bloc/${falta}">Ves a l’activitat ${falta} →</a>`:""}</section>${falta?"":`${lliura("Fotografia les cinc activitats de la llibreta i lliura-les al Classroom.")}<a class="bt gran rosa" href="#/informe/1">Sessió 5: escriu l’informe →</a>
<details class="extra"><summary>👀 Has acabat aviat? Més salseo (no és obligatori)</summary>${BLOCS.map(b=>{const ex=b.posts.filter(p=>!us.includes(p.id));return ex.length?`<details class="extra"><summary>${b.e} ${b.t}</summary>${ex.map(post).join("")}</details>`:""}).join("")}</details>`}</main>`},
informe(i){i=Math.min(i,NI);const cap=(t,m)=>`${barraDalt}${cami(6)}<main id="contingut" class="pas" tabindex="-1"><header class="cap-pas c-blau"><div><p>El veredicte de l’historiador · ${m} minuts</p><h1>${t}</h1></div>${pips(i)}</header>`;
if(i==NI)return `${cap("Revisa i lliura",5)}<div class="cols una"><div><section class="tasca">${instr(1,"Repassa l’informe i marca el que ja tens.")}<div class="marques">${LLISTA.map((x,j)=>`<label class="marca"><input type="checkbox" data-llista="${j}" ${E.llista[j]?"checked":""}><span>${x}</span></label>`).join("")}</div><p id="llest" aria-live="polite">${llest()}</p></section><section class="tasca">${instr(2,"Lliura l’informe.")}${lliura("Fotografia l’informe i lliura’l al Classroom.")}<button class="bt gran" data-fet>✓ Ja l’he lliurat</button></section><details class="extra"><summary>🎯 Com s’avalua</summary>${rub()}</details></div></div></main>`;
const a=INFORME[i-1],ob=E.prova.filter(f=>FONTS[f]);let k=0;
return `${cap(a.t,a.min)}<div class="cols"><div>${i==1?`<p class="abans">📓 Faràs un informe d’<b>una pàgina</b> a la llibreta, amb <b>tres apartats</b>. Primer, rellegeix cinc minuts les teves respostes.</p>`:""}
<section class="tasca">${instr(++k,"Busca-ho a la teva llibreta.")}<ul class="busca">${a.b.map(x=>`<li>${x}</li>`).join("")}</ul></section>
<section class="tasca">${instr(++k,"Pensa què contestaràs.")}<ul class="busca pens">${a.f.map(x=>`<li>${x}</li>`).join("")}</ul>${a.nota?`<p class="nota">${a.nota}</p>`:""}</section>
${a.proves?`<section class="tasca">${instr(++k,"Tria dues proves.")}${ob.length?`<ul class="busca">${ob.map(f=>`<li>${FONTS[f].cita}</li>`).join("")}</ul>`:`<p class="busca-buit">En aquest ordinador encara no has obert cap prova. <a href="#/proves">Mira la llista de proves</a></p>`}</section>`:""}</div>
${llibreta(++k,`<p class="et">Copia el títol:</p><p class="enun">${i}. ${a.t}</p><p class="et">Escriu ${a.p}.</p>${inicis(a.i)}`,i<NI-1?"✓ Fet! Següent apartat →":"✓ Fet! Revisa i lliura →",i>1?abans(`informe/${i}`):"")}</div></main>`},
proves:()=>`${barraDalt}${cami(0)}<main id="contingut" class="fi" tabindex="-1"><h1 class="titol">📜 Totes les proves</h1>${BLOCS.map(b=>`<h2>${b.t}</h2><ul class="llista">${[...new Set(b.posts.filter(p=>p.f).map(p=>p.f))].map(f=>`<li><button data-font="${f}"><span style="flex:1"><b>${FONTS[f].t}</b><br><small>${FONTS[f].d}</small></span><span class="vist">${E.prova.includes(f)?"✓ Vista":""}</span></button></li>`).join("")}</ul>`).join("")}</main>`,
credits:()=>`${barraDalt}${cami(0)}<main id="contingut" class="fi" tabindex="-1"><h1 class="titol">Crèdits de les imatges</h1><section class="targeta"><p style="margin-bottom:14px">Totes les imatges dels personatges són obres o documents reals. Moltes venen de Wikimedia Commons. Algunes estan retallades.</p><ul class="cred">${CREDITS.map(([a,b])=>`<li><b>${a}.</b> ${b}</li>`).join("")}</ul></section></main>`
};

/* ---------- finestres ---------- */
const dlg=$("#fitxa-dlg");let torna=null;
function obre(cap,cos,sec){torna=torna||document.activeElement;dlg.innerHTML=`<div class="dlg-cap"><span class="tipus ${sec?"sec":""}">${cap}</span><button class="tanca" data-tanca aria-label="Tanca">✕</button></div><div class="dlg-cos">${cos}</div>`;if(!dlg.open)dlg.showModal();dlg.scrollTop=0}
const DLG={
glossari:()=>obre("📖 Glossari",`<h2>Paraules clau</h2><dl class="gl">${GLOSSARI.map(([a,b])=>`<dt>${a}</dt><dd>${b}</dd>`).join("")}</dl>`),
rubrica:()=>obre("🎯 Com s’avalua",`<h2>L’informe val 10 punts</h2>${rub()}`),
menu:()=>obre("☰ Menú",`<ul class="nav"><li><a href="#/">👑 El teu camí</a></li><li><button data-dlg="rubrica">🎯 Com s’avalua</button></li><li><a href="#/proves">📜 Totes les proves</a></li><li><button data-mida>🔠 Lletra més gran</button></li><li><a href="#/credits">🖼️ Crèdits de les imatges</a></li><li><a href="../#reis-catolics">🏛️ Torna a la Sala II</a></li></ul>`)
};
const qui=k=>{const p=PERFILS[k];obre("👤 Qui és?",`<div class="qui-es">${av(k)}<div><h2>${p.nom}</h2><p>@${p.h}</p></div></div><ul class="bio">${p.bio.map(x=>`<li>${enll(x)}</li>`).join("")}</ul>${p.img?`<img class="mini" src="${IM+p.img}" alt="Imatge de ${p.nom}" data-lupa="${p.img}" data-alt="Imatge de ${p.nom}"><p>${p.sobre}</p>`:""}`)};
function font(k){const f=FONTS[k];if(!E.prova.includes(k)){E.prova.push(k);guarda()}
obre(f.sec?"📘 Font secundària":"📜 Font històrica",`<h2>${f.t}</h2><dl class="dades"><dt>Autor</dt><dd>${f.a}</dd><dt>Data</dt><dd>${f.d}</dd><dt>Tipus</dt><dd>${f.tip}</dd></dl><p class="ctx">${f.c}</p>${f.img&&!f.o?mini(f):""}${f.ad?`<section class="avui"><h3>${f.o?"En català d’avui":"Què en diu"}</h3><p>${f.ad}</p></section>`:""}${f.o?`<section class="orig"><h3>Text original</h3><p>${f.o}</p></section>`:""}${f.img&&f.o?mini(f):""}<p class="ref"><b>Referència:</b> ${f.r}</p><div class="fila"><a class="bt b2" href="${f.u}" target="_blank" rel="noopener">Ves a la font ↗</a><button class="bt" data-tanca>✓ Ja ho he llegit</button></div>`,f.sec);
$$(`[data-font="${k}"] .vist`).forEach(x=>x.textContent="✓ Vista")}
const mini=f=>`<img class="mini" src="${IM+f.img}" alt="Imatge de la font: ${f.t}" data-lupa="${f.img}" data-alt="${f.t}">`;
const tanca=()=>{if(dlg.open)dlg.close()};
dlg.addEventListener("close",()=>{torna&&torna.isConnected&&torna.focus({preventScroll:true});torna=null});
dlg.addEventListener("click",e=>{if(e.target==dlg)tanca()});

/* lupa: s'obre dins de la finestra si n'hi ha una d'oberta */
const lupa=$("#lupa");let zoom=1,focus0=null;
function amplia(src,alt){focus0=document.activeElement;(dlg.open?dlg:document.body).append(lupa);lupa.hidden=false;zoom=1;lupa.innerHTML=`<div class="full"><img src="${IM+src}" alt="${alt||""}"></div><div class="eines"><button class="bt b2" data-zoom="-1" aria-label="Redueix">−</button><button class="bt b2" data-zoom="1" aria-label="Amplia">+</button><button class="bt" data-lupa-fi>✕ Tanca</button></div>`;const im=$("img",lupa),fit=()=>{const w=im.naturalWidth||1000,h=im.naturalHeight||1000,r=Math.min((innerWidth-30)/w,(innerHeight-110)/h);im.dataset.w=w*r;im.style.width=w*r+"px"};im.complete?fit():im.onload=fit;$("[data-lupa-fi]",lupa).focus()}
function fesZoom(d){const im=$("img",lupa),cx=(lupa.scrollLeft+innerWidth/2)/lupa.scrollWidth,cy=(lupa.scrollTop+innerHeight/2)/lupa.scrollHeight;zoom=Math.min(5,Math.max(1,zoom*(d>0?1.5:1/1.5)));im.style.width=im.dataset.w*zoom+"px";lupa.scrollLeft=cx*lupa.scrollWidth-innerWidth/2;lupa.scrollTop=cy*lupa.scrollHeight-innerHeight/2}
const fiLupa=()=>{lupa.hidden=true;lupa.innerHTML="";document.body.append(lupa);focus0&&focus0.isConnected&&focus0.focus({preventScroll:true})};
let tt;const toast=t=>{const e=$("#toast");e.textContent=t;e.classList.add("on");clearTimeout(tt);tt=setTimeout(()=>e.classList.remove("on"),2200)};
const mida=()=>{E.mida=E.mida>=1.3?1:+(E.mida+.15).toFixed(2);guarda();document.documentElement.style.setProperty("--mida",E.mida);toast(E.mida==1?"Lletra normal":"Lletra més gran")};

/* «Fet»: marca el pas i porta al següent */
function acaba(){const [a,b]=ruta(),r=`${a=="bloc"?"bloc":"informe"}/${b}`;E.fet[r]=1;guarda();
location.hash="#/"+(a=="bloc"?(b<NA?`bloc/${b+1}`:"fi"):b<NI?`informe/${b+1}`:"");if(b==NI&&a!="bloc")toast("🎉 Investigació acabada!")}

/* ---------- interaccions ---------- */
document.addEventListener("click",ev=>{const a=ev.target.closest("a,button,[data-lupa]");if(!a)return;const d=a.dataset,p=a.closest("[data-post]"),id=p&&p.dataset.post;
if("fet" in d)acaba();
else if("tanca" in d)tanca();
else if(d.dlg)DLG[d.dlg]();
else if("mida" in d)mida();
else if(d.qui)qui(d.qui);
else if(d.font)font(d.font);
else if(d.lupa)amplia(d.lupa,d.alt);
else if("lupaFi" in d)fiLupa();
else if(d.zoom)fesZoom(+d.zoom);
else if(d.mou){const t=$(".pista",a.parentNode);t.scrollBy({left:+d.mou*t.clientWidth,behavior:"smooth"})}
else if("like" in d){const i=E.like.indexOf(id);i<0?E.like.push(id):E.like.splice(i,1);guarda();a.classList.toggle("on",i<0);a.setAttribute("aria-pressed",i<0);$(".nlk",p).textContent=mil(POST[id].lk+(i<0?1:0))}
else if("obreCom" in d){const u=$(".mes",p),b=$(".obre-com",p);u.hidden=!u.hidden;b.setAttribute("aria-expanded",!u.hidden);b.textContent=u.hidden?mc(POST[id]):"Amaga els comentaris"}
else if(d.etq)tria(a,"[data-etq]",(x=>`<b>${x[0]}.</b> ${x[2]}<br>${x[3]}`)(ETIQUETES[d.etq]));
else if(d.eix)tria(a,"[data-eix]",(x=>`<b>${x[0]} · ${x[1]}.</b> ${x[2]}`)(EIX[d.eix]));
else if(d.pt)tria(a,"[data-pt]",`<b>${+d.pt+1}.</b> ${PUNTS[d.pt][2]}.`);
else if("punts" in d){const q=$$(".pt",p),on=q[0].hidden;q.forEach(x=>{x.hidden=!on;x.style.display=on?"":"none"});a.textContent=on?"Amaga els números":"Mostra els números"}
if(a.matches('a[href^="#/"]')&&dlg.open){torna=null;tanca()}
});
function tria(a,sel,html){const g=a.closest(".post");$$(sel,g).forEach(x=>x.setAttribute("aria-pressed",x==a));$(".exp",g).innerHTML=html}
document.addEventListener("change",e=>{const d=e.target.dataset;if(d.llista){E.llista[d.llista]=e.target.checked?1:0;guarda();$("#llest").textContent=llest()}});
document.addEventListener("keydown",e=>{if(!lupa.hidden){if(e.key=="Escape"){e.preventDefault();fiLupa()}if(e.key=="+")fesZoom(1);if(e.key=="-")fesZoom(-1)}});
dlg.addEventListener("cancel",e=>{if(!lupa.hidden){e.preventDefault();fiLupa()}});
document.addEventListener("scroll",e=>{const t=e.target;if(!t.classList||!t.classList.contains("pista"))return;const n=Math.round(t.scrollLeft/t.clientWidth),p=t.closest(".post");$$(".punts i",p).forEach((x,i)=>x.classList.toggle("on",i==n));const cp=$(".compta",p);if(cp)cp.textContent=`${n+1}/${t.children.length}`;const a=$(".ant",p),s=$(".seg",p);if(a){a.disabled=!n;s.disabled=n>=t.children.length-1}},true);

/* doble clic a la imatge: m'agrada, com a les xarxes */
document.addEventListener("dblclick",e=>{const m=e.target.closest(".carr");if(!m||e.target.closest("button"))return;const p=m.closest("[data-post]"),b=$("[data-like]",p);if(!E.like.includes(p.dataset.post))b.click();const h=document.createElement("span");h.className="cor-gran";h.textContent="❤️";m.append(h);setTimeout(()=>h.remove(),800)});

/* ---------- rutes ---------- */
function pinta(canvi){let [r,x,y]=ruta();if(r=="sessio5")r="informe";if(!Object.hasOwn(V,r))r="inici";
$("#app").innerHTML=V[r](x,y);
const h=$("h1");document.title=(r=="inici"?"":h.textContent+" · ")+"Una corona, dues reines";
scrollTo({top:0,behavior:"instant"});if(canvi)$("#contingut").focus({preventScroll:true})}
document.documentElement.style.setProperty("--mida",E.mida);
addEventListener("hashchange",()=>pinta(1));pinta();
