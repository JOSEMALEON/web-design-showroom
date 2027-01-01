# LWS, León Web Studio

«Tu negocio merece una web a su altura.»

Una empresa ficticia, Valdecal, resuelta en tres niveles de web para que un cliente pueda recorrerlos, compararlos y decidir.

| Página | Ruta |
| --- | --- |
| Catálogo | [https://josemaleon.github.io/web-design-showroom/](https://josemaleon.github.io/web-design-showroom/) |
| Essential | [/arquitectura/essential/](https://josemaleon.github.io/web-design-showroom/arquitectura/essential/) |
| Professional | [/arquitectura/professional/](https://josemaleon.github.io/web-design-showroom/arquitectura/professional/) |
| Premium | [/arquitectura/premium/](https://josemaleon.github.io/web-design-showroom/arquitectura/premium/) |

Cada demostración se ve completa, como la web real. El botón de la esquina inferior izquierda cambia de nivel, vuelve al catálogo y comparte el enlace.

## Cambios habituales desde el iPad

Todo se edita en la web de GitHub: abre el archivo, pulsa el lápiz, cambia el texto entre comillas y pulsa **Commit changes**. La web se vuelve a publicar sola en un par de minutos.

| Quiero cambiar | Archivo |
| --- | --- |
| Nombre, eslogan, colores, contacto y formulario | `src/config/site.ts` |
| Logotipo y sus archivos | `src/brand/geometry.json` y `public/brand/` ([guía de marca](docs/MARCA.md)) |
| Textos de los niveles y tabla comparativa | `src/config/levels.ts` |
| Servicios, método y preguntas del catálogo | `src/pages/index.astro` |
| Contenido de la empresa ficticia | `src/data/arquitectura/` |

### Formulario de presupuesto

El visitante elige si envía su solicitud por **WhatsApp** o por **correo**: se abre la aplicación con el texto redactado y él la manda. El número y el correo están en `contact`, dentro de `src/config/site.ts`; si vacías uno, su botón desaparece.

Si prefieres que se envíe sola desde la web, activa un servicio de formularios:

1. Crea una cuenta en un servicio de formularios compatible, por ejemplo Web3Forms o Formspree, y revisa sus condiciones y límites actuales.
2. En `src/config/site.ts`, dentro de `forms`:
   - Web3Forms: `provider: 'web3forms'` y `accessKey: 'tu-clave-pública'`.
   - Formspree: `provider: 'formspree'` y `endpoint: 'https://formspree.io/f/tu-código'`.
   - Otro: `provider: 'custom'` y `endpoint` con una URL que acepte JSON por POST.
3. Completa `legal` y revisa la página de privacidad con tu asesor antes de recoger datos reales.

La política de seguridad de la página permite automáticamente solo el dominio que configures.

## Tecnología

- **Astro**: genera HTML estático, encaja con GitHub Pages y no envía JavaScript salvo donde hay interacción.
- **TypeScript** sin frameworks de interfaz. La maqueta 3D es WebGL 2 propio (sin Three.js) y se dibuja en un *worker*.
- **Tipografías** Archivo, Albert Sans, Young Serif e Imbue, alojadas en el propio sitio con licencia SIL OFL.
- **Playwright, axe y Lighthouse** para las pruebas.

## Estructura

```
src/
  brand/        dibujo maestro del logotipo
  config/       identidad, niveles y registro de sectores
  data/         empresas ficticias, una carpeta por sector
  demos/        diseño propio de cada demostración (no se comparte entre niveles)
  components/   showroom/ (botón flotante, tabla, formulario) y demo/ (piezas neutras)
  layouts/      estructura del catálogo y de las demostraciones
  pages/        rutas públicas
tests/          pruebas funcionales y de accesibilidad
docs/           guías y procedencia de recursos
```

Más información: [guía de marca](docs/MARCA.md), [DESIGN.md](DESIGN.md), [nuevos sectores](docs/NUEVOS-SECTORES.md), [recursos y licencias](docs/RECURSOS.md) y [pruebas](docs/PRUEBAS.md).

## Desarrollo

```
npm install
npm run dev         # servidor de desarrollo
npm run build       # compila en dist/
npm run preview     # sirve dist/
npm test            # pruebas Playwright
npm run test:links  # enlaces, anclas y recursos
npm run lighthouse  # auditoría (requiere Chrome)
npm run brand       # regenera las variantes del logotipo en public/brand
npm run previews    # regenera las capturas del catálogo
```

## Publicación

Cada cambio en `main` ejecuta `.github/workflows/deploy.yml`. Requiere, una sola vez, **Settings > Pages > Source: GitHub Actions**. La ruta base y el dominio se leen de la configuración de Pages, así que el repositorio se puede renombrar o conectar a un dominio propio sin tocar código.
