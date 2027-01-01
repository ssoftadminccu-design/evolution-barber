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

// "Bella Vista" -> "bella-vista". Es el nombre de la carpeta de cada local.
const ruta = l => l.ciudad.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-");
// Direcciones de todas las páginas. "" es la portada.
// El español va en la raíz; los demás idiomas, en su carpeta: "en", "en/obligado".
globalThis.paginas = d => Object.keys(idiomas).flatMap(i => ["", ...d.locales.map(ruta), "cursos"].map(p => i === "es" ? p : p ? `${i}/${p}` : i));

// Traduce los textos de datos.js. "mensaje" y "dias" quedan en español: se traducen al usarlos.
const TEXTOS = ["titulo", "descripcion", "texto", "tipo", "referencia", "boton", "p", "r", "nombre", "historia", "subtitulo", "para", "encabezado"];
const traducir = (o, t, k) => typeof o === "string" ? (TEXTOS.includes(k) ? t(o) : o)
  : Array.isArray(o) ? o.map(x => traducir(x, t))
  : Object.fromEntries(Object.entries(o).map(([c, v]) => [c, ["negocio", "credito", "colores"].includes(c) ? v : traducir(v, t, c)]));
// Textos que no están en idiomas.js, por idioma. Salen en español.
globalThis.sinTraducir = {};

const dibujarFoto = (raiz, f, carga = "lazy") => f?.archivo ? `<div class="foto"><img src="${esc(raiz + f.archivo)}" alt="${esc(f.descripcion)}" loading="${carga}" decoding="async"${f.ancho ? ` width="${esc(f.ancho)}" height="${esc(f.alto)}"` : ""}></div>` : "";

const guion = x => JSON.stringify(x).replace(/</g, "\\u003c");
const bandera = i => `<svg viewBox="0 0 30 20" aria-hidden="true">${i.bandera}</svg>`;

// Íconos de Simple Icons (CC0)
const ICONOS = {
  whatsapp: "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z",
  instagram: "M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077",
  facebook: "M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z",
  tiktok: "M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"
};
// Enlace a otro sitio: se abre en otra pestaña y lo avisa a los lectores de pantalla.
const afuera = (t, enlace, nombre, icono) => `<a href="${esc(enlace)}" target="_blank" rel="noopener"${icono ? ` class="icono" title="${esc(nombre)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${icono}"/></svg><span class="saltar">${esc(nombre)}</span>` : `>${esc(nombre)}`}<span class="saltar"> ${esc(t("(se abre en otra pestaña)"))}</span></a>`;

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

