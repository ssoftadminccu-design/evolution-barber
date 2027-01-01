# Evolution Barber: web modelo

- `docs/`: la web publicada. HTML, CSS y JavaScript, sin servidor ni base de datos.
- Páginas: portada, una por local (`docs/obligado/`, `docs/hohenau/`) y `docs/cursos/`. Las crea `generar.mjs`; los textos propios de cada una están en `pagina`, dentro de `datos.js`.
- Idiomas: español en la raíz, y `docs/en/`, `docs/de/` y `docs/pt/` con las mismas páginas. Las traducciones y las banderas están en `personalizar/idiomas.js`. Si se cambia un texto en `datos.js` y falta su traducción, sale en español y `generar.mjs` lo avisa.
- `personalizar/editor.html`: doble clic para cambiar colores, textos, horarios, precios y fotos viendo el resultado. No se sube al hosting.
- `personalizar/datos.js`: los mismos datos, para editar a mano. Después: `node generar.mjs`.

## Publicar en GitHub Pages
1. Subir todo el contenido de esta carpeta a la raíz de un repositorio. Con el plan gratuito de GitHub tiene que ser público.
2. En el repositorio: Settings > Pages > Deploy from a branch > `main` y carpeta `/docs`.
3. La dirección configurada es https://ssoftadminccu-design.github.io/evolution-barber/. Si se usa un dominio propio, cambiarla en `sitio.url` y volver a generar.

## Para usarla con otra barbería
1. Cambiar `sitio.url` por el dominio definitivo. De ahí salen la URL canónica y los datos estructurados.
2. Cambiar nombre, teléfono, locales y textos.
3. Copiar las fotos en `docs/fotos/` y escribir su nombre en el editor. Si un campo de foto está vacío, la web se ve completa igual.
4. Reemplazar `compartir.jpg`, `compartir-en.jpg`, `compartir-de.jpg` y `compartir-pt.jpg` (1200 × 630, imagen al compartir el enlace), `logo.png` (512 × 512, datos estructurados), `icono.png` (192 × 192, pestaña) y el logo de la cabecera.
5. Con Node, `node generar.mjs` también rehace `robots.txt` y `sitemap.xml`. Sin Node, cambiar a mano el dominio en esos dos archivos.

## Al publicar
- La web está oculta de los buscadores (`noindex`) mientras sea una propuesta. Al pasar al hosting definitivo, poner `visibleEnGoogle: "si"` en `datos.js`, cambiar `sitio.url` y volver a generar. No bloquearla en `robots.txt`: los buscadores tienen que poder leer el `noindex`.
- `robots.txt` solo funciona en la raíz del dominio (`dominio.com/robots.txt`), no en una subcarpeta.
- Dar de alta el sitio en Google Search Console y en Bing Webmaster Tools, y enviar el sitemap.
- Crear o completar el Perfil de Empresa en Google de cada local, con el mismo nombre, teléfono y horario que la web.
- Revisar que el hosting o su firewall no bloquee a OAI-SearchBot (ChatGPT) ni a PerplexityBot.
- No hay `llms.txt`: Google indica que no lo usa.
- No hay reseñas ni precios porque la web original no los tenía. Al tener precios reales, se cargan en `precios` y la sección aparece sola.

Tipografía: Archivo, licencia SIL OFL (incluida en `docs/fuentes`).

Animaciones: GSAP 3.15.1 y ScrollTrigger, copiados en `docs/libs` (licencia estándar sin costo de GSAP). Si no cargan, la web se ve completa, sin movimiento. También se apagan si el visitante pidió menos movimiento en su dispositivo.
