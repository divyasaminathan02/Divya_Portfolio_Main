import { motion } from 'framer-motion';
import { Download, ArrowDownRight, Linkedin, Github, Code2, ArrowUpRight } from 'lucide-react';
import { PERSONAL_INFO } from '../../data/personal';
import { DiamondSparkle, GoldCornerFrame } from '../ui/EditorialPrimitives';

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
      className="relative min-h-screen hero-noir-canvas text-[#F5F0E8] pt-24 sm:pt-28 pb-0 overflow-x-clip flex flex-col justify-between"
    >
      {/* Subtle metallic grain */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 editorial-grain opacity-65"
      />

      {/* Delicate champagne-gold vertical architectural lines on desktop */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute top-28 bottom-16 left-8 w-[1px] bg-gradient-to-b from-transparent via-[#9E8050]/45 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute top-28 bottom-16 right-8 w-[1px] bg-gradient-to-b from-transparent via-[#9E8050]/45 to-transparent"
      />

      <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 lg:px-12 flex-1 flex flex-col justify-between gap-10 lg:gap-8 pb-10 sm:pb-14">
        {/* TOP EDITORIAL EDITION STRIP */}
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: EASE_EDITORIAL }}
          className="flex items-center justify-between gap-4 pb-4 relative"
        >
          <span className="label-micro text-[#F1E6D2] truncate">
            {PERSONAL_INFO.headlineTag}
          </span>

          <div className="flex items-center gap-2.5 shrink-0">
            <DiamondSparkle className="w-3 h-3 text-[#D6B875]" />
            <span className="label-micro text-[#D6B875]">
              PORTFOLIO / {PERSONAL_INFO.editionYear}
            </span>
          </div>

          <motion.span
            aria-hidden="true"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.0, delay: 0.12, ease: EASE_EDITORIAL }}
            style={{ transformOrigin: '0% 50%' }}
            className="absolute bottom-0 inset-x-0 h-[1px] bg-gradient-to-r from-[#D6B875]/80 via-[#9E8050]/55 to-transparent"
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
              <span className="w-9 h-[1.5px] bg-[#D6B875]" />
              <span className="label-micro text-[#D6B875]">
                Personal Engineering Portfolio
              </span>
            </motion.div>

            {/* Oversized Royal Ivory & Champagne Gold Serif Name */}
            <h1 className="font-monument uppercase font-normal tracking-[-0.015em] leading-[0.95] text-[clamp(2.25rem,8.2vw,5.4rem)] lg:text-[clamp(3.35rem,5.2vw,5.4rem)]">
              <span className="block overflow-hidden pb-1">
                <motion.span
                  initial={{ y: '100%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.12, ease: EASE_EDITORIAL }}
                  className="block text-[#F5F0E8]"
                >
                  SRI DIVYA
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-1">
                <motion.span
                  initial={{ y: '100%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.22, ease: EASE_EDITORIAL }}
                  className="block text-[#D6B875]"
                >
                  DHARSHINI V S
                </motion.span>
              </span>
            </h1>

            {/* Metallic Champagne-Gold Divider */}
            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 0.85, delay: 0.34, ease: EASE_EDITORIAL }}
              style={{ transformOrigin: '0% 50%' }}
              className="w-36 h-[1.5px] bg-gradient-to-r from-[#D6B875] via-[#E5CA8A] to-transparent my-6 sm:my-7"
            />

            {/* Exact Professional Title */}
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4, ease: EASE_EDITORIAL }}
              className="font-sans text-xs sm:text-sm font-semibold uppercase tracking-[0.22em] text-[#F5F0E8] flex flex-wrap items-center gap-x-3 gap-y-1.5"
            >
              <span>AI/ML ENGINEER</span>
              <span aria-hidden="true" className="text-[#D6B875] font-bold">
                |
              </span>
              <span>GENERATIVE AI</span>
              <span aria-hidden="true" className="text-[#D6B875] font-bold">
                |
              </span>
              <span>FULL-STACK DEVELOPER</span>
            </motion.p>

            {/* Exact Preserved Tagline */}
            <motion.blockquote
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.5, ease: EASE_EDITORIAL }}
              className="mt-6 sm:mt-7 pl-5 border-l-2 border-[#D6B875] max-w-xl"
            >
              <p className="font-editorial italic text-2xl sm:text-[26px] text-[#F1E6D2] leading-[1.45] font-normal">
                &ldquo;{PERSONAL_INFO.heroStatement}&rdquo;
              </p>
            </motion.blockquote>

            {/* Primary CTAs — Champagne-Gold Resume + Transparent Black Gold-Bordered Explore Projects */}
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
                  className="group inline-flex items-center gap-3 px-6 sm:px-7 py-3.5 text-xs uppercase tracking-[0.2em] btn-gold-primary"
                >
                  <Download className="w-4 h-4 transition-transform duration-300 group-hover:translate-y-0.5" />
                  <span>Download Resume</span>
                </a>
                <a
                  href={PERSONAL_INFO.resumeFile}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Open Resume PDF in new tab"
                  title="Open Resume PDF in new tab"
                  className="inline-flex items-center justify-center px-3.5 btn-outline-dark"
                >
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>

              <a
                href="#projects"
                className="group inline-flex items-center gap-2.5 px-6 py-3.5 text-xs uppercase tracking-[0.2em] rounded-[4px] bg-transparent text-[#F5F0E8] border-[1.5px] border-[#D6B875] hover:bg-[#382B25] hover:border-[#E5CA8A] hover:text-[#E5CA8A] hover:-translate-y-0.5 transition-all duration-300 font-semibold"
              >
                <span>Explore Projects</span>
                <ArrowDownRight className="w-4 h-4 text-[#D6B875] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>
            </motion.div>

            {/* Minimal Editorial Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, delay: 0.68, ease: EASE_EDITORIAL }}
              className="mt-9 pt-6 border-t border-[#9E8050]/45 w-full max-w-lg flex flex-wrap items-center gap-x-6 gap-y-3"
            >
              {SOCIAL_LINKS.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#F1E6D2] hover:text-[#D6B875] transition-colors"
                >
                  <span className="w-8 h-8 rounded-[4px] flex items-center justify-center border border-[#9E8050] text-[#D6B875] bg-[#201C19] group-hover:bg-[#D6B875] group-hover:text-[#121110] group-hover:border-[#E5CA8A] transition-all duration-300">
                    <Icon className="w-4 h-4 stroke-[1.7]" />
                  </span>
                  <span>{label}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#9E8050] group-hover:text-[#D6B875] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </a>
              ))}
            </motion.div>
          </div>

          {/* RIGHT — EXISTING HERO PORTRAIT IN REFINED DARK FRAME WITH CHAMPAGNE-GOLD BORDER */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.24, ease: EASE_EDITORIAL }}
            className="order-2 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[350px] sm:max-w-[400px] lg:max-w-[430px]">
              {/* Subtle offset gold architectural hairline */}
              <div
                aria-hidden="true"
                className="pointer-events-none hidden sm:block absolute -top-3 -right-3 bottom-3 left-3 rounded-[8px] border border-[#9E8050]/50"
              />

              <GoldCornerFrame
                showCorners
                cornerSize={14}
                className="relative rounded-[8px] bg-[#201C19] p-3 group"
              >
                <div className="relative aspect-[15/16] w-full overflow-hidden rounded-[4px] bg-[#29231F]">
                  <motion.img
                    src={heroPortrait?.src || '/assets/profile/divya-portrait.jpg'}
                    alt={heroPortrait?.alt || PERSONAL_INFO.fullName}
                    initial={{ scale: 1.03, opacity: 0.92 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 1.0, delay: 0.28, ease: EASE_EDITORIAL }}
                    className="w-full h-full object-cover object-top select-none transition-transform duration-700 group-hover:scale-[1.02]"
                  />
                </div>

                {/* Understated Portrait Caption Footer */}
                <div className="pt-3 pb-0.5 px-1 flex items-center justify-between gap-2 text-xs font-semibold uppercase tracking-[0.18em]">
                  <span className="text-[#F5F0E8]">{PERSONAL_INFO.shortName}</span>
                  <span className="text-[#D6B875]">{PERSONAL_INFO.timeline}</span>
                </div>
              </GoldCornerFrame>
            </div>
          </motion.div>
        </div>

        {/* BOTTOM SCROLL INDICATOR & LOCATION META */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.75, delay: 0.78 }}
          className="pt-5 border-t border-[#9E8050]/45 flex items-center justify-between gap-4"
        >
          <span className="label-micro text-[#C9BBA8]">
            {PERSONAL_INFO.location}
          </span>

          <a
            href="#about"
            className="group inline-flex items-center gap-3 label-micro text-[#F5F0E8] hover:text-[#D6B875] transition-colors"
            aria-label="Scroll down to About Me section"
          >
            <span>Scroll to Explore</span>
            <span className="relative flex items-center justify-center w-6 h-8 border border-[#9E8050] group-hover:border-[#D6B875] rounded-full overflow-hidden transition-colors">
              <motion.span
                animate={{ y: [-4, 5, -4], opacity: [0.45, 1, 0.45] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                className="w-[2px] h-2.5 bg-[#D6B875] rounded-full"
              />
            </span>
          </a>
        </motion.div>
      </div>

      {/* METALLIC CHAMPAGNE-GOLD SEPARATOR INTO RICH CHARCOAL ABOUT */}
      <div className="relative z-10 w-full bg-gradient-to-b from-[#121110] to-[#201C19] h-10 sm:h-12 flex items-center">
        <div className="max-w-7xl mx-auto w-full px-5 sm:px-8 lg:px-12">
          <div className="gold-hairline-h w-full" />
        </div>
      </div>
    </section>
  );
}
