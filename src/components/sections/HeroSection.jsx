import { motion } from 'framer-motion';
import { Download, ArrowDownRight, Linkedin, Github, Code2, ArrowUpRight } from 'lucide-react';
import { PERSONAL_INFO } from '../../data/personal';
import {
  CircularSeal,
  DiamondSparkle,
  GoldCornerFrame,
  OrbitalMotif,
} from '../ui/EditorialPrimitives';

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
      className="relative min-h-screen hero-sunlight-wash text-[#24151A] pt-24 sm:pt-28 pb-10 sm:pb-14 overflow-x-clip flex flex-col justify-between"
    >
      {/* Subtle architectural paper grain & geometric grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 editorial-geo-light opacity-45"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 editorial-grain opacity-65"
      />
      <OrbitalMotif className="hidden lg:block absolute right-[-80px] top-16 w-[480px] h-[480px] opacity-55 animate-orbit-slow" />

      {/* Quiet monumental background watermark echo of reference masthead */}
      <span
        aria-hidden="true"
        className="pointer-events-none select-none hidden lg:block absolute top-16 left-1/2 -translate-x-1/2 font-monument uppercase text-[clamp(7rem,15vw,13.5rem)] leading-none tracking-[0.06em] text-[#541F32]/[0.045] whitespace-nowrap"
      >
        PORTFOLIO
      </span>

      <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 lg:px-12 flex-1 flex flex-col justify-between gap-10 lg:gap-8">
        {/* TOP EDITORIAL EDITION STRIP */}
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE_EDITORIAL }}
          className="flex items-center justify-between gap-4 pb-4 relative"
        >
          <span className="label-micro text-[#713448] truncate">
            {PERSONAL_INFO.headlineTag}
          </span>

          <div className="flex items-center gap-2.5 shrink-0">
            <DiamondSparkle className="w-3 h-3 text-[#B69A68]" />
            <span className="label-micro text-[#541F32]">
              PORTFOLIO / {PERSONAL_INFO.editionYear}
            </span>
          </div>

          {/* Animated champagne-gold luminous rule */}
          <motion.span
            aria-hidden="true"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.05, delay: 0.15, ease: EASE_EDITORIAL }}
            style={{ transformOrigin: '0% 50%' }}
            className="absolute bottom-0 inset-x-0 h-[1.5px] bg-gradient-to-r from-[#541F32]/75 via-[#C6AC7E] to-[#B69A68]/45 shadow-[0_0_10px_rgba(198,172,126,0.28)]"
          />
        </motion.div>

        {/* MAIN ASYMMETRIC HERO COMPOSITION — ~55% LEFT TYPOGRAPHY / ~45% RIGHT PORTRAIT */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.22fr_1fr] gap-12 lg:gap-12 xl:gap-16 items-center my-auto py-2 sm:py-4">
          {/* LEFT SIDE — PERSONAL INFORMATION */}
          <div className="order-1 flex flex-col items-start">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.1, ease: EASE_EDITORIAL }}
              className="inline-flex items-center gap-3 mb-5"
            >
              <span className="w-9 h-[1.5px] bg-[#541F32]" />
              <span className="label-micro text-[#713448]">
                Personal Engineering Portfolio
              </span>
            </motion.div>

            {/* Oversized Editorial Serif Name */}
            <h1 className="font-monument uppercase text-[#24151A] font-normal tracking-[-0.015em] leading-[0.95] text-[clamp(2.2rem,8.2vw,5.4rem)] lg:text-[clamp(3.35rem,5.2vw,5.4rem)]">
              <span className="block overflow-hidden pb-1">
                <motion.span
                  initial={{ y: '100%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{ duration: 0.85, delay: 0.14, ease: EASE_EDITORIAL }}
                  className="block text-[#541F32]"
                >
                  SRI DIVYA
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-1">
                <motion.span
                  initial={{ y: '100%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{ duration: 0.85, delay: 0.24, ease: EASE_EDITORIAL }}
                  className="block"
                >
                  DHARSHINI V S
                </motion.span>
              </span>
            </h1>

            {/* Animated Delicate Champagne-Gold Divider */}
            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 0.9, delay: 0.36, ease: EASE_EDITORIAL }}
              style={{ transformOrigin: '0% 50%' }}
              className="w-32 h-[2px] bg-gradient-to-r from-[#541F32] via-[#C6AC7E] to-transparent shadow-[0_0_10px_rgba(198,172,126,0.28)] my-6 sm:my-7"
            />

            {/* Professional Domain */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.72, delay: 0.42, ease: EASE_EDITORIAL }}
              className="space-y-1.5"
            >
              <p className="font-sans text-[15px] sm:text-base font-semibold uppercase tracking-[0.26em] text-[#541F32]">
                AI ENGINEER
              </p>
              <p className="font-sans text-[13px] sm:text-sm font-semibold uppercase tracking-[0.2em] text-[#393036] flex flex-wrap items-center gap-x-3 gap-y-1">
                <span>GENERATIVE AI</span>
                <span aria-hidden="true" className="text-[#B69A68] font-bold">
                  |
                </span>
                <span>FULL-STACK DEVELOPER</span>
              </p>
            </motion.div>

            {/* Distinctive Short Tagline */}
            <motion.blockquote
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.78, delay: 0.52, ease: EASE_EDITORIAL }}
              className="mt-6 sm:mt-7 pl-5 border-l-2 border-[#713448] max-w-xl"
            >
              <p className="font-editorial italic text-2xl sm:text-[26px] text-[#393036] leading-[1.42] font-medium">
                &ldquo;{PERSONAL_INFO.heroStatement}&rdquo;
              </p>
            </motion.blockquote>

            {/* Primary CTA — Real PDF Resume Download + Selected Works Link */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.62, ease: EASE_EDITORIAL }}
              className="mt-8 sm:mt-9 flex flex-wrap items-center gap-4"
            >
              <div className="inline-flex items-stretch">
                <a
                  href={PERSONAL_INFO.resumeFile}
                  download={PERSONAL_INFO.resumeFileName}
                  className="group relative inline-flex items-center gap-3 px-6 sm:px-7 py-3.5 text-xs uppercase tracking-[0.22em] btn-maroon-primary"
                >
                  <Download className="w-4 h-4 text-[#D2B77F] transition-transform duration-300 group-hover:translate-y-0.5" />
                  <span>Download Resume</span>
                </a>
                <a
                  href={PERSONAL_INFO.resumeFile}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Open Resume PDF in new tab"
                  title="Open Resume PDF in new tab"
                  className="inline-flex items-center justify-center px-3.5 bg-[#713448] text-[#F5EFE5] border-y-[1.5px] border-r-[1.5px] border-[#C6AC7E] hover:bg-[#D2B77F] hover:text-[#24151A] transition-colors"
                >
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>

              <a
                href="#projects"
                className="group inline-flex items-center gap-2.5 px-6 py-3.5 text-xs uppercase tracking-[0.2em] btn-outline-light"
              >
                <span>Selected Works</span>
                <ArrowDownRight className="w-4 h-4 text-[#713448] group-hover:text-[#D2B77F] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>
            </motion.div>

            {/* Minimal Editorial Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.72, ease: EASE_EDITORIAL }}
              className="mt-9 pt-6 border-t-[1.5px] border-[#B69A68]/65 w-full max-w-lg flex flex-wrap items-center gap-x-6 gap-y-3"
            >
              {SOCIAL_LINKS.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#393036] hover:text-[#541F32] transition-colors"
                >
                  <span className="w-8 h-8 flex items-center justify-center border-[1.5px] border-[#B69A68] text-[#541F32] bg-[#F5EFE5] group-hover:bg-[#541F32] group-hover:text-[#D2B77F] group-hover:border-[#C6AC7E] group-hover:scale-105 group-hover:shadow-[0_0_10px_rgba(198,172,126,0.3)] transition-all duration-300">
                    <Icon className="w-4 h-4 stroke-[1.75]" />
                  </span>
                  <span className="relative">
                    {label}
                    <span className="block h-[1.5px] bg-[#713448] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#713448] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </a>
              ))}
            </motion.div>
          </div>

          {/* RIGHT SIDE (~45%) — EDITORIAL PORTRAIT COMPOSITION */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.95, delay: 0.28, ease: EASE_EDITORIAL }}
            className="order-2 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[360px] sm:max-w-[420px] lg:max-w-[465px]">
              {/* Delicate offset architectural gold hairline frame behind portrait */}
              <div
                aria-hidden="true"
                className="pointer-events-none hidden sm:block absolute -top-3.5 -right-3.5 bottom-3.5 left-3.5 border-[1.5px] border-[#A88955]/70"
              />

              {/* Main Portrait Frame with Luminous Champagne-Gold Border & Corner Ticks */}
              <GoldCornerFrame
                dark={false}
                cornerSize={16}
                className="relative bg-[#E9DFD0] p-2.5 sm:p-3 shadow-[0_26px_65px_-28px_rgba(16,16,16,0.32)] group"
              >
                <div className="relative aspect-[15/16] w-full overflow-hidden bg-[#E9DFD0]">
                  <motion.img
                    src={heroPortrait?.src || '/assets/profile/divya-portrait.jpg'}
                    alt={heroPortrait?.alt || PERSONAL_INFO.fullName}
                    initial={{ scale: 1.045, opacity: 0.85 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 1.15, delay: 0.32, ease: EASE_EDITORIAL }}
                    className="w-full h-full object-cover object-top select-none transition-transform duration-700 group-hover:scale-[1.025]"
                  />

                  {/* Subtle perimeter blending into warm sand beige without altering facial clarity */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{
                      boxShadow: 'inset 0 0 28px 8px rgba(233, 223, 208, 0.52)',
                    }}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#E9DFD0]/45 via-[#E9DFD0]/12 to-transparent"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-[#E9DFD0]/30 to-transparent"
                  />
                </div>

                {/* Understated Editorial Frame Footer Strip */}
                <div className="pt-3 pb-0.5 px-1 flex items-center justify-between gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#541F32]">
                  <span>{PERSONAL_INFO.shortName}</span>
                  <span className="text-[#713448]">{PERSONAL_INFO.timeline}</span>
                </div>
              </GoldCornerFrame>

              {/* Editorial Circular Monogram Seal */}
              <motion.div
                initial={{ opacity: 0, scale: 0.88 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.9, delay: 0.58, ease: EASE_EDITORIAL }}
                className="hidden sm:block absolute -bottom-11 -left-11 z-20 rounded-full bg-[#F5EFE5]/95 backdrop-blur-[2px] p-1 border-[1.5px] border-[#B69A68] shadow-[0_0_12px_rgba(198,172,126,0.28)]"
              >
                <CircularSeal
                  monogram="SD"
                  ringText="AI ENGINEER • GENERATIVE AI • FULL-STACK • 2026 • "
                />
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* BOTTOM SCROLL-DOWN INDICATOR & LOCATION META */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.85 }}
          className="pt-5 border-t-[1.5px] border-[#B69A68]/65 flex items-center justify-between gap-4"
        >
          <span className="label-micro text-[#51434A]">
            {PERSONAL_INFO.location}
          </span>

          <a
            href="#about"
            className="group inline-flex items-center gap-3 label-micro text-[#541F32] hover:text-[#713448] transition-colors"
            aria-label="Scroll down to About Me section"
          >
            <span>Scroll to Explore</span>
            <span className="relative flex items-center justify-center w-6 h-8 border-[1.5px] border-[#B69A68] rounded-full overflow-hidden">
              <motion.span
                animate={{ y: [-4, 5, -4], opacity: [0.45, 1, 0.45] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                className="w-[2px] h-2.5 bg-[#541F32] rounded-full"
              />
            </span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
