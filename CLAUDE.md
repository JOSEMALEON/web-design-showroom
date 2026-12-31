# Guía para trabajar en este repositorio

- Lee `DESIGN.md` antes de tocar la interfaz y respeta su lista de descartados.
- La identidad comercial solo se cambia en `src/config/site.ts`; los niveles, en `src/config/levels.ts`.
- Los enlaces internos pasan siempre por `url()` de `src/lib/url.ts`: el sitio vive en una subruta.
- Sin precios ni referencias a costes en textos públicos.
- Los formularios de las demostraciones nunca envían datos.
- El repositorio es público: ningún dato personal ni credencial.
- Antes de publicar: `npm run check && npm run build && npm run test:links && npm test`.
