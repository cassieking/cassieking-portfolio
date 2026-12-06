import { useCallback, useEffect, useState } from 'react';
import { ArrowLeft, Camera, ChevronLeft, ChevronRight, Clapperboard, ExternalLink, Mail, Play, X } from 'lucide-react';
import { Link } from 'react-router-dom';

type Photo = {
  src: string;
  alt: string;
  title: string;
  caption: string;
};

const daylightPhotos: Photo[] = [
  {
    src:  'https://pub-cd4885d7b9da423ebd7a649671c5cd43.r2.dev/they-them-seated.jpg',
    alt: 'Portrait of a model with long braids wearing a black THEY/THEM top, seated outdoors among trees in bright daylight',
    title: 'Seated, looking straight at the camera',
    caption: 'Direct eye contact, daylight through the trees — the anchor of the series.',
  },
  {
    src:  'https://pub-cd4885d7b9da423ebd7a649671c5cd43.r2.dev/they-them-standing.jpg',
    alt: 'Full-body portrait of the same model standing on a railing beneath tall trees, shot from a low angle against the sky',
    title: 'Standing tall under the trees',
    caption: 'Low angle, open sky — the same afternoon, a bigger frame.',
  },
  {
    src:  'https://pub-cd4885d7b9da423ebd7a649671c5cd43.r2.dev/braids-closeup.jpg',
    alt: 'Close-up portrait of the model among tree branches, braids catching dappled sunlight',
    title: 'Braids in dappled light',
    caption: 'The detail shot — light through the leaves, braids doing the talking.',
  },
];

const gasolinePhotos: Photo[] = [
  {
    src:  'https://pub-cd4885d7b9da423ebd7a649671c5cd43.r2.dev/chandelier-suit.jpg',
    alt: 'Portrait of a man in a black suit with his hand across his face, standing before a glowing gold chandelier',
    title: 'Gold chandelier, black suit',
    caption: 'Warm, moody, a little mysterious — the hero shot of the Gasoline series.',
  },
  {
    src:  'https://pub-cd4885d7b9da423ebd7a649671c5cd43.r2.dev/red-hat-smile.jpg',
    alt: 'Portrait of a smiling man in a wide red and black hat and clear glasses in bright daylight',
    title: 'Red hat, big smile',
    caption: 'The colour pop — the same hats, a totally different mood.',
  },
  {
    src:  'https://pub-cd4885d7b9da423ebd7a649671c5cd43.r2.dev/night-hat.jpg',
    alt: 'Candid night portrait of a man in a black hat and puffer jacket under city lights',
    title: 'Night streets, flash on',
    caption: 'Flash, city lights, late night — the candid close to the series.',
  },
];

const allPhotos: Photo[] = [...daylightPhotos, ...gasolinePhotos];

function SeriesHeading({ kicker, title, blurb }: { kicker: string; title: string; blurb: string }) {
  return (
    <div className="max-w-5xl mx-auto px-6 pt-16 md:pt-20 pb-8">
      <p className="text-xs font-bold tracking-[0.25em] uppercase text-fuchsia-400 mb-3">{kicker}</p>
      <h2 className="text-3xl md:text-4xl font-bold text-gray-100 tracking-tight">{title}</h2>
      <p className="mt-4 text-gray-400 leading-relaxed max-w-2xl text-lg">{blurb}</p>
    </div>
  );
}

function PhotoFigure({
  photo,
  index,
  className,
  imgClassName,
  onOpen,
}: {
  photo: Photo;
  index: number;
  className?: string;
  imgClassName: string;
  onOpen: (index: number) => void;
}) {
  return (
    <figure className={className}>
      <button
        type="button"
        onClick={() => onOpen(index)}
        aria-label={`View ${photo.title} full screen`}
        className="group block w-full overflow-hidden rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-500"
      >
        <img
          src={photo.src}
          alt={photo.alt}
          loading="lazy"
          decoding="async"
          className={`w-full object-cover transition duration-500 group-hover:scale-[1.02] ${imgClassName}`}
        />
      </button>
      <figcaption className="relative z-10 -mt-10 mx-4 md:mx-6 bg-gray-900/95 backdrop-blur border border-gray-800 rounded-lg p-4 shadow-xl">
        <p className="text-gray-100 font-semibold">{photo.title}</p>
        <p className="text-gray-400 text-sm mt-1 leading-relaxed">{photo.caption}</p>
      </figcaption>
    </figure>
  );
}

