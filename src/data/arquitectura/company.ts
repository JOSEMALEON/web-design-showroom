/** EMPRESA FICTICIA compartida por las tres demostraciones de arquitectura. */
export const company = {
  name: 'Valdecal',
  descriptor: 'Arquitectura e interiorismo',
  founded: 2011,
  claim: 'Casas que saben qué hora es',
  philosophy:
    'Proyectamos con la luz antes que con los muros. Medimos por dónde entra el sol, qué toca y cuándo se va; después dibujamos la casa alrededor.',
  about: [
    'Valdecal es un estudio de once personas entre arquitectos, interioristas y una maestra de cal. Trabajamos desde un antiguo almacén de grano, con las maquetas a la vista y los materiales sobre la mesa.',
    'Aceptamos pocos encargos al año porque quien dibuja la casa es también quien visita la obra. Eso nos permite decidir a pie de muro, con el cliente y el oficio delante.',
  ],
  values: [
    { title: 'Primero, el sol', text: 'Antes del primer croquis pasamos un día entero en el lugar y anotamos la luz hora a hora.' },
    { title: 'Materiales de cerca', text: 'Cal, barro, roble y esparto. Los compramos a menos de doscientos kilómetros siempre que se puede.' },
    { title: 'Un solo equipo', text: 'Arquitectura, interiorismo y dirección de obra bajo la misma mesa, de la primera visita a la entrega.' },
  ],
  team: [
    { role: 'Dirección de proyectos', people: 2, text: 'Escuchan, ordenan y dibujan la primera idea.' },
    { role: 'Arquitectura', people: 4, text: 'Desarrollan el proyecto y resuelven cada encuentro.' },
    { role: 'Interiorismo', people: 3, text: 'Eligen materiales, muebles y luz artificial.' },
    { role: 'Obra y oficios', people: 2, text: 'Dirigen la ejecución y cuidan los revocos de cal.' },
  ],
  contact: {
    // El dominio .example está reservado: nunca pertenecerá a nadie.
    email: 'hola@valdecal.example',
    phone: '+34 000 000 000',
    address: 'Calle del Ejemplo 12, 00000 Villa Demostración',
    hours: 'Lunes a viernes, de 9:00 a 18:00',
  },
  /** Hoja de la puerta y luz que proyecta sobre el suelo (viewBox 0 0 40 40). */
  logoPaths: { door: 'M4 3h17v24H4Z', light: 'M4 30h17l15 7H15Z' },
};
export const demoNotice =
  'Valdecal es una empresa ficticia. Los proyectos, opiniones y datos de contacto son demostrativos.';
