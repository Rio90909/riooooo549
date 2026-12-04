import { portfolioData } from '../data/portfolioData';
import { HairlineRuleReveal, Reveal } from './Reveal';

export function ExperienceSection() {
  const { experience, education, reference } = portfolioData;

  const verifiedEducation = education.items.filter((item) => item.verified);
  const showEducation = education.showSection && verifiedEducation.length > 0;
  const showReference = reference.showSection && reference.item.permissionConfirmed;

  return (
    <section id="experience" className="py-20 sm:py-24 lg:py-32 border-b border-[#DEDAD1]">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <Reveal className="lg:col-span-4 lg:sticky lg:top-28">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#76572D]">
              {experience.kicker}
            </p>
            <h2 className="mt-3 font-heading text-3xl sm:text-4xl font-extrabold tracking-[-0.025em] text-[#151515]">
              {experience.heading}
            </h2>
            <HairlineRuleReveal className="mt-5" />
          </Reveal>

          <div className="lg:col-span-8">
            <div className="border-t border-[#DEDAD1]">
              {experience.items.map((item, index) => (
                <Reveal
                  key={item.id}
                  delay={index * 0.06}
                  className="border-b border-[#DEDAD1] py-9 first:pt-8 last:pb-4"
                >
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                    <h3 className="font-heading text-xl sm:text-[22px] font-extrabold tracking-tight text-[#151515]">
                      {item.role}
                    </h3>
                    <span className="font-heading text-sm sm:text-[15px] font-bold tabular-nums tracking-[0.04em] text-[#76572D] whitespace-nowrap shrink-0">
                      {item.period}
                    </span>
                  </div>

                  <p className="mt-1.5 text-[15px] font-bold text-[#444444]">
                    {item.organization}
                  </p>

                  <p className="mt-4 text-base sm:text-[17px] font-medium leading-[1.72] text-[#171717] max-w-[60ch]">
                    {item.summary}
                  </p>

                  {item.highlights.length > 0 && (
                    <ul className="mt-5 space-y-2.5 text-[15px] sm:text-base font-medium leading-[1.7] text-[#444444]">
                      {item.highlights.map((highlight) => (
                        <li key={highlight} className="flex items-start gap-3.5">
                          <span
                            aria-hidden="true"
                            className="mt-3 h-[1.5px] w-3.5 shrink-0 bg-[#76572D]"
                          />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </Reveal>
              ))}
            </div>

            {/* Editable Education Block — remains hidden until verified in portfolioData.ts */}
            {showEducation && (
              <div className="mt-12 border-t border-[#DEDAD1] pt-8">
                <h3 className="text-sm font-bold uppercase tracking-[0.16em] text-[#444444]">
                  {education.heading}
                </h3>
                <div className="mt-4 space-y-4">
                  {verifiedEducation.map((edu) => (
                    <div
                      key={edu.id}
                      className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 border-b border-[#DEDAD1] pb-4"
                    >
                      <div>
                        <p className="font-heading text-base font-bold text-[#151515]">
                          {edu.credential}
                        </p>
                        <p className="text-sm font-medium text-[#555555]">{edu.institution}</p>
                      </div>
                      <span className="font-heading text-sm font-bold tabular-nums text-[#76572D]">
                        {edu.period}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Editable Professional Reference — remains hidden until permission is confirmed */}
            {showReference && (
              <div className="mt-10 border border-[#DEDAD1] bg-[#F4F3EF]/75 p-6">
                <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#444444]">
                  {reference.heading}
                </p>
                <p className="mt-2 font-heading text-base font-bold text-[#151515]">
                  {reference.item.name}
                </p>
                <p className="text-sm font-medium text-[#555555]">{reference.item.role}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
