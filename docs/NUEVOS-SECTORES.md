# Añadir un sector

La barra, el simulador, el modo presentación, el SEO y la publicación funcionan solos en cualquier sector que siga la ruta `/<sector>/<nivel>/`.

1. **Datos.** Copia `src/data/arquitectura/` a `src/data/<sector>/` y sustituye empresa, servicios y contenido. Usa un correo terminado en `.example` y teléfonos no reales.
2. **Imágenes.** Guárdalas en `src/assets/<sector>/` en WebP, de unos 2000 px de ancho, y adapta la ruta y los textos alternativos en `images.ts`. Anota su procedencia en `docs/RECURSOS.md`.
3. **Diseño.** Crea `src/demos/<sector>/<nivel>/` con su propia hoja de estilos. No reutilices la de otro sector: cada demostración debe tener dirección visual propia.
4. **Páginas.** Crea `src/pages/<sector>/<nivel>/index.astro` dentro de `DemoLayout`, con `sector` y `level`.
5. **Registro.** Añade el sector en `src/config/sectors.ts`. En `available` indica solo los niveles publicados. El orden decide cuál abre el catálogo (`featuredSector`).
6. **Capturas.** `npm run previews -- <sector>` genera las imágenes del catálogo y de Open Graph.
7. **Pruebas.** `npm test` recorre automáticamente todas las páginas nuevas.

Los componentes `Img.astro` y `ValdecalLogo.astro` leen los datos de arquitectura; para otro sector, duplica esos dos archivos pequeños y cambia la importación.

El catálogo muestra hoy un sector. Cuando haya varios, la lista `sectors` ya contiene nombre, descripción y niveles para pintar un selector en `src/pages/index.astro`.
