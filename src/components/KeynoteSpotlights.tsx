import { KEYNOTE_SESSIONS, type KeynoteSession } from '../data/healthverseData';

function SweepingWaveBackdrop({ variant }: { variant: 'ascending' | 'arching' }) {
  const paths =
    variant === 'ascending'
      ? [0, 1, 2, 3, 4, 5, 6].map((i) => {
          const offset = i * 16;
          return `M ${420 + offset * 0.6} 620 C ${540 + offset * 1.1} 360, ${700 - offset * 0.5} 180, 1240 ${20 + offset * 1.8}`;
        })
      : [0, 1, 2, 3, 4, 5, 6].map((i) => {
          const offset = i * 16;
          return `M ${460 + offset * 0.7} 620 C ${590 + offset * 0.8} 310, ${780 + offset * 0.4} 150, 1240 ${60 + offset * 1.5}`;
        });

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1200 620"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-0 h-full w-full"
    >
      <defs>
        <linearGradient id={`wave-grad-${variant}`} x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#EB661C" stopOpacity="0.16" />
          <stop offset="50%" stopColor="#D69E36" stopOpacity="0.48" />
          <stop offset="100%" stopColor="#EB661C" stopOpacity="0.32" />
        </linearGradient>
      </defs>

      {paths.map((d, idx) => (
        <path
          key={idx}
          d={d}
          fill="none"
          stroke={`url(#wave-grad-${variant})`}
          strokeWidth="1.25"
        />
      ))}

      {/* Lower-left echoing subtle gold arc */}
      {[0, 1, 2, 3].map((i) => (
        <path
          key={`low-${i}`}
          d={`M ${60 + i * 18} 620 Q ${230 + i * 10} ${545 + i * 11} ${410 - i * 12} 620`}
          fill="none"
          stroke="rgba(214, 158, 54, 0.34)"
          strokeWidth="1.15"
        />
      ))}
    </svg>
  );
}

function KeynoteSectionBlock({
  session,
  index,
}: {
  session: KeynoteSession;
  index: number;
}) {
  const isAlternateSurface = index % 2 === 1;

  return (
    <section
      id={session.id}
      data-testid={session.id}
      aria-labelledby={`${session.id}-heading`}
      className={`relative overflow-hidden border-t border-[#223F99]/12 ${
        isAlternateSurface ? 'bg-white' : 'bg-[#F8F9FC]'
      }`}
    >
      <SweepingWaveBackdrop variant={index === 0 ? 'ascending' : 'arching'} />

      <div className="relative z-10 mx-auto max-w-7xl px-6 pt-16 lg:px-10 lg:pt-20">
        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Session Column */}
          <div className="self-center pb-4 lg:col-span-7 lg:py-16">
            {/* Editorial Session Eyebrow */}
            <div className="flex flex-wrap items-center gap-3 text-xs font-semibold tracking-wider">
              <span className="border-b-2 border-[#EB661C] pb-0.5 font-mono uppercase text-[#EB661C]">
                Session
              </span>
              <span aria-hidden="true" className="text-[#223F99]/30">
                ·
              </span>
              <span className="font-mono uppercase text-[#223F99]/75">
                {session.formatTag}
              </span>
            </div>

            {/* Monumental Royal Deep Blue Display Headline */}
            <h2
              id={`${session.id}-heading`}
              className="mt-5 max-w-xl font-editorial text-3xl font-semibold leading-[1.08] tracking-tight text-[#223F99] sm:text-4xl lg:text-[2.85rem]"
            >
              {session.sessionTitle}
            </h2>

            {/* Single Crisp Editorial Subline */}
            <p className="mt-4 max-w-lg text-base leading-relaxed text-[#0D1326]/80 sm:text-lg">
              {session.subtitle}
            </p>

            {/* Compact 2x2 Web-Native Focus Grid */}
            <ol className="mt-9 grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-2">
              {session.focusPillars.map((pillar, pillarIdx) => (
                <li
                  key={pillar}
                  className="border-t border-[#223F99]/16 pt-3.5"
                >
                  <span className="block font-mono text-[11px] font-semibold tracking-widest text-[#EB661C] tabular-nums">
                    0{pillarIdx + 1}
                  </span>
                  <span className="mt-1 block text-sm font-semibold leading-snug text-[#1B3178] sm:text-[15px]">
                    {pillar}
                  </span>
                </li>
              ))}
            </ol>
          </div>

          {/* Right Portrait Column with Transparent PNG Cutout & Signature Blue Plaque */}
          <div className="relative flex flex-col items-center justify-end self-end lg:col-span-5 lg:items-end">
            <div className="relative flex w-full max-w-[420px] items-end justify-center lg:max-w-none lg:justify-end">
              <img
                src={session.portraitImage}
                alt={`${session.plaqueName} — ${session.plaqueRole}`}
                referrerPolicy="no-referrer"
                className="relative z-10 max-h-[420px] w-auto max-w-full object-contain object-bottom drop-shadow-[0_14px_28px_rgba(13,19,38,0.16)] sm:max-h-[460px] lg:max-h-[490px]"
              />

              {/* Signature Royal Deep Blue Broadcast Nameplate Plaque */}
              <div className="absolute bottom-6 left-0 z-20 w-[86%] max-w-[320px] rounded-md border border-white/15 bg-[#223F99] px-6 py-4 text-center text-white shadow-[0_18px_40px_rgba(13,19,38,0.28)] sm:bottom-8 sm:-left-6">
                <div
                  aria-hidden="true"
                  className="mx-auto mb-2.5 h-[2px] w-10 bg-[#EB661C]"
                />
                <p className="font-sans text-sm font-bold tracking-wide text-white sm:text-base">
                  {session.plaqueName}
                </p>
                <p className="mt-0.5 text-xs font-medium text-white/85 sm:text-sm">
                  {session.plaqueRole}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function KeynoteSpotlights() {
  return (
    <div aria-label="Featured Summit Keynote Sessions">
      {KEYNOTE_SESSIONS.map((session, index) => (
        <KeynoteSectionBlock key={session.id} session={session} index={index} />
      ))}
    </div>
  );
}
