import { useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  EDITORIAL_PHOTOS,
  VOICES_ENTRIES,
  type VoiceCategory,
  type VoiceEntry,
} from '../data/healthverseData';
import { filterVoices } from '../utils/healthverseLogic';
import { EditorialPortraitFrame } from './EditorialVisuals';

const FILTER_TABS: { id: VoiceCategory; label: string }[] = [
  { id: 'all', label: 'All Voices' },
  { id: 'policy', label: 'Keynote & Policy' },
  { id: 'clinical', label: 'Clinical & Prevention' },
  { id: 'innovation', label: 'Tech & Access' },
  { id: 'jury', label: 'Grand Jury' },
];

export function VoicesShowcase() {
  const [selectedCategory, setSelectedCategory] = useState<VoiceCategory>('all');
  const [selectedVoice, setSelectedVoice] = useState<VoiceEntry | null>(null);

  const visibleVoices = filterVoices(VOICES_ENTRIES, selectedCategory);
  const featuredVoices = visibleVoices.filter((entry) => entry.featured);
  const gridVoices = visibleVoices.filter((entry) => !entry.featured);

  return (
    <section
      id="voices"
      aria-labelledby="voices-heading"
      className="relative scroll-mt-16 bg-[#F8F9FC] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Dramatic Broadcast Stage Masthead Banner */}
        <div className="relative mb-12 overflow-hidden rounded-sm bg-[#0D1326]">
          <img
            src={EDITORIAL_PHOTOS.voicesStage}
            alt="Times Network Healthverse National Broadcast Stage in New Delhi"
            referrerPolicy="no-referrer"
            className="h-52 w-full object-cover object-center opacity-70 sm:h-64"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#0D1326]/95 via-[#223F99]/75 to-[#0D1326]/55"
          />
          <div className="absolute inset-0 flex flex-col justify-end p-6 sm:p-10 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="font-mono text-xs font-semibold tracking-wider text-[#FF9457]">
                Key Sessions · Speakers · Grand Jury
              </p>
              <h2
                id="voices-heading"
                className="mt-2 font-editorial text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl"
              >
                Voices Shaping the Code.
              </h2>
            </div>

            <div className="mt-4 flex items-center gap-4 font-mono text-xs text-white/80 lg:mt-0">
              <span>16 National Voices</span>
              <span aria-hidden="true">·</span>
              <span className="text-[#FF9457]">6 Grand Jury Leaders</span>
            </div>
          </div>
        </div>

        {/* Segmented Filter Controls */}
        <div className="flex flex-col justify-between gap-4 border-b border-[#223F99]/12 pb-6 sm:flex-row sm:items-center">
          <p className="text-xs font-medium text-[#0D1326]/65">
            Select any leader to inspect their summit session brief.
          </p>

          <div
            role="tablist"
            aria-label="Filter summit voices and jury"
            className="flex flex-wrap items-center gap-1 rounded-sm border border-[#223F99]/12 bg-white p-1"
          >
            {FILTER_TABS.map((tab) => {
              const active = selectedCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(tab.id)}
                  className={`whitespace-nowrap shrink-0 cursor-pointer rounded-sm px-3.5 py-2 text-xs font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EB661C] ${
                    active
                      ? 'bg-[#223F99] text-white'
                      : 'text-[#0D1326]/70 hover:text-[#223F99]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Featured Keynote Broadcast Plates (Chief Guest & Keynote) */}
        {featuredVoices.length > 0 && (
          <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-2">
            {featuredVoices.map((voice, index) => (
              <motion.button
                key={voice.id}
                type="button"
                onClick={() => setSelectedVoice(voice)}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className={`group relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-sm p-7 text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EB661C] ${
                  index === 0
                    ? 'bg-[#223F99] text-white hover:bg-[#1c3582]'
                    : 'border border-[#223F99]/15 bg-white text-[#0D1326] hover:border-[#EB661C]'
                }`}
              >
                <div className="flex items-start justify-between gap-5">
                  <div className="flex items-start gap-5">
                    <EditorialPortraitFrame
                      name={voice.name}
                      initials={voice.initials}
                      portraitUrl={voice.portraitUrl}
                      tone={voice.portraitTone}
                      large
                    />
                    <div>
                      <p
                        className={`text-xs font-semibold ${
                          index === 0 ? 'text-[#FF9457]' : 'text-[#EB661C]'
                        }`}
                      >
                        {voice.sessionFormat}
                      </p>
                      <h3 className="mt-1 font-editorial text-2xl font-semibold tracking-tight sm:text-3xl">
                        {voice.name}
                      </h3>
                      <p
                        className={`mt-1 text-xs font-medium ${
                          index === 0 ? 'text-white/80' : 'text-[#0D1326]/65'
                        }`}
                      >
                        {voice.role}
                      </p>
                      <p
                        className={`text-xs font-semibold ${
                          index === 0 ? 'text-white' : 'text-[#223F99]'
                        }`}
                      >
                        {voice.organization}
                      </p>
                    </div>
                  </div>

                  <span
                    aria-hidden="true"
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors ${
                      index === 0
                        ? 'border-white/25 text-white group-hover:border-[#EB661C] group-hover:bg-[#EB661C]'
                        : 'border-[#223F99]/20 text-[#223F99] group-hover:border-[#EB661C] group-hover:bg-[#EB661C] group-hover:text-white'
                    }`}
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>

                <div className="mt-7 border-t border-current/12 pt-5">
                  <p
                    className={`font-editorial text-lg ${
                      index === 0 ? 'text-white' : 'text-[#223F99]'
                    }`}
                  >
                    “{voice.sessionTheme}”
                  </p>
                </div>
              </motion.button>
            ))}
          </div>
        )}

        {/* Streamlined Portrait-Framed Speaker & Jury Strip */}
        <div
          data-testid="voices-grid"
          className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {gridVoices.map((voice) => (
            <button
              key={voice.id}
              type="button"
              onClick={() => setSelectedVoice(voice)}
              className="group relative flex cursor-pointer flex-col justify-between rounded-sm border border-[#223F99]/12 bg-white p-5 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-[#EB661C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EB661C]"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <EditorialPortraitFrame
                    name={voice.name}
                    initials={voice.initials}
                    portraitUrl={voice.portraitUrl}
                    tone={voice.portraitTone}
                  />
                  <span
                    aria-hidden="true"
                    className="font-editorial text-base font-semibold text-[#EB661C] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  >
                    ↗
                  </span>
                </div>

                <p className="mt-4 font-mono text-[11px] font-medium text-[#223F99]/75">
                  {voice.sessionFormat}
                </p>
                <h3 className="mt-1 font-editorial text-lg font-semibold leading-snug tracking-tight text-[#0D1326] group-hover:text-[#223F99]">
                  {voice.name}
                </h3>
                <p className="mt-1 text-xs font-medium text-[#0D1326]/65">{voice.role}</p>
                <p className="text-xs font-semibold text-[#223F99]">{voice.organization}</p>
              </div>

              <div className="mt-5 border-t border-[#223F99]/10 pt-3">
                <p className="line-clamp-2 text-xs text-[#0D1326]/75">{voice.sessionTheme}</p>
              </div>
            </button>
          ))}
        </div>

        {/* Inline Architectural Session Brief Drawer */}
        <AnimatePresence>
          {selectedVoice && (
            <motion.div
              key={selectedVoice.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.2 }}
              role="region"
              aria-label={`Session brief for ${selectedVoice.name}`}
              data-testid="voice-detail-panel"
              className="mt-8 rounded-sm border border-[#223F99]/20 bg-[#0D1326] p-8 text-white"
            >
              <div className="flex items-start justify-between gap-6">
                <div className="flex items-center gap-5">
                  <EditorialPortraitFrame
                    name={selectedVoice.name}
                    initials={selectedVoice.initials}
                    portraitUrl={selectedVoice.portraitUrl}
                    tone={selectedVoice.portraitTone}
                    large
                  />
                  <div>
                    <p className="font-mono text-xs text-[#FF9457]">
                      {selectedVoice.sessionFormat} · {selectedVoice.organization}
                    </p>
                    <h3 className="mt-1.5 font-editorial text-2xl font-semibold text-white sm:text-3xl">
                      {selectedVoice.name}
                    </h3>
                    <p className="mt-1 text-sm text-white/75">{selectedVoice.role}</p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedVoice(null)}
                  aria-label="Close session brief"
                  className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-sm border border-white/20 text-white transition-colors hover:border-[#EB661C] hover:bg-[#EB661C]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-6 border-t border-white/15 pt-6 lg:grid-cols-12">
                <div className="lg:col-span-5">
                  <p className="font-mono text-xs text-white/55">Session Theme</p>
                  <p className="mt-2 font-editorial text-xl text-white">
                    {selectedVoice.sessionTheme}
                  </p>
                </div>

                <div className="lg:col-span-7">
                  <p className="font-mono text-xs text-white/55">Agenda Focus</p>
                  <ul className="mt-2 space-y-2 text-sm text-white/85">
                    {selectedVoice.keyPoints.map((point) => (
                      <li key={point} className="flex items-start gap-3">
                        <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#EB661C]" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
