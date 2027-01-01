/** EMPRESA FICTICIA compartida por las tres demostraciones de restaurantes. */
export const company = {
  name: 'Brasa & Olivo',
  descriptor: 'Cocina mediterránea de brasa',
  claim: 'Todo pasa por el fuego',
  intro: 'Cocinamos con leña de olivo y encina lo que trae cada semana la huerta y la lonja. Pocas cosas en el plato, buen aceite y el punto justo de brasa.',
  philosophy: [
    { title: 'La leña', text: 'Encina para el calor largo, olivo para el aroma. Encendemos a las once de la mañana y no dejamos que se apague hasta la noche.' },
    { title: 'La temporada', text: 'La carta cambia cuatro veces al año y la pizarra, cada día. Si no es su momento, no está.' },
    { title: 'El aceite', text: 'Trabajamos con tres aceites de cosecha temprana. Cada plato se termina con el que le corresponde.' },
  ],
  team: [
    { role: 'La parrilla', people: 3, text: 'Leen el fuego, mueven las brasas y deciden el punto de cada pieza.' },
    { role: 'La cocina fría', people: 4, text: 'Preparan verduras, aliños y fondos desde primera hora.' },
    { role: 'El obrador', people: 2, text: 'Amasan el pan a diario y hornean los postres en el calor que deja la leña.' },
    { role: 'La sala', people: 5, text: 'Cuentan la pizarra, eligen el vino contigo y cuidan el ritmo de la mesa.' },
  ],
  hours: [
    { days: 'Martes a jueves', time: '13:00–16:00 y 20:00–23:30' },
    { days: 'Viernes y sábado', time: '13:00–16:30 y 20:00–00:00' },
    { days: 'Domingo', time: '13:00–17:00' },
    { days: 'Lunes', time: 'Cerrado' },
  ],
  contact: { email: 'mesa@brasayolivo.example', phone: '+34 000 000 000', address: 'Plaza del Ejemplo 4, 00000 Villa Demostración' },
};
export const demoNotice = 'Brasa & Olivo es un restaurante ficticio. La carta, los precios, los alérgenos y las reservas son demostrativos.';
/** Turnos de reserva. El lunes (1) está cerrado y el domingo (0) solo se sirven comidas. */
export const slots = { lunch: ['13:00', '13:30', '14:00', '14:30', '15:00'], dinner: ['20:00', '20:30', '21:00', '21:30', '22:00'] };
