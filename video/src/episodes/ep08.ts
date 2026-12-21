// Episodio 8 — "¿Sábado o domingo?"
// Adaptación libre (con palabras propias) de «El día de la defensa», págs. 11–12.
// Citas bíblicas: Reina-Valera 1909 (dominio público), con ortografía actualizada.
// Doctrina y Convenios 68:29 se cita brevemente, como en el libro.

import type { EpisodeData } from './types';

export const EP08: EpisodeData = {
  id: 'ep08',
  number: 8,
  hook: ['¿', 'SÁBADO', ' o domingo?'],
  next: 'Próximo episodio: ¿Cómo saber si José Smith fue profeta?',
  lines: [
    { speaker: 'juez', text: 'Tiene la palabra el representante adventista.' },
    {
      speaker: 'adventista',
      text: 'El cuarto mandamiento pide santificar el día de reposo, y ese día es el sábado. Su propia Doctrina y Convenios dice que en Sion «observarán el día del Señor para santificarlo». Entonces, ¿por qué ustedes se reúnen el domingo?',
      highlight: '«observarán el día del Señor para santificarlo».',
      ref: 'Éxodo 20:8 · D. y C. 68:29',
    },
    {
      speaker: 'baker',
      text: 'Es una buena pregunta, y la respuesta está en la Biblia. Jesús enseñó: «El sábado por causa del hombre es hecho; no el hombre por causa del sábado».',
      highlight: '«El sábado por causa del hombre es hecho; no el hombre por causa del sábado».',
      ref: 'Marcos 2:27',
    },
    {
      speaker: 'rios',
      text: 'Cristo resucitó el primer día de la semana. Y ese mismo día, y ocho días después, se apareció a sus discípulos reunidos.',
      highlight: 'el primer día de la semana.',
      ref: 'Juan 20:1, 19, 26',
    },
    { speaker: 'adventista', text: 'Eso no prueba que cambiaran el día de adoración.' },
    {
      speaker: 'baker',
      text: 'Pero Lucas cuenta que «el día primero de la semana», los discípulos se juntaban «a partir el pan». Y Pablo pidió apartar las ofrendas cada primer día de la semana.',
      highlight: '«el día primero de la semana»,',
      ref: 'Hechos 20:7 · 1 Corintios 16:2',
    },
    {
      speaker: 'rios',
      text: 'Por eso Juan lo llamó «el día del Señor». Lo importante es apartar un día santo para Dios, en memoria de su Hijo resucitado.',
      highlight: '«el día del Señor».',
      ref: 'Apocalipsis 1:10',
    },
    { speaker: 'juez', text: 'La defensa ha respondido. Continuaremos.' },
  ],
};
