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
  Grid,
  Sparkles,
  Orbit,
} from 'lucide-react';
import { SKILLS_SECTION_META, TECHNICAL_EXPERTISE } from '../../data/skills';
import {
  DiamondSparkle,
  EditorialReveal,
  EditorialWatermark,
  FolioTag,
  GoldCornerFrame,
} from '../ui/EditorialPrimitives';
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

/**
 * Computes clean, non-overlapping elliptical orbital coordinates (in % of a 1000x560 canvas)
 * around the central editorial typography medallion.
 */
function computeOrbitNodes(items) {
  const count = items.length;
  if (count === 0) return [];

  // Special balanced layouts for small counts (2 items like Cloud & DevOps: AWS, Docker)
  if (count === 2) {
    return [
      { label: items[0], x: 18, y: 50 },
      { label: items[1], x: 82, y: 50 },
    ];
  }

  if (count === 4) {
    return [
      { label: items[0], x: 18, y: 26 },
      { label: items[1], x: 82, y: 26 },
      { label: items[2], x: 18, y: 74 },
      { label: items[3], x: 82, y: 74 },
    ];
  }

  const rx = count >= 8 ? 41 : 38;
  const ry = count >= 8 ? 39 : 36;
  const startAngle = -Math.PI / 2;

  return items.map((label, idx) => {
    const angle = startAngle + (idx / count) * Math.PI * 2;
    const x = 50 + Math.cos(angle) * rx;
    const y = 50 + Math.sin(angle) * ry;
    return { label, x, y };
  });
}

// Signature recognizable technologies strictly sourced from TECHNICAL_EXPERTISE
const SIGNATURE_ORBIT_PREVIEW = [
  'Python',
  'React.js',
  'Node.js',
  'FastAPI',
  'LangChain',
  'MongoDB',
  'AWS',
  'Docker',
  'Java',
  'C++',
];

