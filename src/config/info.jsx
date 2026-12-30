// Datos de la invitación. Las rutas se resuelven desde public/.
export const invitationInfo = {
  names: ['Megan', 'Michelle'],
  eventType: 'Nuestros XV años',
  date: {
    // Hora de Hidalgo. El contador usa el mismo instante en cualquier país.
    iso: '2027-02-06T18:15:00-06:00',
    timeZone: 'America/Mexico_City',
  },
  music: 'audio/music.mp3',
  phrase: [
    'Quince años de risas compartidas, secretos entre hermanas y sueños por cumplir.',
    'Hoy Megan y Michelle celebran sus XV años y quieren compartir esta noche contigo.',
  ],
  parents: {
    title: 'Nuestros papás',
    names: ['Jessica Salgado Garcia', 'Miguel Lagarde Molina'],
  },
  godparents: {
    title: 'Nuestros padrinos',
    names: ['Yazmín Molina Hernández', 'Omar Espinosa Valdovinos'],
  },
  reception: {
    placeName: 'Salón Hacienda Santa Cecilia',
    address: 'Av. San Judas Tadeo, Carboneras, 42184, Hgo.',
    // Si tienes el pin del salón, pega aquí el enlace. En blanco busca por nombre y dirección.
    mapUrl: '',
  },
  dressCode: { type: 'Formal', tones: 'Tonalidades obscuras' },
  album: [
    { file: 'imagen1.jpg', caption: 'Desde pequeñas' },
    { file: 'imagen2.jpg', caption: 'Nuestra Infancia' },
    { file: 'imagen3.jpg', caption: 'Entre risas' },
    { file: 'imagen4.jpg', caption: 'Las dos, siempre' },
    { file: 'imagen5.jpg', caption: 'Crenciendo Juntas' },
    { file: 'imagen6.jpg', caption: 'Hermanas' },
  ],
  attendance: {
    whatsappNumber: '525578501882',
    // Solo si cambia un pase YA enviado, escribe su folio entre comillas y el nuevo total.
    // Ejemplo de sintaxis dentro de las llaves: 'AB12CD34EF56': 3,
    // Con 0 se cancela. Al cambiar este archivo hay que volver a publicar la web.
    changes: {},
  },
}
