# Sistema de diseño

## Plataforma comercial: LWS, León Web Studio

Guía completa del logotipo, la paleta y sus usos: [docs/MARCA.md](docs/MARCA.md).

- **Idea.** Un león sereno dibujado con una sola línea de grosor constante. Las siglas repiten sus cortes angulares.
- **Tono.** Profesional, elegante y cercano. Habla del negocio del cliente, no de tecnología.
- **Color.** Azul noche para cabecera, portada, presupuesto y pie. Dorado solo para el símbolo, la acción principal y detalles. Blanco cálido y blanco para leer. Pizarra para textos secundarios y marcos. Todo sale de `src/config/site.ts`.
- **Tipografía.** Archivo variable. La anchura de la letra crece con el nivel: Essential 78 %, Professional 100 %, Premium 125 %.
- **Movimiento.** Un solo gesto automático: las tres webs se abren al cargar la portada.
- **Catálogo.** Primero el sector, después el nivel. Cada sector tiñe su panel con el color de su empresa.
- **Herramientas.** Recomendador y configurador piden una cosa cada vez. Simulador y comparador ceden la pantalla a la web que se mira.
- **Aislamiento.** `showroom.css` solo se carga en las páginas de LWS. En las demostraciones, la marca aparece únicamente en el botón flotante (prefijo `sr-`).

## Valdecal: lo que comparten los tres niveles

Símbolo (una puerta y la luz que proyecta), nombre, frase «Casas que saben qué hora es», cal blanca y añil, seis obras, servicios y contacto.

| | Essential | Professional | Premium |
| --- | --- | --- | --- |
| Idea | Una hoja limpia | Una casa editorial con color | Un día entero dentro de una casa |
| Tipografía | Albert Sans | Young Serif + Albert Sans | Imbue + Albert Sans |
| Color | Cal, niebla, añil | Añil pleno, celeste, arena | Cambia con la hora: alba, cenit, tarde, noche |
| Composición | Retícula regular | Mosaico desplazado y bloques | A sangre, fija y horizontal |
| Movimiento | Imagen de portada al cargar | Aparición, filtros y fundidos | Ligado al desplazamiento, la hora y el gesto |

## Brasa & Olivo: restaurante

Símbolo de hoja que también es llama. Oliva, aceite y piedra; el rojo teja queda para las acciones. Yeseva One en titulares y Mulish para leer. La esquina redondeada grande se repite en fotos y botones.

| | Essential | Professional | Premium |
| --- | --- | --- | --- |
| Idea | La carta en la mesa | La casa entera, por dentro | Un día de fuego |
| Composición | Una página | Páginas con platos redondos | Oscura, a pantalla completa |
| Gesto propio | Estado de apertura | El plato gira y los alérgenos filtran | La carta se gira como un plato |

## Áurea Properties: inmobiliaria

Ciruela, arena y latón; proporción áurea en la retícula. Marcellus y Hanken Grotesk.

| | Essential | Professional | Premium |
| --- | --- | --- | --- |
| Idea | Pocas casas, bien contadas | Buscar sin perderse | Recorrer antes de visitar |
| Composición | Filas 62/38 | Resultados con filtros y ficha | Mapa, planos y paseo fotográfico |
| Gesto propio | Pedir información de una casa | Filtrar y guardar | Tocar el plano y arrastrar la foto |

## NÓRDIK: tienda

Azul niebla, tinta y ocre. Familjen Grotesk en todo, con titulares muy grandes. El producto siempre por delante del texto.

| | Essential | Professional | Premium |
| --- | --- | --- | --- |
| Idea | El mostrador | El almacén ordenado | El probador |
| Composición | Cuadrícula desigual en una página | Catálogo denso con filtros | Una butaca ocupa la portada |
| Gesto propio | Carrito inmediato | Variantes y compra por pasos | Cambiar la tela cambia la página |

## Daniel Vega: portfolio personal

Petróleo y rosa, los dos tonos de la luz de su retrato. Anybody en titulares e Instrument Sans para leer. Cada nivel reparte esos colores de otra manera.

| | Essential | Professional | Premium |
| --- | --- | --- | --- |
| Fondo | Bruma clara | Rosa, o vino en oscuro | Petróleo, o bruma en claro |
| Composición | Media pantalla para el retrato y media para leer | Cartel tipográfico e índice de casos, por páginas | Mosaico en portada y fichas que alternan anchos |
| Letra de titulares | Anchura normal | Muy estrecha y enorme | De estrecha a muy ancha |
| Gesto propio | El retrato no se va | El índice enseña la foto del caso que señalas | La letra se ensancha al tocarla; «/» abre la consola |

En Premium:

- **Gesto propio.** La anchura de la letra. El nombre se estira al pasar el dedo, los nombres de proyecto se ensanchan al apuntarlos y cada habilidad es más ancha cuantos más proyectos la usan. No hay porcentajes inventados.
- **Composición.** Mosaico moderado solo en la portada. Las fichas alternan anchos.
- **Proyectos.** Cada uno trae su color y una miniatura que funciona en `src/demos/portfolio/premium/minis/`. Su paleta no cambia con el tema.

## Elena Martín: marca personal

| | Essential | Professional | Premium |
| --- | --- | --- | --- |
| Color | Salvia y verde profundo | Yeso, chocolate y camel | Papel frío, tinta y azul de lápiz |
| Fotografía | En color, al margen | En color, a sangre | En blanco y negro: el único color es el del lápiz |
| Composición | Una carta | Página editorial asimétrica | Campos a toda pantalla y cuerpos de letra muy grandes |
| Titulares | Newsreader | Ysabeau | Newsreader ligera |
| Gesto propio | Presentarse escribiendo | Ver cómo se corrige un texto ajeno | Que te corrijan el tuyo |

**Premium.** El azul (`#2340d0`) solo señala: tacha, rodea, recomienda o indica dónde estás. Las fotografías se pasan a blanco y negro con CSS, así que son los mismos archivos. El hilo de tres pasos de la barra sustituye al menú habitual; el índice completo está detrás de un botón.

**Professional.** La pared de yeso de su retrato es el fondo de la página. Chocolate para leer; camel solo para el lápiz y el botón final. Ysabeau en titulares y Newsreader para leer.

- **Gesto propio.** El método se explica corrigiendo una biografía floja en cinco fases: subrayar, decidir, tachar, reescribir y volver.
- **Composición.** Asimetría con aire: fotos que salen del margen, servicios escalonados y casos que cambian de lado.
- **Movimiento.** Al entrar, la sombra de la ventana se aparta del texto. Nada más se mueve solo.

## Reglas

- La demostración se ve como la web real: del showroom solo asoma el botón de la esquina inferior izquierda. Lo que quede fijo ahí reserva `--dock`.
- Contraste mínimo WCAG AA, foco visible y zonas táctiles de unos 44 px.
- Nada esencial depende del cursor. Todo arrastre tiene alternativa con teclado o botón.
- Con «reducir movimiento» no hay animaciones automáticas ni paralaje.
- Los estilos comunes (`base.css`) viven en una capa y nunca deciden aspecto.

## Descartado

Fondos crema con terracota, negro con acento ácido, degradados morados, tarjetas idénticas con icono, etiquetas en mayúsculas sobre cada título, palabras sueltas resaltadas en los titulares y precios.
