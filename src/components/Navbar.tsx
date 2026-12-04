import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';

export function Navbar() {
  const [activeHref, setActiveHref] = useState<string>('#home');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const sectionIds = portfolioData.navigation.map((item) => item.href.replace('#', ''));
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visible.length > 0) {
          setActiveHref(`#${visible[0].target.id}`);
        }
      },
      {
        rootMargin: '-22% 0px -62% 0px',
        threshold: 0.01,
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && mobileOpen) {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleLinkClick = (href: string) => {
    setActiveHref(href);
    setMobileOpen(false);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 pointer-events-none px-4 pt-3.5 sm:pt-5">
      <div className="mx-auto max-w-[1200px] flex justify-center">
        {/* Desktop Floating Pill Navigation */}
        <nav
          aria-label="Primary navigation"
          className="pointer-events-auto hidden lg:flex items-center gap-6 rounded-full border border-[#DEDAD1] bg-[#FAFAF8]/98 px-6 py-2 shadow-[0_8px_28px_rgba(23,23,23,0.06)]"
        >
          <a
            href="#home"
            onClick={() => handleLinkClick('#home')}
            className="flex items-center gap-2.5 font-heading text-sm font-extrabold tracking-[0.1em] text-[#171717] whitespace-nowrap shrink-0 pr-5 border-r border-[#DEDAD1] transition-colors duration-200 hover:text-[#76572D]"
            aria-label={`${portfolioData.profile.fullName} — Home`}
          >
            {portfolioData.profile.portraitImageUrl && (
              <span className="block h-9 w-9 shrink-0 overflow-hidden rounded-full border border-[#76572D]">
                <img
                  src={portfolioData.profile.portraitImageUrl}
                  alt=""
                  className="h-full w-full scale-[1.55] object-cover object-[50%_16%]"
                />
              </span>
            )}
            {portfolioData.profile.shortMonogram}
          </a>

          <ul className="flex items-center gap-1.5 xl:gap-2.5">
            {portfolioData.navigation.map((item) => {
              const isActive = activeHref === item.href;
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => handleLinkClick(item.href)}
                    className={`relative inline-flex items-center px-3 py-2 text-sm whitespace-nowrap shrink-0 transition-colors duration-200 ${
                      isActive
                        ? 'font-bold text-[#151515]'
                        : 'font-semibold text-[#333333] hover:text-[#151515]'
                    }`}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-underline"
                        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                        aria-hidden="true"
                        className="absolute inset-x-3 bottom-1 h-[2px] bg-[#76572D]"
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Mobile & Tablet Compact Floating Pill Bar */}
        <div className="pointer-events-auto flex lg:hidden w-full items-center justify-between rounded-full border border-[#DEDAD1] bg-[#FAFAF8]/98 px-4 py-1.5 shadow-[0_8px_24px_rgba(23,23,23,0.06)]">
          <a
            href="#home"
            onClick={() => handleLinkClick('#home')}
            className="flex items-center gap-2.5 font-heading text-sm font-extrabold tracking-[0.1em] text-[#171717] whitespace-nowrap shrink-0 py-1 px-1"
          >
            {portfolioData.profile.portraitImageUrl && (
              <span className="block h-9 w-9 shrink-0 overflow-hidden rounded-full border border-[#76572D]">
                <img
                  src={portfolioData.profile.portraitImageUrl}
                  alt=""
                  className="h-full w-full scale-[1.55] object-cover object-[50%_16%]"
                />
              </span>
            )}
            {portfolioData.profile.shortMonogram}
            <span className="ml-2.5 text-sm font-semibold tracking-normal text-[#444444] hidden sm:inline">
              {portfolioData.profile.fullName}
            </span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 min-w-[44px] items-center justify-center gap-2 rounded-full px-3.5 text-sm font-bold text-[#171717] transition-colors hover:bg-[#F3F1EC]"
          >
            <span>{mobileOpen ? 'Close' : 'Menu'}</span>
          </button>
        </div>
      </div>

      {/* Accessible Mobile Menu Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          className="pointer-events-auto lg:hidden mx-auto mt-2 max-w-[1200px] rounded-2xl border border-[#DEDAD1] bg-[#FAFAF8] p-3 shadow-[0_14px_36px_rgba(23,23,23,0.1)]"
        >
          <nav aria-label="Mobile navigation">
            <ul className="grid grid-cols-2 gap-1.5">
              {portfolioData.navigation.map((item) => {
                const isActive = activeHref === item.href;
                return (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={() => handleLinkClick(item.href)}
                      className={`flex min-h-[48px] items-center justify-between rounded-xl px-4 text-[15px] transition-colors ${
                        isActive
                          ? 'bg-[#F4F3EF] font-bold text-[#151515]'
                          : 'font-semibold text-[#222222] hover:bg-[#F4F3EF] hover:text-[#151515]'
                      }`}
                      aria-current={isActive ? 'page' : undefined}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="h-2 w-2 rounded-full bg-[#76572D]"
                        />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      )}
    </header>
  );
}
