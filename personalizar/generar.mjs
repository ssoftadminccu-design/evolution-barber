// Uso: node generar.mjs  (crea los archivos de ../sitio a partir de datos.js)
import { writeFileSync } from "node:fs";
import "./datos.js";
import "./plantilla.js";
const d = globalThis.datos, a = f => new URL("../docs/" + f, import.meta.url);
writeFileSync(a("index.html"), globalThis.plantilla(d));
writeFileSync(a("robots.txt"), `# Buscadores y asistentes de IA (OAI-SearchBot, PerplexityBot, Googlebot, etc.) pueden leer todo el sitio.\nUser-agent: *\nAllow: /\n\nSitemap: ${new URL("sitemap.xml", d.sitio.url)}\n`);
writeFileSync(a("sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${d.sitio.url}</loc><lastmod>${d.sitio.actualizado}</lastmod></url></urlset>\n`);
console.log("Listo: carpeta docs");
