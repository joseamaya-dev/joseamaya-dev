import React from 'react';
import { PizarraEpisode } from './GA01';
import { RP01_DURATION, SCENES } from './rp01-scenes';

export { RP01_DURATION };
export const RP01: React.FC = () => (
  <PizarraEpisode scenes={SCENES} credits={['Citas bíblicas: Reina-Valera 1909.', 'Canal no oficial · Con respeto a todas las iglesias']} />
);
