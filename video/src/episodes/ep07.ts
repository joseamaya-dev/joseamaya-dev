// Episodio 7 — "¿Solo 144 000 estarán ante el trono?"
// Adaptación libre (con palabras propias) de «El día de la defensa», pág. 11.
// Citas bíblicas: Reina-Valera 1909 (dominio público), con ortografía actualizada.

import type { EpisodeData } from './types';

export const EP07: EpisodeData = {
  id: 'ep07',
  number: 7,
  hook: ['¿Solo ', '144 000', ' estarán ante el trono?'],
  next: 'Próximo episodio: ¿Sábado o domingo?',
  lines: [
    { speaker: 'juez', text: 'Los Testigos de Jehová tienen una pregunta más.' },
    {
      speaker: 'testigos',
      text: 'Ustedes hablan de muchísima gente en la presencia de Dios. Pero Apocalipsis da un número exacto: «ciento cuarenta y cuatro mil señalados de todas las tribus de los hijos de Israel». Ellos son los siervos especiales que están ante el trono.',
      highlight: '«ciento cuarenta y cuatro mil señalados',
      ref: 'Apocalipsis 7:4',
    },
    {
      speaker: 'baker',
      text: 'Estamos de acuerdo en que los ciento cuarenta y cuatro mil son especiales. Pero sigamos leyendo. Justo después, Juan dice: «he aquí una gran compañía, la cual ninguno podía contar».',
      highlight: '«he aquí una gran compañía, la cual ninguno podía contar».',
      ref: 'Apocalipsis 7:9',
    },
    {
      speaker: 'rios',
      text: 'Era gente «de todas gentes y linajes y pueblos y lenguas», y estaba «delante del trono y en la presencia del Cordero, vestidos de ropas blancas».',
      highlight: '«delante del trono y en la presencia del Cordero, vestidos de ropas blancas».',
      ref: 'Apocalipsis 7:9',
    },
    { speaker: 'testigos', text: 'Pero el versículo quince habla de los ciento cuarenta y cuatro mil.' },
    {
      speaker: 'baker',
      text: 'Lea el contexto: un anciano pregunta quiénes son los de ropas blancas, y responde: «Por esto están delante del trono de Dios, y le sirven día y noche en su templo».',
      highlight: '«Por esto están delante del trono de Dios, y le sirven día y noche en su templo».',
      ref: 'Apocalipsis 7:13-15',
    },
    {
      speaker: 'rios',
      text: 'Los ciento cuarenta y cuatro mil son primicias, no el total. Ante el trono de Dios hay lugar para una multitud que nadie puede contar.',
      highlight: 'una multitud que nadie puede contar.',
      ref: 'Apocalipsis 14:4',
    },
    { speaker: 'juez', text: 'Queda registrado. La siguiente pregunta corresponde al representante adventista.' },
  ],
};
