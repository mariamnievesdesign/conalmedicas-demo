{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const root=document.documentElement;

/* Títulos de la portada: se parten en las líneas que resulten del ancho actual */
const heads=$$('.cap h1,.cap h2').map(h=>({h,t:h.textContent.trim()}));
const split=()=>heads.forEach(({h,t})=>{
  h.innerHTML=t.split(/\s+/).map(w=>`<span>${w}</span>`).join(' ');
  const rows=[];let y=null;
  [...h.children].forEach(s=>{if(y===null||Math.abs(s.offsetTop-y)>4){rows.push([]);y=s.offsetTop}rows.at(-1).push(s.textContent)});
  h.innerHTML=rows.map((r,i)=>`<span class="ln"><span style="--i:${i}">${r.join(' ')}</span></span>`).join(' ');
});

/* Portada: cada orificio de la placa es una imagen y el tornillo entra al activarse */
const hero=$('.hero'),slides=$$('.slide'),plate=$('.plate');
plate.innerHTML=slides.map((s,i)=>`<button aria-label="Imagen ${i+1} de ${slides.length}"><svg viewBox="0 0 38 38" aria-hidden="true"><circle class="rim" cx="19" cy="19" r="17"/><circle class="prog" cx="19" cy="19" r="17" pathLength="1"/><g class="sc"><circle cx="19" cy="19" r="10.500"/><path d="M19 14v10M14 19h10"/></g></svg></button>`).join('');
const dots=[...plate.children];let cur=0;
function go(n){
  n=(n+slides.length)%slides.length;
  slides.forEach((s,i)=>{s.classList.toggle('was',i===cur&&i!==n);s.classList.toggle('on',i===n);s.inert=i!==n});
  dots.forEach((d,i)=>i===n?d.setAttribute('aria-current','true'):d.removeAttribute('aria-current'));
  cur=n;
}
dots.forEach((d,i)=>{
  d.addEventListener('click',()=>i!==cur&&go(i));
  $('.prog',d).addEventListener('animationend',()=>go(cur+1));
});
const pause=v=>hero.classList.toggle('paused',v||hero.classList.contains('stop'));
$('.pp').addEventListener('click',e=>{
  const s=hero.classList.toggle('stop');pause(s);
  e.currentTarget.setAttribute('aria-label',s?'Reanudar carrusel':'Pausar carrusel');
});
hero.addEventListener('focusin',e=>e.target.matches(':focus-visible')&&pause(true));
hero.addEventListener('focusout',()=>pause(false));
document.addEventListener('visibilitychange',()=>pause(document.hidden||vista!=='main'));
let tx=null;
hero.addEventListener('touchstart',e=>tx=e.touches[0].clientX,{passive:true});
hero.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-tx;if(Math.abs(d)>50)go(cur+(d<0?1:-1))},{passive:true});

let rw=innerWidth;
addEventListener('resize',()=>{if(innerWidth!==rw){rw=innerWidth;vista==='main'&&split()}onScroll()});

/* Paneles Paciente / Médico / Institución */
const pans=$$('.pan article');
const openPan=a=>pans.forEach(p=>{p.classList.toggle('on',p===a);$('button',p).setAttribute('aria-expanded',p===a)});
pans.forEach(p=>{
  p.addEventListener('pointerenter',e=>e.pointerType==='mouse'&&openPan(p));
  $('button',p).addEventListener('focus',()=>openPan(p));
  $('button',p).addEventListener('click',()=>openPan(p));
});

/* Placa que une la alianza */
{
  const xs=[30,88,146,202,260,318];
  $('.bone').innerHTML=
    `<g fill="#c9d6e1">${xs.map(x=>`<circle cx="${x}" cy="36" r="28"/>`).join('')}<rect x="30" y="22" width="288" height="28"/></g>`+
    `<g fill="#e6eef4">${xs.map(x=>`<circle cx="${x}" cy="35" r="24"/>`).join('')}<rect x="30" y="25" width="288" height="19"/></g>`+
    xs.map(x=>`<circle cx="${x}" cy="36" r="17" fill="#7f96aa"/>`).join('')+
    xs.map((x,i)=>`<g class="sc" style="--i:${Math.abs(i-2.5)-.5}"><circle cx="${x}" cy="36" r="16" fill="${i%2?'#0074b9':'#24b9d7'}"/><circle cx="${x}" cy="36" r="11.500" fill="${i%2?'#0a86cf':'#4bcbe4'}"/><path d="M${x} 29v14M${x-7} 36h14" stroke="#002b5e" stroke-width="3" stroke-linecap="round"/></g>`).join('');
}
$$('.ic path,.ic polygon').forEach(p=>p.setAttribute('pathLength','1'));

