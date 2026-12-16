import { useEffect, useRef, useState } from 'react';
import type { Campaign } from '../lib/campaigns';
import { castingDirector } from '../lib/castingDirector';
import { loadBriefing } from '../lib/corpus';
import type { BattleManifest, Casting, FactionBriefing } from '../types/briefing';
import { SKINS, DEFAULT_SKIN_ID } from './skins';
import type { SealedOrder } from './skins/types';
import { ChairOffer, OrderCard } from './skins/WWIIPlottingRoom/AcrossTheLines';
import { Cite } from './skins/WWIIPlottingRoom/Citations';
import { usePreload } from './skins/WWIIPlottingRoom/preload';
import { Replay } from './skins/WWIIPlottingRoom/replay/Replay';

interface Side {
  briefing: FactionBriefing;
  casting: Casting;
}

interface Chapter {
  sides: Side[];
  entry: Campaign['chapters'][number];
}

interface Props {
  campaign: Campaign;
  onExit(): void;
}

export function CampaignJournal({ campaign, manifest, onExit }: Props & { manifest: BattleManifest[] }) {
  const [chapters, setChapters] = useState<Chapter[]>();
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    let active = true;
    Promise.all(campaign.chapters.map(async entry => {
      const battle = manifest.find(b => b.battleId === entry.battleId);
      if (!battle?.availableFactions.length) throw new Error(entry.battleId);
      const sides = await Promise.all(battle.availableFactions.map(async ref => {
        const briefing = await loadBriefing(ref.briefingFile);
        if (!briefing.replay || briefing.battleId !== entry.battleId) throw new Error(ref.briefingFile);
        return { briefing, casting: castingDirector.cast(briefing) };
      }));
      return { sides, entry };
    })).then(items => { if (active) setChapters(items); }, () => { if (active) setFailed(true); });
    return () => { active = false; };
  }, [campaign, manifest, attempt]);

  if (!chapters) return <div className="p-8 font-type text-paper">
    <button className="room-btn" onClick={onExit}>← Scenarios</button>
    {failed ? <button className="room-btn ml-4" onClick={() => { setFailed(false); setAttempt(attempt + 1); }}>Could not load chapters · Retry</button>
      : <p role="status" className="mt-4">Opening the journal…</p>}
  </div>;
  return <Journal campaign={campaign} chapters={chapters} onExit={onExit} />;
}

interface Entry {
  first: SealedOrder;
  second?: SealedOrder;
  pending?: boolean;
}

function seal(side: Side, choiceId: string): SealedOrder | undefined {
  const committed = side.briefing.decisionGate.choices.find(c => c.choiceId === choiceId);
  return committed && { ...side, committed };
}

function reference(order: SealedOrder) {
  return { briefingId: order.briefing.briefingId, choiceId: order.committed.choiceId };
}

// A single order keeps the original Terra Nova save format. Only the last chapter can be pending.
function readOrders(key: string, chapters: Chapter[]): Entry[] {
  const entries: Entry[] = [];
  try {
    const saved = JSON.parse(localStorage.getItem(key) ?? '[]');
    if (!Array.isArray(saved)) return [];
    for (const { sides } of chapters) {
      const record = saved[entries.length];
      const side = sides.find(s => s.briefing.briefingId === record?.briefingId);
      const first = side && seal(side, record.choiceId);
      if (!first) break;
      const other = sides.find(s => s !== side && s.briefing.briefingId === record.second?.briefingId);
      const second = other && seal(other, record.second.choiceId);
      const pending = sides.length === 2 && !second && !!(record.pending || record.second);
      entries.push({ first, second, pending });
      if (pending) break;
    }
  } catch { /* A disabled or unreadable store starts a fresh journal. */ }
  return entries;
}

function ChapterReplay({ order, back, silent, label }: {
  order: SealedOrder; back(): void; silent: boolean; label: string;
}) {
  const preload = usePreload(order.briefing);
  const polar = order.briefing.eraSkinId === 'polar-expedition';
  return <div className={`relative h-dvh bg-ink text-paper ${polar ? 'polar' : ''}`}>
    {preload.ready ? <Replay {...order} replay={order.briefing.replay!}
      journal={label} silent={silent} onReturn={back} onRestart={back} />
      : <div className="p-8 font-type"><button className="room-btn" onClick={back}>{label}</button>
        <p className="mt-4" role="status">Preparing the replay · {preload.done} / {preload.total}</p></div>}
  </div>;
}

type View = { page: 'journal' } | { page: 'offer' } | { page: 'read'; side: Side } |
  { page: 'compare'; index: number } | { page: 'watch'; index: number; order: SealedOrder };

