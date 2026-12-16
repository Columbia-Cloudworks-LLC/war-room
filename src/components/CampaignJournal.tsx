import { useEffect, useRef, useState } from 'react';
import type { Campaign } from '../lib/campaigns';
import { castingDirector } from '../lib/castingDirector';
import { loadBriefing } from '../lib/corpus';
import type { Casting, FactionBriefing } from '../types/briefing';
import { SKINS, DEFAULT_SKIN_ID } from './skins';
import { Cite } from './skins/WWIIPlottingRoom/Citations';
import { usePreload } from './skins/WWIIPlottingRoom/preload';
import { Replay } from './skins/WWIIPlottingRoom/replay/Replay';

interface Chapter {
  briefing: FactionBriefing;
  casting: Casting;
  entry: Campaign['chapters'][number];
}

interface Props {
  campaign: Campaign;
  onExit(): void;
}

export function CampaignJournal({ campaign, onExit }: Props) {
  const [chapters, setChapters] = useState<Chapter[]>();
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    let active = true;
    Promise.all(campaign.chapters.map(async entry => {
      const briefing = await loadBriefing(entry.file);
      return { briefing, entry, casting: castingDirector.cast(briefing) };
    })).then(items => { if (active) setChapters(items); }, () => { if (active) setFailed(true); });
    return () => { active = false; };
  }, [campaign, attempt]);

  if (!chapters) return <div className="p-8 font-type text-paper">
    <button className="room-btn" onClick={onExit}>← Scenarios</button>
    {failed ? <button className="room-btn ml-4" onClick={() => { setFailed(false); setAttempt(attempt + 1); }}>Could not load chapters · Retry</button>
      : <p role="status" className="mt-4">Opening the expedition journal…</p>}
  </div>;
  return <Journal campaign={campaign} chapters={chapters} onExit={onExit} />;
}

// Accept only an uninterrupted run of valid choices for this edition's chapters.
function readOrders(key: string, chapters: Chapter[]): string[] {
  try {
    const saved = JSON.parse(localStorage.getItem(key) ?? '[]');
    if (!Array.isArray(saved)) return [];
    const ids: string[] = [];
    for (const { briefing } of chapters) {
      const record = saved[ids.length];
      if (record?.briefingId !== briefing.briefingId ||
          !briefing.decisionGate.choices.some(c => c.choiceId === record.choiceId)) break;
      ids.push(record.choiceId);
    }
    return ids;
  } catch { return []; }
}

function ChapterReplay({ chapter, choiceId, back, silent }: {
  chapter: Chapter; choiceId: string; back(): void; silent: boolean;
}) {
  const { briefing, casting } = chapter;
  const preload = usePreload(briefing);
  return <div className="polar relative h-dvh bg-ink text-paper">
    {preload.ready ? <Replay briefing={briefing} casting={casting} replay={briefing.replay!}
      committed={briefing.decisionGate.choices.find(c => c.choiceId === choiceId)!}
      journal silent={silent} onReturn={back} onRestart={back} />
      : <div className="p-8 font-type"><button className="room-btn" onClick={back}>Expedition journal</button>
        <p className="mt-4" role="status">Preparing the replay · {preload.done} / {preload.total}</p></div>}
  </div>;
}

