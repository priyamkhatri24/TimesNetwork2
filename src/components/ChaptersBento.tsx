import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react';
import { motion } from 'motion/react';
import { HEALTH_CHAPTERS, type HealthChapter } from '../data/healthverseData';
import { getNextMilestoneIndex } from '../utils/healthverseLogic';
import { ChapterMotifOverlay, CitizenCodeCompass } from './EditorialVisuals';

export function ChaptersBento() {
  const [modalChapterId, setModalChapterId] = useState<string | null>(null);

  const modalIndex = modalChapterId
    ? HEALTH_CHAPTERS.findIndex((chapter) => chapter.id === modalChapterId)
    : -1;
  const activeChapter: HealthChapter | null =
    modalIndex >= 0 ? HEALTH_CHAPTERS[modalIndex] : null;

  useEffect(() => {
    if (!activeChapter) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setModalChapterId(null);
      } else if (event.key === 'ArrowRight') {
        setModalChapterId((current) => {
          const idx = HEALTH_CHAPTERS.findIndex((c) => c.id === current);
          const next = getNextMilestoneIndex(Math.max(0, idx), 1, HEALTH_CHAPTERS.length);
          return HEALTH_CHAPTERS[next].id;
        });
      } else if (event.key === 'ArrowLeft') {
        setModalChapterId((current) => {
          const idx = HEALTH_CHAPTERS.findIndex((c) => c.id === current);
          const prev = getNextMilestoneIndex(Math.max(0, idx), -1, HEALTH_CHAPTERS.length);
          return HEALTH_CHAPTERS[prev].id;
        });
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeChapter]);

  const stepChapter = (delta: number) => {
    if (modalIndex < 0) return;
    const nextIdx = getNextMilestoneIndex(modalIndex, delta, HEALTH_CHAPTERS.length);
    setModalChapterId(HEALTH_CHAPTERS[nextIdx].id);
  };

  return (
    <section
      id="chapters"
      aria-labelledby="chapters-heading"
      className="relative scroll-mt-20 bg-[#F8F9FC] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Section Editorial Masthead */}
        <div className="mb-14 grid grid-cols-1 items-end gap-6 border-b border-[#223F99]/12 pb-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-wide text-[#EB661C]">
              Building India’s Health First Code
            </p>
            <h2
              id="chapters-heading"
              className="mt-3 font-editorial text-3xl font-semibold tracking-tight text-[#0D1326] sm:text-4xl lg:text-5xl"
            >
              Five Chapters. Five Actions.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-medium text-[#223F99] lg:col-span-5 lg:justify-end">
            {HEALTH_CHAPTERS.map((chapter, index) => (
              <span key={chapter.id} className="inline-flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setModalChapterId(chapter.id)}
                  className="cursor-pointer text-[#223F99]/75 transition-colors duration-150 hover:text-[#EB661C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EB661C]"
                >
                  {chapter.verb}
                </button>
                {index < HEALTH_CHAPTERS.length - 1 && (
                  <span aria-hidden="true" className="text-[#223F99]/30">
                    ·
                  </span>
                )}
              </span>
            ))}
          </div>
        </div>

        {/* Asymmetrical 12-Column Asset-Rich Editorial Bento Grid */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {HEALTH_CHAPTERS.map((chapter, index) => (
            <motion.button
              key={chapter.id}
              type="button"
              onClick={() => setModalChapterId(chapter.id)}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.55,
                delay: index * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={`group relative flex min-h-[320px] cursor-pointer flex-col justify-between overflow-hidden rounded-sm border border-[#223F99]/15 text-left transition-all duration-300 hover:border-[#EB661C] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EB661C] lg:min-h-[360px] ${chapter.gridSpan}`}
            >
              {/* Full-Bleed Editorial Photography + Architectural Scrim + Motif Overlay */}
              <div className="absolute inset-0 overflow-hidden bg-[#0D1326]">
                <img
                  src={chapter.image}
                  alt={chapter.imageAlt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0D1326]/90 via-[#0D1326]/32 to-[#0D1326]/18 transition-opacity duration-300 group-hover:from-[#0D1326]/95"
                />
                <ChapterMotifOverlay motif={chapter.overlayMotif} />
              </div>

              {/* Top Editorial Index Row */}
              <div className="relative z-10 flex w-full items-center justify-between p-6">
                <div className="flex items-center gap-2.5 font-mono text-xs text-white/90">
                  <span className="tabular-nums font-semibold text-[#FF9457]">
                    {chapter.number}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-sans font-medium">{chapter.domain}</span>
                </div>

                <span
                  aria-hidden="true"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/35 bg-[#0D1326]/30 text-white backdrop-blur-sm transition-colors duration-200 group-hover:border-[#EB661C] group-hover:bg-[#EB661C]"
                >
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>

              {/* Bottom Punchy Editorial Title */}
              <div className="relative z-10 p-6">
                <p className="text-xs font-semibold tracking-wide text-[#FF9457]">
                  Action {chapter.number} · {chapter.verb}
                </p>
                <h3 className="mt-1.5 font-editorial text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                  {chapter.title}
                </h3>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Interactive Chapter Editorial Modal */}
      {activeChapter && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="chapter-modal-title"
          data-testid="chapter-detail-modal"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
        >
          <div
            onClick={() => setModalChapterId(null)}
            className="fixed inset-0 bg-[#0D1326]/80 backdrop-blur-sm"
          />

          <div className="animate-modal-enter relative z-10 grid w-full max-w-4xl grid-cols-1 overflow-hidden rounded-sm border border-[#223F99]/20 bg-[#F8F9FC] shadow-2xl md:grid-cols-12">
            {/* Left Full-Bleed Visual Plate */}
            <div className="relative min-h-[240px] overflow-hidden bg-[#0D1326] md:col-span-5 md:min-h-[420px]">
              <img
                key={activeChapter.image}
                src={activeChapter.image}
                alt={activeChapter.imageAlt}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover transition-opacity duration-300"
              />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0D1326]/92 via-[#0D1326]/30 to-[#0D1326]/20"
                />
                <ChapterMotifOverlay motif={activeChapter.overlayMotif} />

                <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                  <p className="font-mono text-xs font-semibold text-[#FF9457] tabular-nums">
                    Chapter {activeChapter.number} of 05 · {activeChapter.domain}
                  </p>
                  <p className="mt-1.5 font-editorial text-xl font-semibold">
                    Action {activeChapter.number}: {activeChapter.verb}
                  </p>
                </div>
              </div>

              {/* Right Editorial Detail & Interactive 5-Imperative Compass */}
              <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-7">
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-mono text-xs font-semibold text-[#EB661C]">
                        Building India’s Health First Code
                      </p>
                      <h3
                        id="chapter-modal-title"
                        className="mt-2 font-editorial text-3xl font-semibold tracking-tight text-[#223F99]"
                      >
                        {activeChapter.title}
                      </h3>
                    </div>

                    <button
                      type="button"
                      onClick={() => setModalChapterId(null)}
                      aria-label="Close chapter details"
                      className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-sm border border-[#223F99]/15 text-[#0D1326] transition-colors hover:border-[#EB661C] hover:bg-[#EB661C] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EB661C]"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  <p className="mt-5 text-lg font-semibold leading-snug text-[#0D1326]">
                    {activeChapter.principle}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#0D1326]/75">
                    {activeChapter.objective}
                  </p>

                  {/* Interactive 5-Imperative Compass inside Modal */}
                  <div className="mt-6 flex flex-col items-center rounded-sm border border-[#223F99]/12 bg-white px-4 py-4">
                    <CitizenCodeCompass
                      activeIndex={modalIndex}
                      onSelectIndex={(idx) => setModalChapterId(HEALTH_CHAPTERS[idx].id)}
                    />
                    <p className="mt-1 font-mono text-[11px] text-[#223F99]/75">
                      Finale: Act Together · The Health First Citizen Code
                    </p>
                  </div>
                </div>

                {/* Modal Chapter Stepping Controls */}
                <div className="mt-6 flex items-center justify-between border-t border-[#223F99]/12 pt-4">
                  <span className="font-mono text-xs text-[#0D1326]/60 tabular-nums">
                    {activeChapter.number} / 05
                  </span>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => stepChapter(-1)}
                      aria-label="Previous chapter"
                      className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-sm border border-[#223F99]/20 text-[#223F99] transition-colors hover:border-[#EB661C] hover:bg-[#EB661C] hover:text-white"
                    >
                      <ArrowLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => stepChapter(1)}
                      aria-label="Next chapter"
                      className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-sm border border-[#223F99]/20 text-[#223F99] transition-colors hover:border-[#EB661C] hover:bg-[#EB661C] hover:text-white"
                    >
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
      )}
    </section>
  );
}
