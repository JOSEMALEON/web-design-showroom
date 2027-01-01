# Sistema de diseño

## Plataforma comercial: LWS, León Web Studio

Guía completa del logotipo, la paleta y sus usos: [docs/MARCA.md](docs/MARCA.md).

- **Idea.** Un león sereno dibujado con una sola línea de grosor constante. Las siglas repiten sus cortes angulares.
- **Tono.** Profesional, elegante y cercano. Habla del negocio del cliente, no de tecnología.
- **Color.** Azul noche para cabecera, portada, presupuesto y pie. Dorado solo para el símbolo, la acción principal y detalles. Blanco cálido y blanco para leer. Pizarra para textos secundarios y marcos. Todo sale de `src/config/site.ts`.
- **Tipografía.** Archivo variable. La anchura de la letra crece con el nivel: Essential 78 %, Professional 100 %, Premium 125 %.
- **Movimiento.** Un solo gesto automático: las tres webs se abren al cargar la portada.
- **Aislamiento.** `showroom.css` solo se carga en el catálogo. En las demostraciones, la marca aparece únicamente en el botón flotante (prefijo `sr-`).

## Valdecal: lo que comparten los tres niveles

Símbolo (una puerta y la luz que proyecta), nombre, frase «Casas que saben qué hora es», cal blanca y añil, seis obras, servicios y contacto.

| | Essential | Professional | Premium |
| --- | --- | --- | --- |
| Idea | Una hoja limpia | Una casa editorial con color | Un día entero dentro de una casa |
| Tipografía | Albert Sans | Young Serif + Albert Sans | Imbue + Albert Sans |
| Color | Cal, niebla, añil | Añil pleno, celeste, arena | Cambia con la hora: alba, cenit, tarde, noche |
| Composición | Retícula regular | Mosaico desplazado y bloques | A sangre, fija y horizontal |
| Movimiento | Imagen de portada al cargar | Aparición, filtros y fundidos | Ligado al desplazamiento, la hora y el gesto |

## Reglas

- La demostración se ve como la web real: del showroom solo asoma el botón de la esquina inferior izquierda. Lo que quede fijo ahí reserva `--dock`.
- Contraste mínimo WCAG AA, foco visible y zonas táctiles de unos 44 px.
- Nada esencial depende del cursor. Todo arrastre tiene alternativa con teclado o botón.
- Con «reducir movimiento» no hay animaciones automáticas ni paralaje.
- Los estilos comunes (`base.css`) viven en una capa y nunca deciden aspecto.

## Descartado

Fondos crema con terracota, negro con acento ácido, degradados morados, tarjetas idénticas con icono, etiquetas en mayúsculas sobre cada título, palabras sueltas resaltadas en los titulares y precios.