/* Aparición y conteo */
const count=el=>{
  const n=+el.dataset.n,t0=performance.now();
  const f=t=>{const k=Math.min(1,(t-t0)/1600);el.textContent=Math.round(n*(1-(1-k)**3));k<1&&requestAnimationFrame(f)};
  requestAnimationFrame(f);
};
const io=new IntersectionObserver(es=>es.forEach(e=>{
  if(!e.isIntersecting)return;
  io.unobserve(e.target);
  if(e.target.dataset.n){reduce||count(e.target)}else e.target.classList.add('in');
}),{rootMargin:'0px 0px -10% 0px',threshold:.15});
$$('.rv,.dr,[data-n]').forEach(e=>io.observe(e));
/* La foto empieza recortada al 100 %, así que se observa su contenedor */
const fig=$('.gar figure'),io2=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){fig.classList.add('in');io2.disconnect()}}),{rootMargin:'0px 0px -25% 0px'});
io2.observe($('.gar .g'));

/* Todo lo que depende del scroll */
const site=$('.site'),join=$('.join'),links=$$('.site nav a[href^="#"]').filter(a=>$('section'+a.getAttribute('href'))),secs=links.map(a=>$(a.getAttribute('href')));
/* el orden del menú no es el de la página */
const orden=secs.map((s,i)=>i).sort((a,b)=>secs[a].compareDocumentPosition(secs[b])&4?-1:1);secs.sort((a,b)=>a.compareDocumentPosition(b)&4?-1:1);
const clamp=v=>Math.min(1,Math.max(0,v));
function onScroll(){
  const vh=innerHeight,y=scrollY;
  pos[clave]=y;
  site.classList.toggle('on',vista!=='main'||y>hero.offsetHeight-90);
  root.style.setProperty('--sp',clamp(y/(root.scrollHeight-vh)));
  if(vista!=='main'){links.forEach(a=>a.removeAttribute('aria-current'));return}
  const r=join.getBoundingClientRect(),j=reduce?1:clamp((vh*.92-r.top)/(vh*.5));
  join.style.setProperty('--j',j.toFixed(3));
  join.classList.toggle('fixed',j>.86);
  const g=fig.getBoundingClientRect();
  if(!reduce)fig.style.setProperty('--py',(clamp((vh-g.top)/(vh+g.height))*10).toFixed(2));
  let c=0;secs.forEach((s,i)=>{if(s.getBoundingClientRect().top<=vh*.4)c=i});
  if(y+vh>=root.scrollHeight-4)c=secs.length-1;
  links.forEach(a=>a===links[orden[c]]?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'));
}
let tick=false;
addEventListener('scroll',()=>{if(!tick){tick=true;requestAnimationFrame(()=>{tick=false;onScroll()})}},{passive:true});

/* Menú móvil */
const burger=$('.burger');
const menu=v=>{document.body.classList.toggle('open',v);burger.setAttribute('aria-expanded',v)};
burger.addEventListener('click',()=>menu(!document.body.classList.contains('open')));
$$('.site nav a').forEach(a=>a.addEventListener('click',()=>menu(false)));
addEventListener('keydown',e=>{if(e.key==='Escape'){menu(false)}});

/* ===== Catálogo, detalle y cotización ===== */
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const byId=id=>PRODUCTOS.find(p=>p.id===id),anyId=id=>byId(id)||MARCAS.find(m=>m.id===id);
const linea=id=>LINEAS.find(l=>l.id===id);
const foto=(p,i=1)=>p.f?`img/${p.id}-${i}.jpg`:`img/${p.img}`;
const TBD='Por definir con un asesor';
const SCREW='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11"/><path d="M12 7v10M7 12h10"/></svg>';
const CHECK='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11"/><path d="M7.500 12.500l3 3 6-6.500"/></svg>';

/* Lista de cotización: se recuerda en el navegador de quien visita */
let vista='',lista=[];
try{lista=(JSON.parse(localStorage.getItem('conal-cot'))||[]).filter(x=>anyId(x.id)&&x.q>0)}catch{}
const total=()=>lista.reduce((a,x)=>a+x.q,0);
function guardar(){
  try{localStorage.setItem('conal-cot',JSON.stringify(lista))}catch{}
  pintarCuenta(true);
}
function pintarCuenta(anim){
  const b=$('.cq b'),n=total();
  if(anim&&b.textContent!==String(n)){b.classList.remove('spin');void b.offsetWidth;b.classList.add('spin')}
  b.textContent=n;
  $('.cq').setAttribute('aria-label',`Cotización, ${n} ${n===1?'unidad':'unidades'}`);
  $('.bar a').href=n&&vista!=='cot'?'#cotizacion':'#productos';
  $('.bar a').textContent=vista==='cot'?'Agregar productos':n?`Ver cotización (${n})`:'Cotizar productos';
  $$('.ad').forEach(a=>{
    const ok=lista.some(x=>x.id===a.dataset.add);
    if(a.classList.contains('ok')!==ok||!a.innerHTML){a.classList.toggle('ok',ok);a.innerHTML=ok?CHECK+'Agregado':SCREW+'Cotizar'}
    a.setAttribute('aria-label',`${ok?'Agregar otra unidad de':'Cotizar'} ${anyId(a.dataset.add).n}`);
  });
}
let toastT;
function agregar(id,v,q,img){
  const p=anyId(id);v=v||(p.op?TBD:'');
  const x=lista.find(x=>x.id===id&&x.v===v);
  x?x.q=Math.min(99,x.q+q):lista.push({id,v,q});
  volar(img);guardar();
  const t=$('.toast');t.innerHTML=`<span>${esc(p.n)} está en su cotización.</span><a href="#cotizacion">Ver cotización</a>`;
  t.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('on'),4500);
}
/* La foto viaja hasta el contador del encabezado */
function volar(img){
  if(!img||reduce)return;
  const a=img.getBoundingClientRect(),b=$('.cq b').getBoundingClientRect(),c=img.cloneNode();
  c.className='fly';c.removeAttribute('style');
  Object.assign(c.style,{left:a.left+'px',top:a.top+'px',width:a.width+'px',height:a.height+'px'});
  document.body.append(c);
  const dx=b.left+b.width/2-a.left-a.width/2,dy=b.top+b.height/2-a.top-a.height/2,s=28/a.width;
  c.animate([{transform:'none',opacity:1},{transform:`translate(${dx*.55}px,${dy*.8-30}px) scale(${(1+s)/2.6})`,opacity:.95,offset:.55},{transform:`translate(${dx}px,${dy}px) scale(${s})`,opacity:.3}],{duration:750,easing:'cubic-bezier(.4,0,.2,1)'}).onfinish=()=>c.remove();
}

