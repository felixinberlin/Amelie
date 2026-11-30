import React, { useMemo, useState } from 'react';
import { Gamepad2, Gift, Search, Sparkles, ArrowRight, Puzzle, Play, Lightbulb, ExternalLink, Map, CloudSun, MapPin, Scroll } from 'lucide-react';
import { CandidateIdea, DoseItem, Language } from '../types';
import { GAME_IDEAS } from '../data/ideas/games';
import { GAME_DOSE_IDS } from '../data/pipeline';
import { getLocalizedTitle } from '../i18n';
import { GrainSackZenGame } from './GrainSackZenGame';
import { TravelingGnomeGame } from './TravelingGnomeGame';
import { PhotoboothAlbumGame } from './PhotoboothAlbumGame';
import { HofLichterGame } from './HofLichterGame';
import { CremeBruleeGame } from './CremeBruleeGame';
import { CanalSaintMartinGame } from './CanalSaintMartinGame';
import { FlurnamenGameModal } from './FlurnamenGameModal';
import { BauernregelnGameModal } from './BauernregelnGameModal';
import { OrtsnecknamenGameModal } from './OrtsnecknamenGameModal';
import { SongCiGameModal } from './SongCiGameModal';

interface GamesViewProps {
  lang: Language;
  dosen: DoseItem[];
  onOpenDose: (doseId: string) => void;
}

type PlayableId = 'canal' | 'hof' | 'grain' | 'gnome' | 'photobooth' | 'cremebrulee';

const PLAYABLES: Array<{
  id: PlayableId;
  emoji: string;
  de: string;
  en: string;
  es: string;
  Component: React.FC<{ lang: Language }>;
}> = [
  { id: 'canal', emoji: '🌊', de: 'Steinehüpfen auf dem Canal Saint-Martin', en: 'Stone Skipping on the Canal Saint-Martin', es: 'Rebotar piedras en el Canal Saint-Martin', Component: CanalSaintMartinGame },
  { id: 'hof', emoji: '🏮', de: 'Lichter im Hof', en: 'Lights in the Courtyard', es: 'Luces en el patio', Component: HofLichterGame },
  { id: 'cremebrulee', emoji: '🍮', de: 'Die perfekte Zuckerkruste (Crème Brûlée)', en: 'The Perfect Caramelized Crust (Crème Brûlée)', es: 'La costra de azúcar perfecta (Crème Brûlée)', Component: CremeBruleeGame },
  { id: 'grain', emoji: '🌾', de: 'Hand im Getreidesack', en: 'Hand in the Grain Sack', es: 'Mano en el saco de grano', Component: GrainSackZenGame },
  { id: 'gnome', emoji: '🧙', de: 'Der reisende Gartenzwerg', en: 'The Traveling Gnome', es: 'El gnomo viajero', Component: TravelingGnomeGame },
  { id: 'photobooth', emoji: '📸', de: 'Ninos Fotoautomaten-Album', en: "Nino's Photobooth Album", es: 'El álbum del fotomatón de Nino', Component: PhotoboothAlbumGame },
];

const pick = (lang: Language, de: string, en: string, es: string) => (lang === 'de' ? de : lang === 'es' ? es : en);

export { PLAYABLE_GAME_COUNT } from '../data/playableGames';

