import { Building2, Globe, MessageSquareText, Shield } from 'lucide-react';
import { PlatformItem, portfolioData } from '../data/portfolioData';

function MarqueePlatformIcon({ iconKey }: { iconKey: PlatformItem['iconKey'] }) {
  const props = {
    className: 'h-4 w-4 text-[#76572D] shrink-0',
    strokeWidth: 1.8,
    'aria-hidden': true as const,
  };

  switch (iconKey) {
    case 'google':
      return <Globe {...props} />;
    case 'yelp':
      return <MessageSquareText {...props} />;
    case 'trustpilot':
      return <Shield {...props} />;
    case 'gbp':
      return <Building2 {...props} />;
  }
}

export function PlatformsMarquee() {
  const { platforms } = portfolioData;
  const repeatedItems = [
    ...platforms.items,
    ...platforms.items,
    ...platforms.items,
    ...platforms.items,
  ];

  return (
    <section
      aria-label={platforms.marqueeLabel}
      className="border-b border-[#DEDAD1] bg-[#F4F3EF]/85 overflow-hidden"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 py-4 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-8">
        <span className="text-xs sm:text-sm font-bold uppercase tracking-[0.14em] text-[#444444] whitespace-nowrap shrink-0">
          {platforms.marqueeLabel}
        </span>

        <div className="marquee-container relative flex-1 overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-[#F4F3EF] to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-[#F4F3EF] to-transparent"
          />

          <div className="marquee-track items-center">
            {repeatedItems.map((platform, idx) => (
              <a
                key={`${platform.id}-${idx}`}
                href="#platforms"
                tabIndex={idx >= platforms.items.length ? -1 : 0}
                aria-hidden={idx >= platforms.items.length ? true : undefined}
                className="inline-flex items-center gap-2.5 px-5 py-1.5 text-[15px] font-heading font-bold tracking-tight text-[#171717] whitespace-nowrap shrink-0 transition-colors duration-200 hover:text-[#76572D]"
              >
                <MarqueePlatformIcon iconKey={platform.iconKey} />
                <span>{platform.name}</span>
                <span aria-hidden="true" className="ml-4 font-bold text-[#76572D]">
                  ·
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