/* Catálogo */
const card=(p,x2,m2)=>`<article class="pc${x2?' x2':''}${m2?' m2':''}"><div class="im"><img src="${foto(p,x2&&p.w||1)}" alt="" loading="lazy"></div><h3><a href="#p-${p.id}">${esc(p.n)}</a></h3><p>${esc(p.c)}</p><button class="ad" data-add="${p.id}"></button></article>`;
const marca=m=>`<article class="br"><img src="${foto(m)}" alt="${esc(m.n)}"><p>${esc(m.t)}</p><button class="ad" data-add="${m.id}"></button></article>`;
$('.tabs .wrap').innerHTML=`<a href="#productos">Todas las líneas</a>`+LINEAS.map(l=>`<a href="#linea-${l.id}">${l.n}</a>`).join('');
let filtro='';
function catalogo(){
  const q=norm($('#buscar').value.trim()),res=$('#res');
  $$('.tabs a').forEach(a=>{const on=a.getAttribute('href')===(filtro?'#linea-'+filtro:'#productos')&&!q;on?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current')});
  if(q){
    const ws=q.split(/\s+/);
    const hit=PRODUCTOS.filter(p=>{const k=norm([p.n,p.c,p.t,...p.b,...p.l.map(l=>linea(l).n)].join(' '));return ws.every(w=>k.includes(w))});
    const mk=MARCAS.filter(m=>ws.every(w=>norm(m.n+' '+m.t+' Ortopedia y Trauma').includes(w)));
    res.innerHTML=hit.length+mk.length?`<div class="gr flat">${hit.map(p=>card(p)).join('')}${mk.map(marca).join('')}</div>`
      :`<div class="none"><h2>No encontramos «${esc($('#buscar').value.trim())}»</h2><p>Escríbanos y un asesor le confirma si lo tenemos disponible: coordinacionventas@conalmedicas.com</p><a class="btn" href="#productos" data-limpiar>Ver todos los productos</a></div>`;
  }else res.innerHTML=LINEAS.filter(l=>!filtro||l.id===filtro).map(l=>{
    const ps=PRODUCTOS.filter(p=>p.l.includes(l.id)).sort((a,b)=>l.o?l.o.indexOf(a.id)-l.o.indexOf(b.id):a.l.length-b.l.length),n=ps.length;
    /* tarjetas anchas para que cada línea cierre filas completas de tres */
    const wide=i=>n%3===2?i===0:n%3===1?i===0||i===n-1:false;
    return `<section class="lin" aria-labelledby="l-${l.id}"><div class="lh"><img src="img/${l.img}.jpg" alt=""><h2 id="l-${l.id}">${l.n}</h2><p>${l.d}</p></div><div class="gr">${ps.map((p,i)=>card(p,wide(i),n%3===0&&n%2&&i===n-1)).join('')||MARCAS.map(marca).join('')}</div></section>`;
  }).join('');
  pintarCuenta();
}
$('#buscar').addEventListener('input',catalogo);

/* Detalle */
function detalle(p){
  const l=linea(p.l[0]),rel=[...PRODUCTOS.filter(x=>x!==p&&x.l.some(k=>p.l.includes(k))),...PRODUCTOS.filter(x=>x!==p&&!x.l.some(k=>p.l.includes(k)))].slice(0,4);
  const fs=Array.from({length:p.f},(_,i)=>i+1);
  $('#v-det').innerHTML=`<div class="wrap det">
   <nav class="bc" aria-label="Ruta"><a href="#productos">Líneas de productos</a><span>/</span><a href="#linea-${l.id}">${l.n}</a></nav>
   <div class="dg"><div><div class="big-im">${fs.map(i=>`<img src="${foto(p,i)}" alt="${esc(p.n)}, foto ${i}" class="${i===1?'on':''}">`).join('')}</div>
    ${p.f>1?`<div class="th">${fs.map(i=>`<button aria-label="Foto ${i}" ${i===1?'aria-current="true"':''}><img src="${foto(p,i)}" alt=""></button>`).join('')}</div>`:''}</div>
    <div class="di"><h1 tabindex="-1">${esc(p.n)}</h1><p class="t">${esc(p.t)}</p>
    ${p.op?`<fieldset><legend>${p.op[0]}</legend><div class="opt">${[...p.op[1],TBD].map((o,i,a)=>`<label><input type="radio" name="op" value="${o}" ${i===a.length-1?'checked':''}><span>${o}</span></label>`).join('')}</div></fieldset>`:''}
    <div class="buy"><div class="st" role="group" aria-label="Cantidad"><button data-d="-1" aria-label="Quitar una">−</button><output>1</output><button data-d="1" aria-label="Sumar una">+</button></div><button class="btn" data-buy="${p.id}">Agregar a la cotización</button></div>
    <p class="hp">¿Necesita asesoría? Comercial <a href="tel:+573164467522">+57 316 4467522</a></p></div></div></div>
   <section class="cb"><div class="wrap"><h2>Características y beneficios</h2><div>${p.b0?`<p class="b0">${esc(p.b0)}</p>`:''}<ul>${p.b.map((b,i)=>`<li style="--i:${i}"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="#0074b9"/><path d="M12 7v10M7 12h10" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/></svg><span>${esc(b)}</span></li>`).join('')}</ul></div></div></section>
   <section class="rel"><div class="wrap"><h2>También puede cotizar</h2><div class="gr">${rel.map(x=>card(x)).join('')}</div></div></section>`;
  const im=$$('.big-im img'),box=$('.big-im'),th=$$('.th button');
  th.forEach((b,i)=>b.addEventListener('click',()=>{im.forEach((x,k)=>x.classList.toggle('on',k===i));th.forEach((x,k)=>k===i?x.setAttribute('aria-current','true'):x.removeAttribute('aria-current'))}));
  /* Lupa: la foto se acerca siguiendo el cursor */
  box.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||reduce)return;const r=box.getBoundingClientRect(),x=$('img.on',box);x.style.transformOrigin=`${(e.clientX-r.left)/r.width*100}% ${(e.clientY-r.top)/r.height*100}%`;x.style.transform='scale(1.8)'});
  box.addEventListener('pointerleave',()=>im.forEach(x=>x.style.transform=''));
  io.observe($('.cb ul'));
  pintarCuenta();
}

