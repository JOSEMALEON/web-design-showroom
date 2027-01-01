# Pruebas

Resultados del 1 de enero de 2027, con la marca LWS. Las pruebas de Playwright y Lighthouse se ejecutaron sobre la web publicada en GitHub Pages; las demás, sobre la misma compilación.

| Prueba | Resultado |
| --- | --- |
| `astro check` | 0 errores, 0 avisos |
| Compilación | 34 páginas |
| Enlaces, anclas y recursos internos | 2982 referencias, 0 errores |
| Playwright en escritorio, tableta y móvil | 166 superadas, 2 omitidas (prueba de teclado, solo se ejecuta en escritorio) |

Las pruebas de página comprueban, en las 34 páginas y los tres tamaños, carga correcta, consola sin errores, ausencia de desbordamiento horizontal y metadatos. En diez páginas representativas se pasa axe con las reglas WCAG 2.2 AA. Las automáticas no cubren todos los criterios WCAG, así que no equivalen a una certificación.

## Lighthouse

Orden: rendimiento, accesibilidad, buenas prácticas, SEO.

| Página | Móvil | Escritorio |
| --- | --- | --- |
| Catálogo | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| Essential | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| Professional | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| Premium | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| Premium, obra | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| Premium, configurador | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |

## Sin comprobar

- **Safari real.** Las pruebas emulan el tamaño y el tacto de iPad y iPhone con Chromium, no con el motor de Safari. Conviene recorrer la web en un iPad.
- **Entrega real de una solicitud.** Las pruebas comprueban que se abre el enlace correcto de WhatsApp o correo con el texto completo, no que el mensaje llegue.
- **Lector de pantalla** con una persona usuaria.

## Avisos conocidos

`npm audit` señala 5 avisos en `svgo` y sus dependencias. Son herramientas de compilación de Astro, no llegan al navegador y aquí no procesan archivos ajenos. La corrección automática propuesta retrocede de versión Astro, así que se espera a su actualización.

## Repetirlas sobre la web publicada

```
TEST_URL=https://<usuario>.github.io/web-design-showroom/ npm test
```
