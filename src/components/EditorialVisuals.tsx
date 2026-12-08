import { motion } from 'motion/react';
import type { HealthChapter, ImpactMilestone, VoiceEntry } from '../data/healthverseData';

export function HeroKineticGeometry() {
  return (
    <svg
      viewBox="0 0 1440 860"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
      preserveAspectRatio="xMidYMid slice"
    >
      {/* Dramatic outer orbital rings */}
      <motion.circle
        cx="720"
        cy="420"
        r="315"
        stroke="#223F99"
        strokeOpacity="0.16"
        strokeWidth="1.25"
        initial={{ scale: 0.92, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
      />
      <motion.circle
        cx="720"
        cy="420"
        r="455"
        stroke="#EB661C"
        strokeOpacity="0.24"
        strokeWidth="1.25"
        strokeDasharray="6 14"
        animate={{ rotate: 360 }}
        transition={{ duration: 90, repeat: Infinity, ease: 'linear' }}
        style={{ transformOrigin: '720px 420px' }}
      />
      <circle
        cx="720"
        cy="420"
        r="610"
        stroke="#223F99"
        strokeOpacity="0.1"
        strokeWidth="1"
      />

      {/* Precision compass crosshairs */}
      <line x1="720" y1="36" x2="720" y2="124" stroke="#223F99" strokeOpacity="0.22" strokeWidth="1" />
      <line x1="720" y1="736" x2="720" y2="812" stroke="#223F99" strokeOpacity="0.22" strokeWidth="1" />
      <line x1="64" y1="420" x2="180" y2="420" stroke="#EB661C" strokeOpacity="0.32" strokeWidth="1.25" />
      <line x1="1260" y1="420" x2="1376" y2="420" stroke="#EB661C" strokeOpacity="0.32" strokeWidth="1.25" />

      {/* Dramatic Saffron Horizon ECG Trace positioned gracefully below subtitle */}
      <motion.path
        d="M 80 738 C 340 706, 520 698, 672 698 L 692 698 L 705 674 L 720 718 L 736 684 L 748 698 L 768 698 C 920 698, 1100 706, 1360 738"
        stroke="#EB661C"
        strokeOpacity="0.65"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 1.4, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
      />

      {/* Upper Royal Cobalt Meridian Crown */}
      <motion.path
        d="M 435 154 A 340 340 0 0 1 1005 154"
        stroke="#223F99"
        strokeOpacity="0.28"
        strokeWidth="1.5"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 1.2, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
      />
    </svg>
  );
}

export function ChapterMotifOverlay({ motif }: { motif: HealthChapter['overlayMotif'] }) {
  if (motif === 'pulse') {
    return (
      <svg
        viewBox="0 0 360 120"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-10 h-28 w-72 opacity-50 transition-opacity duration-300 group-hover:opacity-90"
      >
        <path
          d="M0 64H110L128 32L148 94L168 48L182 64H360"
          stroke="#FF9457"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (motif === 'network') {
    return (
      <svg
        viewBox="0 0 220 140"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute right-4 top-8 h-32 w-48 opacity-45 transition-opacity duration-300 group-hover:opacity-85"
      >
        <circle cx="156" cy="54" r="36" stroke="#FFFFFF" strokeOpacity="0.45" strokeDasharray="3 5" />
        <circle cx="156" cy="54" r="56" stroke="#FF9457" strokeOpacity="0.55" />
        <circle cx="156" cy="54" r="4" fill="#EB661C" />
        <line x1="48" y1="92" x2="156" y2="54" stroke="#FFFFFF" strokeOpacity="0.5" />
        <circle cx="48" cy="92" r="3" fill="#FFFFFF" />
      </svg>
    );
  }
  if (motif === 'halo') {
    return (
      <svg
        viewBox="0 0 200 160"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute right-2 top-6 h-36 w-44 opacity-45 transition-opacity duration-300 group-hover:opacity-85"
      >
        <circle cx="120" cy="72" r="52" stroke="#FFFFFF" strokeOpacity="0.4" />
        <circle cx="120" cy="72" r="32" stroke="#FF9457" strokeOpacity="0.8" />
        <path d="M52 126C86 98 154 98 188 126" stroke="#FFFFFF" strokeOpacity="0.5" />
      </svg>
    );
  }
  if (motif === 'reticle') {
    return (
      <svg
        viewBox="0 0 200 160"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute right-2 top-6 h-36 w-44 opacity-50 transition-opacity duration-300 group-hover:opacity-90"
      >
        <rect x="78" y="34" width="76" height="76" stroke="#FFFFFF" strokeOpacity="0.45" />
        <circle cx="116" cy="72" r="24" stroke="#FF9457" strokeWidth="1.5" />
        <line x1="116" y1="18" x2="116" y2="42" stroke="#FFFFFF" strokeOpacity="0.6" />
        <line x1="116" y1="102" x2="116" y2="126" stroke="#FFFFFF" strokeOpacity="0.6" />
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 200 160"
      fill="none"
      aria-hidden="true"
      className="pointer-events-none absolute right-2 top-6 h-36 w-44 opacity-50 transition-opacity duration-300 group-hover:opacity-90"
    >
      <path d="M118 28C130 52 130 78 118 102C106 78 106 52 118 28Z" stroke="#FFFFFF" strokeOpacity="0.65" />
      <path d="M118 102C136 84 156 72 170 58C148 64 130 78 118 102Z" stroke="#FF9457" strokeWidth="1.4" />
      <path d="M118 102C100 84 80 72 66 58C88 64 106 78 118 102Z" stroke="#FF9457" strokeWidth="1.4" />
    </svg>
  );
}

interface CitizenCodeCompassProps {
  activeIndex: number;
  onSelectIndex: (index: number) => void;
}

export function CitizenCodeCompass({ activeIndex, onSelectIndex }: CitizenCodeCompassProps) {
  const nodes = [
    { label: '01', verb: 'Prevent', x: 54, y: 120 },
    { label: '02', verb: 'Access', x: 102, y: 56 },
    { label: '03', verb: 'Prioritise', x: 180, y: 34 },
    { label: '04', verb: 'Innovate', x: 258, y: 56 },
    { label: '05', verb: 'Integrate', x: 306, y: 120 },
  ];

  return (
    <svg
      viewBox="0 0 360 190"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Five Health First Imperatives converging into Act Together Citizen Code"
      className="h-auto w-full max-w-[340px]"
    >
      {/* Arch connecting all 5 imperatives */}
      <path
        d="M 54 120 Q 180 6 306 120"
        stroke="#223F99"
        strokeOpacity="0.18"
        strokeWidth="1.25"
        strokeDasharray="3 5"
      />
      {/* Connecting spokes to central Citizen Code core */}
      {nodes.map((node, idx) => {
        const isActive = idx === activeIndex;
        return (
          <g key={node.label}>
            <line
              x1={node.x}
              y1={node.y}
              x2="180"
              y2="152"
              stroke={isActive ? '#EB661C' : '#223F99'}
              strokeOpacity={isActive ? 0.95 : 0.16}
              strokeWidth={isActive ? 2 : 1}
            />
            <g
              role="button"
              tabIndex={0}
              aria-label={`Select Imperative ${node.label}: ${node.verb}`}
              onClick={() => onSelectIndex(idx)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectIndex(idx);
                }
              }}
              className="cursor-pointer"
            >
              <circle
                cx={node.x}
                cy={node.y}
                r={isActive ? 17 : 13}
                fill={isActive ? '#EB661C' : '#FFFFFF'}
                stroke={isActive ? '#EB661C' : '#223F99'}
                strokeOpacity={isActive ? 1 : 0.35}
                strokeWidth="1.5"
              />
              <text
                x={node.x}
                y={node.y + 4}
                textAnchor="middle"
                fontSize="10"
                fontFamily="JetBrains Mono, monospace"
                fontWeight="600"
                fill={isActive ? '#FFFFFF' : '#223F99'}
              >
                {node.label}
              </text>
            </g>
          </g>
        );
      })}

      {/* Central Finale Hub */}
      <circle cx="180" cy="152" r="28" fill="#223F99" />
      <circle cx="180" cy="152" r="34" stroke="#EB661C" strokeOpacity="0.45" strokeWidth="1" />
      <text
        x="180"
        y="149"
        textAnchor="middle"
        fontSize="8"
        fontFamily="JetBrains Mono, monospace"
        fontWeight="600"
        fill="#FF9457"
      >
        CODE
      </text>
      <text
        x="180"
        y="161"
        textAnchor="middle"
        fontSize="9"
        fontFamily="Plus Jakarta Sans, sans-serif"
        fontWeight="700"
        fill="#FFFFFF"
      >
        1 INDIA
      </text>
    </svg>
  );
}

export function ImpactDataVisual({ kind }: { kind: ImpactMilestone['visualKind'] }) {
  if (kind === 'matrix') {
    const dots = Array.from({ length: 30 }, (_, i) => i);
    return (
      <svg viewBox="0 0 240 90" fill="none" aria-hidden="true" className="h-20 w-56">
        {dots.map((i) => {
          const col = i % 10;
          const row = Math.floor(i / 10);
          const highlighted = i < 14;
          return (
            <circle
              key={i}
              cx={16 + col * 22}
              cy={18 + row * 24}
              r={highlighted ? 5 : 3.5}
              fill={highlighted ? '#EB661C' : '#FFFFFF'}
              fillOpacity={highlighted ? 0.95 : 0.25}
            />
          );
        })}
      </svg>
    );
  }
  if (kind === 'cardiac') {
    return (
      <svg viewBox="0 0 260 90" fill="none" aria-hidden="true" className="h-20 w-60">
        <path
          d="M4 52H68L82 22L98 78L114 38L126 52H164L178 16L194 74L208 42L218 52H256"
          stroke="#FF9457"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <line x1="4" y1="52" x2="256" y2="52" stroke="#FFFFFF" strokeOpacity="0.15" />
      </svg>
    );
  }
  if (kind === 'metabolic') {
    return (
      <svg viewBox="0 0 240 90" fill="none" aria-hidden="true" className="h-20 w-56">
        <rect x="6" y="34" width="228" height="14" rx="2" fill="#FFFFFF" fillOpacity="0.16" />
        <rect x="6" y="34" width="89" height="14" rx="2" fill="#EB661C" />
        <line x1="95" y1="18" x2="95" y2="68" stroke="#FF9457" strokeDasharray="3 3" />
        <text x="99" y="26" fill="#FF9457" fontSize="10" fontFamily="JetBrains Mono, monospace">
          38.9% Cohort
        </text>
      </svg>
    );
  }
  if (kind === 'broadcast') {
    return (
      <svg viewBox="0 0 240 90" fill="none" aria-hidden="true" className="h-20 w-56">
        <circle cx="42" cy="45" r="8" fill="#EB661C" />
        <path d="M62 25A30 30 0 0 1 62 65" stroke="#FF9457" strokeWidth="1.75" />
        <path d="M80 15A48 48 0 0 1 80 75" stroke="#FFFFFF" strokeOpacity="0.65" strokeWidth="1.5" />
        <path d="M100 8A64 64 0 0 1 100 82" stroke="#FFFFFF" strokeOpacity="0.35" strokeWidth="1.25" />
        <path d="M122 4A80 80 0 0 1 122 86" stroke="#FFFFFF" strokeOpacity="0.18" strokeWidth="1" />
      </svg>
    );
  }
  if (kind === 'digital') {
    return (
      <svg viewBox="0 0 240 90" fill="none" aria-hidden="true" className="h-20 w-56">
        {[24, 52, 38, 66, 48, 76, 58, 82].map((h, i) => (
          <rect
            key={i}
            x={10 + i * 26}
            y={86 - h}
            width="14"
            height={h}
            rx="1"
            fill={i >= 5 ? '#EB661C' : '#FFFFFF'}
            fillOpacity={i >= 5 ? 0.95 : 0.3}
          />
        ))}
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 240 90" fill="none" aria-hidden="true" className="h-20 w-56">
      <circle cx="46" cy="45" r="34" stroke="#FFFFFF" strokeOpacity="0.4" />
      <ellipse cx="46" cy="45" rx="16" ry="34" stroke="#FF9457" strokeWidth="1.4" />
      <line x1="12" y1="45" x2="80" y2="45" stroke="#FFFFFF" strokeOpacity="0.35" />
      <line x1="94" y1="45" x2="226" y2="45" stroke="#EB661C" strokeDasharray="4 6" />
      <circle cx="226" cy="45" r="4" fill="#EB661C" />
    </svg>
  );
}

interface PortraitFrameProps {
  name: string;
  initials: string;
  portraitUrl?: string;
  tone: VoiceEntry['portraitTone'];
  large?: boolean;
}

/**
 * Editorial swappable portrait frame.
 * Renders `portraitUrl` cleanly when provided; otherwise displays an intentional
 * architectural broadcast portrait plate ready for headshot drop-in.
 */
export function EditorialPortraitFrame({
  name,
  initials,
  portraitUrl,
  tone,
  large = false,
}: PortraitFrameProps) {
  const toneStyles = {
    royal: {
      bg: 'from-[#223F99] to-[#142764]',
      accent: '#FF9457',
      ring: 'rgba(255,255,255,0.22)',
    },
    saffron: {
      bg: 'from-[#162B6E] via-[#223F99] to-[#8F3A0C]',
      accent: '#EB661C',
      ring: 'rgba(255,148,87,0.45)',
    },
    obsidian: {
      bg: 'from-[#0D1326] to-[#1D2B54]',
      accent: '#FF9457',
      ring: 'rgba(255,255,255,0.18)',
    },
  }[tone];

  return (
    <div
      className={`relative shrink-0 overflow-hidden rounded-sm bg-gradient-to-br ${toneStyles.bg} ${
        large ? 'h-24 w-20 sm:h-28 sm:w-24' : 'h-16 w-14'
      }`}
    >
      {portraitUrl ? (
        <img
          src={portraitUrl}
          alt={name}
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-top"
        />
      ) : (
        <svg
          viewBox="0 0 96 112"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className="h-full w-full"
        >
          {/* Architectural studio light halo */}
          <circle cx="48" cy="40" r="30" stroke={toneStyles.ring} strokeWidth="1" />
          <circle cx="48" cy="40" r="44" stroke={toneStyles.ring} strokeDasharray="2 4" strokeWidth="1" />
          {/* Sculptural editorial portrait silhouette */}
          <circle cx="48" cy="40" r="14" fill="#FFFFFF" fillOpacity="0.16" />
          <path
            d="M18 112C20 84 32 70 48 70C64 70 76 84 78 112"
            fill="#FFFFFF"
            fillOpacity="0.14"
          />
          <line x1="12" y1="100" x2="84" y2="100" stroke={toneStyles.accent} strokeWidth="2" />
          <text
            x="48"
            y="45"
            textAnchor="middle"
            fontSize="14"
            fontFamily="Fraunces, Georgia, serif"
            fontWeight="600"
            fill="#FFFFFF"
          >
            {initials}
          </text>
        </svg>
      )}
    </div>
  );
}

export function LotusCrestMark({ className = 'h-7 w-9' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 34"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M24 3C27.5 10.5 27.5 18.5 24 26C20.5 18.5 20.5 10.5 24 3Z"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M24 26C29 19 36 14 40 9C33 11 27.5 16 24 26Z"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <path
        d="M24 26C19 19 12 14 8 9C15 11 20.5 16 24 26Z"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <path
        d="M24 26C31.5 24.5 39.5 22 45 18C38 18.5 30.5 21 24 26Z"
        stroke="#EB661C"
        strokeWidth="1.5"
      />
      <path
        d="M24 26C16.5 24.5 8.5 22 3 18C10 18.5 17.5 21 24 26Z"
        stroke="#EB661C"
        strokeWidth="1.5"
      />
      <line x1="12" y1="30.5" x2="36" y2="30.5" stroke="#EB661C" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
