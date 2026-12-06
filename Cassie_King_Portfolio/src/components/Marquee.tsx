type MarqueeProps = {
  items: string[];
  className?: string;
  separator?: string;
  /** Small editorial ticker: thinner, smaller type, no rotation block. */
  small?: boolean;
};

/**
 * Full-bleed ticker strip. The item list is rendered twice so the scroll loops
 * seamlessly; the duplicate is hidden from assistive technology.
 */
export default function Marquee({ items, className = '', separator = '✦', small = false }: MarqueeProps) {
  const row = (hidden: boolean) => (
    <span aria-hidden={hidden} className="flex shrink-0 items-center">
      {items.map((item, i) => (
        <span key={i} className="flex items-center">
          <span
            className={`whitespace-nowrap px-4 font-display uppercase tracking-wide md:px-6 ${
              small ? 'text-base md:text-xl' : 'text-xl md:text-3xl'
            }`}
          >
            {item}
          </span>
          <span aria-hidden="true" className="text-base md:text-xl">
            {separator}
          </span>
        </span>
      ))}
    </span>
  );

  return (
    <div className={`overflow-hidden ${small ? 'py-2' : 'py-3 md:py-4'} ${className}`}>
      <div className="animate-marquee flex w-max">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