export const GamesView: React.FC<GamesViewProps> = ({ lang, dosen, onOpenDose }) => {
  const [query, setQuery] = useState('');
  const [showFlurnamenModal, setShowFlurnamenModal] = useState(false);
  const [showBauernregelnModal, setShowBauernregelnModal] = useState(false);
  const [showOrtsnecknamenModal, setShowOrtsnecknamenModal] = useState(false);
  const [showSongCiModal, setShowSongCiModal] = useState(false);
  const [activePlayable, setActivePlayable] = useState<PlayableId | null>(() => {
    if (typeof window !== 'undefined') {
      const match = window.location.hash.toLowerCase().match(/#game=([a-z0-9_-]+)/);
      if (match && PLAYABLES.some((p) => p.id === match[1])) {
        return match[1] as PlayableId;
      }
    }
    return 'canal';
  });

  const handleSelectPlayable = (id: PlayableId) => {
    const next = activePlayable === id ? null : id;
    setActivePlayable(next);
    if (typeof window !== 'undefined') {
      if (next) {
        window.history.replaceState(null, '', `#game=${next}`);
      } else {
        window.history.replaceState(null, '', window.location.pathname + window.location.search);
      }
    }
  };

  const q = query.trim().toLowerCase();

  const tika = {
    title: pick(lang, 'Tika – Die atmende Schildkröte', 'Tika the Breathing Turtle', 'Tika, la tortuga que respira'),
    text: pick(
      lang,
      'Eine Schildkröte begleitet dich durch ruhige Atemübungen. Zum Entspannen, nicht für medizinische Zwecke. Offener Code (MIT).',
      'A turtle guides you through calm breathing exercises. For relaxation, not for medical purposes. Open source (MIT).',
      'Una tortuga te acompaña en ejercicios de respiración tranquila. Para relajarse, sin fines médicos. Código abierto (MIT).'
    ),
  };
  const showTika = !q || `${tika.title} ${tika.text}`.toLowerCase().includes(q);

  const gameDosen = useMemo(
    () => GAME_DOSE_IDS.map((id) => dosen.find((d) => d.id === id)).filter((d): d is DoseItem => Boolean(d)),
    [dosen]
  );

  const doseText = (d: DoseItem) => ({
    title: lang === 'de' ? d.title : d.titleEn || d.title,
    oneLiner: lang === 'de' ? d.oneLinerDe : lang === 'es' ? d.oneLinerEs || d.oneLinerEn : d.oneLinerEn,
  });

  const shownDosen = gameDosen.filter((d) => {
    if (!q) return true;
    const t = doseText(d);
    return `${t.title} ${t.oneLiner} ${(d.tags || []).join(' ')}`.toLowerCase().includes(q);
  });

  const ideaText = (i: CandidateIdea) => ({
    title: getLocalizedTitle(i, lang) || i.title,
    concept: lang === 'de' ? i.conceptDe : i.conceptEn,
    recipient: lang === 'de' ? i.recipientDe : i.recipientEn,
    ticket: lang === 'de' ? i.firstStepTicketDe : i.firstStepTicketEn,
  });

  const shownIdeas = GAME_IDEAS.filter((i) => {
    if (!q) return true;
    const t = ideaText(i);
    return `${t.title} ${t.concept} ${t.recipient} ${(i.tags || []).join(' ')}`.toLowerCase().includes(q);
  });

  const shownPlayables = PLAYABLES.filter((p) => !q || `${p.de} ${p.en} ${p.es}`.toLowerCase().includes(q));
  const total = PLAYABLES.length + gameDosen.length + GAME_IDEAS.length;
  const Active = PLAYABLES.find((p) => p.id === activePlayable);

  return (
    <div id="games-view" className="space-y-8 pb-16">
      <div className="bg-gradient-to-br from-[#f8f5ee] to-[#f4efe4] border border-stone-200/90 rounded-2xl p-6 sm:p-8 shadow-xs space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-amber-100 text-amber-900 border border-amber-200/80">
          <Gamepad2 className="w-3.5 h-3.5 text-amber-700" />
          <span>{pick(lang, `${total} Spiele & Spielideen`, `${total} games & game ideas`, `${total} juegos e ideas de juego`)}</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-serif font-bold text-stone-900 tracking-tight">Games</h1>
        <p className="text-sm sm:text-base text-stone-700 max-w-3xl leading-relaxed">
          {pick(
            lang,
            'Alle Spielideen an einem Ort: sofort Spielbares, Spiele, die schon als Dose verpackt sind, und Ideen, die noch auf ein Ticket 01 warten.',
            'Every game idea in one place: playable now, already packed as Tins, and ideas still waiting for a Ticket 01.',
            'Todas las ideas de juego en un solo lugar: jugables ya, empaquetadas como latas, y las que aún esperan un Ticket 01.'
          )}
        </p>
        <div className="relative max-w-md">
          <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            id="games-search-input"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={pick(lang, 'Spiele durchsuchen…', 'Search games…', 'Buscar juegos…')}
            className="w-full pl-9 pr-4 py-2 text-sm bg-white border border-stone-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-600 shadow-2xs"
          />
        </div>
      </div>

      {shownPlayables.length > 0 && (
        <section className="space-y-3" aria-labelledby="games-playable-heading">
          <h2 id="games-playable-heading" className="flex items-center gap-2 text-lg font-serif font-bold text-stone-900">
            <Play className="w-4 h-4 text-[var(--m-accent)]" />
            {pick(lang, 'Jetzt spielbar', 'Playable now', 'Jugables ahora')} ({shownPlayables.length})
          </h2>
          <div className="flex flex-wrap gap-2">
            {shownPlayables.map((p) => (
              <button
                key={p.id}
                onClick={() => handleSelectPlayable(p.id)}
                className={`px-3.5 py-2 rounded-xl text-sm font-medium border transition-all ${
                  activePlayable === p.id
                    ? 'bg-[var(--m-accent)] text-white border-[var(--m-accent-strong)] shadow-xs'
                    : 'bg-white text-stone-700 border-stone-200 hover:border-[var(--m-accent)]/40'
                }`}
              >
                <span className="mr-1.5">{p.emoji}</span>
                {pick(lang, p.de, p.en, p.es)}
              </button>
            ))}
          </div>
          {Active ? (
            <Active.Component lang={lang} />
          ) : (
            <p className="text-xs text-stone-500">
              {pick(lang, 'Wähle ein Spiel, um es zu öffnen.', 'Pick a game to open it.', 'Elige un juego para abrirlo.')}
            </p>
          )}
        </section>
      )}

      {showTika && (
        <section className="space-y-3" aria-labelledby="games-related-heading">
          <h2 id="games-related-heading" className="flex items-center gap-2 text-lg font-serif font-bold text-stone-900">
            <ExternalLink className="w-4 h-4 text-[var(--m-accent)]" />
            {pick(lang, 'Eigenes Projekt, keine Dose', 'Separate project, not a tin', 'Proyecto propio, no es una lata')}
          </h2>
          <a
            href="https://felixinberlin.github.io/atmende-schildkroete/"
            target="_blank"
            rel="noopener noreferrer"
            className="block max-w-xl bg-white border border-stone-200 hover:border-[var(--m-accent)]/40 rounded-2xl p-5 shadow-2xs transition-all"
          >
            <span className="block font-serif text-lg font-bold text-stone-900">🐢 {tika.title}</span>
            <span className="block mt-2 text-sm text-stone-700 leading-relaxed">{tika.text}</span>
            <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[var(--m-accent)]">
              {pick(lang, 'Tika öffnen', 'Open Tika', 'Abrir Tika')} <ExternalLink className="w-3.5 h-3.5" />
            </span>
          </a>
        </section>
      )}

      {shownDosen.length > 0 && (
        <section className="space-y-3" aria-labelledby="games-dosen-heading">
          <h2 id="games-dosen-heading" className="flex items-center gap-2 text-lg font-serif font-bold text-stone-900">
            <Gift className="w-4 h-4 text-[var(--m-accent)]" />
            {pick(lang, 'Als Dose verpackt', 'Packed as Tins', 'Empaquetadas como latas')} ({shownDosen.length})
          </h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {shownDosen.map((d) => {
              const t = doseText(d);
              return (
                <button
                  key={d.id}
                  onClick={() => onOpenDose(d.id)}
                  className="text-left bg-white border border-stone-200 hover:border-[var(--m-accent)]/40 rounded-2xl p-5 shadow-2xs transition-all flex flex-col gap-2"
                >
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[var(--m-accent)] font-bold">{d.status}</span>
                  <span className="font-serif text-lg font-bold text-stone-900 leading-snug">{t.title}</span>
                  <span className="text-sm text-stone-700 leading-relaxed line-clamp-4">{t.oneLiner}</span>
                  <span className="mt-auto pt-2 inline-flex items-center gap-1 text-xs font-semibold text-[var(--m-accent)]">
                    {pick(lang, 'Dose öffnen', 'Open Tin', 'Abrir lata')} <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </button>
              );
            })}
          </div>
        </section>
      )}

      {shownIdeas.length > 0 && (
        <section className="space-y-3" aria-labelledby="games-ideas-heading">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <h2 id="games-ideas-heading" className="flex items-center gap-2 text-lg font-serif font-bold text-stone-900">
              <Lightbulb className="w-4 h-4 text-[var(--m-accent)]" />
              {pick(lang, 'Spielideen', 'Game ideas', 'Ideas de juego')} ({shownIdeas.length})
            </h2>
          </div>
          <div className="p-3.5 rounded-xl bg-amber-50/70 border border-amber-200/80 text-xs text-stone-700 leading-relaxed">
            {pick(
              lang,
              '💡 Für freie Spiele-Brainstorms gibt es etablierte Foren und Communities (r/gameideas, itch.io). Amélie konzentriert sich auf CC0 Gemeinwohl-, Natur-, Mundart- und Bildungs-Mechaniken mit verifizierter offener Datenbasis (z. B. DWD, PEGELONLINE, Kataster).',
              '💡 For general video game brainstorming, vibrant communities already exist (r/gameideas, itch.io). Amélie focuses on CC0 civic, nature, dialect, and educational mechanics grounded in verified open data (e.g. DWD, PEGELONLINE, open cadastre).',
              '💡 Para lluvia de ideas de videojuegos existen comunidades consolidadas (r/gameideas, itch.io). Amélie se centra en mecánicas de bien común, naturaleza y educación basadas en datos abiertos verificados.'
            )}
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {shownIdeas.map((i) => {
              const t = ideaText(i);
              return (
                <article key={i.id} className="bg-white border border-stone-200 rounded-2xl p-5 shadow-2xs flex flex-col gap-2">
                  <div className="flex flex-wrap items-center gap-1.5 text-[10px] font-mono">
                    <span className="px-2 py-0.5 rounded bg-stone-100 text-stone-600 border border-stone-200">{i.status}</span>
                    {i.packedDoseId && (
                      <span className="px-2 py-0.5 rounded bg-[var(--m-accent)]/10 text-[var(--m-accent)] border border-[var(--m-accent)]/25 font-semibold">
                        {pick(lang, 'als Dose gepackt', 'packed as Tin', 'ya empaquetada')}
                      </span>
                    )}
                  </div>
                  <h3 className="font-serif text-lg font-bold text-stone-900 leading-snug">{t.title}</h3>
                  <p className="text-sm text-stone-700 leading-relaxed">{t.concept}</p>
                  <p className="text-xs text-stone-500">
                    <strong>{pick(lang, 'Empfänger: ', 'Recipient: ', 'Destinatario: ')}</strong>
                    {t.recipient}
                  </p>
                  {t.ticket && (
                    <p className="text-xs text-stone-600 flex items-start gap-1.5">
                      <Puzzle className="w-3.5 h-3.5 text-amber-700 shrink-0 mt-0.5" />
                      <span>
                        <strong>Ticket 01: </strong>
                        {t.ticket}
                      </span>
                    </p>
                  )}
                  {i.packedDoseId && (
                    <button
                      onClick={() => onOpenDose(i.packedDoseId!)}
                      className="mt-auto pt-2 self-start inline-flex items-center gap-1 text-xs font-semibold text-[var(--m-accent)] hover:underline"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      {pick(lang, 'Dose öffnen', 'Open Tin', 'Abrir lata')}
                    </button>
                  )}
                  {i.id === 'flurnamen-verortungsspiel' && (
                    <button
                      onClick={() => setShowFlurnamenModal(true)}
                      className="mt-auto pt-2 self-start inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-100/90 hover:bg-amber-200 text-amber-900 border border-amber-300 text-xs font-semibold shadow-2xs transition-all"
                    >
                      <Map className="w-3.5 h-3.5 text-amber-700" />
                      {pick(
                        lang,
                        '🗺️ Prototyp testen (5 Flurnamen verorten)',
                        '🗺️ Test Prototype (Locate 5 parcels)',
                        '🗺️ Probar prototipo (Ubicar 5 parcelas)'
                      )}
                    </button>
                  )}
                  {i.id === 'wetterregel-liga' && (
                    <button
                      onClick={() => setShowBauernregelnModal(true)}
                      className="mt-auto pt-2 self-start inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-sky-100/90 hover:bg-sky-200 text-sky-900 border border-sky-300 text-xs font-semibold shadow-2xs transition-all"
                    >
                      <CloudSun className="w-3.5 h-3.5 text-sky-700" />
                      {pick(
                        lang,
                        '🌦️ Prototyp testen (Bauernregeln vs. DWD)',
                        '🌦️ Test Prototype (Folk Rules vs. DWD)',
                        '🌦️ Probar prototipo (Refranes vs. DWD)'
                      )}
                    </button>
                  )}
                  {i.id === 'ortsneckname' && (
                    <button
                      onClick={() => setShowOrtsnecknamenModal(true)}
                      className="mt-auto pt-2 self-start inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-100/90 hover:bg-amber-200 text-amber-950 border border-amber-400 text-xs font-semibold shadow-2xs transition-all"
                    >
                      <MapPin className="w-3.5 h-3.5 text-amber-800" />
                      {pick(
                        lang,
                        '🎭 Prototyp testen (Dorf-Spottnamen & Subkultur-Duell)',
                        '🎭 Test Prototype (Village Mockery Feud)',
                        '🎭 Probar prototipo (Duelo de motes populares)'
                      )}
                    </button>
                  )}
                  {i.id === 'song-ci-forensics-1247' && (
                    <button
                      onClick={() => setShowSongCiModal(true)}
                      className="mt-auto pt-2 self-start inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-stone-900 hover:bg-stone-800 text-amber-200 border border-amber-600/50 text-xs font-semibold shadow-2xs transition-all"
                    >
                      <Scroll className="w-3.5 h-3.5 text-amber-400" />
                      {pick(
                        lang,
                        '📜 Prototyp testen (Song-Ci-Kriminalakten 1247)',
                        '📜 Test Prototype (Song Ci Casebook 1247)',
                        '📜 Probar prototipo (Expedientes Song Ci 1247)'
                      )}
                    </button>
                  )}
                </article>
              );
            })}
          </div>
        </section>
      )}

      {q && !showTika && shownPlayables.length + shownDosen.length + shownIdeas.length === 0 && (
        <p className="text-sm text-stone-500">{pick(lang, 'Keine Treffer.', 'No matches.', 'Sin resultados.')}</p>
      )}

      {showFlurnamenModal && (
        <FlurnamenGameModal lang={lang} onClose={() => setShowFlurnamenModal(false)} />
      )}

      {showBauernregelnModal && (
        <BauernregelnGameModal lang={lang} onClose={() => setShowBauernregelnModal(false)} />
      )}

      {showOrtsnecknamenModal && (
        <OrtsnecknamenGameModal lang={lang} onClose={() => setShowOrtsnecknamenModal(false)} />
      )}

      {showSongCiModal && (
        <SongCiGameModal lang={lang} onClose={() => setShowSongCiModal(false)} />
      )}
    </div>
  );
};
