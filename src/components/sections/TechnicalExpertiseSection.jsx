import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Code2,
  Layout,
  Server,
  Cpu,
  Database,
  Wrench,
  Cloud,
  BookOpen,
  Grid,
  Sparkles,
} from 'lucide-react';
import { SKILLS_SECTION_META, TECHNICAL_EXPERTISE } from '../../data/skills';
import {
  DiamondSparkle,
  EditorialReveal,
  GoldCornerFrame,
} from '../ui/EditorialPrimitives';

const EASE = [0.22, 1, 0.36, 1];

const ICON_MAP = {
  code: Code2,
  layout: Layout,
  server: Server,
  cpu: Cpu,
  database: Database,
  wrench: Wrench,
  cloud: Cloud,
  book: BookOpen,
};

export default function TechnicalExpertiseSection() {
  const [activeId, setActiveId] = useState(TECHNICAL_EXPERTISE[0].id);
  const [showFullMatrix, setShowFullMatrix] = useState(false);

  const activeCategory =
    TECHNICAL_EXPERTISE.find((cat) => cat.id === activeId) || TECHNICAL_EXPERTISE[0];
  const programmingLanguages = TECHNICAL_EXPERTISE[0].items;
  const ActiveIcon = ICON_MAP[activeCategory.iconKey] || Code2;

  return (
    <section
      id="expertise"
      className="relative bg-[#E3D6C4] text-[#171511] py-24 sm:py-32 overflow-x-clip"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 editorial-grain opacity-50"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* SECTION MASTHEAD */}
        <EditorialReveal>
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-4 flex-1 min-w-[200px]">
              <span className="label-micro text-[#806B43] shrink-0">
                06 — {SKILLS_SECTION_META.eyebrow}
              </span>
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.95, ease: EASE }}
                style={{ transformOrigin: '0% 50%' }}
                className="gold-hairline-left flex-1"
              />
            </div>
            <DiamondSparkle className="w-2.5 h-2.5 text-[#B69A68] shrink-0" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end mb-14">
            <div className="lg:col-span-7">
              <h2 className="font-monument uppercase text-4xl sm:text-5xl lg:text-6xl font-normal tracking-[-0.015em] leading-[1.02] text-[#171511]">
                {SKILLS_SECTION_META.heading}
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm sm:text-[15px] text-[#39342C] leading-[1.82] border-l-2 border-[#C6AC7E]/75 pl-5">
                {SKILLS_SECTION_META.introduction}
              </p>
            </div>
          </div>
        </EditorialReveal>

        {/* =================================================================
            MONUMENTAL TYPOGRAPHIC RIBBON — PROGRAMMING LANGUAGES
           ================================================================= */}
        <EditorialReveal delay={0.04} className="mb-12 sm:mb-16">
          <div className="py-7 sm:py-9 border-y border-[#D2B77F]/90">
            <div className="flex items-center justify-between gap-3 mb-5">
              <span className="label-micro text-[#806B43]">Core Programming Languages</span>
              <span className="text-xs uppercase tracking-[0.2em] text-[#39342C]">
                Foundation
              </span>
            </div>

            <div className="flex flex-wrap items-baseline gap-x-6 sm:gap-x-10 gap-y-3">
              {programmingLanguages.map((lang, i) => (
                <div key={lang} className="flex items-baseline gap-6 sm:gap-10">
                  <motion.span
                    whileHover={{ y: -3 }}
                    transition={{ duration: 0.28, ease: EASE }}
                    onClick={() => setActiveId('programming')}
                    className="font-monument text-3xl sm:text-5xl lg:text-[54px] font-normal text-[#171511] hover:text-[#B69A68] transition-colors cursor-pointer select-none leading-none"
                  >
                    {lang}
                  </motion.span>
                  {i < programmingLanguages.length - 1 && (
                    <DiamondSparkle className="w-2 h-2 text-[#B69A68]/75 self-center shrink-0" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </EditorialReveal>

        {/* =================================================================
            INTERACTIVE DARK EDITORIAL SKILLS STAGE (NO PROGRESS BARS!)
           ================================================================= */}
        <EditorialReveal delay={0.07}>
          <GoldCornerFrame
            dark
            cornerSize={16}
            className="bg-[#292722] text-[#F5EFE5] p-6 sm:p-10 lg:p-12 shadow-[0_30px_85px_-34px_rgba(16,16,16,0.55)]"
          >
            {/* Stage Top Control Row */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#D2B77F]/75 mb-8">
              <div className="flex items-center gap-2.5">
                <Sparkles className="w-4 h-4 text-[#D2B77F] stroke-[1.5]" />
                <span className="label-micro text-[#D2B77F]">
                  Interactive Domain Explorer · 08 Categories
                </span>
              </div>

              <button
                type="button"
                onClick={() => setShowFullMatrix((prev) => !prev)}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs uppercase tracking-[0.18em] btn-outline-dark cursor-pointer"
              >
                <Grid className="w-3.5 h-3.5 text-[#D2B77F]" />
                <span>{showFullMatrix ? 'Interactive Explorer' : 'View Complete Index'}</span>
              </button>
            </div>

            {!showFullMatrix ? (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
                {/* Left 5 Cols: Elegant Category Navigation */}
                <div className="lg:col-span-5 divide-y divide-[#D2B77F]/55 border-y border-[#D2B77F]/70">
                  {TECHNICAL_EXPERTISE.map((cat) => {
                    const isActive = cat.id === activeId;
                    const Icon = ICON_MAP[cat.iconKey] || Code2;
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => setActiveId(cat.id)}
                        className={`relative w-full text-left py-4 px-3 sm:px-4 flex items-center justify-between gap-3 transition-colors cursor-pointer group ${
                          isActive ? 'bg-[#363129]' : 'hover:bg-[#363129]/75'
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="activeSkillCategoryBar"
                            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
                            className="absolute left-0 top-0 bottom-0 w-[2px] bg-[#C6AC7E]"
                          />
                        )}

                        <div className="flex items-center gap-3.5 min-w-0">
                          <span
                            className={`font-editorial text-2xl leading-none shrink-0 ${
                              isActive ? 'text-[#D2B77F]' : 'text-[#B69A68]/50'
                            }`}
                          >
                            {cat.index}
                          </span>
                          <Icon
                            className={`w-4 h-4 shrink-0 stroke-[1.5] ${
                              isActive ? 'text-[#D2B77F]' : 'text-[#E8DFD1] group-hover:text-[#D2B77F]'
                            }`}
                          />
                          <span
                            className={`text-xs sm:text-[13px] uppercase tracking-[0.15em] truncate ${
                              isActive ? 'text-[#F5EFE5] font-medium' : 'text-[#E8DFD1] group-hover:text-[#F5EFE5]'
                            }`}
                          >
                            {cat.category}
                          </span>
                        </div>

                        <span className="text-xs tracking-[0.16em] text-[#D2B77F]/75 shrink-0">
                          {String(cat.items.length).padStart(2, '0')}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Right 7 Cols: Animated Floating Technology Display */}
                <div className="lg:col-span-7 flex flex-col justify-between min-h-[360px]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeCategory.id}
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.36, ease: EASE }}
                      className="h-full flex flex-col justify-between bg-[#312820] border-[1.5px] border-[#D2B77F]/80 p-6 sm:p-9 shadow-[0_0_12px_rgba(210,183,127,0.18)]"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-3 pb-5 border-b border-[#D2B77F]/75">
                          <div className="flex items-center gap-3">
                            <span className="w-9 h-9 flex items-center justify-center border-[1.5px] border-[#D2B77F]/75 bg-[#292722] text-[#D2B77F]">
                              <ActiveIcon className="w-4 h-4 stroke-[1.5]" />
                            </span>
                            <span className="label-micro text-[#D2B77F]">
                              Domain {activeCategory.index}
                            </span>
                          </div>
                          <span className="text-xs uppercase tracking-[0.2em] text-[#E8DFD1]">
                            {activeCategory.items.length} Technologies
                          </span>
                        </div>

                        <h3 className="mt-6 font-editorial text-3xl sm:text-4xl font-light text-[#F5EFE5] leading-tight">
                          {activeCategory.category}
                        </h3>
                        <p className="mt-2.5 text-sm text-[#E8DFD1] leading-relaxed max-w-xl">
                          {activeCategory.tagline}
                        </p>

                        {/* Floating Editorial Technology Labels */}
                        <div className="mt-8 flex flex-wrap gap-3">
                          {activeCategory.items.map((tech, idx) => (
                            <motion.div
                              key={tech}
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{
                                duration: 0.35,
                                delay: idx * 0.035,
                                ease: EASE,
                              }}
                              whileHover={{ y: -3 }}
                              className="px-4 py-2.5 bg-[#49382C] text-[#F5EFE5] text-xs sm:text-[13px] font-semibold tracking-[0.12em] uppercase gold-border-dark hover:bg-[#D2B77F] hover:text-[#171511] transition-colors cursor-default"
                            >
                              {tech}
                            </motion.div>
                          ))}
                        </div>
                      </div>

                      <div className="mt-9 pt-5 border-t border-[#D2B77F]/70 flex items-center justify-between text-xs uppercase tracking-[0.2em] text-[#E8DFD1]">
                        <span>Verified from Latest Resume &amp; Projects</span>
                        <DiamondSparkle className="w-2.5 h-2.5 text-[#D2B77F]" />
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            ) : (
              /* Full 8-Domain Editorial Index Matrix */
              <div className="divide-y divide-[#D2B77F]/55">
                {TECHNICAL_EXPERTISE.map((domain) => (
                  <div
                    key={domain.id}
                    className="py-6 grid grid-cols-1 lg:grid-cols-12 gap-5 items-start"
                  >
                    <div className="lg:col-span-5 flex items-baseline gap-4">
                      <span className="font-editorial text-3xl text-[#D2B77F] leading-none">
                        {domain.index}
                      </span>
                      <div>
                        <h3 className="font-editorial text-2xl text-[#F5EFE5] font-light">
                          {domain.category}
                        </h3>
                        <p className="text-xs text-[#E8DFD1] mt-1">{domain.tagline}</p>
                      </div>
                    </div>

                    <div className="lg:col-span-7 flex flex-wrap gap-2">
                      {domain.items.map((skill) => (
                        <span
                          key={skill}
                          className="px-3 py-1.5 text-xs uppercase tracking-[0.13em] text-[#F5EFE5] bg-[#363129] border-[1.5px] border-[#D2B77F]/85"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </GoldCornerFrame>
        </EditorialReveal>
      </div>
    </section>
  );
}
