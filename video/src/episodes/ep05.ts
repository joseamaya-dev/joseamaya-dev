// Episodio 5 — "¿Es Jesús el JEHOVÁ del Antiguo Testamento?"
// Adaptación libre (con palabras propias) de «El día de la defensa», págs. 9–10.
// Citas bíblicas: Reina-Valera 1909 (dominio público), con ortografía actualizada.
// Apocalipsis 1:8 se cita brevemente de la Traducción del Nuevo Mundo, como en el libro.

import type { EpisodeData } from './types';

export const EP05: EpisodeData = {
  id: 'ep05',
  number: 5,
  hook: ['¿Es Jesús el ', 'JEHOVÁ', ' del Antiguo Testamento?'],
  next: 'Próximo episodio: ¿Qué pasa con el espíritu al morir?',
  lines: [
    { speaker: 'juez', text: 'Siguiente punto. Los Testigos de Jehová tienen la palabra.' },
    {
      speaker: 'testigos',
      text: 'Ustedes enseñan que Jesús es el Jehová del Antiguo Testamento. Pero Pedro dijo que el Dios de Abraham, de Isaac y de Jacob «ha glorificado a su Hijo Jesús». Jehová y su Hijo son dos, no uno.',
      highlight: 'son dos, no uno.',
      ref: 'Hechos 3:13',
    },
    {
      speaker: 'baker',
      text: 'Estamos de acuerdo: el Padre y el Hijo son dos personas distintas. La pregunta es cuál de los dos habló a los profetas como Jehová.',
      highlight: 'cuál de los dos',
    },
    {
      speaker: 'rios',
      text: 'En Zacarías, Jehová dice: «mirarán a mí, a quien traspasaron». Y Juan aplica ese versículo a Jesús en la cruz: «Mirarán al que traspasaron».',
      highlight: '«Mirarán al que traspasaron».',
      ref: 'Zacarías 12:10 · Juan 19:37',
    },
    { speaker: 'testigos', text: 'Esa es su interpretación.' },
    {
      speaker: 'baker',
      text: 'Entonces veamos su propia traducción. En Apocalipsis, capítulo 1, versículo 8, dice: «Yo soy el Alfa y la Omega, dice Jehová Dios». Y en el capítulo 22, el Alfa y la Omega dice: «Yo Jesús he enviado mi ángel».',
      highlight: '«Yo Jesús he enviado mi ángel».',
      ref: 'Apocalipsis 1:8 · 22:13, 16',
    },
    {
      speaker: 'rios',
      text: 'El que habló como Jehová en el Antiguo Testamento es el mismo que nació en Belén. Por eso pudo decir: «Antes que Abraham fuese, yo soy».',
      highlight: '«Antes que Abraham fuese, yo soy».',
      ref: 'Juan 8:58',
    },
    { speaker: 'juez', text: 'Queda registrado. Continuaremos.' },
  ],
};
