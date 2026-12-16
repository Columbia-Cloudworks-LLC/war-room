import { useCallback, useEffect, useMemo, useState } from 'react';
import { DEFAULT_SKIN_ID, SKINS } from './components/skins';
import type { SealedOrder } from './components/skins/types';
import { Timeline } from './components/Timeline';
import { CampaignJournal } from './components/CampaignJournal';
import { campaigns, type Campaign } from './lib/campaigns';
import { castingDirector } from './lib/castingDirector';
import { loadBriefing, loadManifest } from './lib/corpus';
import type { BattleManifest, FactionBriefing, TheaterId } from './types/briefing';

type Load<T> = { status: 'loading' } | { status: 'error'; message: string } | { status: 'ready'; value: T };

interface Route {
  campaign?: Campaign;
  battle: string | null;
  faction: string | null;
  first?: SealedOrder;
  voiceOn?: boolean;
}

function readRoute(): Route {
  const params = new URLSearchParams(window.location.search);
  const campaign = campaigns.find(c => c.id === params.get('campaign'));
  if (campaign) return { battle: null, faction: null, campaign };
  return { battle: params.get('battle'), faction: params.get('faction') };
}

const message = (e: unknown) => (e instanceof Error ? e.message : String(e));

/**
 * With no query the app shows the timeline of scenarios. A briefing is picked
 * with ?battle=<battleId>&faction=<factionId> (the faction defaults to the
 * battle's first) and handed to the skin named by its eraSkinId.
 */
export default function App() {
  const [route, setRoute] = useState<Route>(readRoute);
  const [manifest, setManifest] = useState<Load<BattleManifest[]>>({ status: 'loading' });
  const [briefing, setBriefing] = useState<Load<FactionBriefing>>({ status: 'loading' });
  /** A side has just been chosen: the scenario screen stays up over the briefing until it has faded out. */
  const [leaving, setLeaving] = useState(false);
  /** "Scenarios" was pressed in a briefing: the scenario screen fades in over it on that briefing's map, then zooms out. */
  const [returning, setReturning] = useState<{ battleId: string; theaterId: TheaterId } | null>(null);
  /** Bumped on the way back, so the scenario screen starts afresh rather than as it was left. */
  const [visit, setVisit] = useState(0);

  useEffect(() => {
    const onPop = () => {
      setLeaving(false);
      setReturning(null);
      setRoute(readRoute());
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const navigate = useCallback((next: Route, replace = false) => {
    const query = next.campaign ? `?campaign=${next.campaign.id}` :
      next.battle ? `?battle=${encodeURIComponent(next.battle)}${next.faction ? `&faction=${encodeURIComponent(next.faction)}` : ''}` : '';
    window.history[replace ? 'replaceState' : 'pushState'](null, '', window.location.pathname + query);
    setRoute(next);
  }, []);

  useEffect(() => {
    let cancelled = false;
    loadManifest().then(
      (value) => !cancelled && setManifest({ status: 'ready', value }),
      (e: unknown) => !cancelled && setManifest({ status: 'error', message: message(e) }),
    );
    return () => {
      cancelled = true;
    };
  }, []);

  const battles = manifest.status === 'ready' ? manifest.value : null;
  const battle = battles?.find((b) => b.battleId === route.battle);
  const file = (battle?.availableFactions.find((f) => f.factionId === route.faction) ?? battle?.availableFactions[0])?.briefingFile;
  const other = battle?.availableFactions.length === 2
    ? battle.availableFactions.find((f) => f.briefingFile !== file)
    : undefined;

  useEffect(() => {
    if (!file) return;
    let cancelled = false;
    setBriefing({ status: 'loading' });
    loadBriefing(file).then(
      (value) => !cancelled && setBriefing({ status: 'ready', value }),
      (e: unknown) => !cancelled && setBriefing({ status: 'error', message: message(e) }),
    );
    return () => {
      cancelled = true;
    };
  }, [file]);

  const ready = file && briefing.status === 'ready' ? briefing.value : null;
  const casting = useMemo(() => {
    if (!ready) return null;
    try {
      return castingDirector.cast(ready);
    } catch (e) {
      return message(e);
    }
  }, [ready]);
  const exit = useCallback(() => {
    if (!ready) return navigate({ battle: null, faction: null });
    // The briefing stays up underneath until the scenario screen has faded in over it.
    setLeaving(false);
    setVisit((n) => n + 1);
    setReturning({ battleId: ready.battleId, theaterId: ready.theaterId });
  }, [navigate, ready]);

  const error =
    manifest.status === 'error' ? manifest.message : file && briefing.status === 'error' ? briefing.message : typeof casting === 'string' ? casting : null;
  if (error) {
    return (
      <div className="max-w-2xl p-8 font-type">
        <h1 className="font-slab text-2xl text-paper">The briefing could not be loaded</h1>
        <pre className="mt-3 text-sm whitespace-pre-wrap text-enemy">{error}</pre>
        <p className="mt-3 text-sm text-paper-dim">Run “npm run validate:corpus” to check every file in public/corpus.</p>
        {file && (
          <button type="button" className="room-btn mt-4" onClick={exit}>
            ← Scenarios
          </button>
        )}
      </div>
    );
  }
  if (!battles) return <p className="p-8 font-type text-paper-dim">Loading…</p>;
  if (route.campaign) return <CampaignJournal key={route.campaign.id} campaign={route.campaign} manifest={battles} onExit={() => navigate({ battle: null, faction: null })} />;

  const Skin = ready ? (SKINS[ready.eraSkinId] ?? SKINS[DEFAULT_SKIN_ID]!) : null;
  const staged = ready && Skin && casting && typeof casting !== 'string';
  // No battle chosen, or a link to one that is not in the corpus: show the timeline.
  // It also stays mounted, zoomed in on the chosen map, while the briefing fades in under it.
  return (
    <>
      {!file ? null : staged ? (
        // Keyed so a different briefing starts with fresh player state.
        <Skin key={ready.briefingId} briefing={ready} casting={casting} onExit={exit} scenarioTitle={battle?.title}
          across={other ? {
            other, first: route.first, voiceOn: route.voiceOn,
            changeSide: (first, voiceOn) => {
              // Both chairs occupy one history entry. Only the current faction goes in the URL.
              setBriefing({ status: 'loading' });
              navigate({ battle: ready.battleId, faction: other.factionId, first, voiceOn }, true);
            },
          } : undefined}
        />
      ) : (
        <p className="p-8 font-type text-paper-dim">Loading the briefing…</p>
      )}
      {(!file || leaving || returning) && (
        <div
          className={`fixed inset-0 z-50 ${file && !returning ? 'pointer-events-none' : ''} ${!file ? '' : returning ? 'scenario-enter' : staged ? 'scenario-leave' : ''}`}
          onAnimationEnd={(e) => {
            if (e.target !== e.currentTarget) return;
            setLeaving(false);
            if (returning) {
              // Covered: drop the briefing, and let the chart fly out.
              setReturning(null);
              navigate({ battle: null, faction: null });
            }
          }}
        >
          <Timeline
            onCampaign={campaign => navigate({ battle: null, faction: null, campaign })}
            key={visit}
            manifest={battles}
            returnFrom={returning ?? undefined}
            held={Boolean(file && returning)}
            onChoose={(b, f) => {
              setLeaving(true);
              navigate({ battle: b, faction: f });
            }}
          />
        </div>
      )}
    </>
  );
}