function Photography() {
  const [lightbox, setLightbox] = useState<number | null>(null);

  const close = useCallback(() => setLightbox(null), []);
  const step = useCallback(
    (dir: 1 | -1) =>
      setLightbox((current) =>
        current === null ? current : (current + dir + allPhotos.length) % allPhotos.length,
      ),
    [],
  );

  useEffect(() => {
    if (lightbox === null) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') step(-1);
      if (e.key === 'ArrowRight') step(1);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [lightbox, close, step]);

  return (
    <div>
      {/* Header */}
      <header className="max-w-5xl mx-auto px-6 pt-14 md:pt-20 pb-4">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-gray-400 hover:text-fuchsia-400 transition-colors"
        >
          <ArrowLeft size={16} />
          Back to portfolio
        </Link>
        <p className="mt-10 flex items-center gap-2 text-xs font-bold tracking-[0.25em] uppercase text-fuchsia-400">
          <Camera size={16} />
          Cassie King — Photography · San Antonio, Texas
        </p>
        <h1 className="mt-4 text-5xl md:text-7xl font-extrabold text-gray-100 tracking-tight">
          Photo
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-500 to-blue-500">
            graphy
          </span>
        </h1>
        <p className="mt-6 text-xl text-gray-400 max-w-2xl leading-relaxed">
          Portraits, people, light. I shoot around San Antonio — Texas daylight, gold
          chandeliers, and late nights. This is the other half of what I do: finding the
          frame where someone looks most like themselves.
        </p>
        <p className="mt-4 text-sm text-gray-500">Tap any photo to view it full screen.</p>
      </header>

      {/* Series A — Daylight */}
      <section>
        <SeriesHeading
          kicker="Series 01 — Daylight"
          title="They / Them, outdoors"
          blurb="An afternoon outside — a model, a black THEY/THEM top, and Texas sun through the trees. No studio, no fuss: just a person, a place, and the light that was already there."
        />
        <div className="max-w-5xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8">
          <PhotoFigure
            photo={daylightPhotos[0]}
            index={0}
            onOpen={setLightbox}
            className="md:col-span-7"
            imgClassName="aspect-[2/3]"
          />
          <PhotoFigure
            photo={daylightPhotos[1]}
            index={1}
            onOpen={setLightbox}
            className="md:col-span-5 md:mt-20"
            imgClassName="aspect-[2/3]"
          />
        </div>
        <blockquote className="max-w-5xl mx-auto px-6 pt-12 md:pt-16">
          <p className="md:ml-auto md:max-w-xl border-l-2 border-fuchsia-500 pl-6 text-lg md:text-xl text-gray-300 leading-relaxed">
            “The best portraits aren’t posed — they’re a second of someone forgetting
            the camera is there.”
          </p>
        </blockquote>
        <div className="max-w-5xl mx-auto px-6 pt-10 md:pt-12 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8">
          <PhotoFigure
            photo={daylightPhotos[2]}
            index={2}
            onOpen={setLightbox}
            className="md:col-span-10 md:col-start-2"
            imgClassName="aspect-[3/2]"
          />
        </div>
      </section>

      {/* Series B — Gasoline */}
      <section>
        <SeriesHeading
          kicker="Series 02 — Night & Gold"
          title="Gasoline — night & gold"
          blurb="Gold light, night streets, and hats. Portraits from the world of the “Gasoline!” music video — warm chandeliers, bright daylight, and a flash-lit night out."
        />
        <div className="max-w-5xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8">
          <PhotoFigure
            photo={gasolinePhotos[0]}
            index={3}
            onOpen={setLightbox}
            className="md:col-span-5"
            imgClassName="aspect-[2/3]"
          />
          <div className="md:col-span-7 flex flex-col gap-6 md:gap-8 md:pt-16">
            <PhotoFigure
              photo={gasolinePhotos[1]}
              index={4}
              onOpen={setLightbox}
              imgClassName="aspect-[3/2]"
            />
            <PhotoFigure
              photo={gasolinePhotos[2]}
              index={5}
              onOpen={setLightbox}
              className="md:w-3/4 md:self-end"
              imgClassName="aspect-square"
            />
          </div>
        </div>

        {/* Music video feature */}
        <div className="max-w-5xl mx-auto px-6 pt-12 md:pt-16">
          <a
            href="https://lilgohan.com/videos/gasoline/"
            target="_blank"
            rel="noreferrer"
            className="group block rounded-2xl border border-amber-400/40 bg-gradient-to-br from-amber-500/10 via-gray-900 to-gray-950 p-8 md:p-10 shadow-2xl transition hover:border-amber-400/70"
          >
            <p className="flex items-center gap-2 text-xs font-bold tracking-[0.25em] uppercase text-amber-400">
              <Clapperboard size={16} />
              Music video · I shot this
            </p>
            <div className="mt-6 flex flex-col md:flex-row md:items-center gap-6">
              <span className="flex items-center justify-center w-16 h-16 shrink-0 rounded-full bg-amber-400 text-gray-950 shadow-[0_0_30px_rgba(251,191,36,0.35)] transition group-hover:scale-105">
                <Play size={28} className="ml-1" fill="currentColor" />
              </span>
              <span>
                <span className="block text-3xl md:text-4xl font-extrabold text-gray-100 tracking-tight">
                  Gasoline! <span className="text-amber-400">— Lil Gohan</span>
                </span>
                <span className="block mt-2 text-gray-400 leading-relaxed">
                  Official music video · Produced by Dozefy. The portraits above live in
                  the same world as this video — gold light, night streets, hats.
                </span>
              </span>
            </div>
            <span className="mt-8 inline-flex items-center gap-2 bg-amber-400 hover:bg-amber-300 text-gray-950 px-6 py-3 rounded-lg font-semibold transition-colors">
              Watch the video on lilgohan.com
              <ExternalLink size={18} />
            </span>
          </a>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="max-w-5xl mx-auto px-6 py-16 md:py-20 text-center">
        <h2 className="text-3xl font-bold text-gray-100">Want portraits like these?</h2>
        <p className="text-gray-400 mt-4 max-w-xl mx-auto leading-relaxed">
          If you’ve got a person, a place, or a story worth framing — let’s talk.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row justify-center items-center gap-4">
          <Link
            to="/"
            className="flex items-center gap-2 bg-gray-800 hover:bg-gray-700 text-white px-8 py-4 rounded-lg font-semibold transition-colors border border-gray-700"
          >
            <ArrowLeft size={20} />
            Back to the portfolio
          </Link>
          <Link
            to="/#contact"
            className="flex items-center gap-2 bg-fuchsia-600 hover:bg-fuchsia-700 text-white px-8 py-4 rounded-lg font-semibold transition-all shadow-[0_0_20px_rgba(192,38,211,0.2)]"
          >
            <Mail size={20} />
            Get in touch
          </Link>
        </div>
      </section>

      {/* Lightbox */}
      {lightbox !== null && (
        <div
          className="fixed inset-0 z-[100] bg-black/95 backdrop-blur flex flex-col"
          role="dialog"
          aria-modal="true"
          aria-label={allPhotos[lightbox].title}
          onClick={close}
        >
          <div className="flex items-center justify-between px-4 md:px-8 py-4 text-gray-300">
            <span className="text-sm font-medium">
              {lightbox + 1} / {allPhotos.length} — {allPhotos[lightbox].title}
            </span>
            <button
              type="button"
              onClick={close}
              aria-label="Close full screen photo"
              className="p-2 rounded-full hover:bg-gray-800 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-500"
            >
              <X size={24} />
            </button>
          </div>
          <div
            className="flex-1 min-h-0 flex items-center justify-center gap-2 md:gap-6 px-2 md:px-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Previous photo"
              className="p-2 md:p-3 rounded-full bg-gray-900/80 hover:bg-gray-800 text-gray-200 transition-colors shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-500"
            >
              <ChevronLeft size={28} />
            </button>
            <img
              src={allPhotos[lightbox].src}
              alt={allPhotos[lightbox].alt}
              className="max-h-[72vh] max-w-full object-contain rounded-lg"
            />
            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Next photo"
              className="p-2 md:p-3 rounded-full bg-gray-900/80 hover:bg-gray-800 text-gray-200 transition-colors shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-500"
            >
              <ChevronRight size={28} />
            </button>
          </div>
          <p className="text-center text-gray-400 text-sm px-6 pb-6">
            {allPhotos[lightbox].caption}
          </p>
        </div>
      )}
    </div>
  );
}

export default Photography;
