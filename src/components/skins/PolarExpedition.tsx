import type { SkinProps } from './types';
import { WWIIPlottingRoom } from './WWIIPlottingRoom';
import './polar.css';

/** Share the map, staged narration and replay controls, with field-book materials scoped to this room. */
export function PolarExpedition(props: SkinProps) {
  return <div className="polar expedition-room"><WWIIPlottingRoom {...props} /></div>;
}
