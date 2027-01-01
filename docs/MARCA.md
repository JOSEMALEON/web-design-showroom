# Guía de marca: LWS, León Web Studio

| | |
| --- | --- |
| Siglas | LWS |
| Nombre completo | León Web Studio |
| Eslogan | Tu negocio merece una web a su altura. |
| Descripción | Diseño y desarrollo web a medida. |

## Logotipo

Archivos SVG en [`public/brand/`](../public/brand) y PNG transparentes de alta resolución en [`public/brand/png/`](../public/brand/png).

| Variante | Archivo | Cuándo usarla |
| --- | --- | --- |
| Principal, vertical | `logo-primary` | Portadas, presentaciones, documentos |
| Horizontal | `logo-horizontal` | Cabeceras anchas, firmas, facturas |
| Compacta | `logo-compact` | Móvil y espacios de menos de 300 px |
| Isotipo | `isotype` | Cuando la marca ya se ha presentado |
| Presentación | `logo-presentation` | Fondo azul noche incluido; sirve de foto de perfil |
| Favicon | `favicon.svg`, `favicon-48.png` | Pestaña del navegador |
| Icono de iPhone y iPad | `apple-touch-icon.png` | Añadir a pantalla de inicio |
| Redes sociales | `og-image.png` | Vista previa al compartir el enlace |

Cada variante existe en cinco versiones, según el final del nombre:

| Final | Versión |
| --- | --- |
| *(ninguno)* | Fondos oscuros: león dorado y siglas blanco cálido |
| `-on-light` | Fondos claros: león dorado oscuro y siglas azul noche |
| `-black`, `-white` | Una sola tinta |
| `-gold` | Solo dorado, sobre azul noche. El isotipo principal ya lo es |

El favicon es un dibujo simplificado a propósito: sin contorno de cara y con trazo más grueso, para leerse a 16 px.

**Área de respeto.** Deja libre alrededor una distancia igual a la altura del hocico (una quinta parte del alto del león).
**Tamaño mínimo.** Principal, 96 px de ancho. Compacta, 88 px. Isotipo, 24 px; por debajo, el favicon.

**No** deformar, girar, añadir sombras, brillos ni degradados, cambiar los colores de las partes ni usar el dorado principal sobre fondos claros.

## Colores

| Nombre | Hex | Uso |
| --- | --- | --- |
| Azul noche | `#111827` | Fondos principales y texto |
| Dorado | `#D4B77A` | Símbolo, botón principal, detalles sobre azul noche |
| Blanco cálido | `#F7F5EF` | Fondo de lectura y texto sobre azul noche |
| Gris pizarra | `#334155` | Texto secundario, marcos, estados al pasar el cursor |

Derivados:

| Nombre | Hex | Uso |
| --- | --- | --- |
| Noche profunda | `#0B111C` | Pie de página |
| Dorado suave | `#ECDFC2` | Botón dorado al pasar el cursor |
| Dorado oscuro | `#7A5C24` | León e iconos sobre fondo claro |
| Línea | `#D8D3C5` | Separadores sobre fondo claro |

Contraste (WCAG pide 4,5 para texto normal):

| Combinación | Contraste |
| --- | --- |
| Blanco cálido sobre azul noche | 16,3 |
| Dorado sobre azul noche | 9,2 |
| Azul noche sobre dorado | 9,2 |
| Pizarra sobre blanco cálido | 9,5 |
| Dorado oscuro sobre blanco cálido | 5,7 |
| Dorado sobre blanco cálido (no usar) | 1,8 |

## Tipografía

**Archivo** variable, con licencia SIL Open Font License 1.1, alojada en el propio sitio. Ya se usaba en la plataforma y encaja con la marca por su eje de anchura, así que no se añade ninguna familia. Titulares a 112 % de anchura y peso 560; texto a 100 % y peso 400.

Las siglas LWS no son una tipografía: están dibujadas a medida con los mismos cortes que la melena.

## Cambiar el logotipo

El dibujo maestro está en `src/brand/geometry.json`. La web lo lee directamente y `npm run brand` regenera todos los archivos de `public/brand`.
