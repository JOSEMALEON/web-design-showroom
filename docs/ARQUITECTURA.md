# Cómo está construida la web

Web estática generada con **Astro** y **TypeScript**, sin marco de interfaz ni servidor. Todo lo que ve el visitante sale de este repositorio: no hay recursos de terceros, cookies ni base de datos.

## Rutas

| Ruta | Contenido |
| --- | --- |
| `/` | Catálogo: sectores, niveles, tabla de diferencias, servicios y presupuesto |
| `/recomendador/` | Trece preguntas y una recomendación explicada |
| `/configurador/` | Proyecto a medida con resumen |
| `/comparar/` | Dos niveles del mismo sector, abiertos a la vez |
| `/simulador/` | Una demostración en móvil, tablet u ordenador |
| `/favoritos/`, `/servicios/`, `/privacidad/` | Lista guardada, servicios y privacidad |
| `/<sector>/<nivel>/` | Portadas de `arquitectura`, `restaurantes`, `inmobiliarias` y `tiendas`, en `essential`, `professional` y `premium` |
| `/portfolio/essential/` | Portfolio de Daniel Vega en una página |
| `/portfolio/professional/`, `…/proyectos/`, `…/proyectos/<proyecto>/`, `…/trayectoria/`, `…/contacto/` | Portfolio con casos de estudio |
| `/portfolio/premium/`, `…/proyectos/<proyecto>/`, `…/cv/` | Portfolio con seis proyectos interactivos, currículum y buscador |
| `/marca-personal/<nivel>/` | Una página de Elena Martín por nivel |
| `/en/…` | Todas las anteriores en inglés ([IDIOMAS.md](IDIOMAS.md)) |

## Dónde se cambia cada cosa

| Quiero cambiar | Archivo |
| --- | --- |
| Marca, contacto, fundador, formulario y analítica | `src/config/site.ts` |
| Nombre y público de los niveles | `src/config/levels.ts` |
| Textos del catálogo y tabla de diferencias de cada sector | `src/config/catalog.ts` |
| Preguntas, puntos, motivos y funciones | `src/config/advisor.ts` |
| Servicios | `src/config/services.ts` |
| Lista de sectores | `src/config/sectors.ts` |
| Contenido de una empresa ficticia | `src/data/<sector>/` |
| Diagnóstico y recomendación de Elena Premium | `src/data/marca-personal/elena.ts` |
| Frases hechas que marca el corrector | `src/scripts/marca-personal/pencil.ts` |
| Órdenes del buscador de Daniel Premium | `src/demos/portfolio/premium/Search.astro` |
| Diseño de una demostración | `src/demos/<sector>/<nivel>/` |

## Herramientas

**Botón flotante** (`DemoDock.astro`, `demo-dock.ts`). Cambia de nivel y sector, guarda, comparte y abre las demás herramientas. Dentro de un marco se retira, para que el simulador y el comparador no lo repitan.

**Presentación.** Oculta el botón y deja solo un punto discreto en la esquina. Se mantiene al navegar (memoria de la pestaña) y se sale con ese punto o con Escape. No usa la API de pantalla completa, así que funciona igual en iPad.

**Simulador y comparador** (`frame.ts`). Cargan la web real en un marco a 390, 768 o 1440 px y la reducen para que quepa. En pantallas estrechas, el comparador solo carga la web visible. El simulador enseña el tamaño de pantalla, no el navegador de cada aparato.

**Recomendador** (`advisor.ts`, `recommend.ts`). Cada respuesta suma entre 0 y 5 puntos y puede aportar un motivo, funciones y servicios. Con menos de 4 puntos, Essential; de 4 a 9, Professional; desde 10, Premium. Las respuestas marcadas con `top` llevan a Premium si coinciden dos. El visitante ve la regla y su puntuación.

**Configurador** (`project.ts`). Muestra las funciones que tienen sentido en cada sector y prepara un resumen sin importes. Recuerda sector, nivel, tipo y funciones; nunca lo que se escribe a mano.

