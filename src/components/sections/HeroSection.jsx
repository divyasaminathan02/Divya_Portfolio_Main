import { motion } from 'framer-motion';
import { Download, ArrowDownRight, Linkedin, Github, Code2, ArrowUpRight } from 'lucide-react';
import { PERSONAL_INFO } from '../../data/personal';
import { DiamondSparkle } from '../ui/EditorialPrimitives';

const EASE_EDITORIAL = [0.22, 1, 0.36, 1];

const SOCIAL_LINKS = [
  {
    label: 'LinkedIn',
    href: PERSONAL_INFO.contact.linkedin,
    icon: Linkedin,
  },
  {
    label: 'GitHub',
    href: PERSONAL_INFO.contact.github,
    icon: Github,
  },
  {
    label: 'LeetCode',
    href: PERSONAL_INFO.contact.leetcode,
    icon: Code2,
  },
];

export default function HeroSection() {
  const heroPortrait = PERSONAL_INFO.portraitImages?.[0];

  return (
    <section
      id="hero"
      className="relative min-h-screen hero-sunlight-wash text-[#382B29] pt-24 sm:pt-28 pb-0 overflow-x-clip flex flex-col justify-between"
    >
      {/* Subtle architectural paper grain */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 editorial-grain opacity-50"
      />

      {/* Minimal champagne-gold vertical editorial rules on desktop */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute top-28 bottom-16 left-8 w-[1px] bg-gradient-to-b from-transparent via-[#C6AC7E]/55 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute top-28 bottom-16 right-8 w-[1px] bg-gradient-to-b from-transparent via-[#C6AC7E]/55 to-transparent"
      />

      <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 lg:px-12 flex-1 flex flex-col justify-between gap-10 lg:gap-8 pb-10 sm:pb-14">
        {/* TOP EDITORIAL EDITION STRIP */}
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: EASE_EDITORIAL }}
          className="flex items-center justify-between gap-4 pb-4 relative"
        >
          <span className="label-micro text-[#382B29] truncate">
            {PERSONAL_INFO.headlineTag}
          </span>

          <div className="flex items-center gap-2.5 shrink-0">
            <DiamondSparkle className="w-3 h-3 text-[#C6AC7E]" />
            <span className="label-micro text-[#542638]">
              PORTFOLIO / {PERSONAL_INFO.editionYear}
            </span>
          </div>

          <motion.span
            aria-hidden="true"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.0, delay: 0.12, ease: EASE_EDITORIAL }}
            style={{ transformOrigin: '0% 50%' }}
            className="absolute bottom-0 inset-x-0 h-[1.5px] bg-gradient-to-r from-[#C6AC7E] via-[#D2B77F] to-[#C6AC7E]/25"
          />
        </motion.div>

        {/* MAIN ASYMMETRIC HERO COMPOSITION */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.22fr_1fr] gap-12 lg:gap-12 xl:gap-16 items-center my-auto py-2 sm:py-4">
          {/* LEFT — EDITORIAL TYPOGRAPHY & CALLS TO ACTION */}
          <div className="order-1 flex flex-col items-start">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08, ease: EASE_EDITORIAL }}
              className="inline-flex items-center gap-3 mb-5"
            >
              <span className="w-9 h-[1.5px] bg-[#C6AC7E]" />
              <span className="label-micro text-[#542638]">
                Personal Engineering Portfolio
              </span>
            </motion.div>

            {/* Oversized Luxury Serif Name in Deep Burgundy */}
            <h1 className="font-monument uppercase text-[#542638] font-normal tracking-[-0.015em] leading-[0.95] text-[clamp(2.25rem,8.2vw,5.4rem)] lg:text-[clamp(3.35rem,5.2vw,5.4rem)]">
              <span className="block overflow-hidden pb-1">
                <motion.span
                  initial={{ y: '100%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.12, ease: EASE_EDITORIAL }}
                  className="block"
                >
                  SRI DIVYA
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-1">
                <motion.span
                  initial={{ y: '100%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.22, ease: EASE_EDITORIAL }}
                  className="block"
                >
                  DHARSHINI V S
                </motion.span>
              </span>
            </h1>

            {/* Champagne-Gold Divider */}
            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 0.85, delay: 0.34, ease: EASE_EDITORIAL }}
              style={{ transformOrigin: '0% 50%' }}
              className="w-32 h-[1.5px] bg-gradient-to-r from-[#C6AC7E] via-[#D2B77F] to-transparent my-6 sm:my-7"
            />

            {/* Exact Professional Domain */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4, ease: EASE_EDITORIAL }}
              className="font-sans text-xs sm:text-sm font-semibold uppercase tracking-[0.22em] text-[#382B29] flex flex-wrap items-center gap-x-3 gap-y-1.5"
            >
              <span>AI/ML ENGINEER</span>
              <span aria-hidden="true" className="text-[#C6AC7E] font-bold">
                |
              </span>
              <span>GENERATIVE AI</span>
              <span aria-hidden="true" className="text-[#C6AC7E] font-bold">
                |
              </span>
              <span>FULL-STACK DEVELOPER</span>
            </motion.p>

            {/* Exact Hero Statement */}
            <motion.blockquote
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.5, ease: EASE_EDITORIAL }}
              className="mt-6 sm:mt-7 pl-5 border-l-2 border-[#C6AC7E] max-w-xl"
            >
              <p className="font-editorial italic text-2xl sm:text-[26px] text-[#382B29] leading-[1.45] font-medium">
                &ldquo;{PERSONAL_INFO.heroStatement}&rdquo;
              </p>
            </motion.blockquote>

            {/* Primary CTAs — Champagne-Gold Resume + Burgundy Outline Explore Projects */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, delay: 0.58, ease: EASE_EDITORIAL }}
              className="mt-8 sm:mt-9 flex flex-wrap items-center gap-4"
            >
              <div className="inline-flex items-stretch gap-2">
                <a
                  href={PERSONAL_INFO.resumeFile}
                  download={PERSONAL_INFO.resumeFileName}
                  className="group inline-flex items-center gap-3 px-6 sm:px-7 py-3.5 text-xs uppercase tracking-[0.2em] rounded-[4px] bg-[#542638] text-[#F5EFE5] border-[1.5px] border-[#542638] font-semibold shadow-[0_10px_22px_-12px_rgba(84,38,56,0.45)] hover:bg-[#713448] hover:border-[#C6AC7E] hover:-translate-y-0.5 transition-all duration-300"
                >
                  <Download className="w-4 h-4 text-[#F5EFE5] transition-transform duration-300 group-hover:translate-y-0.5" />
                  <span>Download Resume</span>
                </a>
                <a
                  href={PERSONAL_INFO.resumeFile}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Open Resume PDF in new tab"
                  title="Open Resume PDF in new tab"
                  className="inline-flex items-center justify-center px-3.5 rounded-[4px] bg-[#E9DFD0]/55 text-[#542638] border-[1.5px] border-[#542638] hover:border-[#C6AC7E] hover:bg-[#C6AC7E]/25 hover:-translate-y-0.5 transition-all duration-300"
                >
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>

              <a
                href="#projects"
                className="group inline-flex items-center gap-2.5 px-6 py-3.5 text-xs uppercase tracking-[0.2em] rounded-[4px] bg-transparent text-[#542638] border-[1.5px] border-[#542638] hover:bg-[#542638] hover:text-[#F5EFE5] hover:border-[#542638] hover:-translate-y-0.5 transition-all duration-300 font-semibold"
              >
                <span>Explore Projects</span>
                <ArrowDownRight className="w-4 h-4 text-[#542638] group-hover:text-[#D2B77F] transition-all duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>
            </motion.div>

            {/* Minimal Editorial Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, delay: 0.68, ease: EASE_EDITORIAL }}
              className="mt-9 pt-6 border-t border-[#C6AC7E]/70 w-full max-w-lg flex flex-wrap items-center gap-x-6 gap-y-3"
            >
              {SOCIAL_LINKS.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#382B29] hover:text-[#542638] transition-colors"
                >
                  <span className="w-8 h-8 rounded-[4px] flex items-center justify-center border border-[#C6AC7E] text-[#542638] bg-[#F5EFE5] group-hover:bg-[#542638] group-hover:text-[#D2B77F] group-hover:border-[#542638] transition-all duration-300">
                    <Icon className="w-4 h-4 stroke-[1.7]" />
                  </span>
                  <span>{label}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#C6AC7E] group-hover:text-[#542638] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </a>
              ))}
            </motion.div>
          </div>

          {/* RIGHT — EXISTING SELECTED HERO PORTRAIT IN REFINED CHAMPAGNE-GOLD FRAME */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.24, ease: EASE_EDITORIAL }}
            className="order-2 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[350px] sm:max-w-[400px] lg:max-w-[430px]">
              {/* Subtle offset fine champagne-gold architectural frame */}
              <div
                aria-hidden="true"
                className="pointer-events-none hidden sm:block absolute -top-3 -right-3 bottom-3 left-3 rounded-[8px] border border-[#C6AC7E]/65"
              />

              <div className="relative rounded-[8px] bg-[#F5EFE5] p-3 border-[1.5px] border-[#C6AC7E] shadow-[0_24px_56px_-24px_rgba(64,32,46,0.24)] group">
                <div className="relative aspect-[15/16] w-full overflow-hidden rounded-[5px] bg-[#E9DFD0]">
                  <motion.img
                    src={heroPortrait?.src || '/assets/profile/divya-portrait.jpg'}
                    alt={heroPortrait?.alt || PERSONAL_INFO.fullName}
                    initial={{ scale: 1.03, opacity: 0.9 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 1.0, delay: 0.28, ease: EASE_EDITORIAL }}
                    className="w-full h-full object-cover object-top select-none transition-transform duration-700 group-hover:scale-[1.02]"
                  />
                </div>

                {/* Understated Portrait Caption Footer */}
                <div className="pt-3 pb-0.5 px-1 flex items-center justify-between gap-2 text-xs font-semibold uppercase tracking-[0.18em]">
                  <span className="text-[#542638]">{PERSONAL_INFO.shortName}</span>
                  <span className="text-[#79465A]">{PERSONAL_INFO.timeline}</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* BOTTOM SCROLL INDICATOR & LOCATION META */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.75, delay: 0.78 }}
          className="pt-5 border-t border-[#C6AC7E]/65 flex items-center justify-between gap-4"
        >
          <span className="label-micro text-[#382B29]">
            {PERSONAL_INFO.location}
          </span>

          <a
            href="#about"
            className="group inline-flex items-center gap-3 label-micro text-[#542638] hover:text-[#663448] transition-colors"
            aria-label="Scroll down to About Me section"
          >
            <span>Scroll to Explore</span>
            <span className="relative flex items-center justify-center w-6 h-8 border border-[#C6AC7E] rounded-full overflow-hidden">
              <motion.span
                animate={{ y: [-4, 5, -4], opacity: [0.45, 1, 0.45] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                className="w-[2px] h-2.5 bg-[#542638] rounded-full"
              />
            </span>
          </a>
        </motion.div>
      </div>

      {/* SUBTLE WARM BEIGE TO WARM IVORY TRANSITION RULE */}
      <div
        aria-hidden="true"
        className="relative z-10 w-full bg-gradient-to-b from-[#E9DFD0] to-[#F5EFE5] h-10 sm:h-12"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 h-full flex items-center">
          <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-[#C6AC7E]/80 to-transparent" />
        </div>
      </div>
    </section>
  );
}
