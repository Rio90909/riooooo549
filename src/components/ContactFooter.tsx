import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { Reveal } from './Reveal';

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
      <div className="mx-auto max-w-[560px] px-5 sm:px-8 pt-20 sm:pt-24 pb-12 sm:pb-14">
        <Reveal className="flex flex-col items-center text-center">
          {profile.portraitImageUrl && (
            <span className="block h-[88px] w-[88px] overflow-hidden rounded-full border border-[#76572D] shadow-[0_0_0_10px_#F4F3EF]">
              <img
                src={profile.portraitImageUrl}
                alt={profile.portraitAlt}
                className="h-full w-full scale-[1.35] object-cover object-[50%_16%]"
              />
            </span>
          )}

          <h2
            className="mt-8 font-heading text-[35px] sm:text-[42px] font-extrabold tracking-[-0.03em] leading-[1.12] text-[#151515]"
            style={{ textWrap: 'balance' }}
          >
            Build a stronger online reputation.
          </h2>

          <p className="mt-4 max-w-[38ch] text-[15px] sm:text-base font-semibold leading-[1.65] text-[#555555]">
            Have a question? Get in touch, I will reply.
          </p>

          {contact.whatsappHref && (
            <a
              href={contact.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-9 inline-flex min-h-[60px] w-full items-center justify-center gap-2.5 rounded-full bg-gradient-to-b from-[#262626] to-[#111111] px-7 py-4 text-[15.5px] font-extrabold text-white shadow-[0_14px_30px_rgba(23,23,23,0.16)] transition-transform duration-200 hover:-translate-y-0.5"
            >
              <span>Chat on WhatsApp</span>
              <ArrowUpRight className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
            </a>
          )}

          <a
            href={contact.phoneHref}
            className="mt-3.5 inline-flex min-h-[58px] w-full items-center justify-center rounded-full border border-[#C9C4B8] bg-white px-7 py-4 text-[15px] font-extrabold text-[#171717] transition-colors duration-200 hover:border-[#76572D] hover:text-[#76572D]"
          >
            Call {contact.phoneDisplay}
          </a>

          <div className="mt-6 flex w-full items-center gap-3 rounded-2xl border border-[#DEDAD1] bg-[#F4F3EF] p-4 text-left">
            <Mail className="h-5 w-5 shrink-0 text-[#171717]" strokeWidth={2} aria-hidden="true" />
            <a
              href={contact.emailHref}
              className="min-w-0 break-all text-[13.5px] sm:text-sm font-bold leading-[1.45] text-[#171717] hover:text-[#76572D] transition-colors"
            >
              {contact.email}
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label="Copy email address"
              className="ml-auto inline-flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-[11px] border border-[#DEDAD1] bg-white text-[#171717] transition-colors hover:border-[#76572D] hover:text-[#76572D]"
            >
              {copied ? (
                <Check className="h-4 w-4" strokeWidth={2.5} aria-hidden="true" />
              ) : (
                <Copy className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              )}
            </button>
          </div>

          <div className="mt-10 w-full text-center">
            <div aria-hidden="true" className="flex items-center gap-3">
              <span className="h-px flex-1 bg-[#DEDAD1]" />
              <span className="block h-1.5 w-1.5 rotate-45 bg-[#171717]" />
              <span className="h-px flex-1 bg-[#DEDAD1]" />
            </div>
            <p className="mt-5 text-[11px] font-extrabold uppercase leading-[2] tracking-[0.22em] text-[#171717]">
              © {currentYear} {profile.fullName}
              <br />
              All rights reserved
            </p>
          </div>
        </Reveal>
      </div>
    </footer>
  );
}