function Journal({ campaign, chapters, onExit }: Props & { chapters: Chapter[] }) {
  const key = 'war-room:campaign:' + campaign.id;
  const [orders, setOrders] = useState(() => readOrders(key, chapters));
  const [saved, setSaved] = useState(true);
  const [voice, setVoice] = useState(true);
  const [reading, setReading] = useState(false);
  const [watch, setWatch] = useState<number | null>(null);
  const [reset, setReset] = useState(false);
  const nextStep = useRef<HTMLLIElement>(null);
  const count = orders.length;
  const current = chapters[count];
  const last = chapters.at(-1)!;
  const save = (ids: string[]) => {
    setOrders(ids);
    try {
      localStorage.setItem(key, JSON.stringify(ids.map((choiceId, i) => ({ briefingId: chapters[i]!.briefing.briefingId, choiceId }))));
      setSaved(true);
    } catch { setSaved(false); }
  };
  if (watch !== null) return <ChapterReplay chapter={chapters[watch]!} choiceId={orders[watch]!} silent={!voice} back={() => setWatch(null)} />;
  if (reading && current) {
    const { briefing, casting } = current;
    const Skin = SKINS[briefing.eraSkinId] ?? SKINS[DEFAULT_SKIN_ID]!;
    return <Skin briefing={briefing} casting={casting} onExit={() => setReading(false)} chapter={{
      heading: 'Field journal · ' + (count + 1) + ' of ' + chapters.length + ' · ' + current.entry.title,
      voiceOn: voice,
      record(id, aloud) {
        save([...orders, id]);
        setVoice(aloud);
        setReading(false);
      },
    }} />;
  }

  const plate = current ?? last;
  const photoFile = current ? plate.entry.photo : 'scott-party-at-pole-1912.jpg';
  const photo = plate.briefing.exhibits?.find(e => e.image?.file.endsWith(photoFile));
  return (
    <main className="polar journal h-dvh overflow-y-auto">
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
            <p className="journal-label">British Antarctic Expedition · 1912</p>
            <h1 className="mt-5 font-slab text-5xl leading-[1.02] sm:text-6xl">{campaign.title}</h1>
            {photo?.image && <figure className="journal-photo">
              <img src={import.meta.env.BASE_URL + photo.image.file} alt={photo.title} />
              <figcaption className="mt-2 font-type text-xs">
                <details>
                  <summary>{photo.title}</summary>
                  <a href={photo.image.pageUrl} target="_blank" rel="noreferrer" className="mt-2 block underline underline-offset-2">{photo.image.credit} · {photo.image.license}</a>
                </details>
              </figcaption>
            </figure>}
            {current ? <p className="font-slab text-lg leading-relaxed">Take Captain Scott’s place at three moments on the journey. Your orders go into this journal. Each chapter follows the expedition as it happened, even when your decision differs.</p> :
              <p className="font-slab text-xl leading-relaxed">{last.briefing.replay!.result.text}
                <Cite briefing={last.briefing} ids={last.briefing.replay!.result.sourceIds} />
              </p>}
          </div>
          <section className="journal-page">
            <p className="journal-label">Terra Nova · {current ? 'Field journal' : 'Journey complete'}</p>
            <h2 className="mt-3 font-slab text-4xl">{current ? 'The journey' : 'Expedition retrospective'}</h2>
            <ol className="journal-stages">
              {chapters.map(({ briefing, entry }, i) => {
                const gate = briefing.decisionGate;
                const order = gate.choices.find(c => c.choiceId === orders[i]);
                const historical = gate.choices.find(c => c.isHistorical)!;
                return <li key={briefing.briefingId} ref={i === count ? nextStep : undefined} tabIndex={-1} aria-current={i === count ? 'step' : undefined} className={order ? 'recorded' : ''}>
                  <span className="journal-mark" aria-hidden>{order ? '✓' : i + 1}</span>
                  <p className="journal-label">{briefing.setting.dateLabel}{order && ' · Recorded'}</p>
                  <h3 className="mt-1 font-slab text-2xl leading-tight">{entry.title}</h3>
                  {order && <div className="journal-entry">
                    <p><strong>Your order</strong> · {order.label}</p>
                    <p><strong>Scott’s order</strong> · {order.isHistorical ? 'You chose the same order.' : historical.label}
                      <Cite briefing={briefing} ids={historical.sourceIds} /></p>
                    {entry.passage && <p>{entry.passage}<Cite briefing={briefing} ids={gate.sourceIds} /></p>}
                    {!current && <button className="room-btn" onClick={() => setWatch(i)}>Replay chapter {i + 1} →</button>}
                  </div>}
                  {i === count && <div className="mt-3">
                    <p className="font-slab text-lg">{briefing.setting.location}</p>
                    <button className="order-btn mt-4" onClick={() => setReading(true)}>{count ? 'Continue to chapter ' + (count + 1) : 'Begin campaign'} →</button>
                  </div>}
                </li>;
              })}
            </ol>
            {current && <p className="border-t border-rule pt-4 font-type text-xs leading-relaxed">Full replays and debriefs open after your final order.</p>}
          </section>
        </div>
        <footer className="mt-5 flex flex-wrap items-center justify-between gap-3 font-type text-xs">
          <span role="status">{saved ? 'Orders are saved on this device.' : 'Browser storage unavailable. Progress lasts until you leave this campaign.'}</span>
          {count > 0 && (reset ? <div className="flex flex-wrap items-center gap-2">
            Erase your expedition journal?
            <button className="room-btn" onClick={() => setReset(false)}>Cancel</button>
            <button className="order-btn" onClick={() => { save([]); setReset(false); }}>Erase and restart</button>
          </div> : <button className="room-btn" onClick={() => setReset(true)}>Restart campaign</button>)}
        </footer>
      </div>
    </main>
  );
}
