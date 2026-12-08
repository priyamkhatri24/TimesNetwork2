import { ArrowUpRight } from 'lucide-react';
import { EDITORIAL_PHOTOS, LOGO_ASSETS } from '../data/healthverseData';

interface ClosingFooterProps {
  onOpenRegistration: () => void;
}

export function ClosingFooter({ onOpenRegistration }: ClosingFooterProps) {
  return (
    <footer
      data-surface="dark"
      className="relative overflow-hidden bg-[#223F99] text-white"
    >
      {/* Dramatic Twilight New Delhi Architectural Backdrop beneath Royal Blue Veil */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <img
          src={EDITORIAL_PHOTOS.delhiMonument}
          alt=""
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center opacity-28"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1A3380]/95 via-[#223F99]/88 to-[#0D1326]/85" />
      </div>

      {/* Subtle architectural meridian arc */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-56 left-1/2 h-[540px] w-[960px] -translate-x-1/2 rounded-full border border-white/12"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-28">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* White Logo Anchor */}
          <div className="lg:col-span-6">
            <img
              src={LOGO_ASSETS.white}
              alt="Herbalife Presents Times Network Healthverse Summit & Awards — Mapping India’s Wellness Journey"
              referrerPolicy="no-referrer"
              className="h-auto w-full max-w-[380px] object-contain"
            />
          </div>

          {/* Minimalist Closing Statement & Single Crisp Action Trigger */}
          <div className="lg:col-span-6 lg:border-l lg:border-white/15 lg:pl-12">
            <p className="font-mono text-xs font-semibold text-[#FF9457]">
              Health First Summit 2026 · New Delhi
            </p>
            <h2 className="mt-3 font-editorial text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Act Together for a Health-First India.
            </h2>

            <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-white/80">
              <span>Full-Day Summit & Awards</span>
              <span aria-hidden="true">·</span>
              <span>Presented by Herbalife</span>
              <span aria-hidden="true">·</span>
              <span>Process Partner EY</span>
            </div>

            <div className="mt-8">
              <button
                type="button"
                onClick={onOpenRegistration}
                className="inline-flex cursor-pointer items-center gap-3 rounded-sm bg-[#EB661C] px-7 py-3.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#d85912] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                <span>Register or Nominate</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Quiet Editorial Copyright & Anchor Bar */}
        <div className="mt-20 flex flex-col items-start justify-between gap-4 border-t border-white/15 pt-8 text-xs text-white/65 sm:flex-row sm:items-center">
          <p>Times Network · Times Influence · Healthverse Summit & Awards 2026</p>
          <div className="flex items-center gap-6">
            <a href="#chapters" className="transition-colors hover:text-white">
              Chapters
            </a>
            <a href="#impact" className="transition-colors hover:text-white">
              Impact
            </a>
            <a href="#voices" className="transition-colors hover:text-white">
              Voices
            </a>
            <a href="#awards" className="transition-colors hover:text-white">
              Awards
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
