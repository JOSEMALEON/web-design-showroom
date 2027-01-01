# Pruebas

Resultados del 1 de enero de 2027, fase 2. Playwright y Lighthouse se ejecutaron sobre la web publicada en GitHub Pages; las demás, sobre la misma compilación.

| Prueba | Resultado |
| --- | --- |
| `astro check` | 0 errores, 0 avisos |
| Enlaces, anclas y recursos internos | 291 páginas, 29166 referencias, 0 errores |
| Textos sin traducir | Ninguno en 146 páginas |
| Playwright en escritorio, tableta y móvil | 1635 superadas. Otras 1050 combinaciones se omiten porque ya se recorren en escritorio |
| Valdecal antes y después | 36 capturas sin diferencias visibles, con el botón flotante y la maqueta 3D ocultos |

Las pruebas de página comprueban carga, consola sin errores, ausencia de desbordamiento horizontal y metadatos. En las páginas principales se pasa axe con las reglas WCAG 2.2 AA. Las automáticas no cubren todos los criterios, así que no equivalen a una certificación.

`texto.spec.ts` busca, en español e inglés y a seis anchos de pantalla, palabras partidas en los titulares y fotografías que tapen texto.

Los recorridos prueban reservas, visitas, carritos y compras simuladas, y que ninguna demostración envía datos. También recomendador, configurador, comparador, simulador, favoritos, presentación, presupuesto e inglés.

## Lighthouse

Orden: rendimiento, accesibilidad, buenas prácticas, SEO. El rendimiento varía algunos puntos entre mediciones.

| Página | Móvil | Escritorio |
| --- | --- | --- |
| `/` | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| `/recomendador/` | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| `/configurador/` | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| `/comparar/` | 95 / 100 / 100 / 100 | 92 / 100 / 100 / 100 |
| `/simulador/` | 93 / 100 / 100 / 100 | 99 / 100 / 100 / 100 |
| `/en/` | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| `/arquitectura/essential/` | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| `/arquitectura/professional/` | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| `/arquitectura/premium/` | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| `/restaurantes/essential/` | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| `/restaurantes/professional/` | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| `/restaurantes/premium/` | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| `/inmobiliarias/essential/` | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| `/inmobiliarias/professional/` | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| `/inmobiliarias/premium/` | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| `/tiendas/essential/` | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| `/tiendas/professional/` | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| `/tiendas/premium/` | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| `/arquitectura/premium/encargo/` | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| `/restaurantes/professional/carta/` | 95 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| `/inmobiliarias/premium/explorar/` | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| `/tiendas/premium/configurador/` | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |

El comparador y el simulador bajan porque la web que muestran se coloca mientras carga. Permanece oculta hasta que está lista. Se midieron de nuevo tras el último ajuste; las demás páginas, justo antes.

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
