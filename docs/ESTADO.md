# Estado del proyecto

Punto de partida para continuar en una sesión nueva. Actualizado el 2 de enero de 2027.

## Resumen

- **Qué es.** El catálogo de LWS, León Web Studio: dieciocho webs de demostración, seis sectores con tres niveles cada uno, en español e inglés.
- **Dónde está.** Publicado en <https://josemaleon.github.io/web-design-showroom/> desde `main`. No hay trabajo a medias en ninguna rama.
- **Última entrega.** Niveles que faltaban en Portfolio y Marca personal, comprobados también en la web pública.
- **Coste.** La última entrega, 0 €. La web no usa servicios de pago, cuentas externas ni claves. Las fotografías de entregas anteriores se generaron con créditos de la cuenta de Eviolite del titular ([RECURSOS.md](RECURSOS.md)).

## Hecho

| Demostración | Essential | Professional | Premium |
| --- | --- | --- | --- |
| Arquitectura: Valdecal | Una página | Proyectos, servicios, estudio, diario y contacto | Obras, maqueta 3D y encargo por pasos |
| Restaurantes: Brasa & Olivo | Carta completa y solicitud de mesa | Buscador y alérgenos, ficha de cada plato, eventos y reserva | Platos que giran, degustación a medida y mesa elegida en el plano |
| Inmobiliarias: Áurea Properties | Viviendas en una página y petición de información | Buscador con filtros, fichas, favoritas y visita | Mapa propio, afinidad, planos, paseo fotográfico y comparador |
| Tiendas: NÓRDIK | Catálogo, carrito y compra en un paso | Filtros, variantes, favoritos y compra en tres pasos | Butaca configurable, colecciones y comparador |
| Portfolio: Daniel Vega | Tres proyectos, currículum y formulario | Seis casos de estudio, línea temporal y tabla de herramientas | Seis proyectos que se prueban, buscador y consola |
| Marca personal: Elena Martín | Carta de presentación | Método interactivo y agenda | Corrector de frases, diagnóstico y reserva por pasos |

Todas las reservas, compras y formularios son simulados y terminan en el navegador.

| Plataforma | Estado |
| --- | --- |
| Catálogo, botón flotante, presentación, favoritos | Hecho |
| Recomendador, configurador, comparador y simulador | Hecho |
| Servicios y presupuesto por WhatsApp o correo | Hecho |
| Español e inglés, con control automático de textos sin traducir | Hecho |
| Analítica | Preparada y desactivada |

El detalle de cada función está en [ARQUITECTURA.md](ARQUITECTURA.md); el diseño, en [DESIGN.md](../DESIGN.md); las pruebas, en [PRUEBAS.md](PRUEBAS.md).

## Decisiones que conviene conocer

- **Clasificación de las dos demostraciones originales.** El portfolio de Daniel cumplía doce de los catorce rasgos de Premium: se quedó en ese nivel y se añadió lo que faltaba, buscador y consola. La página de Elena cumplía Professional entero y solo dos rasgos de Premium: pasó a `/marca-personal/professional/`. `/marca-personal/premium/` sigue abriendo, ahora con la nueva.
- **Cada nivel tiene su propio diseño.** Comparten persona, datos y piezas funcionales, nunca la composición.
- **El corrector de Elena es una lista de expresiones** por idioma, no inteligencia artificial. Se amplía en `src/scripts/marca-personal/pencil.ts`.
- **La última entrega no añadió dependencias.** Las fotografías en blanco y negro de Elena Premium son las mismas, tratadas con CSS.

## Pendiente

### Decide el titular

- **Alojamiento y dominio.** GitHub Pages no admite alojar un negocio en línea. Antes de usar la web como canal comercial habitual, valorar otro alojamiento y un dominio propio.
- **Datos legales** en `legal`, dentro de `src/config/site.ts`, y revisión de la privacidad por un profesional.
- **Analítica.** Elegir servicio y activarla ([ANALITICA.md](ANALITICA.md)).
- **Envío automático de formularios**, si se prefiere a WhatsApp y correo.
- **Fotografía y trayectoria del fundador.** Solo se muestran nombre y función, que son los datos facilitados.

### Por comprobar

- Recorrido en un iPad y un iPhone reales con Safari. Lo primero: Elena Premium hasta la cita y el buscador de Daniel Premium.
- Revisión del inglés por una persona nativa.

### Mantenimiento

- `npm audit` avisa sobre `svgo`, una herramienta de compilación. Se espera a que Astro la actualice; no usar `npm audit fix --force`.
- Las ramas `fase-2`, `feature/personal-portfolio-and-brand-landing` y `feature/complete-personal-demo-tiers` ya están en `main`. Se pueden borrar si el titular quiere.

## Limitaciones conocidas

- Las fotos del catálogo inglés muestran las portadas en español.
- El simulador enseña el tamaño de pantalla, no el navegador de cada aparato.
- La presentación oculta el botón, pero no las barras del navegador.
- El control de traducciones no ve los textos que llegan a `t()` en una variable ([IDIOMAS.md](IDIOMAS.md)).

## Cómo continuar

1. Lee `CLAUDE.md`, este documento y `DESIGN.md`.
2. `npm ci && npm run build`. La primera compilación puede pasar de diez minutos porque optimiza todas las imágenes; las siguientes, segundos.
3. Trabaja en una rama. **Subir a `main` publica la web**: requiere autorización del titular.
4. Antes de publicar, pasa todas las comprobaciones de `CLAUDE.md`. No compiles mientras corren las pruebas: leen `dist/`.
5. Después, repite las pruebas sobre la web pública con `TEST_URL` ([PRUEBAS.md](PRUEBAS.md)).
6. Actualiza este documento.

## Condiciones del titular

- Presupuesto de 0 €. Cualquier gasto, cuenta externa o credencial requiere su autorización. Generar imágenes con Eviolite gasta créditos.
- No añadir sectores sin autorización.
- Conservar la identidad interna de Valdecal y de las demás empresas ficticias.
- No inventar datos del titular, clientes, resultados ni certificaciones. Los contenidos ficticios se identifican como tales.
- Sin precios de desarrollo web. Sin reescribir el historial (`force push`).
- El titular trabaja desde un iPad, sin terminal: las instrucciones para él deben poder hacerse en un navegador.

## Siguiente paso

Recorrer las dieciocho webs desde el iPad y anotar cambios. No hay ningún desarrollo en curso.
