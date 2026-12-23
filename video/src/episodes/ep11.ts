// Episodio 11 — "¿Qué reino vio Daniel?"
// Adaptación libre (con palabras propias) de «El día de la defensa», pág. 15.
// Citas bíblicas: Reina-Valera 1909 (dominio público), con ortografía actualizada.

import type { EpisodeData } from './types';

export const EP11: EpisodeData = {
  id: 'ep11',
  number: 11,
  hook: ['¿Qué ', 'REINO', ' vio Daniel?'],
  next: 'Próximo episodio: «Por sus frutos los conoceréis»',
  lines: [
    { speaker: 'juez', text: 'Continuemos. La defensa tiene la palabra.' },
    {
      speaker: 'baker',
      text: 'Amós enseña: «no hará nada el Señor Jehová, sin que revele su secreto a sus siervos los profetas». Si Dios iba a hacer una gran obra en los últimos días, la revelaría a un profeta.',
      highlight: '«no hará nada el Señor Jehová, sin que revele su secreto a sus siervos los profetas».',
      ref: 'Amós 3:7',
    },
    {
      speaker: 'rios',
      text: 'Y Daniel, al interpretar el sueño del rey Nabucodonosor, anunció esa obra: «levantará el Dios del cielo un reino que nunca jamás se corromperá: y no será dejado a otro pueblo este reino».',
      highlight: '«levantará el Dios del cielo un reino que nunca jamás se corromperá',
      ref: 'Daniel 2:44',
    },
    {
      speaker: 'baker',
      text: 'Ese reino no podía establecerse sin un profeta. Por eso creemos que Dios llamó a José Smith.',
      highlight: 'sin un profeta.',
    },
    {
      speaker: 'unida',
      text: '¿Está diciendo que el reino que vio Daniel es su iglesia? Las Escrituras muestran que ese reino lo fundó el Señor hace mil novecientos años.',
      highlight: 'hace mil novecientos años.',
    },
    {
      speaker: 'rios',
      text: 'Fíjese en un detalle: el reino de Daniel «no será dejado a otro pueblo». Pero Jesús dijo: «el reino de Dios será quitado de vosotros, y será dado a gente que haga los frutos de él».',
      highlight: '«el reino de Dios será quitado de vosotros, y será dado a gente que haga los frutos de él».',
      ref: 'Daniel 2:44 · Mateo 21:43',
    },
    {
      speaker: 'baker',
      text: 'El reino de aquel tiempo fue quitado y dado a otros. El de Daniel, en cambio, nunca sería quitado. Por eso tenía que levantarse en los últimos días, por medio de un profeta.',
      highlight: 'nunca sería quitado.',
    },
    { speaker: 'juez', text: 'Anotado. La defensa puede continuar con sus pruebas.' },
  ],
};
