# LWS, León Web Studio

«Tu negocio merece una web a su altura.»

Catálogo de dieciocho webs de demostración: seis sectores con tres niveles cada uno. El visitante las recorre, las compara y prepara su proyecto, en español o en inglés.

**[Abrir el catálogo](https://josemaleon.github.io/web-design-showroom/)** · [English](https://josemaleon.github.io/web-design-showroom/en/)

| Sector | Empresa ficticia | | | |
| --- | --- | --- | --- | --- |
| Arquitectura e interiorismo | Valdecal | [Essential](https://josemaleon.github.io/web-design-showroom/arquitectura/essential/) | [Professional](https://josemaleon.github.io/web-design-showroom/arquitectura/professional/) | [Premium](https://josemaleon.github.io/web-design-showroom/arquitectura/premium/) |
| Restaurantes | Brasa & Olivo | [Essential](https://josemaleon.github.io/web-design-showroom/restaurantes/essential/) | [Professional](https://josemaleon.github.io/web-design-showroom/restaurantes/professional/) | [Premium](https://josemaleon.github.io/web-design-showroom/restaurantes/premium/) |
| Inmobiliarias | Áurea Properties | [Essential](https://josemaleon.github.io/web-design-showroom/inmobiliarias/essential/) | [Professional](https://josemaleon.github.io/web-design-showroom/inmobiliarias/professional/) | [Premium](https://josemaleon.github.io/web-design-showroom/inmobiliarias/premium/) |
| Tiendas online | NÓRDIK | [Essential](https://josemaleon.github.io/web-design-showroom/tiendas/essential/) | [Professional](https://josemaleon.github.io/web-design-showroom/tiendas/professional/) | [Premium](https://josemaleon.github.io/web-design-showroom/tiendas/premium/) |
| Portfolio personal | Daniel Vega | [Essential](https://josemaleon.github.io/web-design-showroom/portfolio/essential/) | [Professional](https://josemaleon.github.io/web-design-showroom/portfolio/professional/) | [Premium](https://josemaleon.github.io/web-design-showroom/portfolio/premium/) |
| Marca personal | Elena Martín | [Essential](https://josemaleon.github.io/web-design-showroom/marca-personal/essential/) | [Professional](https://josemaleon.github.io/web-design-showroom/marca-personal/professional/) | [Premium](https://josemaleon.github.io/web-design-showroom/marca-personal/premium/) |

Herramientas: [recomendador](https://josemaleon.github.io/web-design-showroom/recomendador/), [configurador](https://josemaleon.github.io/web-design-showroom/configurador/), [comparador](https://josemaleon.github.io/web-design-showroom/comparar/), [simulador de pantallas](https://josemaleon.github.io/web-design-showroom/simulador/), [favoritos](https://josemaleon.github.io/web-design-showroom/favoritos/) y [servicios](https://josemaleon.github.io/web-design-showroom/servicios/).

Las empresas, los precios y los productos son inventados. Ninguna demostración envía datos ni cobra nada.

Cada demostración se ve completa, como la web real. El botón de la esquina inferior izquierda cambia de sector y nivel, activa la presentación, guarda, comparte y vuelve al catálogo.

## Cambios habituales desde el iPad

Todo se edita en la web de GitHub: abre el archivo, pulsa el lápiz, cambia el texto entre comillas y pulsa **Commit changes**. La web se vuelve a publicar sola en un par de minutos.

| Quiero cambiar | Archivo |
| --- | --- |
| Nombre, eslogan, colores, contacto y formulario | `src/config/site.ts` |
| Logotipo y sus archivos | `src/brand/geometry.json` y `public/brand/` ([guía de marca](docs/MARCA.md)) |
| Nombre y público de los niveles | `src/config/levels.ts` |
| Textos de cada sector y tabla comparativa | `src/config/catalog.ts` |
| Servicios | `src/config/services.ts` |
| Preguntas del recomendador y funciones del configurador | `src/config/advisor.ts` |
| Método y preguntas del catálogo | `src/pages/index.astro` |
| Contenido de una empresa ficticia | `src/data/<sector>/` |
| Traducción al inglés | `src/i18n/en/` ([guía](docs/IDIOMAS.md)) |

Si cambias un texto en español, cambia también su traducción: la publicación se detiene si falta alguna, y la web anterior sigue en línea.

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
- **Tipografías** Archivo, Albert Sans, Young Serif, Imbue, Mulish, Yeseva One, Hanken Grotesk, Marcellus, Familjen Grotesk, Anybody, Instrument Sans, Ysabeau y Newsreader, alojadas en el propio sitio con licencia SIL OFL.
- **Playwright, axe y Lighthouse** para las pruebas.

## Estructura

```
src/
  brand/        dibujo maestro del logotipo
  config/       identidad, niveles, sectores, catálogo, servicios y recomendador
  data/         empresas ficticias, una carpeta por sector
  demos/        diseño propio de cada demostración (no se comparte entre niveles)
  i18n/         diccionarios y traducción de las páginas
  components/   showroom/ (botón flotante, tabla, formulario) y demo/ (piezas neutras)
  layouts/      estructura del catálogo y de las demostraciones
  pages/        rutas públicas
  scripts/      comportamiento en el navegador
tests/          pruebas funcionales y de accesibilidad
docs/           guías y procedencia de recursos
```

Documentación: [cómo está construida](docs/ARQUITECTURA.md), [diseño](DESIGN.md), [marca](docs/MARCA.md), [idiomas](docs/IDIOMAS.md), [analítica](docs/ANALITICA.md), [nuevos sectores](docs/NUEVOS-SECTORES.md), [recursos y licencias](docs/RECURSOS.md), [pruebas](docs/PRUEBAS.md) y [estado del proyecto](docs/ESTADO.md).

## Desarrollo

```
npm install
npm run dev         # servidor de desarrollo
npm run build       # compila en dist/
npm run preview     # sirve dist/
npm test            # pruebas Playwright
npm run test:links  # enlaces, anclas y recursos
npm run test:i18n   # textos sin traducir
npm run lighthouse  # auditoría (requiere Chrome)
npm run brand       # regenera las variantes del logotipo en public/brand
npm run previews    # regenera las capturas del catálogo (con la vista previa en marcha)
```

## Publicación

Cada cambio en `main` ejecuta `.github/workflows/deploy.yml`. Requiere, una sola vez, **Settings > Pages > Source: GitHub Actions**. La ruta base y el dominio se leen de la configuración de Pages, así que el repositorio se puede renombrar o conectar a un dominio propio sin tocar código.

GitHub Pages sirve para enseñar este catálogo, pero sus condiciones no admiten usarlo como alojamiento de un negocio en línea. Léelo en [límites](docs/ARQUITECTURA.md#límites) antes de darle un uso comercial habitual.
