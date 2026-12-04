import { portfolioData } from '../data/portfolioData';
import { HairlineRuleReveal, Reveal } from './Reveal';

export function AboutSection() {
  const { about } = portfolioData;

  return (
    <section id="about" className="py-20 sm:py-24 lg:py-32 border-b border-[#DEDAD1]">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Sticky Editorial Left Column: Title & Languages */}
          <Reveal className="lg:col-span-4 lg:sticky lg:top-28 flex flex-col justify-between gap-10">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#76572D]">
                {about.kicker}
              </p>
              <h2 className="mt-3 font-heading text-3xl sm:text-4xl font-extrabold tracking-[-0.025em] text-[#151515]">
                {about.heading}
              </h2>
              <HairlineRuleReveal className="mt-5" />
            </div>

            <div className="border-t border-[#DEDAD1] pt-6">
              <h3 className="text-sm font-bold uppercase tracking-[0.14em] text-[#444444]">
                {about.languagesHeading}
              </h3>
              <ul className="mt-3.5 flex flex-wrap items-center gap-x-3.5 gap-y-2 text-base font-bold text-[#171717]">
                {about.languages.map((lang, index) => (
                  <li key={lang} className="inline-flex items-center gap-3.5">
                    <span>{lang}</span>
                    {index < about.languages.length - 1 && (
                      <span aria-hidden="true" className="text-[#76572D]">
                        ·
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* Right Column: Lead + Supporting Narrative & Focus Grid */}
          <Reveal delay={0.08} className="lg:col-span-8">
            <p className="font-heading text-lg sm:text-[21px] font-bold leading-[1.6] text-[#171717] max-w-[58ch]">
              {about.leadParagraph}
            </p>

            <p className="mt-6 text-base sm:text-[17px] font-medium leading-[1.78] text-[#444444] max-w-[62ch]">
              {about.supportingParagraph}
            </p>

            <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 border-t border-l border-[#DEDAD1]">
              {about.focusAreas.map((area, idx) => (
                <div
                  key={area}
                  className="border-r border-b border-[#DEDAD1] p-6 sm:p-7 bg-[#FAFAF8] transition-colors duration-200 hover:bg-[#F4F3EF]"
                >
                  <span className="font-heading text-sm font-extrabold tabular-nums tracking-[0.06em] text-[#76572D]">
                    0{idx + 1}
                  </span>
                  <p className="mt-2 font-heading text-base font-bold text-[#171717]">
                    {area}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
