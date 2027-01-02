# Pruebas

Resultados del 2 de enero de 2027, con las catorce demostraciones. Todo se ejecutó sobre la compilación local. Tras publicar se repitió `portfolio-y-marca.spec.ts` sobre la web pública: 65 superadas, 16 omitidas por repetidas.

| Prueba | Resultado |
| --- | --- |
| `astro check` | 0 errores, 0 avisos |
| Enlaces, anclas y recursos internos | 309 páginas, 30840 referencias, 0 errores |
| Textos sin traducir | Ninguno en 155 páginas |
| Playwright en escritorio, tableta y móvil | 1889 superadas. Otras 1282 combinaciones se omiten porque ya se recorren en escritorio |
| Valdecal antes y después | 36 capturas sin diferencias visibles, con el botón flotante y la maqueta 3D ocultos |

Las pruebas de página comprueban carga, consola sin errores, ausencia de desbordamiento horizontal y metadatos. En las páginas principales se pasa axe con las reglas WCAG 2.2 AA. Las automáticas no cubren todos los criterios, así que no equivalen a una certificación.

`texto.spec.ts` busca, en español e inglés y a seis anchos de pantalla, palabras partidas en los titulares y fotografías que tapen texto.

Los recorridos prueban reservas, visitas, carritos y compras simuladas, y que ninguna demostración envía datos. También recomendador, configurador, comparador, simulador, favoritos, presentación, presupuesto e inglés.

`portfolio-y-marca.spec.ts` cubre las dos demostraciones únicas: filtros, tema, currículum en los dos idiomas, las seis miniaturas, agenda, formularios, menú móvil, anchos de 320 a 1920 y su sitio en el catálogo.

## Lighthouse

Orden: rendimiento, accesibilidad, buenas prácticas, SEO. El rendimiento varía algunos puntos entre mediciones.

| Página | Móvil | Escritorio |
| --- | --- | --- |
| `/` | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| `/recomendador/` | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| `/configurador/` | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| `/comparar/` | 100 / 100 / 100 / 100 | 92 / 100 / 100 / 100 |
| `/simulador/` | 92 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| `/en/` | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| `/arquitectura/essential/` | 99 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| `/arquitectura/professional/` | 99 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| `/arquitectura/premium/` | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| `/restaurantes/essential/` | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| `/restaurantes/professional/` | 98 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| `/restaurantes/premium/` | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| `/inmobiliarias/essential/` | 98 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| `/inmobiliarias/professional/` | 99 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| `/inmobiliarias/premium/` | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| `/tiendas/essential/` | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| `/tiendas/professional/` | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| `/tiendas/premium/` | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| `/arquitectura/premium/encargo/` | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| `/restaurantes/professional/carta/` | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| `/inmobiliarias/premium/explorar/` | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| `/tiendas/premium/configurador/` | 99 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| `/portfolio/premium/` | 99 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| `/portfolio/premium/proyectos/marea/` | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| `/marca-personal/premium/` | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |

El comparador y el simulador bajan porque la web que muestran se coloca mientras carga. Permanece oculta hasta que está lista.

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
