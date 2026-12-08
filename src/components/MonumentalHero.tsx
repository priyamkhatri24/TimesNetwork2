import { useRef } from 'react';
import { ArrowDown } from 'lucide-react';
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'motion/react';
import { EDITORIAL_PHOTOS, LOGO_ASSETS } from '../data/healthverseData';
import { HeroKineticGeometry } from './EditorialVisuals';

export function MonumentalHero() {
  const heroRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.14]);
  const bgY = useTransform(scrollYProgress, [0, 1], [0, 84]);
  const logoScrollY = useTransform(scrollYProgress, [0, 1], [0, -68]);
  const logoScrollScale = useTransform(scrollYProgress, [0, 1], [1, 0.94]);
  const leftVignetteY = useTransform(scrollYProgress, [0, 1], [0, -96]);
  const rightVignetteY = useTransform(scrollYProgress, [0, 1], [0, 72]);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const pointerX = useSpring(rawX, { stiffness: 110, damping: 24, mass: 0.6 });
  const pointerY = useSpring(rawY, { stiffness: 110, damping: 24, mass: 0.6 });
  const inverseX = useTransform(pointerX, (v) => -v * 0.7);
  const inverseY = useTransform(pointerY, (v) => -v * 0.7);

  const handleMouseMove = (event: React.MouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const normX = (event.clientX - rect.left) / rect.width - 0.5;
    const normY = (event.clientY - rect.top) / rect.height - 0.5;
    rawX.set(normX * 22);
    rawY.set(normY * 14);
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <section
      id="top"
      ref={heroRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      aria-label="Times Network Healthverse — Mapping India's Wellness Journey"
      className="relative flex min-h-[96svh] w-full flex-col justify-between overflow-hidden bg-[#F8F9FC] pt-28 pb-10"
    >
      {/* Dramatic Layered Architectural Backdrop */}
      <motion.div
        style={{ scale: bgScale, y: bgY }}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      >
        <img
          src={EDITORIAL_PHOTOS.heroHorizon}
          alt=""
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center opacity-85"
        />

        {/* Sculpted chromatic lighting atmosphere: vibrant Royal Blue & Saffron framing with luminous central alabaster spotlight */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 56% 52% at 50% 47%, rgba(248, 249, 252, 0.96) 0%, rgba(248, 249, 252, 0.88) 48%, rgba(34, 63, 153, 0.28) 82%, rgba(13, 19, 38, 0.42) 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(248, 249, 252, 0.88) 0%, rgba(248, 249, 252, 0.14) 24%, rgba(248, 249, 252, 0.12) 74%, rgba(248, 249, 252, 0.96) 100%)',
          }}
        />
        <div className="absolute -left-24 top-1/4 h-[460px] w-[460px] rounded-full bg-[#EB661C]/20 blur-3xl" />
        <div className="absolute -right-24 bottom-1/4 h-[480px] w-[480px] rounded-full bg-[#223F99]/24 blur-3xl" />
      </motion.div>

      {/* Kinetic SVG Meridian Geometry & Lower Horizon Pulse */}
      <motion.div
        style={{ x: inverseX, y: inverseY }}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      >
        <HeroKineticGeometry />
      </motion.div>

      {/* Floating Editorial Exhibition Vignettes on Wide Desktop */}
      <motion.div
        style={{ y: leftVignetteY }}
        aria-hidden="true"
        className="pointer-events-none absolute left-8 top-[27%] z-10 hidden w-44 overflow-hidden rounded-sm border border-[#223F99]/20 bg-white/85 p-1.5 shadow-xl backdrop-blur-md xl:block"
      >
        <div className="aspect-[4/3] overflow-hidden">
          <img
            src={EDITORIAL_PHOTOS.delhiMonument}
            alt=""
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover"
          />
        </div>
        <div className="flex items-center justify-between px-1 pt-1.5 font-mono text-[10px] text-[#223F99]">
          <span>NEW DELHI</span>
          <span className="text-[#EB661C]">28.6° N</span>
        </div>
      </motion.div>

      <motion.div
        style={{ y: rightVignetteY }}
        aria-hidden="true"
        className="pointer-events-none absolute right-8 top-[54%] z-10 hidden w-44 overflow-hidden rounded-sm border border-[#EB661C]/30 bg-white/85 p-1.5 shadow-xl backdrop-blur-md xl:block"
      >
        <div className="aspect-[4/3] overflow-hidden">
          <img
            src={EDITORIAL_PHOTOS.voicesStage}
            alt=""
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover"
          />
        </div>
        <div className="flex items-center justify-between px-1 pt-1.5 font-mono text-[10px] text-[#0D1326]">
          <span>PLENARY</span>
          <span className="text-[#EB661C]">2026</span>
        </div>
      </motion.div>

      {/* Top Editorial Frame Metadata */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between px-6 lg:px-10">
        <span className="font-mono text-xs font-medium tracking-wider text-[#223F99]">
          New Delhi · Full-Day Summit & Awards
        </span>
        <span className="hidden sm:inline font-mono text-xs font-medium tracking-wider text-[#0D1326]/75">
          Building India’s Health First Code
        </span>
      </div>

      {/* Monumental Colored Logo Centerpiece */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col items-center justify-center px-6 py-10 lg:px-10">
        <h1 className="sr-only">
          Herbalife Presents Times Network Healthverse Summit & Awards — Mapping India’s Wellness Journey
        </h1>

        <motion.div
          style={{ y: logoScrollY, scale: logoScrollScale, x: pointerX }}
          className="relative flex w-full flex-col items-center"
        >
          <motion.div
            style={{ y: pointerY }}
            initial={{ opacity: 0, scale: 0.93, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-[min(86vw,680px)]"
          >
            <img
              src={LOGO_ASSETS.color}
              alt="Herbalife Presents Times Network Healthverse Summit & Awards — Mapping India’s Wellness Journey"
              referrerPolicy="no-referrer"
              className="mx-auto h-auto w-full object-contain drop-shadow-[0_24px_48px_rgba(13,19,38,0.12)]"
            />
          </motion.div>

          {/* Ultra-restrained editorial subtitle below the monumental mark */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="mt-9 text-center font-editorial text-lg font-medium tracking-tight text-[#223F99] sm:text-xl"
          >
            Five Imperatives. One Health First Code.
          </motion.p>
        </motion.div>
      </div>

      {/* Minimal Scroll Indicator (zero CTA button clutter) */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between gap-4 border-t border-[#223F99]/15 px-6 pt-5 lg:px-10">
        <div className="flex items-center gap-3 text-xs text-[#0D1326]/75">
          <span className="whitespace-nowrap font-semibold text-[#223F99]">
            Health First Summit 2026
          </span>
          <span aria-hidden="true" className="hidden sm:inline">
            ·
          </span>
          <span className="hidden whitespace-nowrap sm:inline">Process Partner EY</span>
        </div>

        <a
          href="#chapters"
          aria-label="Scroll to Five Chapters of India's Health First Code"
          className="group inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap text-xs font-semibold tracking-wide text-[#0D1326] transition-colors hover:text-[#EB661C] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EB661C]"
        >
          <span>Scroll to explore</span>
          <motion.span
            animate={{ y: [0, 4, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-[#EB661C] bg-[#EB661C]/10 text-[#EB661C]"
          >
            <ArrowDown className="h-3.5 w-3.5" />
          </motion.span>
        </a>
      </div>
    </section>
  );
}
