import type { BattleSide } from '../types/briefing';

/**
 * Flags laid edge to edge as a background, in the order given, meeting on
 * diagonal lines: each takes an equal share of the width. One flag alone fills the whole box. Decorative: the caller's text names
 * the sides. Fill a `relative overflow-hidden` parent.
 */

type Flag = BattleSide['flag'];

/** Half the run of a diagonal, and half the thickness of the line drawn on it, in px. */
const SLANT = 18;
const LINE = 1.5;

/** Where a cropped flag is held: towards the hoist and the top, where cantons and emblems sit. */
const FOCUS = '0% 30%';

const flagUrl = (flag: Flag) => `url("${import.meta.env.BASE_URL}${encodeURI(flag.image.file)}")`;

export function FlagBand({ flags, className = '' }: { flags: Flag[]; className?: string }) {
  const n = flags.length;
  const share = 100 / n;
  return (
    <span aria-hidden className={`pointer-events-none absolute inset-0 ${className}`}>
      {flags.map((flag, i) => {
        // The box overhangs its share by the slant wherever it meets a neighbour; the clip cuts the diagonals back out of it.
        const left = i === 0 ? '0' : `${2 * SLANT}px`;
        const right = i === n - 1 ? '100%' : `calc(100% - ${2 * SLANT}px)`;
        return (
          <span
            key={i}
            className="absolute inset-y-0 bg-cover"
            style={{
              left: i === 0 ? 0 : `calc(${i * share}% - ${SLANT}px)`,
              width: `calc(${share}% + ${((i > 0 ? 1 : 0) + (i < n - 1 ? 1 : 0)) * SLANT}px)`,
              backgroundPosition: FOCUS,
              backgroundImage: flagUrl(flag),
              clipPath: n === 1 ? undefined : `polygon(${left} 0, 100% 0, ${right} 100%, 0 100%)`,
            }}
          />
        );
      })}
      {flags.slice(1).map((_, i) => (
        <span
          key={i}
          className="absolute inset-y-0 bg-ink"
          style={{
            left: `calc(${(i + 1) * share}% - ${SLANT + LINE}px)`,
            width: `${2 * (SLANT + LINE)}px`,
            clipPath: `polygon(${2 * SLANT}px 0, 100% 0, ${2 * LINE}px 100%, 0 100%)`,
          }}
        />
      ))}
    </span>
  );
}
