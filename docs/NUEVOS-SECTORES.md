# Añadir un sector o un nivel

El botón flotante, el simulador, el comparador, los favoritos, el SEO y la publicación reconocen cualquier sector que siga la ruta `/<sector>/<nivel>/`.

1. **Datos.** Crea `src/data/<sector>/` con la empresa y su contenido. Correo terminado en `.example` y teléfonos no reales.
2. **Imágenes.** Guárdalas en `src/assets/<sector>/` en WebP, de unos 2000 px de ancho. Anota su procedencia en [RECURSOS.md](RECURSOS.md).
3. **Diseño.** Crea `src/demos/<sector>/<nivel>/` con su propia hoja de estilos. Cada nivel necesita composición, navegación y funciones propias: no basta con cambiar colores.
4. **Páginas.** Crea `src/pages/<sector>/<nivel>/` dentro de la plantilla del sector, con `sector` y `level`.
5. **Registro.** Añade el sector en `src/config/sectors.ts`. En `available`, solo los niveles publicados. Con **uno solo**, la categoría se muestra como demostración única: sin tabla, sin selector de nivel en el botón flotante y fuera del comparador. Portfolio y marca personal son así.
6. **Catálogo.** En `src/config/catalog.ts` escribe la introducción, para quién es cada nivel, sus funciones y la tabla de diferencias (`comparison` sobra en las categorías únicas). Anuncia solo lo que la demostración hace de verdad.
7. **Recomendador y configurador.** En `src/config/advisor.ts`, añade el tipo de negocio y asigna el sector a las funciones que le correspondan.
8. **Inglés.** Crea `src/i18n/en/<sector>.json` y sigue [IDIOMAS.md](IDIOMAS.md). Añade el identificador a las dos listas de `scripts/i18n.mjs`.
9. **Capturas.** `npm run previews -- <sector>` genera las imágenes del catálogo y las de compartir. Si solo tiene nivel Premium, añádelo antes a `single` en `scripts/capture-previews.mjs`.
10. **Pruebas.** Añade las páginas principales a `tests/rutas.ts` y los recorridos a `tests/demos.spec.ts`.

Para añadir un **nivel nuevo**, empieza por `src/config/levels.ts`. El tipo de datos obliga a completarlo en el catálogo de cada sector; las reglas del recomendador se ajustan en `src/scripts/showroom/recommend.ts`.
