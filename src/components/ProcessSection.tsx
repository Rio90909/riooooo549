import { portfolioData } from '../data/portfolioData';
import { Reveal, StaggerContainer, StaggerItem } from './Reveal';

export function ProcessSection() {
  const { process } = portfolioData;

  return (
    <section
      id="process"
      className="py-20 sm:py-24 lg:py-32 border-b border-[#DEDAD1] bg-[#F4F3EF]/75"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 sm:pb-14">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#76572D]">
              {process.kicker}
            </p>
            <h2 className="mt-3 font-heading text-3xl sm:text-4xl font-extrabold tracking-[-0.025em] text-[#151515]">
              {process.heading}
            </h2>
          </div>
          <p className="max-w-[46ch] text-base font-medium leading-[1.7] text-[#444444]">
            {process.intro}
          </p>
        </Reveal>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {process.steps.map((step, index) => (
            <StaggerItem
              key={step.number}
              className="group border border-[#DEDAD1] bg-[#FAFAF8] p-7 sm:p-8 flex flex-col justify-between transition-colors duration-200 hover:border-[#76572D]"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[#DEDAD1] pb-4">
                  <span className="font-heading text-2xl sm:text-3xl font-extrabold tabular-nums text-[#76572D]">
                    {step.number}
                  </span>
                  <span className="text-xs sm:text-sm font-bold uppercase tracking-[0.14em] text-[#555555]">
                    Stage {index + 1}
                  </span>
                </div>

                <h3 className="mt-7 font-heading text-xl font-extrabold tracking-tight text-[#151515]">
                  {step.title}
                </h3>

                <p className="mt-3 text-[15px] sm:text-base font-medium leading-[1.72] text-[#444444]">
                  {step.description}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
