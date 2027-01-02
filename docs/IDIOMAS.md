# Español e inglés

Cada página se escribe una sola vez, en español. Al compilar se genera también en `/en/`, con los textos tomados de los diccionarios. Las direcciones en español no cambian.

| Archivo | Contenido |
| --- | --- |
| `src/i18n/en/<sector>.json` | Textos de las páginas, metadatos, textos alternativos y etiquetas accesibles |
| `src/i18n/en/showroom.json`, `comun.json` | Páginas de LWS y textos compartidos |
| `src/i18n/client/*.json` | Mensajes que escribe JavaScript: validaciones, totales, avisos |

## Cambiar o añadir un texto

1. Cambia el texto en español donde esté.
2. Ejecuta `npm run build && npm run test:i18n`. La prueba lista lo que no tiene traducción y en qué página aparece.
3. Añádelo al diccionario: `"texto en español": "English text"`. Un valor vacío (`""`) significa que se escribe igual.

Si falta una traducción, la página inglesa muestra el texto en español: no se rompe nada, pero la prueba falla y avisa.

## Atajos del diccionario

- `#` sustituye a cualquier número: `"# dormitorios": "# bedrooms"` sirve para todas las cifras.
- `{x}` sustituye a cualquier texto: `"Guardar {x}": "Save {x}"`.
- Los párrafos pueden traducirse frase a frase, y los títulos con `|`, por partes.
- Si una palabra cambia según el sector, manda el diccionario del sector.

En JavaScript, los textos pasan por `t('…')`, con la frase escrita dentro: si llega en una variable, la prueba no la ve y en inglés saldría en español. Los importes pasan por `money()` y las fechas, por `longDate()`.

## Importes, fechas y enlaces

La cifra es la misma y solo cambia su escritura: `1.980.000 €` pasa a `€1,980,000`. Los enlaces internos llevan a la versión inglesa. Cada página indica a los buscadores su equivalente con `hreflang`; la versión por defecto es la española.

## Añadir otro idioma

La estructura actual está pensada para dos. Un tercero exige ampliar `src/i18n/index.ts`, `integration.mjs` y el selector, además de un juego completo de diccionarios.
