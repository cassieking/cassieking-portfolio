import { useEffect } from 'react';
import { Link, Route, Routes, useLocation } from 'react-router-dom';
import * as DropdownMenu from '@radix-ui/react-dropdown-menu';
import { ArrowRight, ArrowUpRight, Camera, Check, Linkedin, Mail, MapPin, Menu, Music } from 'lucide-react';
import Photography from './Photography';
import CassiQueen, { MOST_PLAYED, PROFILE, trackUrl } from './CassiQueen';
import Marquee from './components/Marquee';

const R2 = 'https://pub-cd4885d7b9da423ebd7a649671c5cd43.r2.dev';

const PHOTOS = {
  cover: `${R2}/cassie-hero.jpg`,
  braids: `${R2}/braids-closeup.jpg`,
  espresso: `${R2}/espresso-martini.jpg`,
  starWide: `${R2}/star-statue-wide.jpg`,
  autumn: `${R2}/autumn-leaves.jpg`,
};

const ISSUE_PHOTOS = [
  {
    src: `${R2}/mural-red-01.jpg`,
    alt: 'Woman in a red headscarf in profile against a brightly painted mural wall',
    label: 'Mural — red scarf',
    note: 'Eleven portraits, one painted wall',
    to: '/photography#series-mural',
  },
  {
    src: `${R2}/pink-cocktail.jpg`,
    alt: 'Pink cocktail with lavender sprigs and a marigold flower on a wooden table',
    label: 'Behind the bar',
    note: 'Seven drinks, made on shift',
    to: '/photography#series-bar',
  },
  {
    src: `${R2}/milky-way.jpg`,
    alt: 'The Milky Way over a dark treeline at night',
    label: 'Night sky',
    note: 'Stars, bokeh & red light',
    to: '/photography#series-night-sky',
  },
  {
    src: `${R2}/fifth-ave-duo-1.jpg`,
    alt: 'Two women posing at night on Fifth Avenue in front of a grand stone building',
    label: 'Fifth Avenue',
    note: 'Street, after dark',
    to: '/photography#series-street',
  },
];

const SKILLS = [
  'Operations Management & Shift Leadership',
  'Staff Training, Onboarding, and Development',
  'Event Coordination & Banquet Logistics',
  'Guest Services Management & Problem Resolution',
  'Inventory Management, Purchasing, and Cost Control',
  'High-Volume Dining & Bar Operations',
  'Vendor Relations & Facility Coordination',
  'Team Scheduling and Daily Workflow Execution',
];

type Job = {
  employer: string;
  role: string;
  dates: string;
  year: string;
  current?: boolean;
  bullets: string[];
};

const JOBS: Job[] = [
  {
    employer: 'Fogo de Chao',
    role: 'Server Trainer & Bartender',
    dates: 'Nov 2025 – Present',
    year: '2025',
    current: true,
    bullets: [
      'Direct daily floor operations and team workflow in a high-end Brazilian steakhouse, ensuring seamless execution during peak volume.',
      'Lead comprehensive onboarding and training programs for new staff, elevating service consistency and operational standards.',
      'Coordinate logistics and execution for large parties and events, managing pacing, special requests, and VIP guest experiences.',
    ],
  },
  {
    employer: 'Eggspectation',
    role: 'Bar Manager',
    dates: 'Mar 2023 – Jun 2024',
    year: '2023',
    bullets: [
      'Managed end-to-end bar operations, including staff scheduling, inventory control, ordering, and opening/closing procedures.',
      'Orchestrated service for large banquets and private events, functioning as the primary point of contact for execution and flow.',
      'Developed and executed promotional strategies that successfully drove business growth and increased guest retention.',
    ],
  },
  {
    employer: 'Ida Claire',
    role: 'Beverage Trainer & High-Volume Operations',
    dates: 'Oct 2024 – Oct 2025',
    year: '2024',
    bullets: [
      'Managed exceptionally high production volume in a fast-paced environment, streamlining workflow to maximize efficiency and output.',
      'Acted as primary trainer for the beverage team, enforcing operational standards, safety procedures, and quality control.',
      'Maintained robust ticket organization and team coordination under extreme pressure during peak service windows.',
    ],
  },
  {
    employer: 'Bovinos Brazilian Steakhouse',
    role: 'Head Server & Floor Supervisor',
    dates: 'Mar 2022 – Oct 2022',
    year: '2022',
    bullets: [
      'Advanced rapidly from host to leadership position based on strong operational execution and reliability.',
      'Supervised daily floor functions, team deployment, and new hire training to ensure consistent service standards.',
    ],
  },
];