export default function TechnicalExpertiseSection() {
  const [activeId, setActiveId] = useState('ai-ml-genai');
  const [hoveredTech, setHoveredTech] = useState(null);
  const [showFullMatrix, setShowFullMatrix] = useState(false);

  const activeCategory =
    TECHNICAL_EXPERTISE.find((cat) => cat.id === activeId) || TECHNICAL_EXPERTISE[0];
  const programmingLanguages = TECHNICAL_EXPERTISE[0].items;
  const ActiveIcon = ICON_MAP[activeCategory.iconKey] || Code2;

  const orbitNodes = useMemo(
    () => computeOrbitNodes(activeCategory.items),
    [activeCategory.items]
  );

  return (
    <section
      id="expertise"
      className="relative bg-[#E3D6C4] text-[#171511] py-24 sm:py-32 overflow-x-clip border-t-2 border-[#9E8050]"
    >
      {/* Subtle geometric lines, grain, and SD watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 editorial-geo-light opacity-65"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 editorial-grain opacity-50"
      />
      <EditorialWatermark
        text="SD"
        className="hidden lg:block absolute top-10 right-8 text-[clamp(10rem,18vw,17rem)]"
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
            <div className="flex items-center gap-3 shrink-0">
              <DiamondSparkle className="w-2.5 h-2.5 text-[#806B43]" />
              <FolioTag index="06" total="10" />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end mb-12 sm:mb-14">
            <div className="lg:col-span-7">
              <h2 className="font-monument uppercase text-4xl sm:text-5xl lg:text-[60px] font-normal tracking-[-0.015em] leading-[1.01] text-[#171511]">
                {SKILLS_SECTION_META.heading}
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-base sm:text-[17px] text-[#39342C] leading-[1.8] border-l-2 border-[#9E8050] pl-5">
                {SKILLS_SECTION_META.introduction}
              </p>
            </div>
          </div>
        </EditorialReveal>

        {/* =================================================================
            PART 1 — CORE PROGRAMMING LANGUAGES: SCULPTED ICON MEDALLION RIBBON
            (Replaces plain floating text with interactive icon cards)
           ================================================================= */}
        <EditorialReveal delay={0.04} className="mb-12 sm:mb-14">
          <div className="bg-[#E9DFD0] gold-border-fine p-5 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5 pb-3.5 border-b border-[#9E8050]/45">
              <div className="flex items-center gap-2.5">
                <Code2 className="w-4 h-4 text-[#806B43]" />
                <span className="label-micro text-[#806B43]">Core Programming Languages</span>
              </div>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#51493D]">
                Click any language to inspect domain
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
              {programmingLanguages.map((lang) => {
                const isLangActive =
                  activeId === 'programming' && (!hoveredTech || hoveredTech === lang);
                return (
                  <motion.button
                    key={lang}
                    type="button"
                    whileHover={{ y: -3 }}
                    transition={{ duration: 0.28, ease: EASE }}
                    onClick={() => {
                      setActiveId('programming');
                      setHoveredTech(lang);
                      setShowFullMatrix(false);
                    }}
                    className={`group flex items-center gap-3.5 px-4 py-3.5 text-left border-[1.5px] transition-all duration-300 cursor-pointer ${
                      isLangActive
                        ? 'bg-[#312820] text-[#F5EFE5] border-[#D2B77F] shadow-[0_0_12px_rgba(210,183,127,0.28)]'
                        : 'bg-[#E3D6C4] text-[#171511] border-[#9E8050]/80 hover:bg-[#312820] hover:text-[#F5EFE5] hover:border-[#D2B77F]'
                    }`}
                  >
                    <span
                      className={`w-9 h-9 shrink-0 flex items-center justify-center border transition-colors ${
                        isLangActive
                          ? 'bg-[#49382C] border-[#D2B77F] text-[#D2B77F]'
                          : 'bg-[#E9DFD0] border-[#9E8050] text-[#806B43] group-hover:bg-[#49382C] group-hover:border-[#D2B77F] group-hover:text-[#D2B77F]'
                      }`}
                    >
                      <TechIcon name={lang} className="w-4 h-4" />
                    </span>
                    <span className="font-monument text-xl sm:text-2xl tracking-tight leading-none">
                      {lang}
                    </span>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </EditorialReveal>

        {/* =================================================================
            PART 2 — INTERACTIVE TECHNOLOGY CONSTELLATION STAGE
            (Deep Espresso & Warm Charcoal Canvas + Orbital Gold Lines + Icons)
           ================================================================= */}
        <EditorialReveal delay={0.07}>
          <GoldCornerFrame
            dark
            cornerSize={18}
            className="relative overflow-hidden bg-[#292722] text-[#F5EFE5] p-5 sm:p-8 lg:p-11 shadow-[0_34px_92px_-32px_rgba(16,16,16,0.68)]"
          >
            {/* Subtle dark geometric grid + ambient warm radial aura */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 editorial-geo-dark opacity-75"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_62%_56%_at_50%_50%,rgba(210,183,127,0.12)_0%,rgba(49,40,32,0.35)_48%,rgba(41,39,34,0)_78%)]"
            />

            <div className="relative z-10">
              {/* Constellation Top Bar */}
              <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b-[1.5px] border-[#D2B77F]/60 mb-6">
                <div className="flex items-center gap-3">
                  <Orbit className="w-4 h-4 text-[#D2B77F] stroke-[1.6]" />
                  <span className="label-micro text-[#D2B77F]">
                    Interactive Technology Constellation · 08 Verified Domains
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setShowFullMatrix((prev) => !prev)}
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs uppercase tracking-[0.18em] btn-outline-dark cursor-pointer"
                >
                  <Grid className="w-3.5 h-3.5 text-[#D2B77F]" />
                  <span>{showFullMatrix ? 'Constellation View' : 'Complete 8-Domain Index'}</span>
                </button>
              </div>

              {!showFullMatrix ? (
                <>
                  {/* Floating Interactive Category Selector Rail (Horizontal scroll on mobile, wrapped row on desktop) */}
                  <div className="flex items-center gap-2.5 overflow-x-auto pb-2 lg:flex-wrap lg:overflow-visible mb-6">
                    {TECHNICAL_EXPERTISE.map((cat) => {
                      const isActive = cat.id === activeId;
                      const CatIcon = ICON_MAP[cat.iconKey] || Code2;
                      return (
                        <button
                          key={cat.id}
                          type="button"
                          onClick={() => {
                            setActiveId(cat.id);
                            setHoveredTech(null);
                          }}
                          className={`shrink-0 inline-flex items-center gap-2.5 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] border-[1.5px] transition-all duration-300 cursor-pointer ${
                            isActive
                              ? 'bg-[#D2B77F] text-[#171511] border-[#D2B77F] shadow-[0_0_14px_rgba(210,183,127,0.38)]'
                              : 'bg-[#363129] text-[#E8DFD1] border-[#D2B77F]/50 hover:bg-[#49382C] hover:border-[#D2B77F] hover:text-[#F5EFE5]'
                          }`}
                        >
                          <CatIcon
                            className={`w-3.5 h-3.5 ${
                              isActive ? 'text-[#171511]' : 'text-[#D2B77F]'
                            }`}
                          />
                          <span>
                            {cat.index} · {cat.shortLabel}
                          </span>
                          <span
                            className={`text-[11px] px-1.5 py-0.5 ${
                              isActive
                                ? 'bg-[#312820]/15 text-[#171511]'
                                : 'bg-[#292722] text-[#D2B77F]'
                            }`}
                          >
                            {cat.items.length}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* ===========================================================
                      DESKTOP INTERACTIVE ORBITAL CONSTELLATION (lg+)
                     =========================================================== */}
                  <div className="hidden lg:block relative w-full h-[560px] bg-[#312820]/85 border-[1.5px] border-[#D2B77F]/65 overflow-hidden shadow-[inset_0_0_60px_rgba(16,16,16,0.45)]">
                    {/* Decorative Concentric Gold Orbital Rings & Connecting Constellation Beams */}
                    <svg
                      viewBox="0 0 1000 560"
                      className="pointer-events-none absolute inset-0 w-full h-full"
                      aria-hidden="true"
                    >
                      {/* Outer Dashed Orbit */}
                      <ellipse
                        cx="500"
                        cy="280"
                        rx="410"
                        ry="218"
                        fill="none"
                        stroke="#D2B77F"
                        strokeOpacity="0.24"
                        strokeWidth="1.2"
                        strokeDasharray="5 8"
                      />
                      {/* Middle Orbit */}
                      <ellipse
                        cx="500"
                        cy="280"
                        rx="295"
                        ry="158"
                        fill="none"
                        stroke="#C6AC7E"
                        strokeOpacity="0.22"
                        strokeWidth="1"
                      />
                      {/* Inner Gold Ring */}
                      <circle
                        cx="500"
                        cy="280"
                        r="128"
                        fill="none"
                        stroke="#D2B77F"
                        strokeOpacity="0.34"
                        strokeWidth="1.2"
                      />
                      {/* Cardinal Crosshair Rules */}
                      <line
                        x1="40"
                        y1="280"
                        x2="960"
                        y2="280"
                        stroke="#D2B77F"
                        strokeOpacity="0.1"
                        strokeWidth="1"
                      />
                      <line
                        x1="500"
                        y1="28"
                        x2="500"
                        y2="532"
                        stroke="#D2B77F"
                        strokeOpacity="0.1"
                        strokeWidth="1"
                      />

                      {/* Dynamic Constellation Lines from Center Hub to Each Active Technology Node */}
                      {orbitNodes.map((node) => {
                        const nx = (node.x / 100) * 1000;
                        const ny = (node.y / 100) * 560;
                        const isLit = hoveredTech === node.label;
                        return (
                          <g key={`line-${activeCategory.id}-${node.label}`}>
                            <line
                              x1="500"
                              y1="280"
                              x2={nx}
                              y2={ny}
                              stroke={isLit ? '#D2B77F' : '#C6AC7E'}
                              strokeOpacity={isLit ? '0.9' : '0.32'}
                              strokeWidth={isLit ? '2' : '1.15'}
                              strokeDasharray={isLit ? 'none' : '3 5'}
                            />
                            <circle
                              cx={nx}
                              cy={ny}
                              r={isLit ? '4.5' : '2.8'}
                              fill="#D2B77F"
                              fillOpacity={isLit ? '1' : '0.65'}
                            />
                          </g>
                        );
                      })}
                    </svg>

                    {/* Corner Constellation Coordinates */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-4 left-5 text-[11px] uppercase tracking-[0.22em] text-[#D2B77F]/75"
                    >
                      Domain {activeCategory.index} / 08
                    </span>
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-4 right-5 text-[11px] uppercase tracking-[0.22em] text-[#D2C5AF]"
                    >
                      Hover nodes to illuminate pathways
                    </span>
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-4 left-5 text-[11px] uppercase tracking-[0.2em] text-[#D2C5AF]"
                    >
                      {activeCategory.items.length} Verified Technologies
                    </span>
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-4 right-5 text-[11px] uppercase tracking-[0.2em] text-[#D2B77F]/80"
                    >
                      SD · Tech Constellation
                    </span>

                    {/* CENTER TYPOGRAPHY HUB */}
                    <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-[268px]">
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={activeCategory.id}
                          initial={{ opacity: 0, scale: 0.92 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.92 }}
                          transition={{ duration: 0.35, ease: EASE }}
                          className="bg-[#292722]/96 backdrop-blur-sm border-2 border-[#D2B77F] shadow-[0_0_24px_rgba(210,183,127,0.28)] px-6 py-6 text-center"
                        >
                          <div className="w-11 h-11 mx-auto mb-3 bg-[#49382C] border-[1.5px] border-[#D2B77F] flex items-center justify-center text-[#D2B77F]">
                            {hoveredTech ? (
                              <TechIcon name={hoveredTech} className="w-5 h-5" />
                            ) : (
                              <ActiveIcon className="w-5 h-5 stroke-[1.6]" />
                            )}
                          </div>
                          <span className="label-micro text-[#D2B77F] block">
                            {hoveredTech ? 'Selected Technology' : `Domain ${activeCategory.index}`}
                          </span>
                          <h3 className="mt-1.5 font-monument uppercase text-xl text-[#F5EFE5] leading-snug">
                            {hoveredTech || activeCategory.shortLabel}
                          </h3>
                          <p className="mt-2 text-xs text-[#D2C5AF] leading-relaxed">
                            {hoveredTech ? activeCategory.category : activeCategory.tagline}
                          </p>
                        </motion.div>
                      </AnimatePresence>
                    </div>

                    {/* ORBITING RECOGNIZABLE TECHNOLOGY ICON NODES */}
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={`nodes-${activeCategory.id}`}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.32, ease: EASE }}
                        className="absolute inset-0 z-10"
                      >
                        {orbitNodes.map((node, idx) => {
                          const isHovered = hoveredTech === node.label;
                          const floatClass =
                            idx % 2 === 0 ? 'animate-float-gentle' : 'animate-float-gentle-alt';
                          return (
                            <motion.div
                              key={node.label}
                              initial={{ opacity: 0, scale: 0.78 }}
                              animate={{ opacity: 1, scale: 1 }}
                              transition={{
                                duration: 0.4,
                                delay: idx * 0.04,
                                ease: EASE,
                              }}
                              style={{
                                left: `${node.x}%`,
                                top: `${node.y}%`,
                              }}
                              className="absolute -translate-x-1/2 -translate-y-1/2"
                            >
                              <button
                                type="button"
                                onMouseEnter={() => setHoveredTech(node.label)}
                                onMouseLeave={() => setHoveredTech(null)}
                                onFocus={() => setHoveredTech(node.label)}
                                onBlur={() => setHoveredTech(null)}
                                className={`group ${floatClass} flex items-center gap-2.5 px-3.5 py-2.5 max-w-[215px] border-[1.5px] transition-all duration-300 cursor-pointer ${
                                  isHovered
                                    ? 'bg-[#D2B77F] text-[#171511] border-[#F5EFE5] shadow-[0_0_20px_rgba(210,183,127,0.52)] scale-105 z-30'
                                    : 'bg-[#49382C]/96 text-[#F5EFE5] border-[#D2B77F]/85 shadow-[0_12px_28px_-12px_rgba(0,0,0,0.75),0_0_10px_rgba(210,183,127,0.2)] hover:bg-[#D2B77F] hover:text-[#171511]'
                                }`}
                              >
                                <span
                                  className={`w-7 h-7 shrink-0 flex items-center justify-center border transition-colors ${
                                    isHovered
                                      ? 'bg-[#312820] border-[#312820] text-[#D2B77F]'
                                      : 'bg-[#312820] border-[#D2B77F]/70 text-[#D2B77F]'
                                  }`}
                                >
                                  <TechIcon name={node.label} className="w-4 h-4" />
                                </span>
                                <span className="text-xs font-semibold tracking-[0.06em] text-left leading-tight">
                                  {node.label}
                                </span>
                              </button>
                            </motion.div>
                          );
                        })}
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  {/* ===========================================================
                      MOBILE / TABLET CLEAN STACKED CONSTELLATION VIEW (< lg)
                     =========================================================== */}
                  <div className="lg:hidden bg-[#312820] border-[1.5px] border-[#D2B77F]/75 p-5 sm:p-7">
                    <div className="flex items-center gap-3.5 pb-4 border-b border-[#D2B77F]/55">
                      <span className="w-11 h-11 shrink-0 bg-[#49382C] border-[1.5px] border-[#D2B77F] flex items-center justify-center text-[#D2B77F]">
                        <ActiveIcon className="w-5 h-5" />
                      </span>
                      <div>
                        <span className="label-micro text-[#D2B77F] block">
                          Domain {activeCategory.index} · {activeCategory.items.length} Technologies
                        </span>
                        <h3 className="font-editorial text-2xl sm:text-3xl text-[#F5EFE5] leading-snug">
                          {activeCategory.category}
                        </h3>
                      </div>
                    </div>
                    <p className="mt-3 text-sm text-[#E8DFD1] leading-relaxed">
                      {activeCategory.tagline}
                    </p>
                    <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {activeCategory.items.map((tech) => (
                        <div
                          key={tech}
                          className="flex items-center gap-3 px-4 py-3 bg-[#49382C] border-[1.5px] border-[#D2B77F]/75 text-[#F5EFE5]"
                        >
                          <span className="w-8 h-8 shrink-0 bg-[#312820] border border-[#D2B77F]/70 flex items-center justify-center text-[#D2B77F]">
                            <TechIcon name={tech} className="w-4 h-4" />
                          </span>
                          <span className="text-sm font-medium">{tech}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* ===========================================================
                      LAYERED WARM BEIGE + DEEP WALNUT DETAIL STRIP BELOW CONSTELLATION
                     =========================================================== */}
                  <div className="mt-7 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                    {/* Left 5 Cols: Deep Walnut Domain Overview */}
                    <div className="lg:col-span-5 bg-[#49382C] border-[1.5px] border-[#D2B77F]/75 p-6 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between gap-2 pb-3.5 border-b border-[#D2B77F]/50">
                          <span className="label-micro text-[#D2B77F]">
                            Active Domain · {activeCategory.index}
                          </span>
                          <Sparkles className="w-4 h-4 text-[#D2B77F]" />
                        </div>
                        <h3 className="mt-4 font-editorial text-2xl sm:text-3xl font-medium text-[#F5EFE5] leading-snug">
                          {activeCategory.category}
                        </h3>
                        <p className="mt-2.5 text-sm sm:text-[15px] text-[#E8DFD1] leading-relaxed">
                          {activeCategory.tagline}
                        </p>
                      </div>

                      <div className="mt-6 pt-4 border-t border-[#D2B77F]/45 flex items-center justify-between text-xs uppercase tracking-[0.18em] text-[#D2B77F]">
                        <span>Verified Portfolio Stack</span>
                        <span>{activeCategory.items.length} Capabilities</span>
                      </div>
                    </div>

                    {/* Right 7 Cols: Contrasting Warm Beige Interactive Skill Tags Panel */}
                    <div className="lg:col-span-7 bg-[#E9DFD0] text-[#171511] border-[1.5px] border-[#D2B77F] p-6 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between gap-2 pb-3.5 border-b border-[#9E8050]/45">
                          <span className="label-micro text-[#806B43]">
                            Key Stack Icons &amp; Capabilities
                          </span>
                          <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#51493D]">
                            Interactive Tags
                          </span>
                        </div>

                        <div className="mt-5 flex flex-wrap gap-2.5">
                          {activeCategory.items.map((tech) => {
                            const isSelected = hoveredTech === tech;
                            return (
                              <button
                                key={tech}
                                type="button"
                                onMouseEnter={() => setHoveredTech(tech)}
                                onMouseLeave={() => setHoveredTech(null)}
                                onClick={() =>
                                  setHoveredTech((prev) => (prev === tech ? null : tech))
                                }
                                className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.11em] border-[1.5px] transition-all duration-300 cursor-pointer ${
                                  isSelected
                                    ? 'bg-[#312820] text-[#F5EFE5] border-[#312820] shadow-[0_0_12px_rgba(210,183,127,0.35)] -translate-y-0.5'
                                    : 'bg-[#E3D6C4] text-[#171511] border-[#9E8050] hover:bg-[#312820] hover:text-[#F5EFE5] hover:border-[#312820]'
                                }`}
                              >
                                <TechIcon
                                  name={tech}
                                  className={`w-3.5 h-3.5 ${
                                    isSelected ? 'text-[#D2B77F]' : 'text-[#806B43]'
                                  }`}
                                />
                                <span>{tech}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Signature Technologies Mini-Ribbon across all domains */}
                      <div className="mt-6 pt-4 border-t border-[#9E8050]/45 flex flex-wrap items-center justify-between gap-3">
                        <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#51493D]">
                          Cross-Stack Recognizable Tools
                        </span>
                        <div className="flex flex-wrap items-center gap-2">
                          {SIGNATURE_ORBIT_PREVIEW.slice(0, 7).map((item) => (
                            <span
                              key={item}
                              title={item}
                              className="w-7 h-7 flex items-center justify-center bg-[#E3D6C4] border border-[#9E8050]/80 text-[#39342C]"
                            >
                              <TechIcon name={item} className="w-3.5 h-3.5" />
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </>
              ) : (
                /* COMPLETE 8-DOMAIN ICON-EQUIPPED INDEX MATRIX */
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {TECHNICAL_EXPERTISE.map((domain, idx) => {
                    const DomainIcon = ICON_MAP[domain.iconKey] || Code2;
                    const isBeigeCard = idx % 3 === 1;
                    return (
                      <div
                        key={domain.id}
                        className={`p-6 border-[1.5px] transition-all duration-300 ${
                          isBeigeCard
                            ? 'bg-[#E9DFD0] text-[#171511] border-[#D2B77F]'
                            : 'bg-[#312820] text-[#F5EFE5] border-[#D2B77F]/75'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-3 pb-4 border-b border-[#D2B77F]/45">
                          <div className="flex items-center gap-3">
                            <span
                              className={`w-9 h-9 shrink-0 flex items-center justify-center border-[1.5px] ${
                                isBeigeCard
                                  ? 'bg-[#E3D6C4] border-[#9E8050] text-[#806B43]'
                                  : 'bg-[#49382C] border-[#D2B77F] text-[#D2B77F]'
                              }`}
                            >
                              <DomainIcon className="w-4 h-4" />
                            </span>
                            <div>
                              <span
                                className={`label-micro block ${
                                  isBeigeCard ? 'text-[#806B43]' : 'text-[#D2B77F]'
                                }`}
                              >
                                {domain.index} · {domain.shortLabel}
                              </span>
                              <h3 className="font-editorial text-2xl font-medium leading-tight mt-0.5">
                                {domain.category}
                              </h3>
                            </div>
                          </div>
                        </div>

                        <p
                          className={`mt-3 text-xs sm:text-sm leading-relaxed ${
                            isBeigeCard ? 'text-[#39342C]' : 'text-[#E8DFD1]'
                          }`}
                        >
                          {domain.tagline}
                        </p>

                        <div className="mt-4 flex flex-wrap gap-2">
                          {domain.items.map((skill) => (
                            <span
                              key={skill}
                              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.11em] border ${
                                isBeigeCard
                                  ? 'bg-[#E3D6C4] text-[#171511] border-[#9E8050]'
                                  : 'bg-[#49382C] text-[#F5EFE5] border-[#D2B77F]/70'
                              }`}
                            >
                              <TechIcon
                                name={skill}
                                className={`w-3.5 h-3.5 ${
                                  isBeigeCard ? 'text-[#806B43]' : 'text-[#D2B77F]'
                                }`}
                              />
                              <span>{skill}</span>
                            </span>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </GoldCornerFrame>
        </EditorialReveal>
      </div>
    </section>
  );
}
