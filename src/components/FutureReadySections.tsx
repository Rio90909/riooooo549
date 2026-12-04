import { useState } from 'react';
import { ArrowUpRight, Pause, Play, Quote } from 'lucide-react';
import { ClientReviewItem, portfolioData } from '../data/portfolioData';
import { Reveal, StaggerContainer, StaggerItem } from './Reveal';

function ReviewCard({
  item,
  index,
  isDuplicate = false,
}: {
  item: ClientReviewItem;
  index: number;
  isDuplicate?: boolean;
}) {
  return (
    <article
      aria-hidden={isDuplicate ? true : undefined}
      className={`group relative w-[296px] sm:w-[368px] lg:w-[412px] shrink-0 mr-5 sm:mr-6 border border-[#DEDAD1] bg-[#FAFAF8] p-6 sm:p-8 flex flex-col justify-between transition-colors duration-300 hover:border-[#76572D] ${
        isDuplicate ? 'reviews-marquee-duplicate' : ''
      }`}
    >
      {/* Top Accent Line on Hover */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-0 h-[2px] origin-left scale-x-0 bg-[#76572D] transition-transform duration-300 ease-out group-hover:scale-x-100"
      />

      <div>
        <div className="flex items-center justify-between gap-3 border-b border-[#DEDAD1] pb-4">
          <div className="flex items-center gap-2.5">
            <Quote
              className="h-4 w-4 text-[#76572D] shrink-0"
              strokeWidth={1.8}
              aria-hidden="true"
            />
            <span className="font-heading text-xs sm:text-sm font-bold tabular-nums text-[#555555]">
              {String(index + 1).padStart(2, '0')}
            </span>
          </div>

          <div className="flex items-center gap-2 text-xs sm:text-[13px] font-bold uppercase tracking-[0.1em]">
            {item.isSample && (
              <span className="text-[#76572D]">Sample review</span>
            )}
            {item.isSample && item.platform && (
              <span aria-hidden="true" className="text-[#DEDAD1]">
                /
              </span>
            )}
            {item.platform && (
              <span className="text-[#444444]">{item.platform}</span>
            )}
          </div>
        </div>

        <blockquote className="mt-6 text-[15px] sm:text-base font-medium leading-[1.72] text-[#171717]">
          “{item.quote}”
        </blockquote>
      </div>

      <footer className="mt-8 border-t border-[#DEDAD1] pt-4 text-sm font-medium text-[#555555]">
        <span className="block font-heading text-[15px] font-bold text-[#171717]">
          {item.clientName}
        </span>
        {(item.roleOrBusiness || item.date) && (
          <span className="mt-1 block">
            {[item.roleOrBusiness, item.date].filter(Boolean).join(' · ')}
          </span>
        )}
      </footer>
    </article>
  );
}

export function ClientReviewsSection() {
  const { reviews } = portfolioData;
  const [isPaused, setIsPaused] = useState(false);
  const [isTouchHolding, setIsTouchHolding] = useState(false);
  const hasSamples = reviews.items.some((item) => item.isSample);

  const baseLoop =
    reviews.items.length > 0 && reviews.items.length < 4
      ? [...reviews.items, ...reviews.items]
      : reviews.items;

  return (
    <section
      id="reviews"
      className="py-20 sm:py-24 lg:py-32 border-b border-[#DEDAD1] bg-[#F4F3EF]/75 overflow-hidden"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        {/* Header Row with Platform-Aware Context & Pause Toggle */}
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 sm:pb-12">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#76572D]">
              {reviews.kicker}
            </p>
            <h2 className="mt-3 font-heading text-3xl sm:text-4xl font-extrabold tracking-[-0.025em] text-[#151515]">
              {reviews.heading}
            </h2>
          </div>

          <div className="flex flex-wrap items-center justify-between sm:justify-end gap-4 sm:gap-6">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs sm:text-sm font-bold uppercase tracking-[0.1em] text-[#555555]">
              <span>Platforms</span>
              <span aria-hidden="true" className="text-[#76572D]">
                —
              </span>
              {reviews.platformContexts.map((entry, idx) => (
                <span key={entry.platform} className="inline-flex items-center gap-3">
                  <span className="text-[#171717]">{entry.platform}</span>
                  {idx < reviews.platformContexts.length - 1 && (
                    <span aria-hidden="true" className="text-[#76572D]">
                      ·
                    </span>
                  )}
                </span>
              ))}
            </div>

          </div>
        </Reveal>

        {/* Honest Editorial Context Banner */}
        <Reveal
          delay={0.04}
          className="mb-6 border border-[#DEDAD1] bg-[#FAFAF8] px-6 py-6 sm:px-8 sm:py-7 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
        >
          <p className="font-heading text-base sm:text-lg font-bold leading-[1.55] text-[#171717] max-w-[56ch]">
            {reviews.introStatement}
          </p>
          {hasSamples && (
            <p className="text-sm font-medium leading-[1.65] text-[#444444] max-w-[46ch] lg:text-right">
              {reviews.sampleNotice}
            </p>
          )}
        </Reveal>

        {reviews.items.length > 0 && (
          <div className="mb-8 flex justify-start">
            <button
              type="button"
              onClick={() => setIsPaused((prev) => !prev)}
              aria-pressed={isPaused}
              className="inline-flex min-h-[42px] items-center gap-2 border border-[#DEDAD1] bg-[#FAFAF8] px-4 py-2 text-xs sm:text-sm font-bold text-[#171717] transition-colors duration-200 hover:border-[#76572D] hover:text-[#76572D] whitespace-nowrap shrink-0"
            >
              {isPaused ? (
                <>
                  <Play className="h-3.5 w-3.5 text-[#76572D]" aria-hidden="true" />
                  <span>Resume</span>
                </>
              ) : (
                <>
                  <Pause className="h-3.5 w-3.5 text-[#444444]" aria-hidden="true" />
                  <span>Pause</span>
                </>
              )}
            </button>
          </div>
        )}
      </div>

      {/* Full-Width Moving Review Marquee Track */}
      {reviews.items.length > 0 ? (
        <div
          className="reviews-marquee-container relative w-full overflow-hidden py-1"
          onTouchStart={() => setIsTouchHolding(true)}
          onTouchEnd={() => setIsTouchHolding(false)}
          onTouchCancel={() => setIsTouchHolding(false)}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none hidden sm:block absolute inset-y-0 left-0 z-10 w-16 lg:w-32 bg-gradient-to-r from-[#F4F3EF] to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none hidden sm:block absolute inset-y-0 right-0 z-10 w-16 lg:w-32 bg-gradient-to-l from-[#F4F3EF] to-transparent"
          />

          <div
            className="reviews-marquee-track px-5 sm:px-8"
            data-paused={isPaused || isTouchHolding ? 'true' : 'false'}
          >
            {baseLoop.map((item, idx) => (
              <ReviewCard
                key={`primary-${item.id}-${idx}`}
                item={item}
                index={idx % reviews.items.length}
                isDuplicate={idx >= reviews.items.length}
              />
            ))}
            {baseLoop.map((item, idx) => (
              <ReviewCard
                key={`clone-${item.id}-${idx}`}
                item={item}
                index={idx % reviews.items.length}
                isDuplicate={true}
              />
            ))}
          </div>
        </div>
      ) : (
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <Reveal delay={0.05} className="border border-[#DEDAD1] bg-[#FAFAF8] p-8 sm:p-10">
            <p className="text-base font-medium leading-[1.7] text-[#444444]">
              {reviews.futureReadyNote}
            </p>
          </Reveal>
        </div>
      )}
    </section>
  );
}

export function SelectedProjectsSection() {
  const { projects } = portfolioData;

  return (
    <section id="projects" className="py-20 sm:py-24 lg:py-32 border-b border-[#DEDAD1]">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-12 sm:pb-14">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#76572D]">
              {projects.kicker}
            </p>
            <h2 className="mt-3 font-heading text-3xl sm:text-4xl font-extrabold tracking-[-0.025em] text-[#151515]">
              {projects.heading}
            </h2>
          </div>
          <p className="max-w-[48ch] text-base font-medium leading-[1.7] text-[#444444]">
            {projects.futureReadyMessage}
          </p>
        </Reveal>

        {projects.items.length > 0 ? (
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {projects.items.map((project) => (
              <StaggerItem
                key={project.id}
                className="border border-[#DEDAD1] bg-[#FAFAF8] flex flex-col justify-between transition-colors duration-200 hover:border-[#76572D]"
              >
                {project.imageUrl && (
                  <div className="aspect-[16/10] w-full overflow-hidden border-b border-[#DEDAD1] bg-[#F4F3EF]">
                    <img
                      src={project.imageUrl}
                      alt={project.imageAlt ?? project.title}
                      className="h-full w-full object-cover"
                    />
                  </div>
                )}

                <div className="p-7 sm:p-8 flex-1 flex flex-col justify-between">
                  <div>
                    {project.industry && (
                      <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.14em] text-[#76572D]">
                        {project.industry}
                      </p>
                    )}
                    <h3 className="mt-2 font-heading text-xl font-extrabold text-[#151515]">
                      {project.title}
                    </h3>
                    <p className="mt-3 text-[15px] sm:text-base font-medium leading-[1.7] text-[#444444]">
                      {project.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-5 border-t border-[#DEDAD1] flex flex-wrap items-center justify-between gap-4">
                    <p className="text-sm font-medium text-[#555555]">
                      {project.services.join(' · ')}
                    </p>
                    {project.externalUrl && (
                      <a
                        href={project.externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-bold uppercase tracking-[0.1em] text-[#171717] hover:text-[#76572D] transition-colors"
                      >
                        <span>View Project</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        ) : (
          <Reveal delay={0.05} className="border border-[#DEDAD1] bg-[#FAFAF8]">
            <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#DEDAD1]">
              {projects.frameworkColumns.map((col, idx) => (
                <div key={col.label} className="p-7 sm:p-8">
                  <span className="font-heading text-sm font-extrabold tabular-nums tracking-[0.06em] text-[#76572D]">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-3 font-heading text-lg font-bold text-[#151515]">
                    {col.label}
                  </h3>
                  <p className="mt-2.5 text-[15px] font-medium leading-[1.68] text-[#444444]">
                    {col.detail}
                  </p>
                </div>
              ))}
            </div>
            <div className="border-t border-[#DEDAD1] bg-[#F4F3EF]/75 px-7 py-5 sm:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-sm sm:text-[15px] font-medium leading-relaxed text-[#444444]">
                {projects.futureReadyNote}
              </p>
              <a
                href="#contact"
                className="group inline-flex min-h-[44px] items-center gap-1.5 text-sm font-bold uppercase tracking-[0.12em] text-[#171717] hover:text-[#76572D] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Inquire About Work</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