globalThis.plantilla = (original, direccionPagina = "") => {
  const partes = direccionPagina.split("/"), id = idiomas[partes[0]] ? partes.shift() : "es", pagina = partes[0] || "", idioma = idiomas[id];
  // t("Reservar en {c}", { c: "Obligado" })
  const t = (s, v = {}) => {
    if (s && id !== "es" && !idioma.textos[s]) (sinTraducir[id] ??= new Set()).add(s);
    return (idioma.textos?.[s] || s).replace(/\{(\w)\}/g, (m, k) => v[k] ?? m);
  };
  const d = id === "es" ? original : traducir(original, t);
  const carpeta = i => i === "es" ? "" : i + "/", resto = pagina && pagina + "/";
  // sub: a la portada de este idioma. raiz: a la carpeta docs, para fotos y demás archivos.
  const sub = pagina ? "../" : "", raiz = (id === "es" ? "" : "../") + sub, inicio = sub || "./";
  const base = d.sitio.url + carpeta(id), aca = base + resto;
  const local = d.locales.find(l => ruta(l) === pagina), cursos = pagina === "cursos";
  const meta = local ? local.pagina : cursos ? d.academia.pagina : d.sitio;
  const foto = (f, carga) => dibujarFoto(raiz, f, carga);
  const n = d.negocio, url = d.sitio.url, tel = n.telefono.replace(/\D/g, "");
  // En otro idioma, el mensaje lleva también el texto en español, para que lo entienda quien atiende.
  const wa = (s, v, enEspanol = v) => `https://wa.me/${tel}?text=${encodeURIComponent(id === "es" ? t(s, v) : `${t(s, v)}\n\n(ES) ${s.replace("{c}", enEspanol?.c)}`)}`;
  const abs = f => new URL(f, url).href;
  const negocio = { "@type": "Organization", "@id": url + "#negocio", name: n.nombre, url, logo: abs("logo.png"), telephone: n.telefono, foundingDate: n.fundacion, founder: { "@type": "Person", name: "Víctor Manuel Caballero" }, ...(n.redes.length && { sameAs: n.redes.map(r => r.enlace) }) };
  const salon = l => ({
    "@type": "HairSalon", "@id": `${url}#${ruta(l)}`, name: `${n.nombre} ${l.ciudad}`, url: `${base}${ruta(l)}/`,
    description: `${t("Barbería en {c}, Itapúa.", { c: l.ciudad })} ${l.referencia}`, image: abs(l.foto.archivo || "compartir.jpg"), telephone: n.telefono,
    parentOrganization: { "@id": url + "#negocio" }, hasMap: l.mapa,
    address: { "@type": "PostalAddress", ...(l.calle && { streetAddress: l.calle }), addressLocality: l.ciudad, addressRegion: "Itapúa", addressCountry: "PY" },
    openingHoursSpecification: l.horario.flatMap(h => tramos(h.abre).map(([a, c]) => ({ "@type": "OpeningHoursSpecification", dayOfWeek: dias(h.dias).map(i => EN[i]), opens: a, closes: c }))),
    potentialAction: { "@type": "ReserveAction", target: l.agenda || wa(l.mensaje) }
  });
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      negocio,
      { "@type": "WebSite", "@id": url + "#web", url, name: n.nombre, inLanguage: Object.values(idiomas).map(i => i.codigo), publisher: { "@id": url + "#negocio" } },
      ...(local ? [local] : cursos ? [] : d.locales).map(salon),
      ...(cursos ? d.academia.cursos.map(c => ({ "@type": "Course", name: c.nombre, description: `${c.texto} ${c.para}`, provider: { "@id": url + "#negocio" } })) : []),
      ...(pagina ? [{ "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: t("Inicio"), item: base }, { "@type": "ListItem", position: 2, name: local ? local.ciudad : t("Cursos"), item: aca }] }] : [])
    ]
  };
  const reservar = l => l.agenda
    ? `<a class="boton" href="${esc(l.agenda)}">${esc(t("Ver agenda de {c}", { c: l.ciudad }))}</a>`
    : `<a class="boton" href="${esc(wa(l.mensaje))}">${esc(t("Reservar en {c}", { c: l.ciudad }))}</a>`;
  const semana = l => JSON.stringify(l.horario.flatMap(h => dias(h.dias).map(i => [i, tramos(h.abre)])));

  const estado = l => `<p class="estado" data-semana='${esc(semana(l))}'>${esc(t("Horario habitual"))}</p>`;
  const mapa = l => l.mapaIncrustado ? `<iframe class="mapa" src="${esc(l.mapaIncrustado.replace("!1ses!", `!1s${id}!`))}" title="${esc(t("Mapa de {n} en {c}", { n: n.nombre, c: l.ciudad }))}" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>` : "";
  const direccion = l => `<address>${l.calle ? esc(l.calle) + "<br>" : ""}${esc(l.referencia)}</address>`;
  const horario = l => `<table><caption class="saltar">${esc(t("Horario de {c}", { c: l.ciudad }))}</caption><tbody>${l.horario.map(h => `<tr><th scope="row">${esc(t(h.dias))}</th><td>${tramos(h.abre).map(([a, c]) => `<span>${esc(t("{a} a {c}", { a: hora(a), c: hora(c) }))}</span>`).join("") || esc(t("Cerrado"))}</td></tr>`).join("")}</tbody></table>`;
  const dudas = (titulo, lista) => `<section class="banda" id="preguntas"><div class="dudas"><h2>${esc(titulo)}</h2><div>${lista.map(q => `<details><summary>${esc(q.p)}</summary><p>${esc(q.r)}</p></details>`).join("")}</div></div></section>`;
  const actual = r => r === pagina ? ' aria-current="page"' : "";
  const whatsapp = l => l.agenda ? `<a class="enlace" href="${esc(wa(l.mensaje))}">${esc(t("Escribir por WhatsApp"))}</a>` : "";
  const entrada = (titulo, texto, extra, f) => `<section class="banda entrada"><div><div><nav class="miga" aria-label="${esc(t("Ubicación"))}"><a href="${inicio}">${esc(t("Inicio"))}</a> <span aria-hidden="true">/</span> <span aria-current="page">${esc(local ? local.ciudad : t("Cursos"))}</span></nav><h1>${esc(titulo)}</h1><p class="intro">${esc(texto)}</p>${extra}</div>${foto(f, "eager")}</div></section>`;

  const cuerpoLocal = l => `
${entrada(t("Barbería en {c}", { c: l.ciudad }), l.pagina.texto, `${estado(l)}<div class="par">${reservar(l)}${whatsapp(l)}</div>`, l.foto)}

<section class="banda" id="horario"><div class="visita"><div><h2>${esc(t("Horario y cómo llegar"))}</h2>${horario(l)}${direccion(l)}<a class="enlace" href="${esc(l.mapa)}">${esc(t("Abrir en Google Maps"))}</a></div>${mapa(l)}</div></section>

<section class="banda"><div class="academia${+l.pagina.destacado.foto.ancho > +l.pagina.destacado.foto.alto ? " ancha" : ""}">${foto(l.pagina.destacado.foto)}<div><h2>${esc(l.pagina.destacado.titulo)}</h2><p class="hist">${esc(l.pagina.destacado.texto)}</p><a class="boton" href="${esc(l.pagina.destacado.mensaje ? wa(l.pagina.destacado.mensaje) : l.agenda)}">${esc(l.pagina.destacado.boton)}</a></div></div></section>

${dudas(t("Antes de venir a {c}", { c: l.ciudad }), l.pagina.preguntas)}

<section class="banda"><div><h2>${esc(t("También en Itapúa"))}</h2><ul class="filas">${d.locales.filter(o => o !== l).map(o => `<li><h3><a href="${sub}${ruta(o)}/">${esc(t("Barbería en {c}", { c: o.ciudad }))}</a></h3><p>${esc(o.referencia)}</p></li>`).join("")}<li><h3><a href="${sub}cursos/">${esc(t("Cursos de barbería"))}</a></h3><p>${esc(d.academia.cursos.map(c => c.nombre).join(", "))}.</p></li></ul></div></section>`;

  const cuerpoCursos = () => { const c = d.academia, p = c.pagina; return `
${entrada(p.encabezado, p.texto, `<div class="par"><a class="boton" href="${esc(wa(c.mensaje))}">${esc(t("Consultar fechas y costo"))}</a></div>`, c.fotoTaller)}

<section class="banda" id="lista"><div><h2>${esc(c.subtitulo)}</h2><ul class="filas">${c.cursos.map((x, i) => `<li><h3>${esc(x.nombre)}</h3><div><p>${esc(x.texto)}</p><p>${esc(x.para)}</p><a class="enlace" href="${esc(wa('Hola, me interesa "{c}". ¿Qué fecha, duración y costo tiene?', { c: x.nombre }, { c: original.academia.cursos[i].nombre }))}" aria-label="${esc(t("Consultar por WhatsApp"))}: ${esc(x.nombre)}">${esc(t("Consultar por WhatsApp"))}</a></div></li>`).join("")}</ul></div></section>

<section class="banda"><div class="academia">${foto(c.foto)}<div><h2>${esc(p.formador.titulo)}</h2><p class="hist">${esc(p.formador.texto)}</p><div class="par">${d.locales.map(l => `<a class="enlace" href="${sub}${ruta(l)}/">${esc(t("Local de {c}", { c: l.ciudad }))}</a>`).join("")}</div></div></div></section>

${dudas(t("Antes de anotarte"), p.preguntas)}`; };

  return `<!DOCTYPE html>
<html lang="${idioma.codigo}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(meta.titulo)}</title>
<meta name="description" content="${esc(meta.descripcion)}">
<link rel="canonical" href="${esc(aca)}">
${Object.keys(idiomas).map(i => `<link rel="alternate" hreflang="${i}" href="${esc(url + carpeta(i) + resto)}">`).join("")}<link rel="alternate" hreflang="x-default" href="${esc(url + resto)}">
<meta name="robots" content="${/^s[ií]$/i.test(d.sitio.visibleEnGoogle.trim()) ? "index, follow, max-image-preview:large, max-snippet:-1" : "noindex"}">
<meta name="theme-color" content="${esc(d.colores.fondo)}">
<meta property="og:type" content="website"><meta property="og:locale" content="${idioma.codigo.replace("-", "_")}"><meta property="og:site_name" content="${esc(n.nombre)}">
<meta property="og:title" content="${esc(meta.titulo)}"><meta property="og:description" content="${esc(meta.descripcion)}"><meta property="og:url" content="${esc(aca)}">
<meta property="og:image" content="${esc(abs(id === "es" ? "compartir.jpg" : `compartir-${id}.jpg`))}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${raiz}icono.png" type="image/png"><link rel="apple-touch-icon" href="${raiz}logo.png">
<link rel="preload" href="${raiz}fuentes/archivo.woff2" as="font" type="font/woff2" crossorigin>
<style>
@font-face{font-family:Archivo;src:url(${raiz}fuentes/archivo.woff2) format("woff2");font-weight:100 900;font-stretch:62% 125%;font-display:swap}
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
.idioma{position:relative;border:0}.idioma .saltar{left:-9999px}.idioma svg{flex:none;width:27px;height:18px;border:1px solid var(--linea)}.idioma summary{align-items:center;justify-content:flex-start;gap:8px;min-height:44px;padding:0;font-size:16px;font-weight:600;cursor:pointer}.idioma summary::after{width:8px;height:8px;background:none;margin:-4px 2px 0;border:solid var(--dorado);border-width:0 2px 2px 0;transform:rotate(45deg)}.idioma[open] summary::after{margin-top:4px;transform:rotate(225deg)}
.idioma ul{position:absolute;right:0;top:100%;min-width:200px;padding:6px 0;background:var(--fondo);border:1px solid var(--linea)}.idioma li a{display:flex;align-items:center;gap:10px;min-height:46px;padding:0 16px;text-decoration:none}.idioma b{min-width:26px;font-weight:600}.idioma [aria-current]{color:var(--claro)}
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
.tipo{color:var(--suave)}.estado{min-height:1.6em;margin:14px 0 22px}.estado::before{content:"";display:inline-block;width:.55em;height:.55em;margin-right:.6em;border-radius:50%;border:1px solid var(--suave)}.estado.si::before{background:var(--dorado);border-color:var(--dorado)}
address{font-style:normal;font-size:19px;line-height:1.5}table{width:100%;border-collapse:collapse;margin:26px 0;font-variant-numeric:tabular-nums}th,td{padding:14px 0;border-top:1px solid var(--linea);text-align:left;vertical-align:top;font-weight:400}th{color:var(--suave)}td{text-align:right}td span{display:block}
.local .par{margin-top:auto;padding-top:30px;align-items:center;column-gap:26px}.mapa{width:100%;aspect-ratio:4/3;border:0;filter:grayscale(1)}.local .mapa{margin-top:auto}.local .mapa+.par{margin-top:0}.enlace{display:inline-flex;align-items:center;min-height:44px}
.filas{margin-top:clamp(36px,5vw,64px)}.filas>*{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);gap:8px 32px;padding:26px 0;border-top:1px solid var(--linea)}.filas p,.filas dd{color:var(--suave);max-width:36em}.filas b{font-weight:500;text-align:right}
.fotos{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);gap:clamp(12px,2vw,32px);margin-top:clamp(20px,3vw,40px)}.fotos .foto{height:clamp(220px,38vw,500px)}
.academia{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);gap:40px 32px;align-items:end}.academia .foto{width:min(300px,100%);aspect-ratio:223/300}.academia .foto img{object-position:top}.hist{margin:26px 0 34px;max-width:34em;color:var(--suave);font-size:19px}.ancha .foto{width:100%;aspect-ratio:4/3}.par:has(.enlace){align-items:center;column-gap:26px}
.cab [aria-current]{color:var(--claro);text-decoration:underline}.entrada{padding-top:clamp(28px,5vw,72px)}.entrada>div,.visita{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:40px clamp(40px,6vw,96px);align-items:center}.entrada h1{font-size:clamp(40px,5vw,76px)}.entrada .foto{aspect-ratio:4/3}.miga{margin-bottom:22px;color:var(--suave);font-size:16px}.miga a{display:inline-flex;min-height:44px;align-items:center}.intro{margin:24px 0 30px;max-width:32em;color:var(--suave);font-size:clamp(17px,1.35vw,20px)}
.dudas{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);gap:32px}details{border-top:1px solid var(--linea)}summary{display:flex;justify-content:space-between;gap:20px;padding:20px 0;cursor:pointer;list-style:none;font-size:19px;line-height:1.35}summary::-webkit-details-marker{display:none}summary::after{content:"";flex:none;width:15px;height:15px;margin-top:5px;background:linear-gradient(var(--dorado),var(--dorado)) 50%/15px 1.5px no-repeat,linear-gradient(var(--dorado),var(--dorado)) 50%/1.5px 15px no-repeat;transition:transform .25s}[open]>summary::after{transform:rotate(45deg)}summary:hover{color:var(--claro)}details p{padding:0 36px 24px 0;color:var(--suave);max-width:38em}
.corte{position:relative;height:clamp(56px,8vw,110px);margin-top:clamp(72px,10vw,150px)}
.pie{padding-block:48px 56px}.pie>div{display:grid;grid-template-columns:1.3fr 1fr 1fr;gap:32px}.pie p{color:var(--suave)}.pie a{display:inline-flex;min-height:44px;align-items:center}.pie h2{font-size:19px;letter-spacing:0;font-stretch:108%;margin-bottom:6px}
.redes{display:flex;flex-wrap:wrap;gap:12px;margin-top:14px}.pie .icono{width:48px;height:48px;justify-content:center;border:1px solid var(--dorado);color:var(--dorado);transition:background .2s,color .2s}.icono svg{width:22px;height:22px;fill:currentColor}.pie .icono:hover{background:var(--dorado);color:#000}.pie a{position:relative}
.credito{grid-column:1/-1;padding-top:20px;border-top:1px solid var(--linea);font-size:16px}.pie .credito a{display:inline;color:var(--texto)}
.fija{display:none}
@media(max-width:820px){.cab nav{gap:22px}.academia,.dudas,.pie>div{grid-template-columns:minmax(0,1fr)}.academia .foto{width:min(240px,64%)}.entrada>div,.visita{grid-template-columns:minmax(0,1fr)}.ancha .foto{width:100%}.dicho>*{max-width:600px}.portada{min-height:min(980px,calc(100svh - 72px))}}
@media(max-width:640px){body{padding-bottom:calc(69px + env(safe-area-inset-bottom,0px))}.cab{flex-wrap:wrap;gap:0;padding-top:6px}.cab>a{padding:6px 0}.cab nav{order:1;width:100%;justify-content:space-between;gap:12px}.cab nav a{padding:9px 0}.entrada .boton{width:100%}html{scroll-padding-top:110px}.pelo path:nth-child(even){display:none}.pelo{stroke-width:1.3}.portada .pelo{inset:auto 0 0;height:54%}.locales{grid-template-columns:minmax(0,1fr);gap:72px}.local .boton{width:100%}.filas>*{grid-template-columns:minmax(0,1fr)}.filas.precio>*{grid-template-columns:1fr auto}.fotos{grid-template-columns:minmax(0,1fr)}.fotos .foto{height:auto;aspect-ratio:4/3}.portada{min-height:calc(100svh - 168px)}.dicho{padding-top:28px}.dicho p{margin:18px 0 0}.dicho .par{display:none}
.fija{position:fixed;z-index:6;inset:auto 0 0;display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);gap:8px;padding:8px 12px calc(8px + env(safe-area-inset-bottom,0px));background:var(--fondo);border-top:1px solid var(--linea)}.fija .boton{padding:8px 4px;font-size:clamp(12px,3.8vw,14.5px);white-space:nowrap}}
</style>
<script src="${raiz}libs/gsap.min.js" defer></script><script src="${raiz}libs/ScrollTrigger.min.js" defer></script>
<script type="application/ld+json">${guion(ld)}</script>
</head>
<body>
<a class="saltar" href="#contenido">${esc(t("Ir al contenido"))}</a>
<header class="cab"><a href="${pagina ? inicio : "#contenido"}"><img class="logo" src="${esc(raiz + d.logo.archivo)}" alt="${esc(n.nombre)}" width="${esc(d.logo.ancho)}" height="${esc(d.logo.alto)}"></a><nav aria-label="${esc(t("Principal"))}">${d.locales.map(l => `<a href="${sub}${ruta(l)}/"${actual(ruta(l))}>${esc(l.ciudad)}</a>`).join("")}<a href="${sub}cursos/"${actual("cursos")}>${esc(t("Cursos"))}</a><a href="#preguntas">${esc(t("Preguntas"))}</a></nav><details class="idioma"><summary>${bandera(idioma)}${id.toUpperCase()}<span class="saltar"> ${esc(t("Cambiar idioma"))}</span></summary><ul>${Object.entries(idiomas).map(([i, x]) => `<li><a href="${raiz + carpeta(i) + resto || "./"}" lang="${x.codigo}" hreflang="${i}"${i === id ? ' aria-current="true"' : ""}>${bandera(x)}<b>${i.toUpperCase()}</b> ${esc(x.nombre)}</a></li>`).join("")}</ul></details></header>
<main id="contenido">${local ? cuerpoLocal(local) : cursos ? cuerpoCursos() : `
<section class="portada"><svg class="pelo" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true">${pelo(d.colores, 240, t => 26 + 860 * t ** 2.6)}</svg><div class="dicho"><h1>${esc(d.portada.titulo)}</h1><p>${esc(d.portada.texto)}</p><div class="par">${d.locales.map((l, i) => i ? reservar(l).replace('"boton"', '"boton linea"') : reservar(l)).join("")}</div></div></section>

<section class="banda" id="locales" aria-label="${esc(t("Locales y horarios"))}"><div class="locales">${d.locales.map(l => `
<article class="local" id="${esc(ruta(l))}">${foto(l.foto)}
<h2>${esc(l.ciudad)}</h2><p class="tipo">${esc(l.tipo)}</p>
${estado(l)}
${direccion(l)}
${horario(l)}
${mapa(l)}
<div class="par">${reservar(l)}<a class="enlace" href="${ruta(l)}/">${esc(t("Más sobre {c}", { c: l.ciudad }))}</a></div></article>`).join("")}</div></section>

<section class="banda" id="turno"><div><h2>${esc(d.turno.titulo)}</h2><ul class="filas">${d.turno.pasos.map(p => `<li><h3>${esc(p.nombre)}</h3><p>${esc(p.texto)}</p></li>`).join("")}</ul>${d.turno.foto.archivo || d.turno.fotoLavado.archivo ? `<div class="fotos">${foto(d.turno.foto)}${foto(d.turno.fotoLavado)}</div>` : ""}</div></section>
${d.precios.length ? `<section class="banda" id="precios"><div><h2>${esc(t("Precios"))}</h2><ul class="filas precio">${d.precios.map(p => `<li><h3>${esc(p.nombre)}</h3><b>${esc(p.precio)}</b></li>`).join("")}</ul></div></section>` : ""}
<section class="banda" id="cursos"><div><div class="academia">${foto(d.academia.foto)}<div><h2>${esc(d.academia.titulo)}</h2><p class="hist">${esc(d.academia.historia)}</p><div class="par"><a class="boton" href="cursos/">${esc(t("Ver los cursos"))}</a><a class="enlace" href="${esc(wa(d.academia.mensaje))}">${esc(t("Consultar por WhatsApp"))}</a></div></div></div></div></section>

${dudas(d.preguntas.titulo, d.preguntas.lista)}`}
</main>
<div class="corte"><svg class="pelo" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true">${pelo(d.colores, 240, () => 620)}</svg></div>
<footer class="banda pie"><div><div><img class="logo" src="${esc(raiz + d.logo.archivo)}" alt="${esc(n.nombre)}" width="${esc(d.logo.ancho)}" height="${esc(d.logo.alto)}" loading="lazy"><a href="tel:+${tel}">${esc(n.telefono)}</a><ul class="redes" aria-label="${esc(t("Redes sociales"))}">${[{ nombre: "WhatsApp", enlace: `https://wa.me/${tel}` }, ...n.redes].map(r => `<li>${afuera(t, r.enlace, r.nombre, ICONOS[r.nombre.toLowerCase()])}</li>`).join("")}</ul></div>${d.locales.map(l => `<div><h2><a href="${sub}${ruta(l)}/">${esc(l.ciudad)}</a></h2><p>${l.calle ? esc(l.calle) + ". " : ""}${esc(l.referencia)}</p><a href="${esc(l.mapa)}">${esc(t("Ver en el mapa"))}</a></div>`).join("")}<p class="credito">${esc(t("Desarrollado por"))} ${afuera(t, d.credito.enlace, d.credito.nombre)}</p></div></footer>
<div class="fija">${local ? `${reservar(local)}<a class="boton linea" href="${esc(local.mapa)}">${esc(t("Cómo llegar"))}</a>` : cursos ? `<a class="boton" href="${esc(wa(d.academia.mensaje))}">${esc(t("Consultar fechas y costo"))}</a>` : d.locales.map((l, i) => `<a class="boton${i ? " linea" : ""}" href="${esc(l.agenda || wa(l.mensaje))}">${esc(t("Reservar en {c}", { c: l.ciudad }))}</a>`).join("")}</div>
<script>
{
// Paraguay usa UTC-3 todo el año
const a=new Date(Date.now()-108e5),dia=a.getUTCDay(),min=a.getUTCHours()*60+a.getUTCMinutes(),m=h=>{const[x,y]=h.split(":");return x*60+ +y},c=h=>h.replace(/^0/,""),D=${guion(DIAS.map(x => t(x)))},T=${guion([t("Abierto hasta las {h}, salvo feriados"), t("Cerrado. Abre hoy a las {h}"), t("Cerrado. Abre mañana a las {h}"), t("Cerrado. Abre el {d} a las {h}")])};
for(const e of document.querySelectorAll("[data-semana]")){const s=Object.fromEntries(JSON.parse(e.dataset.semana)),t=(s[dia]||[]).find(([x,y])=>min>=m(x)&&min<m(y));
if(t){e.textContent=T[0].replace("{h}",c(t[1]));e.classList.add("si");continue}
for(let i=0;i<8;i++){const p=(s[(dia+i)%7]||[]).find(([x])=>i||m(x)>min);if(p){e.textContent=T[Math.min(i,2)+1].replace("{d}",D[(dia+i)%7]).replace("{h}",c(p[0]));break}}}
const idioma=document.querySelector(".idioma");
addEventListener("click",e=>{if(!idioma.contains(e.target))idioma.open=false});
idioma.addEventListener("keydown",e=>{if(e.key==="Escape"&&idioma.open){idioma.open=false;idioma.firstElementChild.focus()}});
}
// Animaciones. Nada queda oculto si GSAP no carga o si se pidió menos movimiento.
addEventListener("DOMContentLoaded",()=>{
if(!window.gsap||!window.ScrollTrigger)return;
gsap.registerPlugin(ScrollTrigger);
gsap.matchMedia().add("(prefers-reduced-motion:no-preference)",()=>{
const pelos=gsap.utils.toArray(".portada .pelo path"),svg=document.querySelector(".portada .pelo"),vivo=new Map();
if(svg){
// Crece de corto a largo; al bajar, se corta
gsap.from(pelos,{scaleY:0,duration:1.5,ease:"expo.out",stagger:{amount:.7}});
gsap.to(svg,{scaleY:.12,transformOrigin:"50% 100%",ease:"none",scrollTrigger:{trigger:".portada",start:"top top+=72",end:"bottom 35%",scrub:.6}})}
gsap.from(".corte .pelo",{scaleY:.15,transformOrigin:"50% 100%",ease:"none",scrollTrigger:{trigger:".corte",start:"top bottom",end:"bottom 80%",scrub:.6}});
// El puntero peina
const peinar=e=>{const r=svg.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*pelos.length,d=Math.sign(e.movementX)||1;
for(let i=Math.max(0,Math.floor(x-9));i<Math.min(pelos.length,x+9);i++){vivo.get(i)?.kill();vivo.set(i,gsap.timeline().to(pelos[i],{skewX:-d*(5-Math.abs(i-x)*.5),duration:.18,ease:"power2.out"}).to(pelos[i],{skewX:0,duration:1.5,ease:"elastic.out(1,.35)"}))}};
if(svg&&matchMedia("(hover:hover)").matches)document.querySelector(".portada").addEventListener("pointermove",peinar);
for(const e of document.querySelectorAll("main .banda h2"))gsap.from(e,{y:46,opacity:.2,duration:1,ease:"expo.out",scrollTrigger:{trigger:e,start:"top 92%"}});
for(const e of document.querySelectorAll(".foto img"))gsap.fromTo(e,{scale:1.16,yPercent:-4},{scale:1.08,yPercent:4,ease:"none",scrollTrigger:{trigger:e.parentNode,start:"top bottom",end:"bottom top",scrub:.5}});
for(const e of document.querySelectorAll(".filas"))gsap.from(e.children,{y:28,duration:.9,ease:"expo.out",stagger:.08,scrollTrigger:{trigger:e,start:"top 90%"}});
return()=>document.querySelector(".portada")?.removeEventListener("pointermove",peinar)
})});
</script>
</body>
</html>
`;
};
}
