/** CATÁLOGO DE SERVICIOS DE LWS. Sin precios. `f` es la función que se marca en el configurador. */
export interface Service { id: string; name: string; text: string; for: string; f?: string; group: 'web' | 'marca' | 'sistemas' }
export const groups = { web: 'Tu web', marca: 'Que te encuentren y te reconozcan', sistemas: 'Que trabaje por ti' } as const;
export const services: Service[] = [
  { id: 'diseno', group: 'web', name: 'Diseño y desarrollo web', text: 'Una web hecha para tu negocio, desde el primer boceto hasta la publicación.', for: 'Empiezas de cero o tu web ya no te representa.', f: 'diseno' },
  { id: 'rediseno', group: 'web', name: 'Rediseño de páginas existentes', text: 'Conservamos lo que funciona y rehacemos lo que frena: aspecto, velocidad, móvil y textos.', for: 'Ya tienes web, pero no trae clientes.' },
  { id: 'ecommerce', group: 'web', name: 'Comercio electrónico', text: 'Catálogo, carrito y compra pensados para tus productos y tu forma de enviarlos.', for: 'Quieres vender sin depender de otros escaparates.', f: 'ecommerce' },
  { id: 'apps', group: 'web', name: 'Aplicaciones web', text: 'Herramientas a medida que se usan desde el navegador: áreas de cliente, calculadoras, paneles.', for: 'Necesitas algo más que páginas.', f: 'apps' },
  { id: 'identidad', group: 'marca', name: 'Identidad corporativa', text: 'Logotipo, color, tipografía y normas de uso para que todo parezca de la misma casa.', for: 'Tu marca cambia según quién la use.', f: 'identidad' },
  { id: 'seo', group: 'marca', name: 'SEO', text: 'Estructura, contenidos y datos técnicos para que los buscadores entiendan lo que ofreces.', for: 'Te buscan y encuentran a otros.', f: 'seo' },
  { id: 'mantenimiento', group: 'marca', name: 'Mantenimiento web', text: 'Actualizaciones, copias de seguridad y cambios de contenido cuando hacen falta.', for: 'Prefieres no ocuparte de la parte técnica.', f: 'mantenimiento' },
  { id: 'reservas', group: 'sistemas', name: 'Sistemas de reservas y citas', text: 'Calendario, turnos y confirmaciones para que te reserven a cualquier hora.', for: 'El teléfono te interrumpe todo el día.', f: 'reservas' },
  { id: 'automatizacion', group: 'sistemas', name: 'Automatización de procesos', text: 'Conectamos formularios, avisos y hojas de cálculo para que no copies datos a mano.', for: 'Repites la misma tarea cada semana.', f: 'automatizaciones' },
  { id: 'ia', group: 'sistemas', name: 'Integraciones con inteligencia artificial', text: 'Asistentes y clasificación de textos donde de verdad ahorran tiempo, con control humano.', for: 'Recibes muchas consultas parecidas.', f: 'ia' },
  { id: 'integraciones', group: 'sistemas', name: 'Integraciones personalizadas', text: 'Tu web conversa con los programas que ya utilizas: facturación, agenda o inventario.', for: 'Tus herramientas no se hablan entre sí.', f: 'otros' },
];