/* Cotización */
const enLista=x=>{const p=anyId(x.id);return {p,det:[p.f?p.l.map(l=>linea(l).n).join(' y '):'Ortopedia y Trauma',x.v].filter(Boolean).join('. ')}};
function cotizacion(){
  $('#items').innerHTML=lista.length?lista.map((x,i)=>{const {p,det}=enLista(x);return `<div class="it" data-i="${i}"><img src="${foto(p)}" alt="" class="${p.f?'':'lg'}"><div><a href="${p.f?'#p-'+p.id:'#linea-ortopedia-y-trauma'}">${esc(p.n)}</a><p>${esc(det)}</p></div><div class="ac"><div class="st" role="group" aria-label="Cantidad de ${esc(p.n)}"><button data-q="-1" aria-label="Quitar una">−</button><output>${x.q}</output><button data-q="1" aria-label="Sumar una">+</button></div><button class="rm" aria-label="Eliminar ${esc(p.n)}">Eliminar</button></div></div>`}).join('')+'<div class="more"><a class="tl" href="#productos">Agregar más productos</a></div>'
   :'<div class="more"><p style="font-size:19px;margin:14px 0 22px">Todavía no ha agregado productos.</p><a class="btn" href="#productos">Ver líneas de productos</a></div>';
  $('.err').textContent='';
}
$('#items').addEventListener('click',e=>{
  const row=e.target.closest('.it'),b=e.target.closest('button');if(!row||!b)return;
  const i=+row.dataset.i,x=lista[i],d=+b.dataset.q;
  if(d&&x.q+d>0){x.q=Math.min(99,x.q+d);$('output',row).textContent=x.q;guardar();return}
  if(row.classList.contains('go'))return;
  row.classList.add('go');lista=lista.filter(y=>y!==x);guardar();setTimeout(cotizacion,reduce?0:300);
});
const MSG={nombre:'Escriba su nombre completo.',email:'Escriba un correo válido, por ejemplo nombre@clinica.com.',telefono:'Escriba un teléfono de al menos 7 dígitos.',acepto:'Necesitamos su autorización para responderle.'};
const malo=e=>e.id==='telefono'?e.value.replace(/\D/g,'').length<7:e.type==='checkbox'?!e.checked:!e.value.trim()||!e.checkValidity();
const revisar=e=>{const b=malo(e),f=e.closest('.fd');f.classList.toggle('bad',b);$('small',f).textContent=b?MSG[e.id]:'';e.setAttribute('aria-invalid',b);return !b};
const oblig=$$('#form [required]');
oblig.forEach(e=>{e.addEventListener('change',()=>revisar(e));e.addEventListener('input',()=>e.closest('.fd').classList.contains('bad')&&revisar(e))});
$('#form').addEventListener('submit',e=>{
  e.preventDefault();
  const mal=oblig.filter(x=>!revisar(x));
  $('.err').textContent=lista.length?'':'Agregue al menos un producto para solicitar la cotización.';
  if(mal.length){mal[0].focus();return}
  if(!lista.length)return;
  const v=id=>$('#'+id).value.trim(),n=lista.length,quien=v('empresa')||v('nombre');
  const xs=[20,62,104,146,188];
  $('#done').innerHTML=`<div><svg viewBox="0 0 208 40" aria-hidden="true"><g fill="#d3e0ea">${xs.map(x=>`<circle cx="${x}" cy="20" r="20"/>`).join('')}<rect x="20" y="10" width="168" height="20"/></g>${xs.map((x,i)=>`<g class="sc" style="--i:${i}"><circle cx="${x}" cy="20" r="12" fill="${i%2?'#0074b9':'#24b9d7'}"/><path d="M${x} 14.500v11M${x-5.5} 20h11" stroke="#002b5e" stroke-width="2.4" stroke-linecap="round"/></g>`).join('')}</svg>
   <h1 tabindex="-1">Solicitud lista, ${esc(v('nombre').split(/\s+/)[0])}</h1><p class="sub">Un asesor de Conalmedicas revisa los productos y le envía la cotización a ${esc(v('email'))}.</p><a class="btn" href="#productos">Volver a los productos</a>
   <p class="dn">Demo: este formulario todavía no envía correos. En el sitio final, el mensaje de esta pantalla llega a coordinacionventas@conalmedicas.com.</p></div>
   <article class="mail"><header><h2>Así recibe la solicitud el equipo de Conalmedicas</h2><p>Solicitud de cotización: ${n} ${n===1?'producto':'productos'}, ${esc(quien)}</p></header><div>
   <dl><dt>Solicita</dt><dd>${esc(v('nombre'))} (${esc($('[name=rol]:checked').value)})</dd>${v('empresa')?`<dt>Empresa</dt><dd>${esc(v('empresa'))}</dd>`:''}<dt>Responder a</dt><dd>${esc(v('email'))}</dd><dt>Teléfono</dt><dd>${esc(v('telefono'))}</dd>${v('mensaje')?`<dt>Observaciones</dt><dd>${esc(v('mensaje'))}</dd>`:''}</dl>
   <table><thead><tr><th>Producto</th><th>Opción</th><th>Cantidad</th></tr></thead><tbody>${lista.map(x=>`<tr><td>${esc(anyId(x.id).n)}</td><td>${esc(x.v||'Única')}</td><td>${x.q}</td></tr>`).join('')}</tbody></table></div></article>`;
  $('.cot').hidden=true;$('#done').hidden=false;
  lista=[];guardar();e.target.reset();
  scrollTo({top:0,behavior:'instant'});$('#done h1').focus({preventScroll:true});
});