**Presupuesto** (`QuoteForm.astro`). Dos campos obligatorios y detalles opcionales. Recoge el contexto de la dirección: `?sector=&nivel=`, `?proyecto=1` o `?servicio=`. La solicitud se abre en WhatsApp o en el correo del visitante: la envía él.

**Portfolio.** El tema se decide antes de pintar con `boot`, una propiedad de `DemoLayout` que se suma al código inicial y a su huella en la CSP. Las pantallas de los proyectos y los dos PDF salen de la propia web: `node scripts/capture-portfolio.mjs`, con la vista previa en marcha. Hay que repetirlo si cambian las miniaturas o el currículum.

Lo que comparten los niveles está en `src/demos/portfolio/` (formulario, redes, filtros y enlace al currículum). Cada nivel tiene su carpeta. El buscador de Premium es `premium/Search.astro`: el índice va escrito en la página, así que se traduce como el resto y no pide nada al servidor.

**Marca personal.** `thread.ts` guarda en memoria lo que se responde en Premium (frase, diagnóstico y cita) y avisa a las demás secciones; se borra al cerrar la página. `pencil.ts` corrige la frase con listas de expresiones a la vista, una por idioma: no usa inteligencia artificial ni servicios externos. Las preguntas, sus pesos y las explicaciones del diagnóstico están en `src/data/marca-personal/elena.ts`.

**Agenda simulada.** `src/scripts/slots.ts` inventa la disponibilidad a partir de la fecha. La usan las reservas del restaurante y, a través de `src/scripts/marca-personal/agenda.ts`, las dos agendas de Elena. Premium convierte las horas de Madrid a la zona elegida y crea el archivo `.ics` en el navegador.

## Memoria del navegador

| Clave | Dónde | Qué guarda |
| --- | --- | --- |
| `lws-favoritas` | local | Demostraciones guardadas |
| `lws-proyecto` | local | Sector, nivel, tipo y funciones |
| `lws-presentacion` | pestaña | Si la presentación está activa |
| `brasa-menu` | pestaña | Platos de la degustación |
| `aurea-*` | local | Viviendas favoritas y a comparar |
| `nordik-*` | local; en Essential, pestaña | Carritos, favoritos y productos a comparar |
| `dv-tema` | local | Tema claro u oscuro de Daniel |

Ninguna guarda nombres, correos ni mensajes. Si el navegador bloquea la memoria, todo funciona hasta cerrar la página.

## Datos de las demostraciones

Son inventados: empresas, platos, viviendas, productos, precios, alérgenos y opiniones. Los correos terminan en `.example` y los teléfonos son ceros. Las horas ocupadas se calculan con una regla fija a partir de la fecha, para que la demostración sea repetible.

Las reservas, visitas y compras terminan en la pantalla del visitante. No hay pasarela de pago ni campos de tarjeta o contraseña.

| Lo que parece | Lo que es |
| --- | --- |
| Butaca configurable de NÓRDIK | Una fotografía con dos zonas coloreadas, no un modelo 3D |
| Paseo de Áurea | Fotografías ampliadas que se arrastran, no una visita de 360 grados |
| Mapa de Áurea | Dibujo propio, sin servicio cartográfico |
| Maqueta de Valdecal | Modelo 3D propio en WebGL |

## Seguridad

Las páginas llevan una política de seguridad de contenido que solo permite recursos propios. Los textos del visitante se insertan siempre como texto, nunca como HTML. El repositorio es público: no debe contener claves privadas.

## Límites

- **GitHub Pages** es adecuado para enseñar este catálogo, pero sus condiciones no lo permiten como alojamiento de un negocio en línea, una tienda o un servicio comercial. Antes de usar la web como canal comercial habitual conviene revisar esas condiciones y valorar otro alojamiento y un dominio propio. El código no cambia: basta con definir `SITE_URL` y `BASE_PATH`.
- GitHub Pages no permite configurar cabeceras, así que la política de seguridad va en el HTML.
- No hay envío automático de formularios mientras no se configure un servicio.
