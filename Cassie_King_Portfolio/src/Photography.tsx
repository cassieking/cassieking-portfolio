import { useCallback, useEffect, useRef, useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { ArrowLeft, Camera, ChevronLeft, ChevronRight, Clapperboard, ExternalLink, Mail, Play, X } from 'lucide-react';
import { Link } from 'react-router-dom';

type Photo = {
  src: string;
  alt: string;
  title: string;
  caption: string;
};

const R2 = 'https://pub-cd4885d7b9da423ebd7a649671c5cd43.r2.dev';

const daylightPhotos: Photo[] = [
  {
    src: `${R2}/they-them-seated.jpg`,
    alt: "Portrait of a model with long braids wearing a black THEY/THEM top, seated outdoors among trees in bright daylight",
    title: "Seated, looking straight at the camera",
    caption: "Direct eye contact, daylight through the trees — the anchor of the series.",
  },
  {
    src: `${R2}/they-them-standing.jpg`,
    alt: "Full-body portrait of the same model standing on a railing beneath tall trees, shot from a low angle against the sky",
    title: "Standing tall under the trees",
    caption: "Low angle, open sky — the same afternoon, a bigger frame.",
  },
  {
    src: `${R2}/braids-closeup.jpg`,
    alt: "Close-up portrait of the model among tree branches, braids catching dappled sunlight",
    title: "Braids in dappled light",
    caption: "The detail shot — light through the leaves, braids doing the talking.",
  },
];

const gasolinePhotos: Photo[] = [
  {
    src: `${R2}/chandelier-suit.jpg`,
    alt: "Portrait of a man in a black suit with his hand across his face, standing before a glowing gold chandelier",
    title: "Gold chandelier, black suit",
    caption: "Warm, moody, a little mysterious — the hero shot of the Gasoline series.",
  },
  {
    src: `${R2}/red-hat-smile.jpg`,
    alt: "Portrait of a smiling man in a wide red and black hat and clear glasses in bright daylight",
    title: "Red hat, big smile",
    caption: "The colour pop — the same hats, a totally different mood.",
  },
  {
    src: `${R2}/night-hat.jpg`,
    alt: "Candid night portrait of a man in a black hat and puffer jacket under city lights",
    title: "Night streets, flash on",
    caption: "Flash, city lights, late night — the candid close to the series.",
  },
];

const kingPhotos: Photo[] = [
  {
    src: `${R2}/straw-hat-color.jpg`,
    alt: "Portrait of a young woman in a wide straw hat and white floral off-shoulder top, smiling in bright daylight",
    title: "Straw hat, in colour",
    caption: "Bright daylight, a wide straw hat, and a smile — the colour half of the pair.",
  },
  {
    src: `${R2}/straw-hat-bw.jpg`,
    alt: "Black-and-white portrait of the same young woman in a wide straw hat, seated, with a King Photography watermark",
    title: "Straw hat, in black & white",
    caption: "The same afternoon, the same hat — stripped back to light and shadow.",
  },
  {
    src: `${R2}/dandelion-crown.jpg`,
    alt: "Young girl in a pink beaded dress and jeweled crown, laughing while blowing a dandelion among yellow wildflowers",
    title: "Dandelion crown",
    caption: "A pink dress, a jeweled crown, and the loudest laugh of the day.",
  },
];

const peekPhotos: Photo[] = [
  {
    src: `${R2}/ivy-peek.jpg`,
    alt: "Woman peeking through ivy leaves, wearing a black mask, one eye visible",
    title: "Peek — ivy",
    caption: "Half-hidden by ivy. One eye, a black mask, and the feeling of being found.",
  },
  {
    src: `${R2}/fern-peek.jpg`,
    alt: "Woman peeking through ferns, one eye visible",
    title: "Peek — ferns",
    caption: "Ferns doing the framing — a face appearing out of the green.",
  },
  {
    src: `${R2}/grass-peek.jpg`,
    alt: "Woman peeking through tall grass, wearing a black mask, one eye visible",
    title: "Peek — tall grass",
    caption: "Tall grass, one eye, and a game of hide-and-seek with the camera.",
  },
];

const drawnPhotos: Photo[] = [
  {
    src: `${R2}/pencil-sketch.jpg`,
    alt: "Pencil sketch of a bearded man with glasses, with a pencil visible in the frame",
    title: "From the sketchbook",
    caption: "The only pencil drawing in the set — a bearded man with glasses, pencil in frame.",
  },
  {
    src: `${R2}/digital-portrait.jpg`,
    alt: "Digital painting on a tablet screen of a man with round glasses, a cap, and a gold ankh earring, the drawing still unfinished at the edges",
    title: "Painted on a tablet",
    caption: "A portrait in progress — glasses, cap, and a gold ankh earring, drawn on a screen instead of paper.",
  },
];

const muralPhotos: Photo[] = [
  {
    src: `${R2}/mural-red-01.jpg`,
    alt: "Woman in a red headscarf in profile against a brightly painted mural wall",
    title: "Mural — in profile",
    caption: "Red scarf against the painted wall, looking out.",
  },
  {
    src: `${R2}/mural-red-02.jpg`,
    alt: "Woman in a red headscarf with both hands on her head, facing the camera against a painted mural",
    title: "Mural — hands on her head",
    caption: "Both hands on her head, facing the lens.",
  },
  {
    src: `${R2}/mural-red-03.jpg`,
    alt: "Woman in a red headscarf with a hand at her head, facing the camera and looking to the side against a painted mural",
    title: "Mural — a hand at her head",
    caption: "Looking off to the side, scarf tied back.",
  },
  {
    src: `${R2}/mural-red-04.jpg`,
    alt: "Woman in a red headscarf with one hand at her neck, looking to the side against an orange painted mural",
    title: "Mural — orange wall",
    caption: "One hand at her neck, the orange mural behind her.",
  },
  {
    src: `${R2}/mural-red-05.jpg`,
    alt: "Woman in a red headscarf with a hand at her cheek, gaze drifting away from the camera against a painted mural",
    title: "Mural — a hand at her cheek",
    caption: "Gaze drifting away from the camera.",
  },
  {
    src: `${R2}/mural-red-06.jpg`,
    alt: "Woman in a red headscarf with a hand at her head, looking straight out against a painted mural",
    title: "Mural — held still",
    caption: "A hand at her head, looking straight out.",
  },
  {
    src: `${R2}/mural-red-07.jpg`,
    alt: "Woman in a red headscarf framing her face with both hands against a painted mural",
    title: "Mural — frame",
    caption: "Both hands framing her face.",
  },
  {
    src: `${R2}/mural-red-08.jpg`,
    alt: "Smiling woman in a red headscarf against a black mural painted with bright flowers",
    title: "Mural — the smile",
    caption: "Black wall, bright flowers, and the easiest smile of the day.",
  },
  {
    src: `${R2}/mural-red-09.jpg`,
    alt: "Woman in a red headscarf with both hands framing her face against a black mural painted with flowers",
    title: "Mural — flowers",
    caption: "Hands framing her face, painted flowers behind.",
  },
  {
    src: `${R2}/mural-red-10.jpg`,
    alt: "Woman in a red headscarf in profile against a black mural painted with flowers, a white car behind",
    title: "Mural — street profile",
    caption: "In profile by the painted pillar, a white car behind.",
  },
  {
    src: `${R2}/mural-red-11.jpg`,
    alt: "Woman in a red headscarf in profile looking away, against a painted mural with a car behind",
    title: "Mural — looking away",
    caption: "The mural doing the talking.",
  },
];

const drinksPhotos: Photo[] = [
  {
    src: `${R2}/espresso-martini.jpg`,
    alt: "Espresso martini in a coupe glass with caramel drizzle and three coffee beans, on a bar mat",
    title: "Espresso martini",
    caption: "Caramel drizzle, three beans, and a perfect foam — made on shift.",
  },
  {
    src: `${R2}/lime-cocktail.jpg`,
    alt: "Pale cocktail in a stemmed glass with a lime wedge and orange dots, on a wooden restaurant table",
    title: "Lime & chili dots",
    caption: "A pale, bright pour with a lime wedge and drops of chili oil.",
  },
  {
    src: `${R2}/lavender-drink.jpg`,
    alt: "Tall layered drink with lavender buds on the foam, on a bar mat in a restaurant",
    title: "Lavender foam",
    caption: "Lavender on the foam, layers underneath — a slow pour.",
  },
  {
    src: `${R2}/pink-cocktail.jpg`,
    alt: "Pink cocktail with lavender sprigs and a marigold flower on a wooden table",
    title: "Pink, with marigold",
    caption: "Pink, floral, and a marigold on the rim.",
  },
  {
    src: `${R2}/hamsa-flower-cocktail.jpg`,
    alt: "Pink cocktail in a cut-glass tumbler with floating flowers and a Hamsa ice cube, outdoors",
    title: "Hamsa & flowers",
    caption: "Flowers floating on top, a Hamsa frozen into the ice.",
  },
  {
    src: `${R2}/blueberry-smash-duo.jpg`,
    alt: "Two cocktails on a bar — a yellow one with mint and orange, and a pink one with blueberries and mint — with a receipt reading Blueberry Smash",
    title: "Blueberry Smash, for two",
    caption: "The receipt says Blueberry Smash — one pink, one gold, both on the bar.",
  },
  {
    src: `${R2}/pink-flower-cocktail.jpg`,
    alt: "Pink cocktail in a wine glass with a yellow flower and lemon twist, on a teal table",
    title: "Pink, with a yellow flower",
    caption: "A yellow flower and a lemon twist on a pink pour.",
  },
];

const cityNightsPhotos: Photo[] = [
  {
    src: `${R2}/star-statue-wide.jpg`,
    alt: "Concrete statue of a figure holding a small white star, seen from below at night with a red-lit tower behind",
    title: "Holding a star",
    caption: "A concrete figure holding a star, the red tower behind her.",
  },
  {
    src: `${R2}/star-statue-close.jpg`,
    alt: "Close view of a concrete statue holding a small white star at night, red-lit building behind",
    title: "The star, up close",
    caption: "The same statue, closer — the star pinched between stone fingers.",
  },
  {
    src: `${R2}/saint-statue.jpg`,
    alt: "Bronze statue of a saint holding a child, lit at night among palm fronds and a stone wall",
    title: "Saint among the palms",
    caption: "A saint and child, lit up at night between the palms.",
  },
  {
    src: `${R2}/smoke-balcony.jpg`,
    alt: "Man in a black hoodie and cap smoking on a balcony at night, smoke curling in the flash",
    title: "Smoke on the balcony",
    caption: "Flash, smoke, and a quiet balcony at night.",
  },
  {
    src: `${R2}/locs-night.jpg`,
    alt: "Woman with locs and a black headwrap at night, hand at her hair, in a white top",
    title: "Locs, at night",
    caption: "Locs and a black wrap, lit by flash after dark.",
  },
  {
    src: `${R2}/pearl-dress-night.jpg`,
    alt: "Woman in a black dress with pearl-covered sheer sleeves and pearl necklaces at night",
    title: "Pearls at night",
    caption: "Pearls on sheer sleeves, a black dress, string lights behind.",
  },
  {
    src: `${R2}/pearl-dress-close.jpg`,
    alt: "Close view of a woman in a black pearl-covered dress at night, hands clasped",
    title: "Pearls, closer",
    caption: "The same dress, closer — pearls catching the light.",
  },
];

const streetPhotos: Photo[] = [
  {
    src: `${R2}/city-couple.jpg`,
    alt: "A couple standing among downtown glass towers in daylight",
    title: "Downtown, together",
    caption: "Glass towers and a couple in the middle of the city.",
  },
  {
    src: `${R2}/sabrett-street-1.jpg`,
    alt: "Street scene with Sabrett hot-dog carts and a man in sunglasses looking at his phone",
    title: "Sabrett carts",
    caption: "Sabrett umbrellas, a man on his phone, the city moving past.",
  },
  {
    src: `${R2}/sabrett-street-2.jpg`,
    alt: "Busy street crossing with Sabrett carts and a crowd walking in sunlight",
    title: "The crossing",
    caption: "A crowd crossing in front of the carts, sun on the pavement.",
  },
  {
    src: `${R2}/street-duo.jpg`,
    alt: "Street-style portrait of a woman in a neon green top and pinstripe shirt leaning on a pillar, and a man in a white durag exhaling smoke, with a 1350 Premier sign",
    title: "1350 Premier",
    caption: "Neon green, smoke, and a pillar to lean on — the city, turned up.",
  },
  {
    src: `${R2}/best-friends.jpg`,
    alt: "Two young women hugging and smiling, one in a pink tie-dye top, warm and joyful",
    title: "Best friends",
    caption: "Arms around each other, pink tie-dye and all — the warm close to the street set.",
  },
  {
    src: `${R2}/fifth-ave-duo-1.jpg`,
    alt: "Two women posing at night on Fifth Avenue in front of a grand stone building",
    title: "Fifth Avenue, after dark",
    caption: "Fifth Avenue at night, the library behind them.",
  },
  {
    src: `${R2}/fifth-ave-duo-2.jpg`,
    alt: "Two women posing at night on Fifth Avenue with a yellow taxi passing behind",
    title: "Fifth Avenue, taxi light",
    caption: "A yellow taxi rolling past behind them.",
  },
];

const nightSkyPhotos: Photo[] = [
  {
    src: `${R2}/milky-way.jpg`,
    alt: "The Milky Way over a dark treeline at night",
    title: "The Milky Way",
    caption: "Stars over the treeline — the sky doing all the work.",
  },
  {
    src: `${R2}/staley-arch.jpg`,
    alt: "A wrought-iron arch reading STALEY silhouetted against a starry night sky",
    title: "Staley, under stars",
    caption: "An iron arch spelling STALEY, stars above it.",
  },
  {
    src: `${R2}/bokeh-night.jpg`,
    alt: "Out-of-focus city lights as soft coloured circles on a dark background",
    title: "Bokeh — night",
    caption: "City lights, out of focus — colour with no edges.",
  },
  {
    src: `${R2}/bokeh-teal.jpg`,
    alt: "Out-of-focus lights as soft circles on a teal-green background",
    title: "Bokeh — teal",
    caption: "The same trick, on teal — light as paint.",
  },
  {
    src: `${R2}/red-light-arcs.jpg`,
    alt: "Red light trails arcing across a dark night sky",
    title: "Red arcs",
    caption: "Red light, painted across the night in long arcs.",
  },
  {
    src: `${R2}/red-light-wave.jpg`,
    alt: "A red light trail curving like a wave across a starry night sky",
    title: "Red wave",
    caption: "One long red wave, drawn through the stars.",
  },
];

const autumnPhoto: Photo = {
  src: `${R2}/autumn-leaves.jpg`,
  alt: "Backlit red oak leaves in a forest at sunset",
  title: "Autumn, backlit",
  caption: "Red oak leaves, lit from behind by the setting sun.",
};

const allPhotos: Photo[] = [
  ...daylightPhotos,
  ...gasolinePhotos,
  ...kingPhotos,
  ...peekPhotos,
  ...drawnPhotos,
  ...muralPhotos,
  ...drinksPhotos,
  ...cityNightsPhotos,
  ...streetPhotos,
  ...nightSkyPhotos,
  autumnPhoto,
];

// Global lightbox index for a photo object — keeps every figure's index honest
// no matter how the series are laid out.
const idx = (photo: Photo) => allPhotos.indexOf(photo);

function ChapterHeading({
  id,
  chapter,
  title,
  blurb,
}: {
  id: string;
  chapter: string;
  title: React.ReactNode;
  blurb: string;
}) {
  return (
    <div className="mx-auto max-w-6xl px-4 pt-20 md:px-6 md:pt-28">
      <p className="font-serif text-lg italic text-fuchsia-400">{chapter}</p>
      <h2 id={id} className="mt-4 font-display text-4xl uppercase leading-[0.9] tracking-wide text-white md:text-6xl">
        {title}
      </h2>
      <p className="drop-cap mt-6 max-w-2xl text-lg leading-relaxed text-gray-400">{blurb}</p>
    </div>
  );
}

function PhotoFigure({
  photo,
  index,
  className,
  imgClassName,
  onOpen,
  bleed = false,
  tone = 'dark',
  eager = false,
}: {
  photo: Photo;
  index: number;
  className?: string;
  imgClassName: string;
  onOpen: (index: number, opener: HTMLElement) => void;
  bleed?: boolean;
  tone?: 'dark' | 'light';
  eager?: boolean;
}) {
  const light = tone === 'light';
  return (
    <figure className={className}>
      <Dialog.Trigger asChild>
        <button
          type="button"
          onClick={(e) => onOpen(index, e.currentTarget)}
          aria-label={`View ${photo.title} full screen`}
          className="group block w-full overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-500"
        >
          <img
            src={photo.src}
            alt={photo.alt}
            loading={eager ? 'eager' : 'lazy'}
            decoding="async"
            className={`w-full object-cover transition duration-300 group-hover:scale-[1.02] ${imgClassName}`}
          />
        </button>
      </Dialog.Trigger>
      <figcaption className={`mt-3 border-t pt-3 ${bleed ? 'mx-auto max-w-6xl px-4 md:px-6' : ''} ${light ? 'border-gray-900/15' : 'border-white/10'}`}>
        <span className={`font-serif text-lg italic leading-snug ${light ? 'text-gray-900' : 'text-white'}`}>
          {photo.title}
        </span>
        <span className={`mt-1 block text-sm leading-relaxed ${light ? 'text-gray-600' : 'text-gray-400'}`}>
          {photo.caption}
        </span>
      </figcaption>
    </figure>
  );
}

function Photography() {
  const [lightbox, setLightbox] = useState<number | null>(null);
  // Radix remembers only the last mounted Dialog.Trigger, so with 53 photo
  // buttons focus would return to the wrong one. Capture the actual opener
  // and return focus to it ourselves in onCloseAutoFocus.
  const openerRef = useRef<HTMLElement | null>(null);

  const close = useCallback(() => setLightbox(null), []);
  const openAt = useCallback((index: number, opener: HTMLElement) => {
    openerRef.current = opener;
    setLightbox(index);
  }, []);
  const step = useCallback(
    (dir: 1 | -1) =>
      setLightbox((current) =>
        current === null ? current : (current + dir + allPhotos.length) % allPhotos.length,
      ),
    [],
  );

  // Arrow keys step through photos. Escape is owned by Radix Dialog (it closes
  // the dialog and returns focus to the trigger); handling it here too raced
  // Radix's close and broke focus return.
  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') step(-1);
      if (e.key === 'ArrowRight') step(1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightbox, step]);

  const current = lightbox !== null ? allPhotos[lightbox] : null;

  // The whole page sits inside Dialog.Root so the photo buttons (Dialog.Trigger
  // in PhotoFigure) register as the dialog's trigger — Radix returns focus to
  // the photo button that opened the lightbox.
  return (
    <Dialog.Root
      open={lightbox !== null}
      onOpenChange={(open) => {
        if (!open) close();
      }}
    >
    <div>
      {/* Header */}
      <header className="mx-auto max-w-6xl px-4 pt-12 md:px-6 md:pt-16">
        <Link
          to="/"
          className="inline-flex items-center gap-2 py-1 text-sm font-semibold text-gray-400 transition-colors hover:text-fuchsia-400"
        >
          <ArrowLeft size={16} />
          Back to portfolio
        </Link>
        <div className="mt-10 min-w-0">
          <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.3em] text-fuchsia-400">
            <Camera size={16} className="shrink-0" />
            Cassie King — Photography · San Antonio, Texas
          </p>
          <h1 className="mt-6 font-display text-[clamp(2.5rem,11vw,8.5rem)] uppercase leading-[0.85] tracking-wide text-white">
            Photo<span className="text-fuchsia-500">graphy</span>
          </h1>
          <p className="mt-8 max-w-2xl text-xl leading-relaxed text-gray-400">
            Portraits, people, light. I shoot around San Antonio — Texas daylight, gold
            chandeliers, and late nights. This is the other half of what I do: finding the
            frame where someone looks most like themselves.
          </p>
          <p className="mt-4 text-sm font-medium text-gray-500">Tap any photo to view it full screen.</p>
        </div>
      </header>

      {/* Cover — the mural series opens the issue */}
      <div className="pt-12 md:pt-16">
        <PhotoFigure
          photo={muralPhotos[3]}
          index={idx(muralPhotos[3])}
          onOpen={openAt}
          bleed
          eager
          imgClassName="aspect-[4/3] object-[center_25%] md:aspect-[16/9]"
        />
      </div>

      {/* Chapter 01 — Daylight */}
      <section aria-labelledby="series-daylight">
        <ChapterHeading
          id="series-daylight"
          chapter="Chapter 01 — Daylight"
          title={
            <>
              They / Them, <span className="text-outline">outdoors</span>
            </>
          }
          blurb="An afternoon outside — a model, a black THEY/THEM top, and Texas sun through the trees. No studio, no fuss: just a person, a place, and the light that was already there."
        />
        <div className="mx-auto max-w-6xl px-4 pt-12 md:px-6">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-10">
            <PhotoFigure
              photo={daylightPhotos[0]}
              index={idx(daylightPhotos[0])}
              onOpen={openAt}
              className="md:col-span-7"
              imgClassName="aspect-[2/3]"
            />
            <PhotoFigure
              photo={daylightPhotos[1]}
              index={idx(daylightPhotos[1])}
              onOpen={openAt}
              className="md:col-span-5 md:mt-24"
              imgClassName="aspect-[2/3]"
            />
          </div>
        </div>
        <blockquote className="mx-auto max-w-6xl px-4 pt-12 md:px-6 md:pt-16">
          <p className="border-l-2 border-fuchsia-500 pl-6 font-serif text-2xl italic leading-relaxed text-gray-200 md:ml-auto md:max-w-xl md:text-3xl">
            “The best portraits aren’t posed — they’re a second of someone forgetting
            the camera is there.”
          </p>
        </blockquote>
        <div className="pt-12 md:pt-16">
          <PhotoFigure
            photo={daylightPhotos[2]}
            index={idx(daylightPhotos[2])}
            onOpen={openAt}
            bleed
            imgClassName="aspect-[16/9] md:aspect-[21/9]"
          />
        </div>
      </section>

      {/* Chapter 02 — Gasoline */}
      <section aria-labelledby="series-gasoline">
        <ChapterHeading
          id="series-gasoline"
          chapter="Chapter 02 — Night & Gold"
          title={
            <>
              Gasoline — <span className="text-outline">night &amp; gold</span>
            </>
          }
          blurb="Gold light, night streets, and hats. Portraits from the world of the “Gasoline!” music video — warm chandeliers, bright daylight, and a flash-lit night out."
        />
        <div className="pt-12 md:pt-16">
          <PhotoFigure
            photo={gasolinePhotos[0]}
            index={idx(gasolinePhotos[0])}
            onOpen={openAt}
            bleed
            imgClassName="aspect-[4/3] object-[center_30%] md:aspect-[16/9]"
          />
        </div>
        <div className="mx-auto max-w-6xl px-4 pt-12 md:px-6">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-10">
            <PhotoFigure
              photo={gasolinePhotos[1]}
              index={idx(gasolinePhotos[1])}
              onOpen={openAt}
              className="md:col-span-7"
              imgClassName="aspect-[3/2]"
            />
            <PhotoFigure
              photo={gasolinePhotos[2]}
              index={idx(gasolinePhotos[2])}
              onOpen={openAt}
              className="md:col-span-5 md:mt-20"
              imgClassName="aspect-square"
            />
          </div>
        </div>

        {/* Music video feature — a dark spread, not a colour block */}
        <div className="mt-16 border-y border-white/10 bg-white/[0.02] md:mt-24">
          <div className="mx-auto max-w-6xl px-4 py-14 md:px-6 md:py-20">
            <a
              href="https://lilgohan.com/videos/gasoline/"
              target="_blank"
              rel="noreferrer"
              className="group block rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
            >
              <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.3em] text-amber-400">
                <Clapperboard size={16} />
                Music video · I shot this
              </p>
              <div className="mt-8 flex flex-col gap-8 md:flex-row md:items-center">
                <span className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full border border-amber-400/60 text-amber-400 transition-transform duration-200 group-hover:scale-105">
                  <Play size={24} className="ml-1" fill="currentColor" />
                </span>
                <span>
                  <span className="block font-display text-5xl uppercase leading-[0.9] tracking-wide text-white md:text-7xl">
                    Gasoline!{' '}
                    <span className="block font-serif text-4xl normal-case italic tracking-normal text-amber-400 md:inline md:text-6xl">
                      — Lil Gohan
                    </span>
                  </span>
                  <span className="mt-4 block max-w-2xl text-lg leading-relaxed text-gray-400">
                    Official music video · Produced by Dozefy. The portraits above live in
                    the same world as this video — gold light, night streets, hats.
                  </span>
                </span>
              </div>
              <span className="mt-10 inline-flex items-center gap-2 rounded-lg border border-amber-400/60 px-7 py-4 font-semibold text-amber-400 transition-colors group-hover:bg-amber-400 group-hover:text-gray-950">
                Watch the video on lilgohan.com
                <ExternalLink size={16} />
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* Chapter 03 — King Photography portraits */}
      <section aria-labelledby="series-king">
        <ChapterHeading
          id="series-king"
          chapter="Chapter 03 — King Photography"
          title={
            <>
              Portraits, <span className="text-outline">in colour &amp; black &amp; white</span>
            </>
          }
          blurb="A straw hat in colour and in black-and-white — the same afternoon, two ways of seeing — plus a dandelion crown, a pink dress, and the loudest laugh of the day."
        />
        <div className="mx-auto max-w-6xl px-4 pt-12 md:px-6">
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 md:gap-12">
            <PhotoFigure
              photo={kingPhotos[0]}
              index={idx(kingPhotos[0])}
              onOpen={openAt}
              imgClassName="aspect-[2/3]"
            />
            <PhotoFigure
              photo={kingPhotos[1]}
              index={idx(kingPhotos[1])}
              onOpen={openAt}
              className="md:mt-16"
              imgClassName="aspect-[2/3]"
            />
          </div>
          <p className="mt-8 text-center font-serif text-lg italic text-gray-500">
            Same hat, same afternoon — colour / black &amp; white
          </p>
        </div>
        <div className="pt-12 md:pt-16">
          <PhotoFigure
            photo={kingPhotos[2]}
            index={idx(kingPhotos[2])}
            onOpen={openAt}
            bleed
            imgClassName="aspect-[16/9] md:aspect-[21/9]"
          />
        </div>
      </section>

      {/* Chapter 04 — Peek trio */}
      <section aria-labelledby="series-peek">
        <ChapterHeading
          id="series-peek"
          chapter="Chapter 04 — Peek"
          title={
            <>
              Peekaboo, <span className="text-outline">through the leaves</span>
            </>
          }
          blurb="Three frames, one game: a face half-hidden by ivy, ferns, and tall grass. One eye, a black mask, and the feeling of being found."
        />
        <div className="mx-auto max-w-6xl px-4 pt-12 md:px-6">
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 md:grid-cols-3 md:gap-10">
            <PhotoFigure
              photo={peekPhotos[0]}
              index={idx(peekPhotos[0])}
              onOpen={openAt}
              imgClassName="aspect-[3/2]"
            />
            <PhotoFigure
              photo={peekPhotos[1]}
              index={idx(peekPhotos[1])}
              onOpen={openAt}
              className="md:mt-10"
              imgClassName="aspect-[3/2]"
            />
            <PhotoFigure
              photo={peekPhotos[2]}
              index={idx(peekPhotos[2])}
              onOpen={openAt}
              className="sm:col-span-2 md:col-span-1 md:mt-20"
              imgClassName="aspect-[3/2]"
            />
          </div>
        </div>
      </section>

      {/* Chapter 05 — Drawn & painted: the sketchbook spread, different paper */}
      <section aria-labelledby="series-drawn" className="mt-20 bg-[#f5f1e8] py-16 text-gray-900 md:mt-28 md:py-24">
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <p className="font-serif text-lg italic text-fuchsia-700">Chapter 05 — Drawn &amp; painted</p>
          <h2 id="series-drawn" className="mt-4 font-display text-5xl uppercase leading-[0.9] tracking-wide md:text-6xl">
            Drawn, <span className="text-fuchsia-700">not shot.</span>
          </h2>
          <p className="drop-cap mt-6 max-w-2xl text-lg leading-relaxed text-gray-700">
            Two works, no shutter — a pencil sketch and a digital painting. Proof the eye
            works even without a camera: same patience, same attention to a face, just slower.
          </p>
          <div className="mt-12 grid gap-10 sm:grid-cols-2 md:gap-12">
            <PhotoFigure
              photo={drawnPhotos[0]}
              index={idx(drawnPhotos[0])}
              onOpen={openAt}
              tone="light"
              imgClassName="aspect-[9/16]"
            />
            <PhotoFigure
              photo={drawnPhotos[1]}
              index={idx(drawnPhotos[1])}
              onOpen={openAt}
              tone="light"
              className="sm:mt-16"
              imgClassName="aspect-[3/4]"
            />
          </div>
        </div>
      </section>

      {/* Chapter 06 — Mural */}
      <section aria-labelledby="series-mural">
        <ChapterHeading
          id="series-mural"
          chapter="Chapter 06 — Mural"
          title={
            <>
              Red scarf, <span className="text-outline">painted wall</span>
            </>
          }
          blurb="Eleven frames, one wall, one red scarf. A model and a painted mural, shot over and over until the wall disappeared and only she was left."
        />
        <div className="mx-auto max-w-6xl px-4 pt-12 md:px-6">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-10">
            <PhotoFigure
              photo={muralPhotos[0]}
              index={idx(muralPhotos[0])}
              onOpen={openAt}
              className="md:col-span-5"
              imgClassName="aspect-[3/4]"
            />
            <PhotoFigure
              photo={muralPhotos[1]}
              index={idx(muralPhotos[1])}
              onOpen={openAt}
              className="md:col-span-7 md:mt-16"
              imgClassName="aspect-[3/4]"
            />
          </div>
          <div className="grid grid-cols-1 gap-10 pt-10 sm:grid-cols-2 md:gap-12 md:pt-12">
            <PhotoFigure
              photo={muralPhotos[2]}
              index={idx(muralPhotos[2])}
              onOpen={openAt}
              imgClassName="aspect-[3/4]"
            />
            <PhotoFigure
              photo={muralPhotos[4]}
              index={idx(muralPhotos[4])}
              onOpen={openAt}
              className="md:mt-16"
              imgClassName="aspect-[3/4]"
            />
          </div>
          <div className="grid grid-cols-1 gap-10 pt-10 md:grid-cols-12 md:gap-10 md:pt-12">
            <PhotoFigure
              photo={muralPhotos[5]}
              index={idx(muralPhotos[5])}
              onOpen={openAt}
              className="md:col-span-7"
              imgClassName="aspect-[3/4]"
            />
            <PhotoFigure
              photo={muralPhotos[6]}
              index={idx(muralPhotos[6])}
              onOpen={openAt}
              className="md:col-span-5 md:mt-16"
              imgClassName="aspect-[3/4]"
            />
          </div>
          <div className="grid grid-cols-1 gap-10 pt-10 sm:grid-cols-2 md:gap-12 md:pt-12">
            <PhotoFigure
              photo={muralPhotos[7]}
              index={idx(muralPhotos[7])}
              onOpen={openAt}
              imgClassName="aspect-[3/4]"
            />
            <PhotoFigure
              photo={muralPhotos[8]}
              index={idx(muralPhotos[8])}
              onOpen={openAt}
              className="md:mt-16"
              imgClassName="aspect-[3/4]"
            />
          </div>
          <div className="grid grid-cols-1 gap-10 pt-10 md:grid-cols-12 md:gap-10 md:pt-12">
            <PhotoFigure
              photo={muralPhotos[9]}
              index={idx(muralPhotos[9])}
              onOpen={openAt}
              className="md:col-span-5"
              imgClassName="aspect-[3/4]"
            />
            <PhotoFigure
              photo={muralPhotos[10]}
              index={idx(muralPhotos[10])}
              onOpen={openAt}
              className="md:col-span-7 md:mt-16"
              imgClassName="aspect-[3/4]"
            />
          </div>
        </div>
      </section>

      {/* Chapter 07 — Behind the Bar */}
      <section aria-labelledby="series-bar">
        <ChapterHeading
          id="series-bar"
          chapter="Chapter 07 — Behind the Bar"
          title={
            <>
              The drinks <span className="text-outline">list</span>
            </>
          }
          blurb="Seven drinks, made on shift. The bar is the other half of the job — the part where the night is poured, garnished, and sent out over the pass."
        />
        <div className="pt-12 md:pt-16">
          <PhotoFigure
            photo={drinksPhotos[0]}
            index={idx(drinksPhotos[0])}
            onOpen={openAt}
            bleed
            imgClassName="aspect-[4/3] object-[center_30%] md:aspect-[16/9]"
          />
        </div>
        <div className="mx-auto max-w-6xl px-4 pt-12 md:px-6">
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 md:gap-12">
            <PhotoFigure
              photo={drinksPhotos[1]}
              index={idx(drinksPhotos[1])}
              onOpen={openAt}
              imgClassName="aspect-[3/4]"
            />
            <PhotoFigure
              photo={drinksPhotos[2]}
              index={idx(drinksPhotos[2])}
              onOpen={openAt}
              className="md:mt-16"
              imgClassName="aspect-[3/4]"
            />
          </div>
          <div className="grid grid-cols-1 gap-10 pt-10 sm:grid-cols-2 md:gap-12 md:pt-12">
            <PhotoFigure
              photo={drinksPhotos[3]}
              index={idx(drinksPhotos[3])}
              onOpen={openAt}
              imgClassName="aspect-[3/4]"
            />
            <PhotoFigure
              photo={drinksPhotos[4]}
              index={idx(drinksPhotos[4])}
              onOpen={openAt}
              className="md:mt-16"
              imgClassName="aspect-[1290/2796]"
            />
          </div>
        </div>
        <div className="mx-auto max-w-6xl px-4 pt-12 md:px-6">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-10">
            <PhotoFigure
              photo={drinksPhotos[5]}
              index={idx(drinksPhotos[5])}
              onOpen={openAt}
              className="md:col-span-7"
              imgClassName="aspect-[1290/2796]"
            />
            <PhotoFigure
              photo={drinksPhotos[6]}
              index={idx(drinksPhotos[6])}
              onOpen={openAt}
              className="md:col-span-5 md:mt-20"
              imgClassName="aspect-[3/4]"
            />
          </div>
        </div>
      </section>

      {/* Chapter 08 — City Nights */}
      <section aria-labelledby="series-city-nights">
        <ChapterHeading
          id="series-city-nights"
          chapter="Chapter 08 — City Nights"
          title={
            <>
              After dark, <span className="text-outline">in the city</span>
            </>
          }
          blurb="After the dinner rush — statues, smoke, pearls, and flash. The city at night, shot the way it feels: a little theatrical, a little unreal."
        />
        <div className="pt-12 md:pt-16">
          <PhotoFigure
            photo={cityNightsPhotos[0]}
            index={idx(cityNightsPhotos[0])}
            onOpen={openAt}
            bleed
            imgClassName="aspect-[4/3] object-[center_30%] md:aspect-[16/9]"
          />
        </div>
        <div className="mx-auto max-w-6xl px-4 pt-12 md:px-6">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-10">
            <PhotoFigure
              photo={cityNightsPhotos[1]}
              index={idx(cityNightsPhotos[1])}
              onOpen={openAt}
              className="md:col-span-5"
              imgClassName="aspect-[3/4]"
            />
            <PhotoFigure
              photo={cityNightsPhotos[2]}
              index={idx(cityNightsPhotos[2])}
              onOpen={openAt}
              className="md:col-span-7 md:mt-16"
              imgClassName="aspect-[3/4]"
            />
          </div>
          <div className="grid grid-cols-1 gap-10 pt-10 sm:grid-cols-2 md:gap-12 md:pt-12">
            <PhotoFigure
              photo={cityNightsPhotos[3]}
              index={idx(cityNightsPhotos[3])}
              onOpen={openAt}
              imgClassName="aspect-[3/2]"
            />
            <PhotoFigure
              photo={cityNightsPhotos[4]}
              index={idx(cityNightsPhotos[4])}
              onOpen={openAt}
              className="md:mt-16"
              imgClassName="aspect-[3/4]"
            />
          </div>
          <div className="grid grid-cols-1 gap-10 pt-10 sm:grid-cols-2 md:gap-12 md:pt-12">
            <PhotoFigure
              photo={cityNightsPhotos[5]}
              index={idx(cityNightsPhotos[5])}
              onOpen={openAt}
              imgClassName="aspect-[3/4]"
            />
            <PhotoFigure
              photo={cityNightsPhotos[6]}
              index={idx(cityNightsPhotos[6])}
              onOpen={openAt}
              className="md:mt-16"
              imgClassName="aspect-[3/4]"
            />
          </div>
        </div>
      </section>

      {/* Chapter 09 — Street */}
      <section aria-labelledby="series-street">
        <ChapterHeading
          id="series-street"
          chapter="Chapter 09 — Street"
          title={
            <>
              Street, <span className="text-outline">day to night</span>
            </>
          }
          blurb="Daylight downtown, hot-dog carts, and Fifth Avenue after dark. The city, loud and warm, from San Antonio to New York."
        />
        <div className="pt-12 md:pt-16">
          <PhotoFigure
            photo={streetPhotos[0]}
            index={idx(streetPhotos[0])}
            onOpen={openAt}
            bleed
            imgClassName="aspect-[16/9] md:aspect-[21/9]"
          />
        </div>
        <div className="mx-auto max-w-6xl px-4 pt-12 md:px-6">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-10">
            <PhotoFigure
              photo={streetPhotos[1]}
              index={idx(streetPhotos[1])}
              onOpen={openAt}
              className="md:col-span-7"
              imgClassName="aspect-[3/2]"
            />
            <PhotoFigure
              photo={streetPhotos[2]}
              index={idx(streetPhotos[2])}
              onOpen={openAt}
              className="md:col-span-5 md:mt-20"
              imgClassName="aspect-[3/2]"
            />
          </div>
          <div className="grid grid-cols-1 gap-10 pt-10 md:grid-cols-12 md:gap-10 md:pt-12">
            <PhotoFigure
              photo={streetPhotos[3]}
              index={idx(streetPhotos[3])}
              onOpen={openAt}
              className="md:col-span-5"
              imgClassName="aspect-[3/2]"
            />
            <PhotoFigure
              photo={streetPhotos[4]}
              index={idx(streetPhotos[4])}
              onOpen={openAt}
              className="md:col-span-7 md:mt-16"
              imgClassName="aspect-[3/2]"
            />
          </div>
          <div className="grid grid-cols-1 gap-10 pt-10 sm:grid-cols-2 md:gap-12 md:pt-12">
            <PhotoFigure
              photo={streetPhotos[5]}
              index={idx(streetPhotos[5])}
              onOpen={openAt}
              imgClassName="aspect-[3/2]"
            />
            <PhotoFigure
              photo={streetPhotos[6]}
              index={idx(streetPhotos[6])}
              onOpen={openAt}
              className="md:mt-16"
              imgClassName="aspect-[3/2]"
            />
          </div>
        </div>
      </section>

      {/* Chapter 10 — Night Sky */}
      <section aria-labelledby="series-night-sky">
        <ChapterHeading
          id="series-night-sky"
          chapter="Chapter 10 — Night Sky"
          title={
            <>
              The sky, <span className="text-outline">after midnight</span>
            </>
          }
          blurb="Stars, bokeh, and red light drawn across the dark. The sky doing all the work — and a little light-painting after midnight."
        />
        <div className="pt-12 md:pt-16">
          <PhotoFigure
            photo={nightSkyPhotos[0]}
            index={idx(nightSkyPhotos[0])}
            onOpen={openAt}
            bleed
            imgClassName="aspect-[16/10] md:aspect-[21/9]"
          />
        </div>
        <div className="pt-12 md:pt-16">
          <PhotoFigure
            photo={nightSkyPhotos[1]}
            index={idx(nightSkyPhotos[1])}
            onOpen={openAt}
            bleed
            imgClassName="aspect-[16/10] md:aspect-[21/9]"
          />
        </div>
        <div className="mx-auto max-w-6xl px-4 pt-12 md:px-6">
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 md:gap-12">
            <PhotoFigure
              photo={nightSkyPhotos[2]}
              index={idx(nightSkyPhotos[2])}
              onOpen={openAt}
              imgClassName="aspect-[3/4]"
            />
            <PhotoFigure
              photo={nightSkyPhotos[3]}
              index={idx(nightSkyPhotos[3])}
              onOpen={openAt}
              className="md:mt-16"
              imgClassName="aspect-[3/4]"
            />
          </div>
          <div className="grid grid-cols-1 gap-10 pt-10 sm:grid-cols-2 md:gap-12 md:pt-12">
            <PhotoFigure
              photo={nightSkyPhotos[4]}
              index={idx(nightSkyPhotos[4])}
              onOpen={openAt}
              imgClassName="aspect-[4/3]"
            />
            <PhotoFigure
              photo={nightSkyPhotos[5]}
              index={idx(nightSkyPhotos[5])}
              onOpen={openAt}
              className="md:mt-16"
              imgClassName="aspect-[4/3]"
            />
          </div>
        </div>
      </section>

      {/* Chapter 11 — Autumn: the quiet close */}
      <section aria-labelledby="series-autumn">
        <ChapterHeading
          id="series-autumn"
          chapter="Chapter 11 — Autumn"
          title={
            <>
              The quiet <span className="text-outline">after the rush</span>
            </>
          }
          blurb="One quiet frame to close the issue. Red oak leaves, lit from behind by the setting sun — the pause at the end of a long day."
        />
        <div className="pt-12 md:pt-16">
          <PhotoFigure
            photo={autumnPhoto}
            index={idx(autumnPhoto)}
            onOpen={openAt}
            bleed
            imgClassName="aspect-[4/3] md:aspect-[21/9]"
          />
        </div>
      </section>

      {/* Footer CTA */}
      <section className="mx-auto max-w-6xl px-4 py-20 text-center sm:px-6 md:py-28">
        <h2 className="mx-auto font-display text-4xl uppercase leading-[0.9] tracking-wide text-white md:text-6xl">
          Want portraits <span className="text-fuchsia-500">like these?</span>
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-gray-400">
          If you’ve got a person, a place, or a story worth framing — let’s talk.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            to="/"
            className="flex items-center gap-2 rounded-lg border border-white/20 bg-white/[0.04] px-7 py-4 font-semibold text-white transition-colors hover:border-fuchsia-500 hover:text-fuchsia-400"
          >
            <ArrowLeft size={16} />
            Back to the portfolio
          </Link>
          <Link
            to="/#contact"
            className="flex items-center gap-2 rounded-lg bg-fuchsia-600 px-7 py-4 font-semibold text-white shadow-[0_0_20px_rgba(192,38,211,0.25)] transition-colors hover:bg-fuchsia-500"
          >
            <Mail size={24} />
            Get in touch
          </Link>
        </div>
      </section>

      {/* Lightbox — Radix Dialog: focus trap, Escape and focus return built in */}
      <Dialog.Portal>
          <Dialog.Overlay className="radix-overlay fixed inset-0 z-[100] bg-black/95 backdrop-blur" />
          <Dialog.Content
            className="radix-content fixed inset-0 z-[100] flex flex-col focus:outline-none"
            onClick={close}
            onCloseAutoFocus={(e) => {
              // Radix would focus the last mounted trigger; return focus to
              // the photo button that actually opened the lightbox.
              e.preventDefault();
              openerRef.current?.focus();
            }}
          >
            <Dialog.Title className="sr-only">{current?.title ?? 'Photo'}</Dialog.Title>
            <Dialog.Description className="sr-only">{current?.caption ?? ''}</Dialog.Description>
            <div className="flex items-center justify-between px-4 py-4 text-gray-300 md:px-8">
              <span className="text-sm font-medium">
                {lightbox !== null ? `${lightbox + 1} / ${allPhotos.length} — ${allPhotos[lightbox].title}` : ''}
              </span>
              <Dialog.Close asChild>
                <button
                  type="button"
                  aria-label="Close full screen photo"
                  className="rounded-full p-2 transition-colors hover:bg-gray-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-500"
                >
                  <X size={24} />
                </button>
              </Dialog.Close>
            </div>
            <div
              className="flex min-h-0 flex-1 items-center justify-center gap-2 px-2 md:gap-6 md:px-8"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="Previous photo"
                className="shrink-0 rounded-full bg-gray-900/80 p-2 text-gray-200 transition-colors hover:bg-gray-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-500 md:p-3"
              >
                <ChevronLeft size={24} />
              </button>
              {current && (
                <img
                  src={current.src}
                  alt={current.alt}
                  className="max-h-[72vh] max-w-full rounded-lg object-contain"
                />
              )}
              <button
                type="button"
                onClick={() => step(1)}
                aria-label="Next photo"
                className="shrink-0 rounded-full bg-gray-900/80 p-2 text-gray-200 transition-colors hover:bg-gray-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-500 md:p-3"
              >
                <ChevronRight size={24} />
              </button>
            </div>
            <p className="px-6 pb-6 text-center text-sm text-gray-400">{current?.caption}</p>
          </Dialog.Content>
        </Dialog.Portal>
    </div>
    </Dialog.Root>
  );
}

export default Photography;
