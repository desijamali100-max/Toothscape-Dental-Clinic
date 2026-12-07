interface MarqueeStripProps {
  items: string[];
  variant: 'cyan' | 'grey';
}

export function MarqueeStrip({ items, variant }: MarqueeStripProps) {
  const bgClass =
    variant === 'cyan'
      ? 'bg-[#B5E5FA] border-y border-[#9AD8F6]'
      : 'bg-[#F3F4F6] border-y border-slate-200/80';

  const renderTrack = (copyKey: string) => (
    <div key={copyKey} className="flex items-center shrink-0">
      {items.map((item, idx) => (
        <span key={`${copyKey}-${idx}`} className="inline-flex items-center">
          <span className="text-lg sm:text-2xl lg:text-[26px] font-medium tracking-tight text-[#14181F] px-4 sm:px-6 whitespace-nowrap">
            {item}
          </span>
          <span
            aria-hidden="true"
            className="text-lg sm:text-2xl font-light text-[#14181F]/70 select-none"
          >
            +
          </span>
        </span>
      ))}
    </div>
  );

  return (
    <div className={`w-full overflow-hidden py-3.5 ${bgClass}`} aria-label="Dental services strip">
      <div className="animate-marquee-slow">
        {renderTrack('a')}
        {renderTrack('b')}
      </div>
    </div>
  );
}
