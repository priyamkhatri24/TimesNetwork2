import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  AWARD_CATEGORIES,
  EDITORIAL_PHOTOS,
  EY_PROCESS_STAGES,
  SPECIAL_JURY_HONORS,
} from '../data/healthverseData';
import { LotusCrestMark } from './EditorialVisuals';

interface AwardsChampionsProps {
  onNominateCategory: (categoryTitle: string) => void;
}

export function AwardsChampions({ onNominateCategory }: AwardsChampionsProps) {
  const [activeStage, setActiveStage] = useState(0);
  const [viewMode, setViewMode] = useState<'categories' | 'honors'>('categories');

  const items = viewMode === 'categories' ? AWARD_CATEGORIES : SPECIAL_JURY_HONORS;
  const currentStage = EY_PROCESS_STAGES[activeStage];

  return (
    <section
      id="awards"
      aria-labelledby="awards-heading"
      className="relative scroll-mt-16 border-t border-[#223F99]/10 bg-white py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Masthead */}
        <div className="grid grid-cols-1 items-end gap-6 border-b border-[#223F99]/12 pb-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-wide text-[#EB661C]">
              Honouring India’s Healthcare Champions
            </p>
            <h2
              id="awards-heading"
              className="mt-3 font-editorial text-3xl font-semibold tracking-tight text-[#0D1326] sm:text-4xl lg:text-5xl"
            >
              Rigorous Selection. National Honour.
            </h2>
          </div>

          <div className="flex items-center gap-4 lg:col-span-5 lg:justify-end">
            <span className="font-mono text-xs text-[#0D1326]/65">Process Partner</span>
            <span className="flex h-10 items-center justify-center rounded-sm bg-[#0D1326] px-4 font-sans text-base font-bold tracking-wider text-white">
              EY
            </span>
          </div>
        </div>

        {/* Sculptural Trophy Exhibition Split + EY 4-Stage Methodology */}
        <div className="mt-10 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          {/* Left: Museum Studio Trophy Monolith Plate */}
          <div className="relative overflow-hidden rounded-sm bg-[#0D1326] lg:col-span-4">
            <img
              src={EDITORIAL_PHOTOS.awardsTrophy}
              alt="Sculptural crystal glass and bronze lotus Healthcare Champions monolith trophy"
              referrerPolicy="no-referrer"
              className="h-full min-h-[340px] w-full object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#0D1326]/95 via-[#0D1326]/25 to-transparent"
            />
            <div className="absolute inset-x-0 bottom-0 p-6 text-white">
              <p className="font-mono text-[11px] font-semibold text-[#FF9457] tabular-nums">
                Stage {currentStage.step} · EY Audited Framework
              </p>
              <h3 className="mt-1.5 font-editorial text-2xl font-semibold">
                {currentStage.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-white/80">
                {currentStage.summary}
              </p>
            </div>
          </div>

          {/* Right: 4-Stage Interactive EY Process Grid + Honors Callout */}
          <div className="flex flex-col justify-between gap-4 lg:col-span-8">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {EY_PROCESS_STAGES.map((stage, idx) => {
                const isSelected = idx === activeStage;
                return (
                  <button
                    key={stage.step}
                    type="button"
                    onClick={() => setActiveStage(idx)}
                    aria-pressed={isSelected}
                    className={`cursor-pointer rounded-sm border p-6 text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EB661C] ${
                      isSelected
                        ? 'border-[#223F99] bg-[#223F99] text-white'
                        : 'border-[#223F99]/12 bg-[#F8F9FC] text-[#0D1326] hover:border-[#EB661C]'
                    }`}
                  >
                    <div className="flex items-center justify-between font-mono text-xs tabular-nums">
                      <span className={isSelected ? 'font-semibold text-[#FF9457]' : 'font-semibold text-[#EB661C]'}>
                        Stage {stage.step}
                      </span>
                      <span className={isSelected ? 'text-white/65' : 'text-[#0D1326]/45'}>
                        EY Process
                      </span>
                    </div>
                    <h3 className="mt-3 font-editorial text-xl font-semibold">{stage.title}</h3>
                    <p
                      className={`mt-2 text-xs leading-relaxed ${
                        isSelected ? 'text-white/85' : 'text-[#0D1326]/70'
                      }`}
                    >
                      {stage.summary}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Quiet Institutional Summary Bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-sm border border-[#223F99]/12 bg-[#F8F9FC] px-6 py-4">
              <div className="flex items-center gap-3">
                <LotusCrestMark className="h-7 w-9 text-[#223F99]" />
                <div>
                  <p className="text-sm font-semibold text-[#0D1326]">
                    Awards Presented by Chief Guest Shri J.P. Nadda
                  </p>
                  <p className="text-xs text-[#0D1326]/65">
                    10 Championship Categories · 3 Special Jury Honors · 6-Member Grand Jury
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Categories / Special Honors Segmented Bar */}
        <div className="mt-16 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <LotusCrestMark className="h-7 w-9 text-[#223F99]" />
            <h3 className="font-editorial text-2xl font-semibold text-[#0D1326]">
              {viewMode === 'categories'
                ? '10 Championship Categories'
                : '3 Special Jury Honors'}
            </h3>
          </div>

          <div
            role="tablist"
            aria-label="Award category view"
            className="inline-flex w-fit items-center gap-1 rounded-sm border border-[#223F99]/12 bg-[#F8F9FC] p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'categories'}
              onClick={() => setViewMode('categories')}
              className={`whitespace-nowrap shrink-0 cursor-pointer rounded-sm px-4 py-2 text-xs font-semibold transition-colors ${
                viewMode === 'categories'
                  ? 'bg-[#223F99] text-white'
                  : 'text-[#0D1326]/70 hover:text-[#223F99]'
              }`}
            >
              10 Categories
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'honors'}
              onClick={() => setViewMode('honors')}
              className={`whitespace-nowrap shrink-0 cursor-pointer rounded-sm px-4 py-2 text-xs font-semibold transition-colors ${
                viewMode === 'honors'
                  ? 'bg-[#EB661C] text-white'
                  : 'text-[#0D1326]/70 hover:text-[#EB661C]'
              }`}
            >
              Special Jury Honors
            </button>
          </div>
        </div>

        {/* Editorial Awards Grid */}
        <div
          data-testid="awards-grid"
          className={`mt-6 grid grid-cols-1 gap-4 ${
            viewMode === 'categories'
              ? 'sm:grid-cols-2 lg:grid-cols-5'
              : 'md:grid-cols-3'
          }`}
        >
          {items.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onNominateCategory(item.title)}
              className="group flex cursor-pointer flex-col justify-between rounded-sm border border-[#223F99]/12 bg-[#F8F9FC] p-6 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-[#EB661C] hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EB661C]"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-[#EB661C] tabular-nums">
                    {item.number}
                  </span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="h-4 w-4 text-[#223F99]/40 transition-colors group-hover:text-[#EB661C]"
                  />
                </div>
                <h4 className="mt-4 font-editorial text-lg font-semibold leading-snug text-[#0D1326] group-hover:text-[#223F99]">
                  {item.title}
                </h4>
                <p className="mt-2 text-xs leading-relaxed text-[#0D1326]/65">{item.focus}</p>
              </div>

              <span className="mt-6 inline-block text-xs font-semibold text-[#223F99] group-hover:text-[#EB661C]">
                Nominate →
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