/* Clics comunes a todas las vistas */
document.addEventListener('click',e=>{
  const a=e.target.closest('.ad'),b=e.target.closest('[data-buy]'),d=e.target.closest('.di [data-d]');
  if(a)agregar(a.dataset.add,'',1,$('img',a.closest('article')));
  if(b)agregar(b.dataset.buy,$('[name=op]:checked')?.value,+$('.di output').textContent,$('.big-im img.on'));
  if(d){const o=$('.di output');o.textContent=Math.min(99,Math.max(1,+o.textContent+ +d.dataset.d))}
  if(e.target.closest('[data-limpiar]')){$('#buscar').value='';catalogo()}
  const h=e.target.closest('a[href^="#"]');
  if(h){porEnlace=true;$('.toast').classList.remove('on');if(h.getAttribute('href')===(location.hash||'#inicio'))ruta()}
});

/* Rutas: cada vista tiene su dirección, así que Atrás y los enlaces directos funcionan */
let porEnlace=false;
const pos={};let clave='';
function ruta(){
  const h=location.hash.slice(1),p=h.startsWith('p-')&&byId(h.slice(2)),lin=h.startsWith('linea-')&&linea(h.slice(6));
  const nueva=p?'det':h==='productos'||lin?'cat':h==='cotizacion'?'cot':'main',cambio=nueva!==vista;
  vista=nueva;clave=h;
  $('#main').hidden=nueva!=='main';['cat','det','cot'].forEach(v=>$('#v-'+v).hidden=v!==nueva);
  document.body.classList.toggle('inner',nueva!=='main');
  if(nueva==='cat'){filtro=lin?lin.id:'';if(porEnlace&&lin)$('#buscar').value='';catalogo()}
  if(nueva==='det')detalle(p);
  if(nueva==='cot'){$('.cot').hidden=false;$('#done').hidden=true;cotizacion()}
  pintarCuenta();
  document.title=(p?p.n+' · ':nueva==='cat'?'Líneas de productos · ':nueva==='cot'?'Su cotización · ':'')+'Conalmedicas (demo)';
  $('.lk').toggleAttribute('aria-current',nueva==='cat'||nueva==='det');
  if(nueva==='main'){
    if(cambio)split();
    const s=h&&document.getElementById(h);
    if(s&&porEnlace)s.scrollIntoView({behavior:cambio||reduce?'instant':'smooth'});
    else if(cambio)scrollTo({top:pos[h]||(s?s.getBoundingClientRect().top+scrollY-70:0),behavior:'instant'});
  }else{
    let y=porEnlace?0:pos[h]||0;
    if(porEnlace&&nueva==='cat'&&!cambio)y=Math.min(scrollY,$('.chd').offsetHeight-68);
    scrollTo({top:y,behavior:'instant'});
    if(porEnlace&&cambio)$('#v-'+nueva+' h1')?.focus({preventScroll:true});
  }
  porEnlace=false;pausaVista();onScroll();
}
function pausaVista(){pause(vista!=='main')}
addEventListener('hashchange',ruta);
history.scrollRestoration='manual';
document.fonts.ready.then(()=>{go(0);ruta();pintarCuenta()});
}
