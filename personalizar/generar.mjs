// Uso: node generar.mjs  (crea los archivos de ../docs a partir de datos.js e idiomas.js)
import { mkdirSync, writeFileSync } from "node:fs";
import "./datos.js";
import "./idiomas.js";
import "./plantilla.js";
const d = globalThis.datos, a = f => new URL("../docs/" + f, import.meta.url);
const rutas = globalThis.paginas(d);
for (const r of rutas) {
  if (r) mkdirSync(a(r), { recursive: true });
  writeFileSync(a(r ? r + "/index.html" : "index.html"), globalThis.plantilla(d, r));
}
writeFileSync(a("robots.txt"), `# Buscadores y asistentes de IA (OAI-SearchBot, PerplexityBot, Googlebot, etc.) pueden leer todo el sitio.\nUser-agent: *\nAllow: /\n\nSitemap: ${new URL("sitemap.xml", d.sitio.url)}\n`);
writeFileSync(a("sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${rutas.map(r => `<url><loc>${d.sitio.url}${r && r + "/"}</loc><lastmod>${d.sitio.actualizado}</lastmod></url>`).join("")}</urlset>\n`);
for (const [i, textos] of Object.entries(sinTraducir)) console.warn(`Sin traducir en "${i}" (salen en español), agregar en idiomas.js:\n${[...textos].map(x => "  " + JSON.stringify(x)).join("\n")}`);
console.log("Listo: carpeta docs");
