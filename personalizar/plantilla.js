// Convierte los datos en el HTML final. Lo usan generar.mjs y editor.html.
{
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const DIAS = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];
const EN = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

// "Lunes a miércoles" -> [1,2,3]
const dias = t => {
  const [a, b] = t.toLowerCase().split(" a ").map(x => DIAS.indexOf(x.trim()));
  if (a < 0 || b < 0) throw new Error(`Día no reconocido: "${t}". Usá "Lunes" o "Lunes a viernes".`);
  const r = [a]; for (let i = a; b !== undefined && i !== b;) r.push(i = (i + 1) % 7);
  return r;
};
const tramos = t => t ? t.split(",").map(x => x.trim().split("-").map(y => y.trim())) : [];
const hora = h => h.replace(/^0/, "");

const foto = f => f?.archivo ? `<div class="foto"><img src="${esc(f.archivo)}" alt="${esc(f.descripcion)}" loading="lazy" decoding="async"${f.ancho ? ` width="${esc(f.ancho)}" height="${esc(f.alto)}"` : ""}></div>` : "";

// Degradado de pelo: corto a la izquierda, largo a la derecha. Los tonos imitan el metal del logo.
const mezcla = (a, b, t) => "#" + [1, 3, 5].map(i => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t).toString(16).padStart(2, "0")).join("");
const pelo = (c, n, alto) => {
  let r = 7; const az = () => (r = r * 16807 % 2147483647) / 2147483647;
  return Array.from({ length: n }, (_, i) => {
    const t = i / (n - 1), x = (t * 1000).toFixed(1), h = alto(t) * (.93 + az() * .07), v = (az() - .5) * 5 + t * 9;
    const m = .5 + .5 * Math.sin(t * 15 + .6) + (az() - .5) * .35, k = Math.max(0, Math.min(1, m));
    return `<path stroke="${k < .5 ? mezcla(c.doradoOscuro, c.dorado, k * 2) : mezcla(c.dorado, c.doradoClaro, k * 2 - 1)}" d="M${x} 1000q0 ${(-h * .6).toFixed(0)} ${v.toFixed(1)} ${(-h).toFixed(0)}"/>`;
  }).join("");
};

