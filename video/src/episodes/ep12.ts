// Episodio 12 — "Por sus frutos los conoceréis"
// Adaptación libre (con palabras propias) de «El día de la defensa», págs. 15–16.
// Citas bíblicas: Reina-Valera 1909 (dominio público), con ortografía actualizada.

import type { EpisodeData } from './types';

export const EP12: EpisodeData = {
  id: 'ep12',
  number: 12,
  hook: ['«Por sus ', 'FRUTOS', ' los conoceréis»'],
  next: 'Próximo episodio: ¿Interpretar o revelar?',
  lines: [
    {
      speaker: 'baker',
      text: 'Jesús dio otra prueba para reconocer a un profeta: «Por sus frutos los conoceréis». Y añadió: «No puede el buen árbol llevar malos frutos, ni el árbol maleado llevar frutos buenos».',
      highlight: '«Por sus frutos los conoceréis».',
      ref: 'Mateo 7:15-20',
    },
    {
      speaker: 'rios',
      text: 'Por medio de José Smith vino el Libro de Mormón, otro testigo de que Jesús es el Cristo. Vinieron nuevas escrituras, profecías, y la Palabra de Sabiduría, una ley de salud.',
      highlight: 'otro testigo de que Jesús es el Cristo.',
    },
    {
      speaker: 'ateo',
      text: 'Entonces usaré su mismo argumento. Los fundadores de estas otras cuatro iglesias también dieron buenos frutos. Según su lógica, ellos también serían profetas.',
      highlight: 'también serían profetas.',
    },
    {
      speaker: 'baker',
      text: 'Acepto el desafío. Representante de los Testigos de Jehová: ¿qué frutos aportó el pastor Russell a la causa de la verdad?',
    },
    {
      speaker: 'testigos',
      text: 'Una interpretación correcta de las Escrituras, un mayor entendimiento de Jehová, y una organización que no tiene comparación en el mundo.',
      highlight: 'Una interpretación correcta de las Escrituras,',
    },
    {
      speaker: 'rios',
      text: 'Y a la iglesia adventista: ¿qué dio al mundo Elena G. de White que no tuviéramos antes?',
    },
    {
      speaker: 'adventista',
      text: 'Una interpretación correcta de las Escrituras, sobre todo del día de reposo, y el plan correcto de la vida.',
      highlight: 'Una interpretación correcta de las Escrituras,',
    },
    {
      speaker: 'baker',
      text: 'La Ciencia Cristiana habla de su interpretación y de la sanidad por la fe; los pentecostales, del bautismo del Espíritu y sus dones. Les agradezco su sinceridad.',
    },
    {
      speaker: 'rios',
      text: 'Pero noten algo: todos responden con una interpretación de la Biblia. Ninguno trajo una nueva revelación ni nuevas escrituras. Esa es la diferencia que vamos a mostrar.',
      highlight: 'Ninguno trajo una nueva revelación ni nuevas escrituras.',
    },
    { speaker: 'juez', text: 'Muy bien. Lo veremos en la próxima sesión.' },
  ],
};
