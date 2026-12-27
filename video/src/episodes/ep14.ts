// Episodio 14 — "¿Falló la profecía de Salem?"
// Adaptación libre (con palabras propias) de «El día de la defensa», págs. 16–17.
// Citas bíblicas: Reina-Valera 1909 (dominio público), con ortografía actualizada.
// Doctrina y Convenios 111 se resume y se cita brevemente, como en el libro.

import type { EpisodeData } from './types';

export const EP14: EpisodeData = {
  id: 'ep14',
  number: 14,
  hook: ['¿Falló la profecía de ', 'SALEM', '?'],
  next: 'Próximo episodio: ¿Quién es la cabeza de la Iglesia?',
  lines: [
    { speaker: 'juez', text: 'El ministro de la Iglesia de Cristo tiene la palabra.' },
    {
      speaker: 'iglesiacristo',
      text: 'Ustedes usaron Deuteronomio para decir que las profecías de José Smith se cumplen. Pues en Doctrina y Convenios, sección ciento once, el Señor promete a los santos un tesoro en Salem, la ciudad en sus manos, y oro y plata para pagar sus deudas.',
      highlight: 'un tesoro en Salem,',
      ref: 'D. y C. 111',
    },
    {
      speaker: 'iglesiacristo',
      text: 'Nada de eso ocurrió. Nunca recibieron la ciudad ni sus riquezas. Por lo tanto, esa revelación fue falsa.',
      highlight: 'esa revelación fue falsa.',
    },
    {
      speaker: 'baker',
      text: 'Veamos el contexto. José Smith y tres élderes fueron a Salem por un mes, a predicar. El tesoro que el Señor tenía allí para Sion eran personas: los conversos que se bautizaron.',
      highlight: 'eran personas:',
    },
    {
      speaker: 'rios',
      text: 'Conocerían a gente importante, no para hacerse ricos, sino para abrir puertas a la obra. Y el Señor dijo que la ciudad sería suya «a su debido tiempo». Nunca dijo cuándo.',
      highlight: '«a su debido tiempo».',
      ref: 'D. y C. 111:2-4',
    },
    { speaker: 'iglesiacristo', text: 'Muy conveniente. Una profecía sin fecha nunca puede fallar.' },
    {
      speaker: 'baker',
      text: 'Piense en Isaías: «He aquí que la virgen concebirá, y parirá hijo». Si alguien, cien años antes de Cristo, lo hubiera llamado falso profeta porque aún no se cumplía, ¿habría tenido razón?',
      highlight: '¿habría tenido razón?',
      ref: 'Isaías 7:14',
    },
    {
      speaker: 'rios',
      text: 'Lo mismo con la Guerra Civil: en mil ochocientos cincuenta y ocho todavía no empezaba. Que una parte de la profecía no se haya cumplido aún, no la hace falsa.',
      highlight: 'no la hace falsa.',
    },
    { speaker: 'juez', text: 'La defensa ha respondido. Ahora, la Iglesia Anglicana tiene una pregunta.' },
  ],
};
