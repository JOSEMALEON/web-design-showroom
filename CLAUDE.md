# Guía para trabajar en este repositorio

- Lee `DESIGN.md` antes de tocar la interfaz y respeta su lista de descartados.
- La identidad comercial solo se cambia en `src/config/site.ts`; los niveles, en `src/config/levels.ts`.
- Los enlaces internos pasan siempre por `url()` de `src/lib/url.ts`: el sitio vive en una subruta.
- Sin precios ni referencias a costes en textos públicos.
- Los formularios de las demostraciones nunca envían datos.
- El repositorio es público: ninguna credencial ni más datos personales que el contacto que el titular ha decidido mostrar en `site.ts`.
- Cada texto público nuevo necesita traducción en `src/i18n/en/`; ver `docs/IDIOMAS.md`.
- El catálogo (`src/config/catalog.ts`) solo anuncia funciones que la demostración tiene.
- **Empieza por `docs/ESTADO.md`**: qué está hecho, qué falta y las condiciones del titular. Actualízalo al terminar.
- Trabaja en una rama. Subir a `main` publica la web y necesita la autorización del titular.
- Antes de publicar: `npm run check && npm run build && npm run test:links && npm run test:i18n && npm test`.
