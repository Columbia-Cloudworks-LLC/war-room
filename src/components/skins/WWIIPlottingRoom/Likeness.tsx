import { useLayoutEffect, useRef } from 'react';
import type { FactionFlag, Portrait } from '../../../types/briefing';
import { assetUrl as asset } from './staging/ExhibitTray';

/**
 * A person's portrait in a photo-print frame, cropped to the face. A generated
 * likeness (not a portrait from life) carries an "AI" mark in
 * its bottom-right corner; a silhouette stands in while none is on file.
 */
export function Likeness({ portrait, name, frame, bevel = false, className = '' }: { portrait: Portrait | undefined; name: string; frame?: string; /** Let into map chrome: a steel bevel and vignette instead of the print edge. */ bevel?: boolean; className?: string }) {
  const style = bevel ? undefined : { borderColor: frame ?? 'var(--color-paper-dim)' };
  const print = bevel ? 'hud-frame hud-portrait block' : 'likeness relative overflow-hidden bg-rule';
  if (!portrait) {
    return (
      <div role="img" aria-label={`${name}: no portrait`} title={`${name}. No likeness found in a free archive.`} className={`${print} ${className}`} style={style}>
        <svg viewBox="0 0 40 50" className="h-full w-full text-paper-dim/45" aria-hidden="true">
          <circle cx="20" cy="19" r="8.5" fill="currentColor" />
          <path d="M3 52c0-11 7.5-18 17-18s17 7 17 18z" fill="currentColor" />
        </svg>
      </div>
    );
  }
  const { image, crop, dated, identification, generated } = portrait;
  const note = generated
    ? `${name}. AI-generated likeness, not a portrait from life. Made with ${generated.model} from: ${generated.basis}`
    : `${name}, ${dated}. ${identification ? `${identification} ` : ''}${image.credit} (${image.license})`;
  // Show the head-and-shoulders box of the whole archive image (4:5, like the frame).
  const place = crop
    ? { position: 'absolute', maxWidth: 'none', width: `${100 / crop.w}%`, height: `${100 / crop.h}%`, left: `${(-crop.x / crop.w) * 100}%`, top: `${(-crop.y / crop.h) * 100}%` }
    : { width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 20%' };
  return (
    <div className={`${print} ${className}`} style={style} title={note}>
      <img src={asset(image.file)} alt={generated ? `${name} (AI-generated likeness)` : name} className="portrait-tint" style={place as React.CSSProperties} draggable={false} />
      {generated && (
        <span className="absolute right-0.5 bottom-0.5 z-10 rounded-[2px] bg-ink/85 px-1 font-type text-[9px] leading-[13px] font-bold tracking-wide text-lamp" aria-hidden="true">
          AI
        </span>
      )}
    </div>
  );
}

/**
 * The commander's portrait with their national flag flat beside it: one row of
 * fixed height, the portrait 4:5 and the flag at its own proportions, so every
 * flag is whole and the same height whatever the name below. The pair sets the
 * width of the commander widget.
 */
export function CommanderLikeness({ portrait, flag, name }: { portrait: Portrait | undefined; flag: FactionFlag | undefined; name: string }) {
  const ratio = flag ? flag.image.width / flag.image.height : 0;
  return (
    <div className="flex h-(--h) [--h:64px] sm:[--h:90px]">
      <Likeness portrait={portrait} name={name} bevel className="aspect-4/5 h-full shrink-0" />
      {flag && (
        <div className="hud-frame hud-flag -ml-px h-full shrink-0" style={{ width: `calc(var(--h) * ${ratio.toFixed(4)})` }} title={`${flag.name}. ${flag.image.credit} (${flag.image.license})`}>
          <img src={asset(flag.image.file)} alt={flag.name} className="absolute inset-0 h-full w-full" draggable={false} />
        </div>
      )}
    </div>
  );
}

/**
 * One line of text that never wraps and never widens its box: where it would
 * overflow, its type steps down until it fits (to a floor of 8px).
 */
export function FitLine({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const el = useRef<HTMLParagraphElement>(null);
  useLayoutEffect(() => {
    const p = el.current;
    if (!p) return;
    const fit = () => {
      p.style.fontSize = '';
      let size = parseFloat(getComputedStyle(p).fontSize);
      while (p.scrollWidth > p.clientWidth + 0.5 && size > 8) {
        size -= 0.5;
        p.style.fontSize = `${size}px`;
      }
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(p);
    return () => ro.disconnect();
  }, [children]);
  return (
    <p ref={el} className={`w-0 min-w-full overflow-hidden whitespace-nowrap ${className}`}>
      {children}
    </p>
  );
}