function ScrollToHash() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);
  return null;
}

const NAV_LINKS = [
  { to: '/#about', label: 'About' },
  { to: '/#skills', label: 'Skills' },
  { to: '/#experience', label: 'Experience' },
  { to: '/#credentials', label: 'Credentials' },
  { to: '/#contact', label: 'Contact' },
];

function Nav() {
  const { pathname } = useLocation();
  const onPhotography = pathname === '/photography';
  const onMusic = pathname === '/cassiqueenmusic';
  return (
    <nav className="sticky top-0 z-50 border-b border-white/10 bg-[#0a0a10]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <Link to="/" className="font-display text-2xl uppercase leading-none tracking-wide text-white">
          Cassie <span className="text-fuchsia-500">King</span>
          <span className="ml-2 inline-block h-2.5 w-2.5 rotate-45 bg-fuchsia-500 align-middle" aria-hidden="true" />
        </Link>
        <div className="hidden items-center gap-7 text-sm font-semibold md:flex">
          {NAV_LINKS.map((link) => (
            <Link key={link.to} to={link.to} className="py-1 text-gray-300 transition-colors hover:text-fuchsia-400">
              {link.label}
            </Link>
          ))}
          <Link
            to="/cassiqueenmusic"
            aria-current={onMusic ? 'page' : undefined}
            className={`inline-flex items-center gap-2 rounded-full px-4 py-2 transition-colors ${
              onMusic ? 'bg-pink-500 text-white' : 'bg-pink-600 text-white hover:bg-pink-500'
            }`}
          >
            <Music size={16} />
            Cassi Queen
          </Link>
          <Link
            to="/photography"
            aria-current={onPhotography ? 'page' : undefined}
            className={`rounded-full px-4 py-2 transition-colors ${
              onPhotography ? 'bg-fuchsia-500 text-white' : 'bg-fuchsia-600 text-white hover:bg-fuchsia-500'
            }`}
          >
            Photography
          </Link>
        </div>
        <div className="md:hidden">
          <DropdownMenu.Root>
            <DropdownMenu.Trigger asChild>
              <button
                type="button"
                aria-label="Open menu"
                className="flex h-11 w-11 items-center justify-center rounded-lg border border-white/15 text-white transition-colors hover:border-fuchsia-500 hover:text-fuchsia-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-500"
              >
                <Menu size={20} />
              </button>
            </DropdownMenu.Trigger>
            <DropdownMenu.Portal>
              <DropdownMenu.Content
                align="end"
                sideOffset={8}
                className="z-[90] min-w-[220px] origin-top-right rounded-xl border border-white/10 bg-[#14141e] p-2 shadow-soft"
              >
                {NAV_LINKS.map((link) => (
                  <DropdownMenu.Item key={link.to} asChild>
                    <Link
                      to={link.to}
                      className="flex cursor-pointer items-center rounded-lg px-3 py-2.5 text-sm font-semibold text-gray-200 outline-none transition-colors focus:bg-fuchsia-600/20 focus:text-white data-[highlighted]:bg-fuchsia-600/20 data-[highlighted]:text-white"
                    >
                      {link.label}
                    </Link>
                  </DropdownMenu.Item>
                ))}
                <DropdownMenu.Separator className="my-1 h-px bg-white/10" />
                <DropdownMenu.Item asChild>
                  <Link
                    to="/cassiqueenmusic"
                    aria-current={onMusic ? 'page' : undefined}
                    className="flex cursor-pointer items-center gap-2 rounded-lg bg-pink-600 px-3 py-2.5 text-sm font-semibold text-white outline-none transition-colors focus:bg-pink-500 data-[highlighted]:bg-pink-500"
                  >
                    <Music size={16} />
                    Cassi Queen
                  </Link>
                </DropdownMenu.Item>
                <DropdownMenu.Item asChild>
                  <Link
                    to="/photography"
                    aria-current={onPhotography ? 'page' : undefined}
                    className="flex cursor-pointer items-center gap-2 rounded-lg bg-fuchsia-600 px-3 py-2.5 text-sm font-semibold text-white outline-none transition-colors focus:bg-fuchsia-500 data-[highlighted]:bg-fuchsia-500"
                  >
                    <Camera size={16} />
                    Photography
                  </Link>
                </DropdownMenu.Item>
              </DropdownMenu.Content>
            </DropdownMenu.Portal>
          </DropdownMenu.Root>
        </div>
      </div>
    </nav>
  );
}

