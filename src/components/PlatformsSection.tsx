import { Building2, Globe, MessageSquareText, Shield } from 'lucide-react';
import { PlatformItem, portfolioData } from '../data/portfolioData';
import { Reveal } from './Reveal';

function PlatformIcon({ iconKey }: { iconKey: PlatformItem['iconKey'] }) {
  const props = {
    className:
      'h-[19px] w-[19px] text-[#171717] transition-colors duration-200 group-hover:text-[#76572D]',
    strokeWidth: 1.75,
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

export function PlatformsSection() {
  const { platforms } = portfolioData;

  return (
    <section id="platforms" className="py-20 sm:py-24 lg:py-32 border-b border-[#DEDAD1]">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Platforms Column */}
          <Reveal className="lg:col-span-7">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#76572D]">
              {platforms.kicker}
            </p>
            <h2 className="mt-3 font-heading text-3xl sm:text-4xl font-extrabold tracking-[-0.025em] text-[#151515]">
              {platforms.heading}
            </h2>
            <p className="mt-4 max-w-[50ch] text-base font-medium leading-[1.7] text-[#444444]">
              {platforms.intro}
            </p>

            <div className="mt-9 grid grid-cols-1 sm:grid-cols-2 border-t border-l border-[#DEDAD1]">
              {platforms.items.map((platform) => (
                <div
                  key={platform.id}
                  className="group border-r border-b border-[#DEDAD1] bg-[#FAFAF8] p-6 sm:p-7 flex items-start gap-4 transition-colors duration-200 hover:bg-[#F4F3EF]"
                >
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-[#DEDAD1] bg-[#F4F3EF] transition-colors duration-200 group-hover:border-[#76572D] group-hover:bg-[#FAFAF8]">
                    <PlatformIcon iconKey={platform.iconKey} />
                  </span>
                  <div>
                    <h3 className="font-heading text-[17px] font-bold text-[#151515]">
                      {platform.name}
                    </h3>
                    <p className="mt-1 text-sm font-medium leading-relaxed text-[#555555]">
                      {platform.scope}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Core Expertise Column */}
          <Reveal delay={0.08} className="lg:col-span-5">
            <h3 className="text-sm font-bold uppercase tracking-[0.16em] text-[#444444]">
              {platforms.expertiseHeading}
            </h3>

            <ul className="mt-6 border-t border-[#DEDAD1]">
              {platforms.expertiseAreas.map((area, index) => (
                <li
                  key={area}
                  className="group flex items-center justify-between gap-4 border-b border-[#DEDAD1] py-4 text-[15px] sm:text-base transition-colors duration-200 hover:border-b-[#76572D]"
                >
                  <span className="font-semibold text-[#171717] transition-transform duration-200 group-hover:translate-x-1">
                    {area}
                  </span>
                  <span className="font-heading text-sm font-extrabold tabular-nums text-[#76572D] shrink-0">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
