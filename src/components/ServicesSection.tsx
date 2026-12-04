import {
  Activity,
  Award,
  Flag,
  MapPin,
  MessageSquare,
  ShieldCheck,
  Star,
  ThumbsUp,
} from 'lucide-react';
import { portfolioData, ServiceItem } from '../data/portfolioData';
import { Reveal, StaggerContainer, StaggerItem } from './Reveal';

function ServiceIcon({ iconKey }: { iconKey: ServiceItem['iconKey'] }) {
  const props = {
    className:
      'h-[19px] w-[19px] text-[#171717] transition-colors duration-200 group-hover:text-[#76572D]',
    strokeWidth: 1.75,
    'aria-hidden': true as const,
  };

  switch (iconKey) {
    case 'google-reviews':
      return <Star {...props} />;
    case 'yelp':
      return <MessageSquare {...props} />;
    case 'trustpilot':
      return <ShieldCheck {...props} />;
    case 'gbp':
      return <MapPin {...props} />;
    case 'fake-reporting':
      return <Flag {...props} />;
    case 'monitoring':
      return <Activity {...props} />;
    case 'brand':
      return <Award {...props} />;
    case 'negative-support':
      return <ThumbsUp {...props} />;
  }
}

export function ServicesSection() {
  const { services } = portfolioData;

  return (
    <section id="services" className="py-20 sm:py-24 lg:py-32 border-b border-[#DEDAD1]">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 sm:pb-14">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#76572D]">
              {services.kicker}
            </p>
            <h2 className="mt-3 font-heading text-3xl sm:text-4xl font-extrabold tracking-[-0.025em] text-[#151515]">
              {services.heading}
            </h2>
          </div>
          <p className="max-w-[46ch] text-base font-medium leading-[1.7] text-[#444444]">
            {services.intro}
          </p>
        </Reveal>

        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-[#DEDAD1]">
          {services.items.map((service, index) => (
            <StaggerItem
              key={service.id}
              className="group relative border-r border-b border-[#DEDAD1] bg-[#FAFAF8] p-6 sm:p-7 flex flex-col justify-between transition-colors duration-200 hover:bg-[#F4F3EF]"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center border border-[#DEDAD1] bg-[#FAFAF8] transition-colors duration-200 group-hover:border-[#76572D]">
                    <ServiceIcon iconKey={service.iconKey} />
                  </span>
                  <span className="font-heading text-sm font-bold tabular-nums tracking-[0.06em] text-[#555555] transition-colors duration-200 group-hover:text-[#76572D]">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>

                <h3 className="mt-6 font-heading text-[17px] sm:text-lg font-bold leading-snug text-[#151515]">
                  {service.title}
                </h3>

                <p className="mt-3 text-[15px] font-medium leading-[1.68] text-[#444444]">
                  {service.description}
                </p>
              </div>

              {service.note && (
                <p className="mt-5 pt-3.5 border-t border-[#DEDAD1] text-sm font-medium leading-[1.6] text-[#555555]">
                  {service.note}
                </p>
              )}
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
