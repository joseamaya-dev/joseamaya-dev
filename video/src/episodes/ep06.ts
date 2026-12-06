// Episodio 6 — "¿Qué pasa con el espíritu al morir?"
// Adaptación libre (con palabras propias) de «El día de la defensa», págs. 10–11.
// Citas bíblicas: Reina-Valera 1909 (dominio público), con ortografía actualizada.

import type { EpisodeData } from './types';

export const EP06: EpisodeData = {
  id: 'ep06',
  number: 6,
  hook: ['¿Qué pasa con el ', 'ESPÍRITU', ' al morir?'],
  next: 'Próximo episodio: ¿Solo 144 000 estarán ante el trono?',
  lines: [
    { speaker: 'juez', text: 'Pasemos al siguiente punto. Los Testigos de Jehová tienen otra pregunta.' },
    {
      speaker: 'testigos',
      text: 'Ustedes enseñan que, al morir, el espíritu va a un mundo de espíritus. Pero Eclesiastés dice que «los muertos nada saben», y que en el sepulcro «no hay obra, ni industria, ni ciencia, ni sabiduría». ¿Cómo puede haber obra después de la muerte?',
      highlight: '«los muertos nada saben»',
      ref: 'Eclesiastés 9:5, 10',
    },
    {
      speaker: 'baker',
      text: 'Ese pasaje habla del cuerpo en la tumba. Y el mismo libro, al final, explica qué pasa con cada parte: «el polvo se torne a la tierra, como era, y el espíritu se vuelva a Dios que lo dio».',
      highlight: '«el polvo se torne a la tierra, como era, y el espíritu se vuelva a Dios que lo dio».',
      ref: 'Eclesiastés 12:7',
    },
    {
      speaker: 'rios',
      text: 'Recuerden el monte de la transfiguración: «he aquí les aparecieron Moisés y Elías, hablando con él». Moisés había muerto siglos antes, y Cristo todavía no había resucitado.',
      highlight: '«he aquí les aparecieron Moisés y Elías, hablando con él».',
      ref: 'Mateo 17:3 · Deuteronomio 34:5',
    },
    { speaker: 'testigos', text: 'Fue solo una visión.' },
    {
      speaker: 'baker',
      text: 'Aun así, Moisés hablaba con el Señor. Y Pedro enseña: «por esto también ha sido predicado el evangelio a los muertos; para que sean juzgados en carne según los hombres, y vivan en espíritu según Dios».',
      highlight: 'y vivan en espíritu según Dios».',
      ref: '1 Pedro 4:6',
    },
    {
      speaker: 'rios',
      text: '¿Para qué predicar a quien no puede entender? El cuerpo descansa en la tumba, pero el espíritu sigue vivo, y espera la resurrección.',
      highlight: 'el espíritu sigue vivo,',
    },
    { speaker: 'juez', text: 'La defensa ha respondido. Continuaremos en la próxima sesión.' },
  ],
};
