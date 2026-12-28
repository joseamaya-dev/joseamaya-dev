// Episodio 15 — "¿Quién es la cabeza de la Iglesia?"
// Adaptación libre (con palabras propias) de «El día de la defensa», págs. 17–18.
// Citas bíblicas: Reina-Valera 1909 (dominio público), con ortografía actualizada.
// Doctrina y Convenios 135:5 y 28:6 se resumen, como en el libro.

import type { EpisodeData } from './types';

export const EP15: EpisodeData = {
  id: 'ep15',
  number: 15,
  hook: ['¿Quién es la ', 'CABEZA', ' de la Iglesia?'],
  next: 'Próximo episodio: ¿Dónde dice «presidente» en la Biblia?',
  lines: [
    { speaker: 'juez', text: 'Tiene la palabra el representante de la Iglesia Anglicana.' },
    {
      speaker: 'anglicano',
      text: 'Hebreos enseña: «donde hay testamento, necesario es que intervenga muerte del testador». Cristo es el testador del Nuevo Testamento. Pero su Doctrina y Convenios llama testadores a José Smith y a su hermano Hyrum.',
      highlight: '«donde hay testamento, necesario es que intervenga muerte del testador».',
      ref: 'Hebreos 9:16 · D. y C. 135:5',
    },
    {
      speaker: 'anglicano',
      text: 'Y Pablo dice que Dios dio a Cristo «por cabeza sobre todas las cosas a la iglesia». Pero en sus revelaciones, la cabeza de la Iglesia es José Smith. Entonces, ¿quién es la cabeza: Cristo o Smith?',
      highlight: '¿quién es la cabeza: Cristo o Smith?',
      ref: 'Efesios 1:22 · D. y C. 28:6',
    },
    {
      speaker: 'baker',
      text: 'Cristo es la cabeza, siempre. Pablo dice que la Iglesia está edificada «sobre el fundamento de los apóstoles y profetas, siendo la principal piedra del ángulo Jesucristo mismo».',
      highlight: '«sobre el fundamento de los apóstoles y profetas, siendo la principal piedra del ángulo Jesucristo mismo».',
      ref: 'Efesios 2:20',
    },
    {
      speaker: 'rios',
      text: 'Cuando Cristo subió al cielo, siguió dirigiendo su Iglesia por revelación, pero dejó líderes en la tierra. A Pedro le dijo: «a ti daré las llaves del reino de los cielos».',
      highlight: '«a ti daré las llaves del reino de los cielos».',
      ref: 'Mateo 16:19 · 18:18',
    },
    {
      speaker: 'baker',
      text: 'Por eso hace falta una cabeza en la tierra. Si Simón el mago hubiera dicho que recibía revelación, ¿cómo sabría la gente a quién seguir, si el Señor no hubiera señalado a sus líderes?',
      highlight: '¿cómo sabría la gente a quién seguir,',
      ref: 'Hechos 8:9-24',
    },
    {
      speaker: 'rios',
      text: 'Y José Smith es testador porque selló con su sangre su testimonio de la restauración. Nunca hemos dicho que sea más grande que Cristo: es un profeta de nuestro Señor.',
      highlight: 'Nunca hemos dicho que sea más grande que Cristo:',
    },
    {
      speaker: 'baker',
      text: 'La cabeza terrenal de la Iglesia es su profeta, por quien llega la revelación. Pero la cabeza de todo el cuerpo, la piedra del ángulo y el Salvador, es Jesucristo.',
      highlight: 'es Jesucristo.',
    },
    { speaker: 'juez', text: 'Queda claro. La Iglesia Bautista tiene una pregunta sobre la organización.' },
  ],
};