function Journal({ campaign, chapters, onExit }: Props & { chapters: Chapter[] }) {
  const key = 'war-room:campaign:' + campaign.id;
  const [orders, setOrders] = useState(() => readOrders(key, chapters));
  const [saved, setSaved] = useState(true);
  const [voice, setVoice] = useState(true);
  const [view, setView] = useState<View>({ page: 'journal' });
  const [reset, setReset] = useState(false);
  const nextStep = useRef<HTMLLIElement>(null);
  const polar = campaign.id === 'terra-nova';
  const latest = orders.at(-1);
  const pending = latest?.pending ? latest.first : undefined;
  const count = orders.length - (pending ? 1 : 0);
  const current = chapters[count];
  const last = latest?.first.briefing;
  const journal = () => setView({ page: 'journal' });
  const compare = (index: number) => setView({ page: 'compare', index });
  const watch = (index: number, order: SealedOrder) => setView({ page: 'watch', index, order });
  const save = (entries: Entry[]) => {
    setReset(false);
    setOrders(entries);
    try {
      localStorage.setItem(key, JSON.stringify(entries.map(({ first, second, pending }) => ({
        ...reference(first), second: second && reference(second), pending,
      }))));
      setSaved(true);
    } catch { setSaved(false); }
  };

  if (view.page === 'watch') {
    const paired = orders[view.index]?.second;
    return <ChapterReplay order={view.order} silent={!voice}
      label={paired ? 'Compare orders' : polar ? 'Expedition journal' : 'Campaign journal'}
      back={paired ? () => compare(view.index) : journal} />;
  }
  if (view.page === 'compare') {
    const { first, second } = orders[view.index]!;
    return <main className="h-dvh overflow-y-auto bg-ink px-4 py-8 text-paper">
      <div className="mx-auto max-w-5xl">
        <p className="font-type text-sm text-lamp">Across the Lines · {chapters[view.index]!.entry.title}</p>
        <h1 className="mt-3 font-slab text-3xl">Both orders, side by side</h1>
        <p className="mt-2 font-type text-sm text-paper-dim">{current ? 'Replays and reports with hindsight open after the final chapter.' : 'Watch either replay or compare each side’s reports with hindsight.'}</p>
        <div className="my-6 grid gap-5 md:grid-cols-2 md:gap-y-0">
          {[first, second!].map(order => <OrderCard key={order.briefing.briefingId} order={order}
            watch={current ? undefined : () => watch(view.index, order)} />)}
        </div>
        <button className="order-btn" onClick={journal}>Campaign journal →</button>
      </div>
    </main>;
  }
  if (view.page === 'offer' && pending && current) {
    const other = current.sides.find(s => s.briefing !== pending.briefing)!;
    return <div className="relative h-dvh bg-ink text-paper">
      <ChairOffer next={other.briefing} faction={other.briefing.factionName} journal={journal}
        change={() => setView({ page: 'read', side: other })}
        reveal={() => { save([...orders.slice(0, count), { first: pending }]); journal(); }} />
    </div>;
  }
  if (view.page === 'read' && current) {
    const { side } = view;
    const Skin = SKINS[side.briefing.eraSkinId] ?? SKINS[DEFAULT_SKIN_ID]!;
    const paired = current.sides.length === 2;
    const heading = pending ? 'First order sealed' : paired ? 'Across the Lines' : polar ? 'Field journal' : campaign.title;
    return <Skin {...side} onExit={journal} chapter={{
      heading: heading + ' · ' + (count + 1) + ' of ' + chapters.length + ' · ' + current.entry.title,
      voiceOn: voice,
      record(id, aloud) {
        const order = seal(side, id);
        if (!order) return;
        setVoice(aloud);
        if (pending) {
          save([...orders.slice(0, count), { first: pending, second: order }]);
          compare(count);
        } else {
          save([...orders, { first: order, pending: paired }]);
          setView({ page: paired ? 'offer' : 'journal' });
        }
      },
    }} />;
  }

  const plate = current ?? chapters.at(-1)!;
  const photoFile = !current && polar ? 'scott-party-at-pole-1912.jpg' : plate.entry.photo;
  const photo = plate.sides[0]!.briefing.exhibits?.find(e => e.image && (!photoFile || e.image.file.endsWith(photoFile)));
  return (
    <main data-campaign={campaign.id} className="journal h-dvh overflow-y-auto">
      <div className="mx-auto max-w-6xl px-4 py-5 sm:px-8 sm:py-9">
        <header className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <button className="room-btn" onClick={onExit}>← Scenarios</button>
          <p className="font-type text-xs uppercase tracking-widest">Campaign · {count} of {chapters.length} recorded</p>
          {current && <button className="room-btn" onClick={() => {
            nextStep.current?.focus({ preventScroll: true });
            nextStep.current?.scrollIntoView({ block: 'center' });
          }}>Jump to chapter {count + 1} ↓</button>}
        </header>
        <div className="journal-book">
          <div className="journal-cover">
            <p className="journal-label">{campaign.label}</p>
            <h1 className="mt-5 font-slab text-5xl leading-[1.02] sm:text-6xl">{campaign.title}</h1>
            {photo?.image && <figure className="journal-photo">
              <img src={import.meta.env.BASE_URL + photo.image.file} alt={photo.title} />
              <figcaption className="mt-2 font-type text-xs">
                <details>
                  <summary>{photo.title}{photo.afterTheFact && ' · Later image'}{photo.dated && !photo.title.includes(photo.dated) && ' · ' + photo.dated}</summary>
                  <a href={photo.image.pageUrl} target="_blank" rel="noreferrer" className="mt-2 block underline underline-offset-2">{photo.image.credit} · {photo.image.license}</a>
                </details>
              </figcaption>
            </figure>}
            {current || !last?.replay ? <p className="font-slab text-lg leading-relaxed">{campaign.intro} Each chapter follows the historical record, even when your decision differs.</p> :
              <p className="font-slab text-xl leading-relaxed">{last.replay.result.text}
                <Cite briefing={last} ids={last.replay.result.sourceIds} />
              </p>}
          </div>
          <section className="journal-page">
            <p className="journal-label">{polar ? 'Terra Nova' : campaign.title} · {current ? 'Field journal' : 'Complete'}</p>
            <h2 className="mt-3 font-slab text-4xl">{current ? (polar ? 'The journey' : 'Chapters') : (polar ? 'Expedition retrospective' : 'Campaign retrospective')}</h2>
            <ol className="journal-stages">
              {chapters.map(({ sides, entry }, i) => {
                const { briefing } = sides[0]!;
                const recorded = i < count ? orders[i] : undefined;
                const dates = [...new Set(sides.map(s => s.briefing.setting.dateLabel))];
                const note = recorded && <div className="journal-entry">
                  {recorded.second ? <button className="room-btn" onClick={() => compare(i)}>Across the Lines · Compare orders{!current && ' & replays'}</button>
                    : <SingleOrder order={recorded.first} polar={polar} />}
                  {entry.passage && <p>{entry.passage}<Cite briefing={briefing} ids={briefing.decisionGate.sourceIds} /></p>}
                  {!current && !recorded.second && <button className="room-btn" onClick={() => watch(i, recorded.first)}>Replay chapter {i + 1} →</button>}
                </div>;
                return <li key={entry.battleId} ref={i === count ? nextStep : undefined} tabIndex={-1} aria-current={i === count ? 'step' : undefined} className={recorded ? 'recorded' : ''}>
                  <span className="journal-mark" aria-hidden>{recorded ? '✓' : i + 1}</span>
                  <p className="journal-label">{dates.join(' / ')}{recorded && ' · Recorded'}</p>
                  <h3 className="mt-1 font-slab text-2xl leading-tight">{entry.title}</h3>
                  {current && i < count - 1 ? <details className="desk-details mt-2">
                    <summary>Review chapter {i + 1}</summary>{note}
                  </details> : note}
                  {i === count && <div className="mt-3">
                    {pending ? <>
                      <p className="font-slab text-lg">First order sealed · {pending.briefing.factionName}</p>
                      <button className="order-btn mt-3" onClick={() => setView({ page: 'offer' })}>Resume Across the Lines →</button>
                    </> : sides.length === 2 ? <>
                      <p className="font-slab text-lg">Across the Lines · Choose your first chair</p>
                      {sides.map(side => <button key={side.briefing.briefingId} className="order-btn mt-2 block w-full text-left"
                        onClick={() => setView({ page: 'read', side })}>
                        {side.briefing.factionName} →
                        <span className="block font-type text-xs">{side.briefing.setting.dateLabel}</span>
                      </button>)}
                    </> : <>
                      <p className="font-slab text-lg">{briefing.setting.location}</p>
                      {!polar && <p className="mt-1 font-type text-sm">{briefing.factionName}</p>}
                      <button className="order-btn mt-4" onClick={() => setView({ page: 'read', side: sides[0]! })}>{count ? 'Continue to chapter ' + (count + 1) : 'Begin campaign'} →</button>
                    </>}
                  </div>}
                </li>;
              })}
            </ol>
            {current && <p className="border-t border-rule pt-4 font-type text-xs leading-relaxed">Full replays and debriefs open after your final order.</p>}
          </section>
        </div>
        <footer className="mt-5 flex flex-wrap items-center justify-between gap-3 font-type text-xs">
          <span role="status">{saved ? 'Orders are saved on this device.' : 'Browser storage unavailable. Progress lasts until you leave this campaign.'}</span>
          {orders.length > 0 && (reset ? <div className="flex flex-wrap items-center gap-2">
            Erase this campaign journal?
            <button className="room-btn" onClick={() => setReset(false)}>Cancel</button>
            <button className="order-btn" onClick={() => { save([]); setReset(false); }}>Erase and restart</button>
          </div> : <button className="room-btn" onClick={() => setReset(true)}>Restart campaign</button>)}
        </footer>
      </div>
    </main>
  );
}

function SingleOrder({ order, polar }: { order: SealedOrder; polar: boolean }) {
  const { briefing, committed } = order;
  const historical = briefing.decisionGate.choices.find(c => c.isHistorical)!;
  return <>
    {!polar && <p className="font-type text-sm">{briefing.factionName}</p>}
    <p><strong>Your order</strong> · {committed.label}</p>
    <p><strong>{polar ? 'Scott’s order' : 'Historical order'}</strong> · {committed.isHistorical ? 'You chose the same order.' : historical.label}
      <Cite briefing={briefing} ids={historical.sourceIds} /></p>
  </>;
}
