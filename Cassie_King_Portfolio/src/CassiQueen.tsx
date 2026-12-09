import { ArrowUpRight, ExternalLink, Music, Play, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

export const PROFILE = 'https://soundcloud.com/cassie-king-970495232';
const WIDGET =
  'https://w.soundcloud.com/player/?url=https%3A//soundcloud.com/cassie-king-970495232' +
  '&color=%23ec4899&auto_play=false&hide_related=false&show_comments=true' +
  '&show_user=true&show_reposts=false&show_teaser=true&visual=true';

type Track = {
  title: string;
  credit?: string;
  slug: string;
  duration: string;
  plays: number;
};

// All 15 tracks, newest first. Slugs verified against SoundCloud (profile HTML,
// mobile profile, the SoundCloud API track list, and oEmbed for the two
// non-obvious ones: stop-drop-prod-gu-sped-up, cassi-queen-x-lil-gohan-ass).
// Durations and play counts from the SoundCloud API, Dec 8 2026.
const TRACKS: Track[] = [
  { title: 'ICED OUT BITCH PRE MIXED', slug: 'iced-out-bitch-pre-mixed', duration: '1:58', plays: 7 },
  { title: 'OCEAN', slug: 'ocean', duration: '2:00', plays: 17 },
  { title: 'HALLOWEEN!!', credit: 'prod. sapfir', slug: 'halloween-prod-sapfir', duration: '2:16', plays: 51 },
  { title: 'Mojo Dojo', credit: 'prod. sapfirbeats', slug: 'mojo-dojo-prod-sapfirbeats', duration: '1:56', plays: 59 },
  { title: 'EMOTIONS!!', slug: 'emotions', duration: '2:14', plays: 33 },
  { title: 'THROW!!', credit: 'prod. eshaimusic · beatzlabs', slug: 'throw-prod-eshaimusic', duration: '2:27', plays: 89 },
  { title: 'Space Buns', credit: 'prod. Haake', slug: 'space-buns-mp3', duration: '2:03', plays: 48 },
  { title: 'Juice', credit: 'prod. sapfir beats', slug: 'juice-prod-saphire', duration: '1:52', plays: 35 },
  { title: 'HEAT!', credit: 'prod. Tayy.1028', slug: 'heat', duration: '1:27', plays: 23 },
  { title: 'Stop, Drop!', credit: 'Prod. Gu$', slug: 'stop-drop-prod-gu-sped-up', duration: '1:38', plays: 69 },
  { title: 'Clouds', credit: 'prod. Diraça Gbala', slug: 'clouds-prod-dirac-a-gbala', duration: '2:17', plays: 249 },
  {
    title: 'Just What U Like',
    credit: 'ft. Lil Gohan · prod. $aiko & Christi',
    slug: 'just-what-u-like-ft-lil-gohan-prod-aiko-christi',
    duration: '2:11',
    plays: 641,
  },
  { title: 'ASS!', credit: 'ft. Lil Gohan · prod. Gohan', slug: 'cassi-queen-x-lil-gohan-ass', duration: '1:46', plays: 45 },
  { title: 'Tragic', slug: 'tragic', duration: '2:56', plays: 220 },
  { title: 'Need', credit: 'ft. Lil Gohan · prod. Dupree', slug: 'lil-gohan-cassie-king-need', duration: '2:13', plays: 1132 },
];

export const MOST_PLAYED = [
  TRACKS[14], // Need — 1,132 plays
  TRACKS[11], // Just What U Like — 641 plays
  TRACKS[10], // Clouds — 249 plays
];

export function trackUrl(track: Track) {
  return `${PROFILE}/${track.slug}`;
}

function Kicker({ label }: { label: string }) {
  return (
    <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.3em] text-pink-400">
      <Sparkles size={14} className="text-pink-400" aria-hidden="true" />
      {label}
    </p>
  );
}

