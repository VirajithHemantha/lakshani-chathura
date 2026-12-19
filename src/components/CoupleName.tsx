import React from 'react';
import type { Side } from '../guest';
import { BRIDE_NAME, GROOM_NAME } from '../wedding';

/** A name in the decorative font; the bride's first letter uses plain Cinzel. */
export const CoupleName: React.FC<{ side: Side }> = ({ side }) =>
  side === 'groom' ? (
    <>{GROOM_NAME}</>
  ) : (
    <><span className="font-cinzel">{BRIDE_NAME[0]}</span>{BRIDE_NAME.slice(1)}</>
  );