globalThis.plantilla = d => {
  const n = d.negocio, url = d.sitio.url, tel = n.telefono.replace(/\D/g, "");
  const wa = t => `https://wa.me/${tel}?text=${encodeURIComponent(t)}`;
  const ig = n.instagram && `https://www.instagram.com/${n.instagram}/`;
  const abs = f => new URL(f, url).href;
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Organization", "@id": url + "#negocio", name: n.nombre, url, logo: abs("logo.png"), telephone: n.telefono, foundingDate: n.fundacion, founder: { "@type": "Person", name: "Víctor Manuel Caballero" }, ...(ig && { sameAs: [ig] }) },
      { "@type": "WebSite", "@id": url + "#web", url, name: n.nombre, inLanguage: "es-PY", publisher: { "@id": url + "#negocio" } },
      ...d.locales.map(l => ({
        "@type": "HairSalon", "@id": `${url}#${l.ciudad.toLowerCase()}`, name: `${n.nombre} ${l.ciudad}`, url: `${url}#${l.ciudad.toLowerCase()}`,
        description: `Barbería en ${l.ciudad}, Itapúa. ${l.referencia}`, image: abs(l.foto.archivo || "compartir.jpg"), telephone: n.telefono,
        parentOrganization: { "@id": url + "#negocio" }, hasMap: l.mapa,
        address: { "@type": "PostalAddress", ...(l.calle && { streetAddress: l.calle }), addressLocality: l.ciudad, addressRegion: "Itapúa", addressCountry: "PY" },
        openingHoursSpecification: l.horario.flatMap(h => tramos(h.abre).map(([a, c]) => ({ "@type": "OpeningHoursSpecification", dayOfWeek: dias(h.dias).map(i => EN[i]), opens: a, closes: c }))),
        potentialAction: { "@type": "ReserveAction", target: l.agenda || wa(l.mensaje) }
      }))
    ]
  };
  const reservar = l => l.agenda
    ? `<a class="boton" href="${esc(l.agenda)}">Ver agenda de ${esc(l.ciudad)}</a>`
    : `<a class="boton" href="${esc(wa(l.mensaje))}">Reservar en ${esc(l.ciudad)}</a>`;
  const semana = l => JSON.stringify(l.horario.flatMap(h => dias(h.dias).map(i => [i, tramos(h.abre)])));

  return `<!DOCTYPE html>
<html lang="es-PY">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(d.sitio.titulo)}</title>
<meta name="description" content="${esc(d.sitio.descripcion)}">
<link rel="canonical" href="${esc(url)}">
<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1">
<meta name="theme-color" content="${esc(d.colores.fondo)}">
<meta property="og:type" content="website"><meta property="og:locale" content="es_PY"><meta property="og:site_name" content="${esc(n.nombre)}">
<meta property="og:title" content="${esc(d.sitio.titulo)}"><meta property="og:description" content="${esc(d.sitio.descripcion)}"><meta property="og:url" content="${esc(url)}">
<meta property="og:image" content="${esc(abs("compartir.jpg"))}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="icono.png" type="image/png"><link rel="apple-touch-icon" href="logo.png">
<link rel="preload" href="fuentes/archivo.woff2" as="font" type="font/woff2" crossorigin>
<style>
@font-face{font-family:Archivo;src:url(fuentes/archivo.woff2) format("woff2");font-weight:100 900;font-stretch:62% 125%;font-display:swap}
:root{--fondo:${d.colores.fondo};--texto:${d.colores.texto};--suave:${d.colores.suave};--dorado:${d.colores.dorado};--claro:${d.colores.doradoClaro};--linea:color-mix(in srgb,var(--texto),transparent 80%);color-scheme:dark}
*{box-sizing:border-box;min-width:0}
html{scroll-padding-top:88px;-webkit-text-size-adjust:100%;background:var(--fondo)}
body{margin:0;background:var(--fondo);color:var(--texto);font:400 17px/1.6 Archivo,"Helvetica Neue",Arial,sans-serif;overflow-x:clip}
h1,h2,h3,p,ul,dl,dd,table{margin:0;padding:0}ul{list-style:none}img,svg{display:block;max-width:100%}
h1,h2{font-weight:560;font-stretch:116%;line-height:1.04;letter-spacing:-.03em;text-wrap:balance}
h2{font-size:clamp(34px,4.6vw,60px)}h3{font-size:clamp(20px,1.8vw,24px);line-height:1.25;font-weight:560;font-stretch:108%;letter-spacing:-.01em}
a{color:inherit;text-underline-offset:.28em;text-decoration-thickness:1px;text-decoration-color:var(--dorado)}a:hover{color:var(--claro)}
:focus-visible{outline:2px solid var(--claro);outline-offset:4px}
.banda{padding:clamp(72px,11vw,168px) max(5vw,20px) 0}.banda>*{max-width:1240px;margin-inline:auto}
.boton{display:inline-flex;align-items:center;justify-content:center;min-height:52px;padding:12px 26px;border:1px solid var(--dorado);background:var(--dorado);color:#000;font-weight:600;text-decoration:none;text-align:center;transition:background .2s,color .2s}
.boton:hover{background:var(--claro);color:#000}.linea{background:transparent;color:var(--texto)}
.saltar{position:absolute;left:-999px}.saltar:focus{left:8px;top:8px;z-index:9;background:var(--fondo);padding:12px}
.cab{position:sticky;top:0;z-index:5;display:flex;align-items:center;gap:32px;min-height:72px;padding:0 max(5vw,20px,calc((100vw - 1240px)/2));background:var(--fondo)}
.cab>a{margin-right:auto;padding:10px 0}.logo{width:clamp(150px,14vw,190px);height:auto;mix-blend-mode:lighten}
.cab nav{display:flex;gap:30px;font-size:16px}.cab nav a{padding:12px 0;text-decoration:none;white-space:nowrap}
.portada{position:relative;display:flex;min-height:calc(100svh - 72px);overflow:hidden}
.dicho{position:relative;z-index:1;width:100%;max-width:1240px;margin:0 auto;padding:clamp(36px,9vh,110px) 0 0}
.dicho>*{max-width:min(640px,54vw)}
h1{font-size:clamp(42px,5.6vw,84px)}.dicho p{margin:26px 0 34px;color:var(--suave);font-size:clamp(17px,1.35vw,20px)}
.portada{padding-inline:max(5vw,20px)}
.pelo{position:absolute;inset:0;width:100%;height:100%;fill:none;stroke-width:1.5;stroke-linecap:round}.pelo path{vector-effect:non-scaling-stroke;transform-box:fill-box;transform-origin:50% 100%}
.par{display:flex;flex-wrap:wrap;gap:12px}
.foto{overflow:hidden}.foto img{width:100%;height:100%;object-fit:cover${d.fotos.estilo === "color" ? "" : ";filter:grayscale(1) contrast(1.08)"}}
.locales{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:clamp(40px,7vw,112px)}
.local{display:flex;flex-direction:column}.local .foto{aspect-ratio:4/3;margin-bottom:32px}
.tipo,.local .nota{color:var(--suave)}.local .nota{margin-bottom:30px}.estado{min-height:1.6em;margin:14px 0 22px}.estado::before{content:"";display:inline-block;width:.55em;height:.55em;margin-right:.6em;border-radius:50%;border:1px solid var(--suave)}.estado.si::before{background:var(--dorado);border-color:var(--dorado)}
address{font-style:normal;font-size:19px;line-height:1.5}table{width:100%;border-collapse:collapse;margin:26px 0;font-variant-numeric:tabular-nums}th,td{padding:14px 0;border-top:1px solid var(--linea);text-align:left;vertical-align:top;font-weight:400}th{color:var(--suave)}td{text-align:right}td span{display:block}
.local .par{margin-top:auto;padding-top:30px;align-items:center;column-gap:26px}.mapa{width:100%;aspect-ratio:4/3;margin-top:auto;border:0;filter:grayscale(1)}.local .mapa+.par{margin-top:0}.enlace{display:inline-flex;align-items:center;min-height:44px}
.filas{margin-top:clamp(36px,5vw,64px)}.filas>*{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);gap:8px 32px;padding:26px 0;border-top:1px solid var(--linea)}.filas p,.filas dd{color:var(--suave);max-width:36em}.filas b{font-weight:500;text-align:right}
.fotos{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);gap:clamp(12px,2vw,32px);margin-top:clamp(20px,3vw,40px)}.fotos .foto{height:clamp(220px,38vw,500px)}
.academia{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);gap:40px 32px;align-items:end}.academia .foto{width:min(300px,100%);aspect-ratio:223/300}.academia .foto img{object-position:top}.hist{margin:26px 0 34px;max-width:34em;color:var(--suave);font-size:19px}
.taller{margin-top:clamp(20px,3vw,40px)}.taller .foto{aspect-ratio:21/9}
.dudas{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);gap:32px}details{border-top:1px solid var(--linea)}summary{display:flex;justify-content:space-between;gap:20px;padding:20px 0;cursor:pointer;list-style:none;font-size:19px;line-height:1.35}summary::-webkit-details-marker{display:none}summary::after{content:"";flex:none;width:15px;height:15px;margin-top:5px;background:linear-gradient(var(--dorado),var(--dorado)) 50%/15px 1.5px no-repeat,linear-gradient(var(--dorado),var(--dorado)) 50%/1.5px 15px no-repeat;transition:transform .25s}[open]>summary::after{transform:rotate(45deg)}summary:hover{color:var(--claro)}details p{padding:0 36px 24px 0;color:var(--suave);max-width:38em}
.corte{position:relative;height:clamp(56px,8vw,110px);margin-top:clamp(72px,10vw,150px)}
.pie{padding-block:48px 56px}.pie>div{display:grid;grid-template-columns:1.3fr 1fr 1fr;gap:32px}.pie p{color:var(--suave)}.pie a{display:inline-flex;min-height:44px;align-items:center}.pie h2{font-size:19px;letter-spacing:0;font-stretch:108%;margin-bottom:6px}
.fija{display:none}
@media(max-width:820px){.cab nav{gap:22px}.academia,.dudas,.pie>div{grid-template-columns:minmax(0,1fr)}.academia .foto{width:min(240px,64%)}.taller .foto{aspect-ratio:3/2}.dicho>*{max-width:600px}.portada{min-height:min(980px,calc(100svh - 72px))}}
@media(max-width:640px){body{padding-bottom:calc(69px + env(safe-area-inset-bottom,0px))}.cab{min-height:64px}.cab nav{display:none}.pelo path:nth-child(even){display:none}.pelo{stroke-width:1.3}.portada .pelo{inset:auto 0 0;height:54%}.locales{grid-template-columns:minmax(0,1fr);gap:72px}.local .boton{width:100%}.filas>*{grid-template-columns:minmax(0,1fr)}.filas.precio>*{grid-template-columns:1fr auto}.fotos{grid-template-columns:minmax(0,1fr)}.fotos .foto{height:auto;aspect-ratio:4/3}.portada{min-height:calc(100svh - 133px)}.dicho{padding-top:28px}.dicho p{margin:18px 0 0}.dicho .par{display:none}
.fija{position:fixed;z-index:6;inset:auto 0 0;display:grid;grid-template-columns:1fr 1fr;gap:8px;padding:8px 12px calc(8px + env(safe-area-inset-bottom,0px));background:var(--fondo);border-top:1px solid var(--linea)}.fija .boton{padding:8px 4px;font-size:14.5px;white-space:nowrap}}
</style>
<script src="libs/gsap.min.js" defer></script><script src="libs/ScrollTrigger.min.js" defer></script>
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, "\\u003c")}</script>
</head>
<body>
<a class="saltar" href="#contenido">Ir al contenido</a>
<header class="cab"><a href="#contenido"><img class="logo" src="${esc(d.logo.archivo)}" alt="${esc(n.nombre)}" width="${esc(d.logo.ancho)}" height="${esc(d.logo.alto)}"></a><nav aria-label="Principal"><a href="#locales">Locales y horarios</a><a href="#turno">El turno</a><a href="#cursos">Cursos</a><a href="#preguntas">Preguntas</a></nav></header>
<main id="contenido">
<section class="portada"><svg class="pelo" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true">${pelo(d.colores, 240, t => 26 + 860 * t ** 2.6)}</svg><div class="dicho"><h1>${esc(d.portada.titulo)}</h1><p>${esc(d.portada.texto)}</p><div class="par">${d.locales.map((l, i) => i ? reservar(l).replace('"boton"', '"boton linea"') : reservar(l)).join("")}</div></div></section>

<section class="banda" id="locales" aria-label="Locales y horarios"><div class="locales">${d.locales.map(l => `
<article class="local" id="${esc(l.ciudad.toLowerCase())}">${foto(l.foto)}
<h2>${esc(l.ciudad)}</h2><p class="tipo">${esc(l.tipo)}</p>
<p class="estado" data-semana='${esc(semana(l))}'>Horario habitual</p>
<address>${l.calle ? esc(l.calle) + "<br>" : ""}${esc(l.referencia)}</address>
<table><caption class="saltar">Horario de ${esc(l.ciudad)}</caption><tbody>${l.horario.map(h => `<tr><th scope="row">${esc(h.dias)}</th><td>${tramos(h.abre).map(([a, c]) => `<span>${hora(a)} a ${hora(c)}</span>`).join("") || "Cerrado"}</td></tr>`).join("")}</tbody></table>
<p class="nota">${esc(l.nota)}</p>
${l.mapaIncrustado ? `<iframe class="mapa" src="${esc(l.mapaIncrustado)}" title="Mapa de ${esc(n.nombre)} en ${esc(l.ciudad)}" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
` : ""}<div class="par">${reservar(l)}${l.agenda ? `<a class="enlace" href="${esc(wa(l.mensaje))}">Escribir por WhatsApp</a>` : ""}<a class="enlace" href="${esc(l.mapa)}">Cómo llegar</a></div></article>`).join("")}</div></section>

<section class="banda" id="turno"><div><h2>${esc(d.turno.titulo)}</h2><ul class="filas">${d.turno.pasos.map(p => `<li><h3>${esc(p.nombre)}</h3><p>${esc(p.texto)}</p></li>`).join("")}</ul>${d.turno.foto.archivo || d.turno.fotoLavado.archivo ? `<div class="fotos">${foto(d.turno.foto)}${foto(d.turno.fotoLavado)}</div>` : ""}</div></section>
${d.precios.length ? `<section class="banda" id="precios"><div><h2>Precios</h2><ul class="filas precio">${d.precios.map(p => `<li><h3>${esc(p.nombre)}</h3><b>${esc(p.precio)}</b></li>`).join("")}</ul></div></section>` : ""}
<section class="banda" id="cursos"><div><div class="academia">${foto(d.academia.foto)}<div><h2>${esc(d.academia.titulo)}</h2><p class="hist">${esc(d.academia.historia)}</p><a class="boton" href="${esc(wa(d.academia.mensaje))}">Consultar por los cursos</a></div></div>
<ul class="filas" aria-label="${esc(d.academia.subtitulo)}">${d.academia.cursos.map(c => `<li><h3>${esc(c.nombre)}</h3><p>${esc(c.texto)}</p></li>`).join("")}</ul><div class="taller">${foto(d.academia.fotoTaller)}</div></div></section>

<section class="banda" id="preguntas"><div class="dudas"><h2>${esc(d.preguntas.titulo)}</h2><div>${d.preguntas.lista.map(q => `<details><summary>${esc(q.p)}</summary><p>${esc(q.r)}</p></details>`).join("")}</div></div></section>
</main>
<div class="corte"><svg class="pelo" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true">${pelo(d.colores, 240, () => 620)}</svg></div>
<footer class="banda pie"><div><div><img class="logo" src="${esc(d.logo.archivo)}" alt="${esc(n.nombre)}" width="${esc(d.logo.ancho)}" height="${esc(d.logo.alto)}" loading="lazy"><a href="tel:+${tel}">${esc(n.telefono)}</a>${ig ? `<br><a href="${esc(ig)}">@${esc(n.instagram)} en Instagram</a>` : ""}</div>${d.locales.map(l => `<div><h2>${esc(l.ciudad)}</h2><p>${l.calle ? esc(l.calle) + ". " : ""}${esc(l.referencia)}</p><a href="${esc(l.mapa)}">Ver en el mapa</a></div>`).join("")}</div></footer>
<div class="fija">${d.locales.map((l, i) => `<a class="boton${i ? " linea" : ""}" href="${esc(l.agenda || wa(l.mensaje))}">Reservar en ${esc(l.ciudad)}</a>`).join("")}</div>
<script>
{
// Paraguay usa UTC-3 todo el año
const a=new Date(Date.now()-108e5),dia=a.getUTCDay(),min=a.getUTCHours()*60+a.getUTCMinutes(),m=h=>{const[x,y]=h.split(":");return x*60+ +y},c=h=>h.replace(/^0/,""),D=["domingo","lunes","martes","miércoles","jueves","viernes","sábado"];
for(const e of document.querySelectorAll("[data-semana]")){const s=Object.fromEntries(JSON.parse(e.dataset.semana)),t=(s[dia]||[]).find(([x,y])=>min>=m(x)&&min<m(y));
if(t){e.textContent="Abierto hasta las "+c(t[1])+", salvo feriados";e.classList.add("si");continue}
for(let i=0;i<8;i++){const p=(s[(dia+i)%7]||[]).find(([x])=>i||m(x)>min);if(p){e.textContent="Cerrado. Abre "+(i?i===1?"mañana":"el "+D[(dia+i)%7]:"hoy")+" a las "+c(p[0]);break}}}
}
// Animaciones. Nada queda oculto si GSAP no carga o si se pidió menos movimiento.
addEventListener("DOMContentLoaded",()=>{
if(!window.gsap||!window.ScrollTrigger)return;
gsap.registerPlugin(ScrollTrigger);
gsap.matchMedia().add("(prefers-reduced-motion:no-preference)",()=>{
const pelos=gsap.utils.toArray(".portada .pelo path"),svg=document.querySelector(".portada .pelo"),vivo=new Map();
// Crece de corto a largo; al bajar, se corta
gsap.from(pelos,{scaleY:0,duration:1.5,ease:"expo.out",stagger:{amount:.7}});
gsap.to(svg,{scaleY:.12,transformOrigin:"50% 100%",ease:"none",scrollTrigger:{trigger:".portada",start:"top top+=72",end:"bottom 35%",scrub:.6}});
gsap.from(".corte .pelo",{scaleY:.15,transformOrigin:"50% 100%",ease:"none",scrollTrigger:{trigger:".corte",start:"top bottom",end:"bottom 80%",scrub:.6}});
// El puntero peina
const peinar=e=>{const r=svg.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*pelos.length,d=Math.sign(e.movementX)||1;
for(let i=Math.max(0,Math.floor(x-9));i<Math.min(pelos.length,x+9);i++){vivo.get(i)?.kill();vivo.set(i,gsap.timeline().to(pelos[i],{skewX:-d*(5-Math.abs(i-x)*.5),duration:.18,ease:"power2.out"}).to(pelos[i],{skewX:0,duration:1.5,ease:"elastic.out(1,.35)"}))}};
if(matchMedia("(hover:hover)").matches)document.querySelector(".portada").addEventListener("pointermove",peinar);
for(const e of document.querySelectorAll("main .banda h2"))gsap.from(e,{y:46,opacity:.2,duration:1,ease:"expo.out",scrollTrigger:{trigger:e,start:"top 92%"}});
for(const e of document.querySelectorAll(".foto img"))gsap.fromTo(e,{scale:1.16,yPercent:-4},{scale:1.08,yPercent:4,ease:"none",scrollTrigger:{trigger:e.parentNode,start:"top bottom",end:"bottom top",scrub:.5}});
for(const e of document.querySelectorAll(".filas"))gsap.from(e.children,{y:28,duration:.9,ease:"expo.out",stagger:.08,scrollTrigger:{trigger:e,start:"top 90%"}});
return()=>document.querySelector(".portada").removeEventListener("pointermove",peinar)
})});
</script>
</body>
</html>
`;
};
}