export default function CassiQueen() {
  return (
    <>
      {/* Hero — starry, pink, astral */}
      <header className="relative overflow-hidden">
        <div
          className="absolute inset-0 bg-[radial-gradient(rgba(244,114,182,0.35)_1px,transparent_1.5px)] [background-size:26px_26px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(236,72,153,0.22),transparent_60%)]"
          aria-hidden="true"
        />
        <Sparkles
          size={28}
          className="absolute right-[12%] top-24 hidden text-pink-400/50 md:block"
          aria-hidden="true"
        />
        <Sparkles
          size={18}
          className="absolute left-[8%] top-56 hidden text-pink-300/40 md:block"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-16 sm:px-6 md:pb-24 md:pt-24">
          <Kicker label="Music · from the Astral Plane" />
          <h1 className="mt-8 font-display text-[clamp(3.5rem,14vw,9rem)] uppercase leading-[0.85] tracking-wide text-white">
            Cassi
            <span className="block">
              Queen<span className="text-pink-500">.</span>
            </span>
          </h1>
          <p className="mt-8 max-w-2xl font-serif text-2xl italic leading-snug text-pink-100 md:text-3xl">
            Dreamy, pink, a little bit feral.
          </p>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-gray-300 md:text-lg">
            Songs as Cassi Queen — plugg&amp;B from the Astral Plane. Fifteen tracks, three with Lil
            Gohan, all streaming on SoundCloud.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-6">
            <a
              href={PROFILE}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-pink-600 px-7 py-4 font-semibold text-white shadow-[0_0_25px_rgba(236,72,153,0.3)] transition-colors hover:bg-pink-500"
            >
              <Music size={20} />
              Listen on SoundCloud
              <ArrowUpRight size={20} />
            </a>
            <a
              href="#tracks"
              className="group inline-flex items-center gap-2 font-semibold text-white transition-colors hover:text-pink-400"
            >
              <Play size={16} className="transition-transform group-hover:translate-x-1" />
              All 15 tracks
            </a>
          </div>
        </div>
      </header>

      {/* SoundCloud player */}
      <section aria-label="SoundCloud player" className="mx-auto max-w-6xl px-4 sm:px-6">
        <iframe
          title="Cassi Queen on SoundCloud"
          src={WIDGET}
          width="100%"
          height="450"
          frameBorder="0"
          allow="autoplay"
          loading="lazy"
          className="h-[360px] w-full overflow-hidden rounded-xl border border-pink-400/20 bg-[#14141e] focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-500 md:h-[450px]"
        />
        <p className="mt-3 text-sm leading-relaxed text-gray-500">
          The player streams from SoundCloud — the full catalog, latest first, lives on Cassi
          Queen&rsquo;s profile.
        </p>
      </section>

      {/* Most played */}
      <section aria-label="Most played" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-20">
        <div className="flex items-baseline justify-between gap-4 border-t border-white/10 pt-6">
          <h2 className="font-serif text-2xl italic text-white">Most played</h2>
          <span className="text-sm font-semibold text-pink-400">The ones people keep coming back to</span>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {MOST_PLAYED.map((track, i) => (
            <a
              key={track.slug}
              href={trackUrl(track)}
              target="_blank"
              rel="noreferrer"
              className="group block rounded-xl border border-pink-400/20 bg-pink-500/[0.07] p-6 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-500 hover:border-pink-400/50 hover:bg-pink-500/[0.12]"
            >
              <span className="flex items-baseline justify-between gap-4">
                <span className="font-serif text-3xl italic text-pink-400" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="text-sm font-semibold text-gray-400">
                  {track.plays.toLocaleString('en-US')} plays
                </span>
              </span>
              <span className="mt-4 block font-display text-2xl uppercase leading-[0.95] tracking-wide text-white group-hover:text-pink-300">
                {track.title}
              </span>
              {track.credit && (
                <span className="mt-2 block text-sm leading-relaxed text-gray-400">{track.credit}</span>
              )}
              <span className="mt-4 flex items-center gap-1 text-sm font-semibold text-pink-400">
                Listen on SoundCloud
                <ExternalLink size={14} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </span>
            </a>
          ))}
        </div>
      </section>

      {/* Full tracklist */}
      <section id="tracks" aria-label="All tracks" className="mx-auto max-w-6xl scroll-mt-24 px-4 pb-20 sm:px-6 md:pb-28">
        <Kicker label="The catalog" />
        <h2 className="mt-6 font-display text-5xl uppercase leading-[0.9] tracking-wide text-white md:text-7xl">
          All 15 <span className="text-pink-500">tracks</span>
        </h2>
        <p className="mt-6 max-w-2xl font-serif text-xl italic leading-relaxed text-gray-400">
          Newest first. Every row opens its track on SoundCloud.
        </p>
        <ol className="mt-12">
          {TRACKS.map((track, i) => (
            <li key={track.slug} className="border-b border-white/10 first:border-t">
              <a
                href={trackUrl(track)}
                target="_blank"
                rel="noreferrer"
                className="group flex items-baseline gap-4 py-5 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-500 md:gap-6"
              >
                <span className="w-8 shrink-0 font-serif text-xl italic text-pink-400" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-lg font-semibold leading-snug text-gray-100 group-hover:text-pink-300">
                    {track.title}
                  </span>
                  {track.credit && (
                    <span className="mt-0.5 block text-sm leading-relaxed text-gray-500">{track.credit}</span>
                  )}
                </span>
                <span className="hidden shrink-0 text-sm text-gray-500 sm:block">
                  {track.plays.toLocaleString('en-US')} plays
                </span>
                <span className="shrink-0 text-sm font-semibold tabular-nums text-gray-300">
                  {track.duration}
                </span>
                <ExternalLink
                  size={16}
                  className="shrink-0 self-center text-gray-500 transition-colors group-hover:text-pink-400"
                  aria-hidden="true"
                />
                <span className="sr-only">Listen to {track.title} on SoundCloud (opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ol>
        <p className="mt-10 max-w-2xl text-base leading-relaxed text-gray-400">
          Three of these are with Lil Gohan — Cassie also shot his{' '}
          <Link to="/photography#series-gasoline" className="font-semibold text-pink-400 hover:text-pink-300">
            &ldquo;Gasoline!&rdquo; music video
          </Link>
          , featured on the photography page.
        </p>
      </section>

      {/* Outro */}
      <section aria-label="Find Cassi Queen on SoundCloud" className="mx-auto max-w-6xl scroll-mt-24 px-4 pb-24 pt-4 text-center sm:px-6 md:pb-32">
        <p className="font-serif text-2xl italic text-pink-100 md:text-3xl">Meet you on the Astral Plane.</p>
        <a
          href={PROFILE}
          target="_blank"
          rel="noreferrer"
          className="mt-8 inline-flex items-center gap-2 rounded-lg bg-pink-600 px-7 py-4 font-semibold text-white shadow-[0_0_25px_rgba(236,72,153,0.3)] transition-colors hover:bg-pink-500"
        >
          <Music size={20} />
          Cassi Queen on SoundCloud
          <ArrowUpRight size={20} />
        </a>
      </section>
    </>
  );
}
