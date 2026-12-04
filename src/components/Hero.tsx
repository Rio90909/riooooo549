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
              aria-label="Portrait of Muhammad Huzaifa Nawaz"
              className="relative w-full aspect-[4/5] lg:aspect-auto lg:min-h-[540px] overflow-hidden border border-[#D8D0BE] bg-[radial-gradient(circle_at_50%_42%,#FFFFFF_0%,#F8F4EC_52%,#EFE8D8_100%)] p-6 sm:p-8 flex flex-col justify-between shadow-[0_24px_60px_rgba(23,23,23,0.08)]"
            >
              <div aria-hidden="true" className="pointer-events-none absolute inset-4 sm:inset-5 border border-[#DCD4C2]" />
              <span aria-hidden="true" className="pointer-events-none absolute top-4 left-4 sm:top-5 sm:left-5 h-5 w-5 border-t-[1.5px] border-l-[1.5px] border-[#9A7B45]" />
              <span aria-hidden="true" className="pointer-events-none absolute top-4 right-4 sm:top-5 sm:right-5 h-5 w-5 border-t-[1.5px] border-r-[1.5px] border-[#9A7B45]" />
              <span aria-hidden="true" className="pointer-events-none absolute bottom-4 left-4 sm:bottom-5 sm:left-5 h-5 w-5 border-b-[1.5px] border-l-[1.5px] border-[#9A7B45]" />
              <span aria-hidden="true" className="pointer-events-none absolute bottom-4 right-4 sm:bottom-5 sm:right-5 h-5 w-5 border-b-[1.5px] border-r-[1.5px] border-[#9A7B45]" />

              <div className="relative z-10 flex items-start justify-between gap-4 px-2 pt-1">
                <span className="font-heading text-sm font-extrabold uppercase tracking-[0.18em] text-[#171717]">
                  {profile.shortMonogram}
                </span>
                <span className="max-w-[62%] text-right text-[11px] sm:text-xs font-bold uppercase leading-relaxed tracking-[0.14em] text-[#555555]">
                  {profile.location}
                </span>
              </div>

              <div className="relative z-10 my-auto flex items-center justify-center py-8">
                <div aria-hidden="true" className="absolute h-[min(82vw,360px)] w-[min(82vw,360px)] rounded-full border border-[#E0D6BE]" />
                <div aria-hidden="true" className="absolute h-[min(74vw,322px)] w-[min(74vw,322px)] rounded-full border border-[#CBB98F]/70" />
                <span aria-hidden="true" className="absolute left-[calc(50%-190px)] hidden h-px w-8 bg-[#9A7B45] sm:block" />
                <span aria-hidden="true" className="absolute right-[calc(50%-190px)] hidden h-px w-8 bg-[#9A7B45] sm:block" />
                <div className="relative aspect-square w-[min(66vw,284px)] overflow-hidden rounded-full bg-[#FAFAF8] shadow-[0_18px_45px_rgba(23,23,23,0.16)] ring-1 ring-[#B79A62] ring-offset-[10px] ring-offset-[#F8F4EC]">
                  {profile.portraitImageUrl ? (
                    <img
                      src={profile.portraitImageUrl}
                      alt={profile.portraitAlt}
                      className="h-full w-full scale-[1.16] object-cover object-[50%_14%]"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center font-heading text-4xl font-extrabold tracking-[0.14em] text-[#171717]">
                      {profile.shortMonogram}
                    </div>
                  )}
                </div>
              </div>

              <figcaption className="relative z-10 mx-2 flex flex-col items-center gap-2 border-t border-[#DCD4C2] px-2 pt-4 text-center">
                <span className="font-heading text-base sm:text-lg font-extrabold leading-snug text-[#171717]">
                  {profile.fullName}
                </span>
                <span className="flex items-center gap-3 text-[11px] sm:text-xs font-bold uppercase tracking-[0.22em] text-[#76572D]">
                  <span aria-hidden="true" className="h-px w-7 bg-[#B79A62]" />
                  ORM Practice
                  <span aria-hidden="true" className="h-px w-7 bg-[#B79A62]" />
                </span>
              </figcaption>
            </figure>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
