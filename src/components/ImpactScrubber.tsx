import { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  EDITORIAL_PHOTOS,
  IMPACT_MILESTONES,
  LOGO_ASSETS,
} from '../data/healthverseData';
import { getNextMilestoneIndex } from '../utils/healthverseLogic';
import { ImpactDataVisual } from './EditorialVisuals';

export function ImpactScrubber() {
  const [activeIndex, setActiveIndex] = useState(0);
  const milestone = IMPACT_MILESTONES[activeIndex];
  const progressPercent = ((activeIndex + 1) / IMPACT_MILESTONES.length) * 100;

  const stepMilestone = (delta: number) => {
    setActiveIndex((prev) => getNextMilestoneIndex(prev, delta, IMPACT_MILESTONES.length));
  };

  return (
    <section
      id="impact"
      data-surface="dark"
      aria-labelledby="impact-heading"
      className="relative scroll-mt-16"
    >
      {/* Primary Royal Deep Blue Interactive Cinema Stage */}
      <div className="relative overflow-hidden bg-[#223F99] py-24 text-white lg:py-32">
        {/* Dynamic Cross-Fading Atmospheric Photography per Milestone */}
        <AnimatePresence mode="wait">
          <motion.div
            key={milestone.id}
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 0.24, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
          >
            <img
              src={milestone.backdropImage}
              alt=""
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </motion.div>
        </AnimatePresence>

        {/* Measured Royal Blue Broadcast Veil */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#162C75]/95 via-[#223F99]/88 to-[#223F99]/75"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-40 top-1/2 h-[560px] w-[560px] -translate-y-1/2 rounded-full border border-white/12"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
          {/* Top Bar: Masthead + Contextual White Logo */}
          <div className="flex flex-wrap items-center justify-between gap-6 border-b border-white/15 pb-8">
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#FF9457]">
                India’s Health Reality & National Reach
              </p>
              <h2
                id="impact-heading"
                className="mt-2 font-editorial text-3xl font-semibold tracking-tight text-white sm:text-4xl"
              >
                Why Now. Why Scale Matters.
              </h2>
            </div>

            <img
              src={LOGO_ASSETS.white}
              alt="Times Network Healthverse"
              referrerPolicy="no-referrer"
              className="h-12 w-auto object-contain opacity-95 sm:h-14"
            />
          </div>

          {/* Monumental Interactive Kinetic Stage */}
          <div className="mt-12 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            {/* Oversized Kinetic Figure + Live Morphing Data Visual */}
            <div className="lg:col-span-7" data-testid="impact-active-stage">
              <div className="flex items-center gap-3 font-mono text-xs tracking-wider text-white/80">
                <span className="tabular-nums font-semibold text-[#FF9457]">{milestone.index}</span>
                <span aria-hidden="true">/</span>
                <span className="tabular-nums">0{IMPACT_MILESTONES.length}</span>
                <span aria-hidden="true">·</span>
                <span className="font-sans font-medium text-white/90">{milestone.cluster}</span>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={milestone.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                  className="mt-6"
                >
                  <div className="flex flex-wrap items-end justify-between gap-6">
                    <div className="flex items-baseline gap-4">
                      <span className="font-editorial text-7xl font-semibold tracking-tight text-white tabular-nums sm:text-8xl lg:text-[7.5rem] lg:leading-none">
                        {milestone.figure}
                      </span>
                      <span className="font-editorial text-3xl font-medium text-[#FF9457] sm:text-4xl">
                        {milestone.unit}
                      </span>
                    </div>

                    <div className="hidden sm:block">
                      <ImpactDataVisual kind={milestone.visualKind} />
                    </div>
                  </div>

                  <h3 className="mt-5 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                    {milestone.headline}
                  </h3>
                  <p className="mt-3 max-w-xl text-base leading-relaxed text-white/85">
                    {milestone.detail}
                  </p>
                  <p className="mt-5 font-mono text-xs text-white/65">
                    Source: {milestone.source}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Scrubber Rail & Controls */}
            <div className="flex flex-col justify-between gap-8 lg:col-span-5 lg:border-l lg:border-white/15 lg:pl-10">
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-white/75">Scrub Key Figures</span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => stepMilestone(-1)}
                      aria-label="Previous milestone"
                      className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-sm border border-white/25 text-white transition-colors hover:border-[#EB661C] hover:bg-[#EB661C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EB661C]"
                    >
                      <ArrowLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => stepMilestone(1)}
                      aria-label="Next milestone"
                      className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-sm border border-white/25 text-white transition-colors hover:border-[#EB661C] hover:bg-[#EB661C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EB661C]"
                    >
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {/* Hairline Progress Track */}
                <div className="mt-5 h-[2px] w-full overflow-hidden bg-white/15">
                  <motion.div
                    className="h-full bg-[#EB661C]"
                    initial={false}
                    animate={{ width: `${progressPercent}%` }}
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  />
                </div>
              </div>

              {/* Direct Scrubber Matrix */}
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-2">
                {IMPACT_MILESTONES.map((item, idx) => {
                  const isCurrent = idx === activeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-pressed={isCurrent}
                      className={`group flex cursor-pointer flex-col justify-between rounded-sm border p-4 text-left backdrop-blur-sm transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EB661C] ${
                        isCurrent
                          ? 'border-[#EB661C] bg-white/15 text-white'
                          : 'border-white/15 bg-[#0D1326]/25 text-white/80 hover:border-white/35 hover:bg-white/10'
                      }`}
                    >
                      <div className="flex items-center justify-between font-mono text-[11px] tabular-nums">
                        <span className={isCurrent ? 'font-semibold text-[#FF9457]' : 'text-white/60'}>
                          {item.index}
                        </span>
                        <span className="font-sans text-[11px] text-white/70">
                          {item.cluster === 'Health Imperative' ? 'India' : 'Reach'}
                        </span>
                      </div>
                      <p className="mt-3 font-editorial text-xl font-semibold tabular-nums text-white">
                        {item.figure}
                        <span className="ml-1 text-sm text-[#FF9457]">{item.unit}</span>
                      </p>
                      <p className="mt-1 truncate text-xs text-white/75">{item.headline}</p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Obsidian Prime Minister National Address Showcase + 4-Plate Exhibition Filmstrip */}
      <div
        data-testid="pm-modi-showcase"
        className="relative overflow-hidden border-t border-white/10 bg-[#0D1326] text-white"
      >
        {/* Subtle Editorial Studio Lighting & Architectural Arcs */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[8%] top-1/2 h-[480px] w-[480px] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(34,63,153,0.42)_0%,rgba(235,102,28,0.12)_48%,transparent_72%)] blur-2xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 top-10 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(235,102,28,0.12)_0%,transparent_70%)] blur-2xl"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-6 pt-16 lg:px-10 lg:pt-20">
          <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12 lg:gap-8">
            {/* Left Column: Monumental Two-Tone Editorial Headline + Healthcare Hex Emblem */}
            <div className="flex flex-col justify-between pb-4 lg:col-span-7 lg:pb-16">
              <div>
                <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-white/75">
                  <span className="font-semibold text-[#FF9457]">National Healthcare Mandate</span>
                  <span aria-hidden="true" className="text-white/30">
                    ·
                  </span>
                  <span>Times Network Healthverse</span>
                </div>

                <h3 className="mt-5 max-w-2xl font-editorial text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.35rem]">
                  India Recognized Globally for Running{' '}
                  <span className="text-[#EB661C]">
                    the World’s Largest Healthcare Programme:
                  </span>{' '}
                  PM Modi
                </h3>
              </div>

              {/* Attribution & Architectural 3-Hexagon Healthcare Emblem */}
              <div className="mt-10 flex flex-wrap items-center justify-between gap-6 border-t border-white/12 pt-7">
                <div>
                  <p className="text-base font-semibold tracking-tight text-white">
                    Shri Narendra Modi
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-white/70">
                    Hon’ble Prime Minister of India · Ayushman Bharat &amp; Health First Vision
                  </p>
                </div>

                {/* Refined Architectural 3-Hexagon Healthcare Motif (Echoing the Summit Slide) */}
                <svg
                  viewBox="0 0 190 68"
                  className="h-14 w-auto shrink-0"
                  role="img"
                  aria-label="Preventive Care, Clinical Access, and Family Wellness Pillars"
                >
                  {/* Connecting hairline lattice */}
                  <line x1="60" y1="34" x2="72" y2="34" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
                  <line x1="118" y1="34" x2="130" y2="34" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />

                  {/* Hex 1: Cardiac Pulse Heart */}
                  <g transform="translate(34,34)">
                    <polygon
                      points="0,-26 22.5,-13 22.5,13 0,26 -22.5,13 -22.5,-13"
                      fill="rgba(34,63,153,0.28)"
                      stroke="rgba(255,148,87,0.55)"
                      strokeWidth="1.2"
                    />
                    <path
                      d="M -11 -2 C -11 -8 -4 -10 0 -5 C 4 -10 11 -8 11 -2 C 11 5 0 11 0 11 C 0 11 -11 5 -11 -2 Z"
                      fill="none"
                      stroke="#FF9457"
                      strokeWidth="1.4"
                    />
                    <polyline
                      points="-8,0 -3,0 -1,-4 2,4 4,0 8,0"
                      fill="none"
                      stroke="#FFFFFF"
                      strokeWidth="1.3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </g>

                  {/* Hex 2: Medical Cross */}
                  <g transform="translate(95,34)">
                    <polygon
                      points="0,-26 22.5,-13 22.5,13 0,26 -22.5,13 -22.5,-13"
                      fill="rgba(235,102,28,0.16)"
                      stroke="rgba(255,255,255,0.38)"
                      strokeWidth="1.2"
                    />
                    <path
                      d="M -3.2 -10 H 3.2 V -3.2 H 10 V 3.2 H 3.2 V 10 H -3.2 V 3.2 H -10 V -3.2 H -3.2 Z"
                      fill="#FFFFFF"
                    />
                  </g>

                  {/* Hex 3: Family Care */}
                  <g transform="translate(156,34)">
                    <polygon
                      points="0,-26 22.5,-13 22.5,13 0,26 -22.5,13 -22.5,-13"
                      fill="rgba(34,63,153,0.28)"
                      stroke="rgba(255,148,87,0.55)"
                      strokeWidth="1.2"
                    />
                    <circle cx="-6" cy="-7" r="2.6" fill="#FFFFFF" />
                    <path d="M -10 8 V 0 C -10 -2.5 -8.5 -3.5 -6 -3.5 C -3.5 -3.5 -2 -2.5 -2 0 V 8" fill="none" stroke="#FFFFFF" strokeWidth="1.4" strokeLinecap="round" />
                    <circle cx="6" cy="-7" r="2.6" fill="#FFFFFF" />
                    <path d="M 2 8 V 0 C 2 -2.5 3.5 -3.5 6 -3.5 C 8.5 -3.5 10 -2.5 10 0 V 8" fill="none" stroke="#FFFFFF" strokeWidth="1.4" strokeLinecap="round" />
                    <circle cx="0" cy="-1.5" r="2" fill="#FF9457" />
                    <path d="M -2.5 8 V 3.5 C -2.5 2 -1.4 1.5 0 1.5 C 1.4 1.5 2.5 2 2.5 3.5 V 8" fill="none" stroke="#FF9457" strokeWidth="1.4" strokeLinecap="round" />
                  </g>
                </svg>
              </div>
            </div>

            {/* Right Column: Full Transparent PNG Portrait of PM Narendra Modi */}
            <div className="relative flex items-end justify-center lg:col-span-5 lg:justify-end">
              {/* Concentric Broadcast Halo behind Portrait */}
              <svg
                aria-hidden="true"
                viewBox="0 0 420 420"
                className="pointer-events-none absolute bottom-4 left-1/2 h-[340px] w-[340px] -translate-x-1/2 sm:h-[400px] sm:w-[400px]"
              >
                <circle cx="210" cy="210" r="196" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
                <circle
                  cx="210"
                  cy="210"
                  r="156"
                  fill="none"
                  stroke="rgba(235,102,28,0.22)"
                  strokeWidth="1"
                  strokeDasharray="4 8"
                />
              </svg>

              <img
                src={EDITORIAL_PHOTOS.pmModiCutout}
                alt="Prime Minister Shri Narendra Modi addressing India's global healthcare leadership"
                referrerPolicy="no-referrer"
                className="relative z-10 max-h-[420px] w-auto max-w-full object-contain object-bottom drop-shadow-[0_18px_36px_rgba(0,0,0,0.45)] sm:max-h-[460px] lg:max-h-[490px]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
