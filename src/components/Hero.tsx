import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';

export function Hero() {
  const { profile, hero } = portfolioData;

  return (
    <section
      id="home"
      className="pt-28 pb-20 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-32 border-b border-[#DEDAD1]"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-stretch">
          {/* Left Column: Editorial Typographic Hierarchy */}
          <motion.div
            initial={{ opacity: 0.96, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-between py-1"
          >
            <div>
              <div className="pb-7 border-b border-[#DEDAD1]">
                <p className="font-heading text-sm sm:text-[15px] font-extrabold uppercase tracking-[0.16em] text-[#151515]">
                  {profile.fullName}
                </p>
                <div className="mt-2.5 flex items-center gap-3">
                  <span className="h-[1.5px] w-8 bg-[#76572D]" aria-hidden="true" />
                  <p className="text-sm sm:text-[15px] font-bold uppercase tracking-[0.12em] text-[#444444]">
                    {profile.title}
                  </p>
                </div>
              </div>

              <h1
                className="mt-8 sm:mt-10 font-heading font-extrabold text-[#151515] tracking-[-0.035em] leading-[1.04] text-[clamp(2.45rem,4.9vw,4.1rem)] max-w-[15ch]"
                style={{ textWrap: 'balance' }}
              >
                {hero.headline}
              </h1>

              <p className="mt-6 sm:mt-7 max-w-[52ch] text-[17px] sm:text-[18px] font-medium leading-[1.7] text-[#333333]">
                {hero.supportingText}
              </p>
            </div>

            <div className="mt-10 sm:mt-12 flex flex-col sm:flex-row sm:items-center gap-3.5 sm:gap-4">
              <a
                href={hero.primaryCtaHref}
                className="group inline-flex min-h-[48px] items-center justify-center gap-2.5 bg-[#171717] px-7 py-3.5 text-[15px] font-bold text-[#FAFAF8] transition-colors duration-200 hover:bg-[#2C2C2C] whitespace-nowrap shrink-0"
              >
                <span>{hero.primaryCtaLabel}</span>
                <ArrowDownRight
                  className="h-4 w-4 text-[#D6B882] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                  strokeWidth={2}
                  aria-hidden="true"
                />
              </a>

              <a
                href={hero.secondaryCtaHref}
                className="group inline-flex min-h-[48px] items-center justify-center gap-2.5 border border-[#171717]/30 bg-transparent px-7 py-3.5 text-[15px] font-bold text-[#171717] transition-colors duration-200 hover:border-[#76572D] hover:text-[#76572D] whitespace-nowrap shrink-0"
              >
                <span>{hero.secondaryCtaLabel}</span>
                <ArrowUpRight
                  className="h-4 w-4 text-[#444444] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#76572D]"
                  strokeWidth={2}
                  aria-hidden="true"
                />
              </a>
            </div>
          </motion.div>

          {/* Right Column: MHN Monogram Portrait Composition (or Real Photo when added) */}
          <motion.div
            initial={{ opacity: 0.96, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex"
          >
            <figure
              aria-label="Muhammad Huzaifa Nawaz, Online Reputation Management Expert"
              className="relative flex aspect-[4/5] w-full flex-col items-center justify-center overflow-hidden border border-[#DEDAD1] bg-[#FAFAF8] p-8 text-center lg:aspect-auto lg:min-h-[540px]"
            >
              <div aria-hidden="true" className="pointer-events-none absolute inset-3.5 border border-[#E8E2D4]" />
              <div className="relative h-40 w-40 overflow-hidden rounded-full border border-[#76572D] bg-[#FAFAF8] shadow-[0_0_0_12px_#F4F3EF] sm:h-44 sm:w-44">
                {profile.portraitImageUrl ? (
                  <img
                    src={profile.portraitImageUrl}
                    alt={profile.portraitAlt}
                    className="h-full w-full scale-[1.16] object-cover object-[50%_14%]"
                  />
                ) : (
                  <span className="flex h-full w-full items-center justify-center font-serif text-[42px] tracking-[0.08em] text-[#171717]">
                    {profile.shortMonogram}
                  </span>
                )}
              </div>
              <figcaption className="relative mt-10 flex flex-col items-center">
                <span className="font-heading text-[27px] font-extrabold leading-[1.2] text-[#171717]">
                  {profile.fullName}
                </span>
                <span className="mt-4 text-xs font-extrabold uppercase leading-[1.8] tracking-[0.14em] text-[#76572D]">
                  Online Reputation
                  <br />
                  Management Expert
                </span>
                <span className="mt-3 text-[15px] font-bold text-[#555555]">
                  {profile.location}
                </span>
              </figcaption>
            </figure>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
