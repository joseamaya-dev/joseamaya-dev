// Episodio 13 — "¿Interpretar o revelar?"
// Adaptación libre (con palabras propias) de «El día de la defensa», págs. 16–17.
// Se conserva el argumento del libro con un tono respetuoso hacia las demás iglesias.
// Citas bíblicas: Reina-Valera 1909 (dominio público), con ortografía actualizada.

import type { EpisodeData } from './types';

export const EP13: EpisodeData = {
  id: 'ep13',
  number: 13,
  hook: ['¿Interpretar o ', 'REVELAR', '?'],
  next: 'Próximo episodio: ¿Falló la profecía de Salem?',
  lines: [
    { speaker: 'juez', text: 'La defensa puede mostrar la diferencia que anunció.' },
    {
      speaker: 'baker',
      text: 'Gracias. Estas iglesias enseñan cosas distintas, así que no pueden ser verdaderas todas a la vez. Por eso importan tanto los requisitos que da la Biblia para un profeta.',
      highlight: 'no pueden ser verdaderas todas a la vez.',
    },
    {
      speaker: 'rios',
      text: 'Fíjense en cómo empezó cada una: con la sanidad por la fe, con el día de reposo, con el nombre de Jehová, o con el día de Pentecostés. Todos son principios que ya estaban en la Biblia desde hace mil novecientos años.',
      highlight: 'ya estaban en la Biblia',
    },
    {
      speaker: 'baker',
      text: 'Son verdades buenas, pero no son nuevas. Y Jesús enseñó que el hombre no vive solo del pan, «mas con toda palabra que sale de la boca de Dios».',
      highlight: '«mas con toda palabra que sale de la boca de Dios».',
      ref: 'Mateo 4:4',
    },
    { speaker: 'testigos', text: 'Nosotros estudiamos la Biblia con mucho cuidado. Nuestra interpretación es la correcta.' },
    {
      speaker: 'rios',
      text: 'Pedro advirtió que «ninguna profecía de la Escritura es de particular interpretación», porque «los santos hombres de Dios hablaron siendo inspirados del Espíritu Santo».',
      highlight: '«ninguna profecía de la Escritura es de particular interpretación»,',
      ref: '2 Pedro 1:20-21',
    },
    {
      speaker: 'baker',
      text: 'Y Pedro podía explicar las Escrituras porque había visto la majestad de Cristo, y oído la voz del Padre en el monte santo. La autoridad para interpretar viene de la revelación.',
      highlight: 'La autoridad para interpretar viene de la revelación.',
      ref: '2 Pedro 1:16-19',
    },
    {
      speaker: 'rios',
      text: 'Respetamos la sinceridad de todos. Pero un profeta no solo interpreta: recibe revelación, trae nuevas escrituras, y da testimonio de Cristo, porque «el testimonio de Jesús es el espíritu de la profecía».',
      highlight: '«el testimonio de Jesús es el espíritu de la profecía».',
      ref: 'Apocalipsis 19:10',
    },
    { speaker: 'juez', text: 'Queda anotado. La Iglesia de Cristo tiene una objeción.' },
  ],
};
