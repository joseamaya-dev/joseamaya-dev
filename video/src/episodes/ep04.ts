// Episodio 4 — "¿Se contradice el LIBRO DE MORMÓN?"
// Adaptación libre (con palabras propias) de «El día de la defensa», págs. 8–9.
// Citas bíblicas: Reina-Valera 1909 (dominio público), con ortografía actualizada.
// Citas del Libro de Mormón: fragmentos breves.

import type { EpisodeData } from './types';

export const EP04: EpisodeData = {
  id: 'ep04',
  number: 4,
  hook: ['¿Se contradice el ', 'LIBRO DE MORMÓN', '?'],
  next: 'Próximo episodio: ¿Es Jesús el Jehová del Antiguo Testamento?',
  lines: [
    { speaker: 'juez', text: 'Siguiente punto. Tiene la palabra el ministro luterano.' },
    {
      speaker: 'luterano',
      text: 'Su libro contradice la Biblia. Alma dice que Cristo nacería «en Jerusalén», pero la Biblia dice que nació en Belén. ¿Cómo puede Belén ser Jerusalén?',
      highlight: '¿Cómo puede Belén ser Jerusalén?',
      ref: 'Alma 7:10 · Lucas 2:4',
    },
    {
      speaker: 'baker',
      text: 'Lea la frase completa: «en Jerusalén, que es la tierra de nuestros antepasados». Habla de la región, y Belén está a pocos kilómetros de la ciudad.',
      highlight: 'la tierra de nuestros antepasados».',
      ref: 'Alma 7:10',
    },
    {
      speaker: 'rios',
      text: 'La Biblia también usa los nombres con amplitud. Del rey Amasías dice: «sepultáronlo en Jerusalén con sus padres, en la ciudad de David». Y en Lucas, la ciudad de David es Belén.',
      highlight: 'en la ciudad de David».',
      ref: '2 Reyes 14:20 · Lucas 2:4',
    },
    {
      speaker: 'luterano',
      text: 'Hay más. En la crucifixión, Lucas habla de tres horas de tinieblas. El Libro de Mormón, de tres días. ¿Cuál de los dos es?',
      highlight: '¿Cuál de los dos es?',
      ref: 'Lucas 23:44 · 3 Nefi 8:23',
    },
    {
      speaker: 'baker',
      text: 'Son lugares distintos. En Egipto «hubo densas tinieblas tres días», y al mismo tiempo «todos los hijos de Israel tenían luz en sus habitaciones».',
      highlight: 'tenían luz en sus habitaciones».',
      ref: 'Éxodo 10:22-23',
    },
    {
      speaker: 'rios',
      text: 'Lucas describe lo que pasó en Jerusalén; el Libro de Mormón, lo que pasó en otro continente. Que la oscuridad durara distinto en cada lugar no es una contradicción.',
      highlight: 'no es una contradicción.',
    },
    { speaker: 'juez', text: 'La respuesta es suficiente. Continuemos.' },
  ],
};
