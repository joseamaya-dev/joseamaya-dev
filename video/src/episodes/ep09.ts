// Episodio 9 — "¿Cómo saber si José Smith fue profeta?"
// Adaptación libre (con palabras propias) de «El día de la defensa», págs. 12–14.
// Citas bíblicas: Reina-Valera 1909 (dominio público), con ortografía actualizada.
// José Smith—Historia 1:17 se cita brevemente, como en el libro.

import type { EpisodeData } from './types';

export const EP09: EpisodeData = {
  id: 'ep09',
  number: 9,
  hook: ['¿Cómo saber si José Smith fue ', 'PROFETA', '?'],
  next: 'Próximo episodio: la profecía de las Montañas Rocosas',
  lines: [
    { speaker: 'juez', text: 'El señor agnóstico ha pedido la palabra.' },
    {
      speaker: 'agnostico',
      text: 'Caballeros, otras iglesias también dicen haber sido fundadas por profetas o profetisas, y todos afirman con sinceridad que lo saben. Usando solo la Biblia, demuéstrenme por qué José Smith sí fue profeta, y los demás no.',
      highlight: 'Usando solo la Biblia,',
    },
    {
      speaker: 'baker',
      text: 'Con gusto. La Biblia describe cómo habla Dios a un profeta: «si tuviereis profeta de Jehová, le apareceré en visión, en sueños hablaré con él».',
      highlight: '«si tuviereis profeta de Jehová, le apareceré en visión, en sueños hablaré con él».',
      ref: 'Números 12:6',
    },
    {
      speaker: 'rios',
      text: 'Y José Smith testificó eso mismo: en mil ochocientos veinte vio al Padre y al Hijo, y oyó: «Este es mi Hijo Amado. ¡Escúchalo!».',
      highlight: '«Este es mi Hijo Amado. ¡Escúchalo!».',
      ref: 'José Smith—Historia 1:17',
    },
    {
      speaker: 'baker',
      text: 'Moisés dio otra prueba: si lo que un profeta anuncia en nombre del Señor no se cumple, «es palabra que Jehová no ha hablado». Así que revisemos sus profecías.',
      highlight: '«es palabra que Jehová no ha hablado».',
      ref: 'Deuteronomio 18:21-22',
    },
    {
      speaker: 'rios',
      text: 'En mil ochocientos treinta y dos, José Smith profetizó una guerra que comenzaría con la rebelión de Carolina del Sur. Veintinueve años después, la Guerra Civil empezó allí, en el Fuerte Sumter.',
      highlight: 'la Guerra Civil empezó allí,',
      ref: 'D. y C. 87:1-3',
    },
    {
      speaker: 'cook',
      text: 'La Escritura dice: «En la boca de dos o de tres testigos consistirá todo negocio». Una sola profecía no basta. Y una profecía de guerra bien pudo venir de Satanás.',
      highlight: '«En la boca de dos o de tres testigos consistirá todo negocio».',
      ref: '2 Corintios 13:1',
    },
    {
      speaker: 'baker',
      text: 'Cristo también anunció «guerras, y rumores de guerras», y nadie diría que eso vino de Satanás. Que la guerra sea mala no hace falsa la profecía. Y sí, tenemos un segundo testigo.',
      highlight: '«guerras, y rumores de guerras»,',
      ref: 'Mateo 24:6',
    },
    { speaker: 'juez', text: 'Muy bien. Presente su segundo testigo en la próxima sesión.' },
  ],
};
