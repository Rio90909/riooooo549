import { useState } from 'react';
import { Check, Copy, Mail, MapPin, Phone } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { HairlineRuleReveal, Reveal } from './Reveal';

export function ContactFooter() {
  const { contact, profile } = portfolioData;
  const [copied, setCopied] = useState(false);
  const currentYear = new Date().getFullYear();

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable in restricted contexts; mailto link remains primary
    }
  };

  return (
    <footer id="contact" className="bg-[#FAFAF8] text-[#171717]">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 pt-20 sm:pt-24 lg:pt-32 pb-12 sm:pb-16">
        <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 pb-16 sm:pb-20 border-b border-[#DEDAD1]">
          {/* Left Column: Closing Headline & Primary Actions */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#76572D]">
                {contact.kicker}
              </p>
              <h2
                className="mt-4 font-heading text-3xl sm:text-4xl lg:text-[44px] font-extrabold tracking-[-0.03em] leading-[1.1] text-[#151515] max-w-[17ch]"
                style={{ textWrap: 'balance' }}
              >
                {contact.heading}
              </h2>
              <HairlineRuleReveal className="mt-5" />
              <p className="mt-6 max-w-[46ch] text-base sm:text-[17px] font-medium leading-[1.72] text-[#444444]">
                {contact.supportingText}
              </p>
            </div>

            <div className="mt-10 flex flex-col sm:flex-row sm:items-center gap-3.5 sm:gap-4">
              <a
                href={contact.phoneHref}
                className="inline-flex min-h-[48px] items-center justify-center gap-2.5 bg-[#171717] px-7 py-3.5 text-[15px] font-bold text-[#FAFAF8] transition-colors duration-200 hover:bg-[#2E2E2E] whitespace-nowrap shrink-0"
              >
                <Phone className="h-4 w-4 text-[#D6B882]" strokeWidth={2} aria-hidden="true" />
                <span>Call Now</span>
              </a>

              <a
                href={contact.emailHref}
                className="inline-flex min-h-[48px] items-center justify-center gap-2.5 border border-[#171717]/30 bg-transparent px-7 py-3.5 text-[15px] font-bold text-[#171717] transition-colors duration-200 hover:border-[#76572D] hover:text-[#76572D] whitespace-nowrap shrink-0"
              >
                <Mail className="h-4 w-4 text-[#76572D]" strokeWidth={2} aria-hidden="true" />
                <span>Send Email</span>
              </a>

              {contact.whatsappHref && (
                <a
                  href={contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 border border-[#DEDAD1] px-7 py-3.5 text-[15px] font-bold text-[#171717] transition-colors duration-200 hover:border-[#76572D] hover:text-[#76572D] whitespace-nowrap shrink-0"
                >
                  <span>WhatsApp</span>
                </a>
              )}
            </div>
          </div>

          {/* Right Column: Direct Contact Details Card (Warm Light Surface) */}
          <div className="lg:col-span-5 flex flex-col justify-end">
            <div className="border border-[#DEDAD1] bg-[#F4F3EF]/85 divide-y divide-[#DEDAD1]">
              <div className="p-6 flex items-start gap-4">
                <Phone className="h-4 w-4 mt-1 shrink-0 text-[#76572D]" strokeWidth={2} aria-hidden="true" />
                <div className="min-w-0">
                  <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.12em] text-[#555555]">
                    Phone
                  </p>
                  <a
                    href={contact.phoneHref}
                    className="mt-1 inline-block font-heading text-base sm:text-[17px] font-bold tabular-nums text-[#171717] hover:text-[#76572D] transition-colors"
                  >
                    {contact.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="p-6 flex items-start justify-between gap-4">
                <div className="flex items-start gap-4 min-w-0">
                  <Mail className="h-4 w-4 mt-1 shrink-0 text-[#76572D]" strokeWidth={2} aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.12em] text-[#555555]">
                      Email
                    </p>
                    <a
                      href={contact.emailHref}
                      className="mt-1 block text-[15px] sm:text-base font-bold text-[#171717] hover:text-[#76572D] transition-colors break-all"
                    >
                      {contact.email}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex h-11 min-w-[44px] items-center justify-center gap-1.5 border border-[#DEDAD1] bg-[#FAFAF8] px-3 text-xs sm:text-sm font-bold text-[#171717] transition-colors hover:border-[#76572D] hover:text-[#76572D] shrink-0"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#76572D]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span className="hidden sm:inline">Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="p-6 flex items-start gap-4">
                <MapPin className="h-4 w-4 mt-1 shrink-0 text-[#76572D]" strokeWidth={2} aria-hidden="true" />
                <div>
                  <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.12em] text-[#555555]">
                    Location
                  </p>
                  <p className="mt-1 text-[15px] sm:text-base font-bold text-[#171717]">
                    {contact.location}
                  </p>
                </div>
              </div>

              {contact.socials.length > 0 && (
                <div className="p-6 flex flex-wrap items-center gap-4">
                  {contact.socials.map((social) => (
                    <a
                      key={social.label}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-bold uppercase tracking-[0.1em] text-[#76572D] hover:text-[#171717] transition-colors"
                    >
                      {social.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>
        </Reveal>

        {/* Spacious Light Footer Bar */}
        <div className="pt-8 sm:pt-10 flex flex-col md:flex-row md:items-center justify-between gap-4 text-sm font-medium text-[#555555]">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="font-heading font-extrabold text-[#171717]">
              {profile.fullName}
            </span>
            <span aria-hidden="true" className="text-[#76572D]">
              ·
            </span>
            <span className="font-semibold text-[#444444]">{profile.title}</span>
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <a
              href={contact.phoneHref}
              className="font-semibold text-[#76572D] hover:text-[#171717] transition-colors tabular-nums"
            >
              {contact.phoneDisplay}
            </a>
            <span aria-hidden="true" className="text-[#DEDAD1]">
              /
            </span>
            <a
              href={contact.emailHref}
              className="font-semibold text-[#76572D] hover:text-[#171717] transition-colors"
            >
              {contact.email}
            </a>
            <span aria-hidden="true" className="text-[#DEDAD1] hidden sm:inline">
              /
            </span>
            <p className="tabular-nums font-semibold text-[#555555]">
              © {currentYear} {profile.fullName}. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