function SectionKicker({ label, center = false }: { label: string; center?: boolean }) {
  return (
    <p className={`flex items-center gap-3 text-xs font-bold uppercase tracking-[0.3em] text-fuchsia-400 ${center ? 'justify-center' : ''}`}>
      <span className="inline-block h-2 w-2 rotate-45 bg-fuchsia-500" aria-hidden="true" />
      {label}
    </p>
  );
}

function HomePage() {
  return (
    <>
      {/* Cover — full-bleed magazine cover */}
      <header className="relative overflow-hidden">
        <img
          src={PHOTOS.cover}
          alt="Cassie smiling with both hands in peace signs in a garden at sunset, wearing a grey Nintendo Osaka shirt"
          width={1320}
          height={880}
          loading="eager"
          decoding="async"
          className="relative aspect-[3/2] w-full object-cover object-center md:absolute md:inset-0 md:aspect-auto md:h-full md:w-full"
        />
        <div
          className="absolute inset-0 hidden bg-gradient-to-t from-[#0a0a10] via-black/25 to-black/45 md:block"
          aria-hidden="true"
        />
        <div className="relative mx-auto flex max-w-6xl flex-col justify-between px-4 pb-12 pt-10 sm:px-6 md:min-h-[72svh] md:pb-16">
          <div>
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-white/80">
              <MapPin size={16} className="shrink-0 text-fuchsia-400" />
              San Antonio, Texas · Hospitality &amp; Photography
            </p>
            <h1 className="mt-8 font-display text-[clamp(3.75rem,15vw,10rem)] uppercase leading-[0.85] tracking-wide text-white">
              Cassie
              <span className="block">
                King<span className="text-fuchsia-500">.</span>
              </span>
            </h1>
            <a
              href="#music"
              className="mt-6 inline-flex w-fit items-center gap-2 rounded-full border border-pink-500/60 bg-pink-600/20 px-4 py-2 text-sm font-bold uppercase tracking-[0.15em] text-pink-200 transition-colors hover:bg-pink-600/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-500"
            >
              <Music size={14} />
              Music — Cassi Queen
            </a>
          </div>
          <div className="max-w-2xl">
            <p className="font-serif text-2xl italic leading-snug text-white md:text-3xl">
              Run the room. Shoot the night.
            </p>
            <p className="mt-4 text-base leading-relaxed text-gray-200 md:text-lg">
              Running the operation, orchestrating big moments, and solving problems for guests. A proven
              record of directing high-volume environments and team leadership.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <a
                href="#contact"
                className="rounded-lg bg-fuchsia-600 px-7 py-4 font-semibold text-white shadow-[0_0_25px_rgba(192,38,211,0.25)] transition-colors hover:bg-fuchsia-500"
              >
                Get in Touch
              </a>
              <a href="#experience" className="group inline-flex items-center gap-2 font-semibold text-white transition-colors hover:text-fuchsia-400">
                View Experience
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </a>
              <Link to="/photography" className="group inline-flex items-center gap-2 font-semibold text-white transition-colors hover:text-fuchsia-400">
                <Camera size={20} />
                Photography
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* In this issue — the contents strip */}
      <section aria-label="In this issue" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-20">
        <SectionKicker label="Photography" />
        <div className="mt-6 flex items-baseline justify-between gap-4 border-t border-white/10 pt-6">
          <h2 className="font-serif text-2xl italic text-white">In this issue</h2>
          <Link to="/photography" className="group inline-flex items-center gap-1 text-sm font-semibold text-fuchsia-400 hover:text-fuchsia-300">
            All photography
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-6 lg:grid-cols-4 lg:gap-8">
          {ISSUE_PHOTOS.map((photo, i) => (
            <Link
              key={photo.label}
              to={photo.to}
              className="group block focus:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-500"
            >
              <span className="block overflow-hidden">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  decoding="async"
                  className={`w-full object-cover transition duration-300 group-hover:scale-[1.03] ${
                    i % 2 === 1 ? 'aspect-[3/4]' : 'aspect-[4/3]'
                  }`}
                />
              </span>
              <span className="mt-3 block border-t border-white/10 pt-3">
                <span className="block font-serif text-lg italic leading-snug text-white">{photo.label}</span>
                <span className="mt-1 block text-sm leading-relaxed text-gray-400">{photo.note}</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Ticker — thin editorial folio line, not a block */}
      <div className="border-y border-white/10 text-fuchsia-400" aria-hidden="true">
        <Marquee
          small
          items={[
            'High-volume service',
            'Team training',
            'Large-party logistics',
            'Guest experience',
            'Bar operations',
            'Event coordination',
            'Banquet logistics',
            'Problem solving',
          ]}
        />
      </div>

      {/* Professional Summary */}
      <section id="about" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-20 sm:px-6 md:py-28">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionKicker label="About" />
            <h2 className="mt-6 font-display text-4xl uppercase leading-[0.95] tracking-wide text-white md:text-5xl">
              The short <span className="text-outline">version</span>
            </h2>
          </div>
          <div className="lg:col-span-8">
            <p className="text-xl font-medium leading-snug text-gray-200 md:text-2xl">
              Operations leader and management professional with{' '}
              <span className="font-bold text-fuchsia-400">4+ years</span> of progressive experience in{' '}
              <span className="font-bold text-white">high-volume hospitality</span> environments. Proven track
              record in bar management, shift leadership, team development, and orchestrating{' '}
              <span className="font-bold text-white">large-party service</span>. Excels at running the floor,
              coordinating complex logistics, and resolving guest issues under pressure.
            </p>
            <p className="mt-6 text-lg leading-relaxed text-gray-400">
              Currently pursuing advanced credentials in project management and hospitality supervision to
              further transition into broader operations and event leadership roles.
            </p>
          </div>
        </div>
        <figure className="mt-14">
          <img
            src={PHOTOS.braids}
            alt="Close-up portrait of the model among tree branches, braids catching dappled sunlight"
            loading="lazy"
            decoding="async"
            className="aspect-[16/9] w-full object-cover md:aspect-[21/9]"
          />
          <figcaption className="mt-3 border-t border-white/10 pt-3">
            <span className="font-serif text-lg italic text-white">Braids in the sun.</span>
            <span className="mt-1 block text-sm leading-relaxed text-gray-400">
              Shot around San Antonio.{' '}
              <Link to="/photography#series-daylight" className="font-semibold text-fuchsia-400 hover:text-fuchsia-300">
                See the photography
              </Link>
            </span>
          </figcaption>
        </figure>
      </section>

      {/* Core Skills — the index */}
      <section id="skills" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-20 sm:px-6 md:py-28">
        <SectionKicker label="Core Skills" />
        <h2 className="mt-6 font-display text-5xl uppercase leading-[0.9] tracking-wide text-white md:text-7xl">
          What I do <span className="text-fuchsia-500">best</span>
        </h2>
        <p className="mt-6 max-w-2xl font-serif text-xl italic leading-relaxed text-gray-400">
          Eight things, in no particular order — the working list behind every shift.
        </p>
        <ol className="mt-12 grid gap-x-12 md:grid-cols-2">
          {SKILLS.map((skill, i) => (
            <li
              key={skill}
              className="flex items-baseline gap-4 border-b border-white/10 py-5"
            >
              <span className="font-serif text-xl italic text-fuchsia-400" aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="text-lg font-semibold leading-snug text-gray-100">{skill}</span>
            </li>
          ))}
        </ol>
      </section>

      {/* Experience — the story, told like a feature */}
      <section id="experience" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-20 sm:px-6 md:py-28">
        <SectionKicker label="Experience" />
        <h2 className="mt-6 font-display text-5xl uppercase leading-[0.9] tracking-wide text-white md:text-7xl">
          The story <span className="text-outline">so far</span>
        </h2>
        <div className="mt-12">
          {JOBS.map((job) => (
            <article key={job.employer} className="grid gap-6 border-t border-white/10 py-10 md:py-12 lg:grid-cols-12">
              <div className="lg:col-span-3">
                <p className="font-serif text-3xl italic text-white">{job.year}</p>
                <p className="mt-3 flex flex-wrap items-center gap-2 text-sm font-bold uppercase tracking-wider text-fuchsia-400">
                  {job.dates}
                  {job.current && (
                    <span className="rounded-full bg-fuchsia-600 px-2 py-0.5 text-xs normal-case tracking-normal text-white">
                      Now
                    </span>
                  )}
                </p>
              </div>
              <div className="lg:col-span-9">
                <h3 className="font-display text-4xl uppercase leading-[0.95] tracking-wide text-white md:text-5xl">
                  {job.employer}
                </h3>
                <p className="mt-3 text-base font-bold uppercase tracking-wider text-fuchsia-400">{job.role}</p>
                <ul className="mt-6 space-y-3">
                  {job.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-3 leading-relaxed text-gray-300">
                      <span className="mt-2 h-2 w-2 shrink-0 rotate-45 bg-fuchsia-500" aria-hidden="true" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
        <figure className="mt-8 border-t border-white/10 pt-10">
          <img
            src={PHOTOS.espresso}
            alt="Espresso martini in a coupe glass with caramel drizzle and three coffee beans, on a bar mat"
            loading="lazy"
            decoding="async"
            className="aspect-[16/9] w-full object-cover md:aspect-[21/9]"
          />
          <figcaption className="mt-3 border-t border-white/10 pt-3">
            <span className="font-serif text-lg italic text-white">From the bar.</span>
            <span className="mt-1 block text-sm leading-relaxed text-gray-400">
              Made on shift. Three beans, always.{' '}
              <Link to="/photography#series-bar" className="font-semibold text-fuchsia-400 hover:text-fuchsia-300">
                See the drinks
              </Link>
            </span>
          </figcaption>
        </figure>
      </section>

      {/* Music — Cassi Queen subsection */}
      <section id="music" aria-label="Music — Cassi Queen" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-16 sm:px-6 md:py-20">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.3em] text-pink-400">
              <span className="inline-block h-2 w-2 rotate-45 bg-pink-500" aria-hidden="true" />
              Music · from the Astral Plane
            </p>
            <h2 className="mt-6 font-display text-4xl uppercase leading-[0.95] tracking-wide text-white md:text-5xl">
              Cassi <span className="text-pink-500">Queen.</span>
            </h2>
            <p className="mt-6 font-serif text-2xl italic leading-snug text-pink-100">
              Dreamy, pink, a little bit feral.
            </p>
            <p className="mt-4 text-base leading-relaxed text-gray-400">
              Fifteen tracks as Cassi Queen — plugg&amp;B from the Astral Plane, streaming on
              SoundCloud.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <Link
                to="/cassiqueenmusic"
                className="inline-flex items-center gap-2 rounded-lg bg-pink-600 px-7 py-4 font-semibold text-white shadow-[0_0_25px_rgba(236,72,153,0.3)] transition-colors hover:bg-pink-500"
              >
                <Music size={20} />
                Listen to Cassi Queen
                <ArrowRight size={16} />
              </Link>
              <a
                href={PROFILE}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-2 font-semibold text-white transition-colors hover:text-pink-400"
              >
                SoundCloud
                <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </div>
          </div>
          <div className="lg:col-span-7">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gray-500">
              Most played
            </p>
            <ol className="mt-4">
              {MOST_PLAYED.map((track, i) => (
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
                  </a>
                </li>
              ))}
            </ol>
            <p className="mt-6 text-sm leading-relaxed text-gray-500">
              Two of these are with Lil Gohan — and a{' '}
              <Link to="/cassiqueenmusic" className="font-semibold text-pink-400 hover:text-pink-300">
                full page of all 15 tracks
              </Link>
              .
            </p>
          </div>
        </div>
      </section>


      {/* Photo break — after dark */}
      <section aria-label="Photography: after dark" className="relative overflow-hidden">
        <img
          src={PHOTOS.starWide}
          alt="Concrete statue of a figure holding a small white star, seen from below at night with a red-lit tower behind"
          width={1320}
          height={1760}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-black/55" aria-hidden="true" />
        <div className="relative mx-auto max-w-6xl px-4 py-28 sm:px-6 md:py-40">
          <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.3em] text-amber-400">
            <span className="inline-block h-2 w-2 rotate-45 bg-amber-400" aria-hidden="true" />
            After dark — Photography
          </p>
          <h2 className="mt-6 max-w-3xl font-display text-5xl uppercase leading-[0.9] tracking-wide text-white md:text-7xl">
            Gold light. Night streets.
          </h2>
          <p className="mt-6 max-w-xl font-serif text-xl italic leading-relaxed text-gray-200">
            Portraits after the dinner rush — flash, city lights, and the world of the “Gasoline!” music video.
          </p>
          <Link
            to="/photography"
            className="mt-10 inline-flex items-center gap-2 rounded-lg bg-fuchsia-600 px-7 py-4 font-semibold text-white shadow-[0_0_25px_rgba(192,38,211,0.25)] transition-colors hover:bg-fuchsia-500"
          >
            <Camera size={20} />
            See the photography
            <ArrowUpRight size={20} />
          </Link>
        </div>
      </section>

      {/* Credentials */}
      <section id="credentials" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-20 sm:px-6 md:py-28">
        <SectionKicker label="Credentials" />
        <h2 className="mt-6 font-display text-5xl uppercase leading-[0.9] tracking-wide text-white md:text-7xl">
          Certified <span className="text-fuchsia-500">&amp;</span> counting
        </h2>
        <div className="mt-12 grid gap-12 md:grid-cols-2">
          <div>
            <h3 className="font-serif text-2xl italic text-white">Active certifications</h3>
            <ul className="mt-6 space-y-4 border-t border-white/10 pt-6">
              {[
                "Food Manager’s Certification (Texas)",
                'TABC Certification (Texas)',
                "Food Handler’s Certification (Texas)",
              ].map((cert) => (
                <li key={cert} className="flex items-start gap-3 font-semibold text-gray-100">
                  <Check size={18} className="mt-0.5 shrink-0 text-fuchsia-400" />
                  {cert}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-serif text-2xl italic text-white">In progress</h3>
            <ul className="mt-6 space-y-4 border-t border-white/10 pt-6">
              <li className="flex items-start gap-3 font-semibold text-gray-100">
                <Check size={18} className="mt-0.5 shrink-0 text-amber-400" />
                <span>
                  Google Project Management Certificate
                  <span className="block text-sm font-medium text-gray-400">Coursera</span>
                </span>
              </li>
              <li className="flex items-start gap-3 font-semibold text-gray-100">
                <Check size={18} className="mt-0.5 shrink-0 text-amber-400" />
                <span>
                  Certified Hospitality Supervisor (CHS)
                  <span className="block text-sm font-medium text-gray-400">AHLEI</span>
                </span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Quiet break — autumn, before the close */}
      <section aria-label="Autumn leaves at sunset" className="relative overflow-hidden">
        <img
          src={PHOTOS.autumn}
          alt="Backlit red oak leaves in a forest at sunset"
          width={1320}
          height={1760}
          loading="lazy"
          decoding="async"
          className="h-[52vh] w-full object-cover"
        />
        <div className="absolute inset-0 bg-black/25" aria-hidden="true" />
        <p className="absolute inset-0 flex items-center justify-center px-4 text-center font-serif text-2xl italic text-white md:text-4xl">
          The quiet after the rush.
        </p>
      </section>

      {/* Contact */}
      <section id="contact" className="mx-auto max-w-6xl scroll-mt-24 px-4 pb-24 pt-20 text-center sm:px-6 md:pb-32 md:pt-28">
        <SectionKicker label="Contact" center />
        <h2 className="mx-auto mt-8 font-display text-[clamp(3.5rem,13vw,9rem)] uppercase leading-[0.85] tracking-wide text-white">
          Let&rsquo;s <span className="text-fuchsia-500">talk.</span>
        </h2>
        <p className="mx-auto mt-8 max-w-xl text-lg leading-relaxed text-gray-400">
          Currently open for new management and operations opportunities. Whether you have a question or just
          want to say hi, my inbox is always open!
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href="mailto:opportunities@cassieking.org"
            className="flex items-center gap-2 rounded-lg bg-fuchsia-600 px-7 py-4 font-semibold text-white shadow-[0_0_25px_rgba(192,38,211,0.25)] transition-colors hover:bg-fuchsia-500"
          >
            <Mail size={20} />
            opportunities@cassieking.org
          </a>
          <a
            href="https://www.linkedin.com/in/cassienking"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-lg border border-white/20 bg-white/[0.04] px-7 py-4 font-semibold text-white transition-colors hover:border-fuchsia-500 hover:text-fuchsia-400"
          >
            <Linkedin size={20} />
            LinkedIn Profile
          </a>
        </div>
      </section>
    </>
  );
}

function App() {
  return (
    <div className="min-h-screen bg-[#0a0a10] font-sans text-gray-300 selection:bg-fuchsia-900 selection:text-fuchsia-50">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[200] focus:rounded-lg focus:bg-fuchsia-600 focus:px-4 focus:py-2 focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>
      <ScrollToHash />
      <Nav />
      <main id="main">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/photography" element={<Photography />} />
          <Route path="/cassiqueenmusic" element={<CassiQueen />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </main>
      <footer className="border-t border-white/10 bg-[#0a0a10] py-10 text-center text-sm text-gray-500">
        <p className="font-display text-xl uppercase tracking-wide text-gray-300">
          Cassie <span className="text-fuchsia-500">King</span>
        </p>
        <p className="mt-3">&copy; {new Date().getFullYear()} Cassie King. All Rights Reserved.</p>
        <p className="mt-1">San Antonio, Texas · cassieking.org</p>
        <p className="mt-3">
          Also making music as{' '}
          <Link to="/cassiqueenmusic" className="font-semibold text-pink-400 hover:text-pink-300">
            Cassi Queen
          </Link>
        </p>
      </footer>
    </div>
  );
}

export default App;
