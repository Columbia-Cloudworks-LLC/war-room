/** Narration control icons. They inherit `currentColor` from the button and never outgrow it. */

const svg = { width: 18, height: 18, fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true } as const;

export function StopIcon() {
  return (
    <svg viewBox="0 0 24 24" {...svg}>
      <rect x="6" y="6" width="12" height="12" rx="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** A play triangle inside a looping arrow: hear it again from the start. */
export function ReplayIcon() {
  return (
    <svg viewBox="0 0 24 24" {...svg}>
      <path d="M19.5 12a7.5 7.5 0 1 1-2.2-5.3" />
      <path d="M18 2.8v4.4h-4.4" />
      <path d="M10 8.8v6.4l5.2-3.2z" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** A head in profile with the voice coming from its mouth; struck through and faded when off. */
export function VoiceIcon({ on }: { on: boolean }) {
  return (
    <svg viewBox="0 0 26 24" {...svg} style={{ opacity: on ? 1 : 0.45 }}>
      <path d="M8 21v-3.2c-2.4-1.2-4-3.6-4-6.6a6.4 6.4 0 0 1 12.8 0v.4l1.7 2.7c.2.4 0 .8-.5.8h-1.2v2a1.6 1.6 0 0 1-1.6 1.6H13.5V21" />
      <path d="M20.6 10a3.6 3.6 0 0 1 0 4.4" />
      <path d="M23 7.6a7.4 7.4 0 0 1 0 9.2" />
      {!on && <path d="M3 3l20 18" strokeWidth={2.2} />}
    </svg>
  );
}
