# Analítica

**Está desactivada.** Con `provider: 'none'` en `src/config/site.ts` no sale ninguna petición del navegador.

## Eventos preparados

| Evento | Propiedades | Cuándo |
| --- | --- | --- |
| `demo_open` | `sector`, `level` | Se abre una página de una demostración |
| `sector_select` | `sector` | Se elige un sector en el catálogo |
| `simulator_device` | `device` | Se cambia de pantalla en el simulador |
| `compare_levels` | `sector`, `a`, `b` | Se cambian las webs del comparador |
| `presentation` | `state` | Se entra o se sale de la presentación |
| `favourite` | `sector`, `level`, `state` | Se guarda o se quita una favorita |
| `recommendation` | `sector`, `level` | Termina el recomendador |
| `configurator` | `sector`, `level` | Se usa el resumen del configurador |
| `service_cta` | `service` | Se añade un servicio |
| `quote_open` | `channel` | Se abre WhatsApp o el correo |
| `demo_action` | `sector`, `action` | Daniel: se descarga el currículum (`cv`) o se abre el buscador (`buscador`). Elena: se corrige una frase (`frase`), se termina el diagnóstico (`diagnostico`) o se confirma la agenda (`agenda`). Nunca se registra lo escrito |
| `share`, `language` | `sector`, `level`; `to` | Se comparte o se cambia de idioma |

Abrir WhatsApp o el correo no significa que la solicitud se haya enviado: la web no puede saberlo.

`src/scripts/analytics.ts` descarta todo lo que no esté en esa lista y solo admite valores cortos de letras, números y guiones. Un nombre, un correo o un mensaje no pueden pasar.

## Activarla

Necesita una cuenta en un servicio externo o un servidor propio, así que es una decisión del titular.

1. En `site.ts`, dentro de `analytics`, elige `provider`:
   - `'plausible'`: rellena `domain` y `endpoint` (`https://plausible.io/api/event` o tu servidor).
   - `'custom'`: rellena `endpoint`. Recibe por POST `{ name, props, path }`.
2. Comprueba que la política de seguridad de contenido admite ese dominio (`src/layouts/BaseHead.astro`).
3. Revisa la página de privacidad. Su texto cambia solo, pero debe nombrar al proveedor elegido.
4. Publica y comprueba que llegan los eventos.

No se envía nada a quien tenga activado «No rastrear» en su navegador. Para ver los eventos sin activar nada, escucha `lws:track` desde la consola:

```js
addEventListener('lws:track', (e) => console.log(e.detail));
```
