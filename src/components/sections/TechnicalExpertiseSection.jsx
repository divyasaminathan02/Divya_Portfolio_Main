import { useMemo, useState } from 'react';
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
  Sparkles,
  Layers,
  X,
} from 'lucide-react';
import {
  SKILLS_SECTION_META,
  TECHNICAL_EXPERTISE,
  FEATURED_SKILL_NAMES,
  SKILL_DESCRIPTIONS,
} from '../../data/skills';
import { DiamondSparkle, EditorialReveal } from '../ui/EditorialPrimitives';
import { TechIcon } from '../ui/TechIcons';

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

const CLEAN_CATEGORY_LABELS = {
  programming: 'Programming Languages',
  frontend: 'Frontend Development',
  backend: 'Backend Development',
  'ai-ml-genai': 'AI & Generative AI',
  databases: 'Databases',
  tools: 'Developer Tools',
  'cloud-devops': 'Cloud & DevOps',
  'core-cs': 'Core Computer Science',
};

export default function TechnicalExpertiseSection() {
  const [activeCategoryId, setActiveCategoryId] = useState(TECHNICAL_EXPERTISE[0].id);
  const [inspectedSkill, setInspectedSkill] = useState(null);

  // Dynamically computed summary metrics directly from skills.js (no invented numbers)
  const { totalCategories, totalUniqueSkills, skillToCategoryMap } = useMemo(() => {
    const map = new Map();
    const unique = new Set();
    TECHNICAL_EXPERTISE.forEach((cat) => {
      const label = CLEAN_CATEGORY_LABELS[cat.id] || cat.category;
      cat.items.forEach((skill) => {
        unique.add(skill);
        if (!map.has(skill)) {
          map.set(skill, { id: cat.id, label });
        }
      });
    });
    return {
      totalCategories: TECHNICAL_EXPERTISE.length,
      totalUniqueSkills: unique.size,
      skillToCategoryMap: map,
    };
  }, []);

  // Verified Featured Technologies filtered strictly against skills.js
  const featuredTechnologies = useMemo(() => {
    return FEATURED_SKILL_NAMES.filter((name) => skillToCategoryMap.has(name)).map((name) => {
      const catInfo = skillToCategoryMap.get(name);
      return {
        name,
        categoryId: catInfo.id,
        categoryLabel: catInfo.label,
        description:
          SKILL_DESCRIPTIONS[name] ||
          `Core technology applied across ${catInfo.label.toLowerCase()} workflows.`,
      };
    });
  }, [skillToCategoryMap]);

  const activeCategory =
    TECHNICAL_EXPERTISE.find((cat) => cat.id === activeCategoryId) || TECHNICAL_EXPERTISE[0];
  const activeCategoryLabel =
    CLEAN_CATEGORY_LABELS[activeCategory.id] || activeCategory.category;
  const ActiveCategoryIcon = ICON_MAP[activeCategory.iconKey] || Code2;

  return (
    <section
      id="expertise"
      className="relative bg-[#F5EFE5] text-[#382B29] py-24 sm:py-28 border-y border-[#C6AC7E]/75 overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* =================================================================
            A. SECTION HERO — INTRODUCTION + CSS TECH ARCHITECTURAL ACCENT
           ================================================================= */}
        <EditorialReveal>
          <div className="flex items-center gap-4 mb-6">
            <span className="label-micro text-[#79465A] shrink-0">
              06 — {SKILLS_SECTION_META.eyebrow}
            </span>
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.9, ease: EASE }}
              style={{ transformOrigin: '0% 50%' }}
              className="gold-hairline-left flex-1"
            />
            <DiamondSparkle className="w-2.5 h-2.5 text-[#C6AC7E] shrink-0" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center mb-14 sm:mb-16">
            <div className="lg:col-span-7">
              <h2 className="font-monument text-4xl sm:text-5xl lg:text-[56px] font-normal tracking-[-0.015em] leading-[1.04] text-[#542638]">
                {SKILLS_SECTION_META.heading}
              </h2>
              <p className="mt-5 text-base sm:text-[17px] text-[#382B29] leading-[1.82] max-w-2xl border-l-2 border-[#C6AC7E] pl-5">
                {SKILLS_SECTION_META.introduction}
              </p>
            </div>

            {/* Pure CSS Technology-Inspired Architectural Summary Block (Zero Stock Images) */}
            <div className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-[8px] bg-gradient-to-br from-[#542638] to-[#40202E] text-[#F5EFE5] p-6 sm:p-7 border-[1.5px] border-[#C6AC7E] shadow-[0_18px_40px_-20px_rgba(64,32,46,0.45)]">
                {/* Subtle CSS architectural line accents */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 right-0 w-36 h-36 border-b border-l border-[#C6AC7E]/25 rounded-bl-[80px]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-4 right-5 flex items-center gap-1.5 opacity-45"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D2B77F]" />
                  <span className="w-8 h-[1px] bg-[#C6AC7E]" />
                  <span className="w-1.5 h-1.5 rotate-45 bg-[#D2B77F]" />
                </div>

                <div className="relative z-10">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#D2B77F] pb-4 border-b border-[#C6AC7E]/35">
                    <Layers className="w-4 h-4 shrink-0" />
                    <span>Toolkit Overview</span>
                  </div>

                  <div className="mt-5 grid grid-cols-2 gap-5">
                    <div>
                      <span className="font-monument text-4xl sm:text-5xl text-[#D2B77F] leading-none block">
                        {String(totalCategories).padStart(2, '0')}
                      </span>
                      <span className="mt-1.5 block text-xs uppercase tracking-[0.16em] text-[#E9DFD0]">
                        Knowledge Domains
                      </span>
                    </div>
                    <div className="border-l border-[#C6AC7E]/35 pl-5">
                      <span className="font-monument text-4xl sm:text-5xl text-[#F5EFE5] leading-none block">
                        {totalUniqueSkills}
                      </span>
                      <span className="mt-1.5 block text-xs uppercase tracking-[0.16em] text-[#E9DFD0]">
                        Verified Skills
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </EditorialReveal>

        {/* =================================================================
            B. FEATURED TECHNOLOGIES SHOWCASE (LARGER EDITORIAL CARDS)
           ================================================================= */}
        <EditorialReveal delay={0.04} className="mb-14 sm:mb-16">
          <div className="flex flex-wrap items-end justify-between gap-3 mb-6">
            <div>
              <span className="label-micro text-[#79465A] flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5 text-[#C6AC7E]" />
                <span>Core Stack Highlights</span>
              </span>
              <h3 className="mt-1.5 font-editorial text-3xl sm:text-[34px] font-semibold text-[#542638] leading-tight">
                Featured Technologies
              </h3>
            </div>
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#5A4A47]">
              {featuredTechnologies.length} Core Technologies · Click any card for details
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
            {featuredTechnologies.map((tech, idx) => {
              const isSelected =
                inspectedSkill?.name === tech.name && inspectedSkill?.source === 'featured';
              const isHighlightBand = idx < 2; // Subtle visual rhythm on lead cards
              return (
                <motion.button
                  key={tech.name}
                  type="button"
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.26, ease: EASE }}
                  onClick={() => {
                    setInspectedSkill(
                      isSelected ? null : { ...tech, source: 'featured' }
                    );
                    setActiveCategoryId(tech.categoryId);
                  }}
                  className={`group text-left rounded-[6px] p-5 border-[1.5px] transition-all duration-300 cursor-pointer flex flex-col justify-between ${
                    isSelected
                      ? 'bg-[#542638] text-[#F5EFE5] border-[#D2B77F] shadow-[0_16px_34px_-16px_rgba(64,32,46,0.45)]'
                      : isHighlightBand
                        ? 'bg-[#542638] text-[#F5EFE5] border-[#C6AC7E] hover:border-[#D2B77F] shadow-[0_14px_30px_-18px_rgba(64,32,46,0.42)]'
                        : 'bg-[#E9DFD0] text-[#382B29] border-[#C6AC7E]/80 hover:border-[#C6AC7E] hover:bg-[#F5EFE5] shadow-[0_10px_24px_-18px_rgba(64,32,46,0.16)]'
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <span
                        className={`w-11 h-11 shrink-0 rounded-[5px] flex items-center justify-center border transition-colors duration-300 ${
                          isSelected || isHighlightBand
                            ? 'bg-[#40202E] border-[#C6AC7E] text-[#D2B77F]'
                            : 'bg-[#F5EFE5] border-[#C6AC7E]/85 text-[#542638] group-hover:bg-[#542638] group-hover:text-[#D2B77F] group-hover:border-[#C6AC7E]'
                        }`}
                      >
                        <TechIcon name={tech.name} className="w-5 h-5" />
                      </span>

                      <span
                        className={`text-[10.5px] font-semibold uppercase tracking-[0.15em] px-2.5 py-1 rounded-[4px] border ${
                          isSelected || isHighlightBand
                            ? 'bg-[#40202E]/90 border-[#C6AC7E]/50 text-[#D2B77F]'
                            : 'bg-[#F5EFE5] border-[#C6AC7E]/65 text-[#79465A]'
                        }`}
                      >
                        {tech.categoryLabel.split(' ')[0]}
                      </span>
                    </div>

                    <h4
                      className={`mt-4 font-editorial text-2xl font-semibold leading-snug ${
                        isSelected || isHighlightBand ? 'text-[#F5EFE5]' : 'text-[#542638]'
                      }`}
                    >
                      {tech.name}
                    </h4>

                    <p
                      className={`mt-1.5 text-sm leading-relaxed ${
                        isSelected || isHighlightBand ? 'text-[#E9DFD0]' : 'text-[#5A4A47]'
                      }`}
                    >
                      {tech.description}
                    </p>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </EditorialReveal>

        {/* =================================================================
            C & D. INTERACTIVE CATEGORY NAVIGATION + FILTERED TECHNOLOGY GRID
           ================================================================= */}
        <EditorialReveal delay={0.07}>
          <div className="bg-[#E9DFD0] rounded-[8px] border-[1.5px] border-[#C6AC7E] p-6 sm:p-8 lg:p-10 shadow-[0_14px_34px_-20px_rgba(64,32,46,0.18)]">
            <div className="flex flex-wrap items-end justify-between gap-3 mb-6">
              <div>
                <span className="label-micro text-[#79465A]">Explore by Domain</span>
                <h3 className="mt-1 font-editorial text-3xl font-semibold text-[#542638]">
                  Complete Skillset Directory
                </h3>
              </div>
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#5A4A47]">
                Select any category to inspect every verified skill
              </span>
            </div>

            {/* Horizontal Pill-Style Category Navigation (Horizontally Scrollable on Mobile) */}
            <div
              role="tablist"
              aria-label="Technical skill categories"
              className="flex items-center gap-2.5 overflow-x-auto pb-3 lg:flex-wrap lg:overflow-visible border-b border-[#C6AC7E]/60 mb-8"
            >
              {TECHNICAL_EXPERTISE.map((cat) => {
                const isActive = cat.id === activeCategoryId;
                const Icon = ICON_MAP[cat.iconKey] || Code2;
                const label = CLEAN_CATEGORY_LABELS[cat.id] || cat.category;

                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      setActiveCategoryId(cat.id);
                      setInspectedSkill(null);
                    }}
                    className={`relative shrink-0 inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full text-xs font-semibold uppercase tracking-[0.13em] border-[1.5px] transition-all duration-300 cursor-pointer ${
                      isActive
                        ? 'bg-[#542638] text-[#F5EFE5] border-[#C6AC7E] shadow-[0_8px_20px_-10px_rgba(64,32,46,0.45)]'
                        : 'bg-[#F5EFE5] text-[#542638] border-[#C6AC7E]/75 hover:border-[#542638] hover:bg-[#E3D6C4]'
                    }`}
                  >
                    <Icon
                      className={`w-3.5 h-3.5 shrink-0 ${
                        isActive ? 'text-[#D2B77F]' : 'text-[#79465A]'
                      }`}
                    />
                    <span>{label}</span>
                    <span
                      className={`px-1.5 py-0.5 rounded-full text-[11px] leading-none ${
                        isActive
                          ? 'bg-[#40202E] text-[#D2B77F]'
                          : 'bg-[#E9DFD0] text-[#663448]'
                      }`}
                    >
                      {cat.items.length}
                    </span>

                    {isActive && (
                      <motion.span
                        layoutId="activeTechCategoryUnderline"
                        transition={{ type: 'spring', stiffness: 340, damping: 32 }}
                        className="absolute -bottom-[13px] left-4 right-4 h-[2px] bg-[#C6AC7E] hidden lg:block"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Active Category Header + Animated Interactive Technology Cards */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: EASE }}
              >
                <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                  <div className="flex items-center gap-3.5">
                    <span className="w-10 h-10 shrink-0 rounded-[5px] bg-[#542638] text-[#D2B77F] flex items-center justify-center">
                      <ActiveCategoryIcon className="w-5 h-5 stroke-[1.6]" />
                    </span>
                    <div>
                      <h4 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#542638] leading-tight">
                        {activeCategoryLabel}
                      </h4>
                      <p className="text-sm text-[#5A4A47] mt-0.5">
                        {activeCategory.tagline}
                      </p>
                    </div>
                  </div>
                  <span className="px-3.5 py-1.5 rounded-[4px] bg-[#F5EFE5] border border-[#C6AC7E] text-xs font-semibold uppercase tracking-[0.16em] text-[#542638]">
                    {activeCategory.items.length}{' '}
                    {activeCategory.items.length === 1 ? 'Technology' : 'Technologies'}
                  </span>
                </div>

                {/* Responsive Interactive Cards for Active Category */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
                  {activeCategory.items.map((skill, idx) => {
                    const desc =
                      SKILL_DESCRIPTIONS[skill] ||
                      `Applied in ${activeCategoryLabel.toLowerCase()} engineering workflows.`;
                    const isDetailOpen =
                      inspectedSkill?.name === skill &&
                      inspectedSkill?.source === activeCategory.id;

                    return (
                      <motion.button
                        key={skill}
                        type="button"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.28, delay: idx * 0.03, ease: EASE }}
                        whileHover={{ y: -3 }}
                        onClick={() =>
                          setInspectedSkill(
                            isDetailOpen
                              ? null
                              : {
                                  name: skill,
                                  categoryLabel: activeCategoryLabel,
                                  description: desc,
                                  source: activeCategory.id,
                                }
                          )
                        }
                        className={`group text-left rounded-[6px] p-5 border-[1.5px] transition-all duration-300 cursor-pointer flex flex-col justify-between ${
                          isDetailOpen
                            ? 'bg-[#542638] text-[#F5EFE5] border-[#D2B77F] shadow-[0_14px_30px_-14px_rgba(64,32,46,0.4)]'
                            : 'bg-[#F5EFE5] text-[#382B29] border-[#C6AC7E]/80 hover:border-[#C6AC7E] hover:shadow-[0_12px_26px_-16px_rgba(64,32,46,0.22)]'
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between gap-3">
                            <span
                              className={`w-10 h-10 shrink-0 rounded-[5px] flex items-center justify-center border transition-colors duration-300 ${
                                isDetailOpen
                                  ? 'bg-[#40202E] border-[#D2B77F] text-[#D2B77F]'
                                  : 'bg-[#E9DFD0] border-[#C6AC7E]/80 text-[#542638] group-hover:bg-[#542638] group-hover:text-[#D2B77F] group-hover:border-[#C6AC7E]'
                              }`}
                            >
                              <TechIcon name={skill} className="w-5 h-5" />
                            </span>

                            <span
                              className={`text-[10.5px] font-semibold uppercase tracking-[0.16em] ${
                                isDetailOpen ? 'text-[#D2B77F]' : 'text-[#79465A]'
                              }`}
                            >
                              {activeCategory.shortLabel}
                            </span>
                          </div>

                          <h5
                            className={`mt-4 font-editorial text-2xl font-semibold leading-snug ${
                              isDetailOpen ? 'text-[#F5EFE5]' : 'text-[#542638]'
                            }`}
                          >
                            {skill}
                          </h5>

                          <p
                            className={`mt-1.5 text-sm leading-relaxed ${
                              isDetailOpen ? 'text-[#E9DFD0]' : 'text-[#5A4A47]'
                            }`}
                          >
                            {desc}
                          </p>
                        </div>
                      </motion.button>
                    );
                  })}
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Optional Interactive Technology Detail Popover Banner */}
            <AnimatePresence>
              {inspectedSkill && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.24, ease: EASE }}
                  className="mt-6 p-5 rounded-[6px] bg-[#40202E] text-[#F5EFE5] border border-[#C6AC7E] flex flex-wrap items-start justify-between gap-4"
                >
                  <div className="flex items-start gap-3.5 max-w-3xl">
                    <span className="w-10 h-10 shrink-0 rounded-[5px] bg-[#542638] border border-[#D2B77F] text-[#D2B77F] flex items-center justify-center mt-0.5">
                      <TechIcon name={inspectedSkill.name} className="w-5 h-5" />
                    </span>
                    <div>
                      <span className="label-micro text-[#D2B77F] block">
                        {inspectedSkill.categoryLabel}
                      </span>
                      <p className="mt-1 font-editorial text-2xl text-[#F5EFE5]">
                        {inspectedSkill.name}
                      </p>
                      <p className="mt-1 text-sm text-[#E9DFD0] leading-relaxed">
                        {inspectedSkill.description}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setInspectedSkill(null)}
                    aria-label="Close technology detail"
                    className="p-2 btn-outline-dark cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </EditorialReveal>

        {/* =================================================================
            E. COMPACT CLOSING STATEMENT
           ================================================================= */}
        <EditorialReveal delay={0.08}>
          <div className="mt-12 pt-8 border-t border-[#C6AC7E]/55 flex flex-wrap items-center justify-center gap-3 text-center">
            <DiamondSparkle className="w-2.5 h-2.5 text-[#C6AC7E] shrink-0" />
            <p className="font-editorial italic text-2xl sm:text-[26px] text-[#542638]">
              {SKILLS_SECTION_META.closingStatement}
            </p>
            <DiamondSparkle className="w-2.5 h-2.5 text-[#C6AC7E] shrink-0" />
          </div>
        </EditorialReveal>
      </div>
    </section>
  );
}
