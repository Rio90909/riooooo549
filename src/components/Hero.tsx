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
            {profile.portraitImageUrl ? (
              <div className="relative w-full aspect-[4/5] lg:aspect-auto lg:min-h-[460px] border border-[#DEDAD1] bg-[#F4F3EF] overflow-hidden">
                <img
                  src={profile.portraitImageUrl}
                  alt={profile.portraitAlt}
                  className="h-full w-full object-cover object-center"
                />
              </div>
            ) : (
              <figure
                aria-label="Monogram portrait composition for Muhammad Huzaifa Nawaz"
                className="relative w-full aspect-[4/5] sm:aspect-[16/11] lg:aspect-auto lg:min-h-[460px] border border-[#DEDAD1] bg-[#F4F3EF] p-6 sm:p-8 flex flex-col justify-between"
              >
                {/* Architectural Hairline Inner Frame & Crisp Corner Marks */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-4 sm:inset-5 border border-[#DEDAD1]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-4 left-4 sm:top-5 sm:left-5 h-3.5 w-3.5 border-t-[1.5px] border-l-[1.5px] border-[#76572D]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-4 right-4 sm:top-5 sm:right-5 h-3.5 w-3.5 border-t-[1.5px] border-r-[1.5px] border-[#76572D]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-4 left-4 sm:bottom-5 sm:left-5 h-3.5 w-3.5 border-b-[1.5px] border-l-[1.5px] border-[#76572D]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-4 right-4 sm:bottom-5 sm:right-5 h-3.5 w-3.5 border-b-[1.5px] border-r-[1.5px] border-[#76572D]"
                />

                {/* Top Editorial Plate Caption */}
                <div className="relative z-10 flex items-center justify-between gap-2 px-2 pt-1">
                  <span className="font-heading text-sm font-extrabold uppercase tracking-[0.14em] text-[#171717]">
                    {profile.shortMonogram}
                  </span>
                  <span className="text-xs sm:text-sm font-bold uppercase tracking-[0.1em] text-[#444444]">
                    {profile.location}
                  </span>
                </div>

                {/* Central Sculptural Monogram Crest */}
                <div className="relative z-10 my-auto flex flex-col items-center justify-center py-6">
                  <svg
                    viewBox="0 0 240 240"
                    className="w-48 h-48 sm:w-56 sm:h-56 text-[#171717]"
                    role="img"
                    aria-label="MHN architectural monogram"
                  >
                    <circle
                      cx="120"
                      cy="120"
                      r="104"
                      fill="#FAFAF8"
                      stroke="#DEDAD1"
                      strokeWidth="1.25"
                    />
                    <circle
                      cx="120"
                      cy="120"
                      r="90"
                      fill="none"
                      stroke="#76572D"
                      strokeWidth="1.1"
                      strokeOpacity="0.8"
                    />
                    <circle
                      cx="120"
                      cy="120"
                      r="74"
                      fill="none"
                      stroke="#DEDAD1"
                      strokeWidth="1"
                    />
                    <line x1="28" y1="120" x2="48" y2="120" stroke="#76572D" strokeWidth="1.5" />
                    <line x1="192" y1="120" x2="212" y2="120" stroke="#76572D" strokeWidth="1.5" />
                    <line x1="120" y1="28" x2="120" y2="42" stroke="#DEDAD1" strokeWidth="1.25" />
                    <line x1="120" y1="198" x2="120" y2="212" stroke="#DEDAD1" strokeWidth="1.25" />
                    <text
                      x="120"
                      y="131"
                      textAnchor="middle"
                      fill="#171717"
                      style={{
                        fontFamily: 'Manrope, sans-serif',
                        fontWeight: 800,
                        fontSize: '40px',
                        letterSpacing: '0.14em',
                      }}
                    >
                      MHN
                    </text>
                  </svg>
                </div>

                {/* Bottom Plate Label */}
                <figcaption className="relative z-10 border-t border-[#DEDAD1] pt-3.5 mx-2 flex items-center justify-between gap-4">
                  <span className="font-heading text-sm font-bold text-[#171717] truncate">
                    {profile.fullName}
                  </span>
                  <span className="whitespace-nowrap shrink-0 text-xs sm:text-sm font-bold uppercase tracking-[0.1em] text-[#76572D]">
                    ORM Practice
                  </span>
                </figcaption>
              </figure>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
