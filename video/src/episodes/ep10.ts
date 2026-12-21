// Episodio 10 — "La profecía de las Montañas Rocosas"
// Adaptación libre (con palabras propias) de «El día de la defensa», pág. 14.

import type { EpisodeData } from './types';

export const EP10: EpisodeData = {
  id: 'ep10',
  number: 10,
  hook: ['La profecía de las ', 'MONTAÑAS ROCOSAS', ''],
  next: 'Próximo episodio: ¿Qué reino vio Daniel?',
  lines: [
    { speaker: 'juez', text: 'La defensa presentará ahora su segundo testigo.' },
    {
      speaker: 'baker',
      text: 'En mil ochocientos cuarenta y dos, los santos vivían en Nauvoo, Illinois: una ciudad próspera, con su propia milicia. Justo en ese tiempo de paz, José Smith profetizó lo contrario.',
      highlight: 'José Smith profetizó lo contrario.',
      ref: 'Historia de la Iglesia, t. 5, pág. 85',
    },
    {
      speaker: 'rios',
      text: 'Dijo que los santos seguirían sufriendo aflicciones y serían llevados a las Montañas Rocosas. Muchos apostatarían, y otros morirían por la persecución, la intemperie o las enfermedades.',
      highlight: 'serían llevados a las Montañas Rocosas.',
    },
    {
      speaker: 'baker',
      text: 'Pero también dijo que algunos vivirían para fundar colonias, edificar ciudades, y ver a los santos llegar a ser un pueblo fuerte en medio de las Montañas Rocosas.',
      highlight: 'un pueblo fuerte en medio de las Montañas Rocosas.',
    },
    {
      speaker: 'rios',
      text: 'En esos mismos años, un senador dijo en el Congreso que no daría ni una pizca de rapé por todo ese territorio del oeste. Para casi todos, esas tierras no valían nada.',
      highlight: 'no daría ni una pizca de rapé',
      ref: 'Senador George McDuffie',
    },
    {
      speaker: 'baker',
      text: 'Y todo se cumplió. Los santos fueron expulsados de Nauvoo, su templo fue destruido, y muchos murieron. Cruzaron las llanuras hasta un valle desierto entre las Montañas Rocosas.',
      highlight: 'Y todo se cumplió.',
    },
    {
      speaker: 'rios',
      text: 'Allí edificaron ciudades y llegaron a ser un pueblo fuerte, tal como se profetizó. Caballeros, yo sé que José Smith fue un profeta de Dios.',
      highlight: 'yo sé que José Smith fue un profeta de Dios.',
    },
    { speaker: 'juez', text: 'Las profecías son impresionantes. ¿Qué otras evidencias pueden presentar sobre José Smith?' },
  ],
};
