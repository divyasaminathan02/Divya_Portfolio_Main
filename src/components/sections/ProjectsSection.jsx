import { useState, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Github,
  ExternalLink,
  Heart,
  Images,
} from 'lucide-react';
import { FEATURED_PROJECTS, PROJECTS_SECTION_META } from '../../data/projects';
import { DiamondSparkle, EditorialReveal, GoldCornerFrame } from '../ui/EditorialPrimitives';

const EASE_EDITORIAL = [0.22, 1, 0.36, 1];

/**
 * Unique visual cover per project:
 * - Renders real uploaded screenshots when available (AccessAI, ASCENDRA, Sentinel AI, Pawtopia).
 * - Renders bespoke architectural schematics in black/beige/gold for DealFlow360 & FinSight AI
 *   until their screenshots are supplied (zero generic stock AI illustrations).
 */
function ProjectCoverVisual({ project, compact = false }) {
  const isLightCard = project.cardTheme === 'beige' || project.cardTheme === 'warm-personal';

  if (project.images?.length > 0) {
    return (
      <div className="relative w-full h-full overflow-hidden bg-[#141312]">
        <img
          src={project.images[0].src}
          alt={project.images[0].alt || project.title}
          loading="lazy"
          className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.035]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#101010]/70 via-[#101010]/20 to-transparent"
        />
        {!compact && project.images.length > 1 && (
          <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#101010]/82 backdrop-blur-xs border-[0.5px] border-[#B69A68]/50 text-[10px] uppercase tracking-[0.18em] text-[#F5EFE5]">
            <Images className="w-3 h-3 text-[#C6AC7E]" />
            {project.images.length} Screens
          </span>
        )}
      </div>
    );
  }

  /* Bespoke architectural schematic for DealFlow360 (B2B Commerce Workflow) */
  if (project.visualMotif === 'commerce-workflow') {
    const stages = ['QUOTATION', 'NEGOTIATION', 'APPROVAL', 'FULFILMENT'];
    return (
      <div className="relative w-full h-full bg-[#191817] text-[#F5EFE5] p-6 sm:p-8 flex flex-col justify-between overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-3.5 border-[0.5px] border-[#B69A68]/28"
        />
        <div className="relative z-10 flex items-center justify-between text-[9.5px] uppercase tracking-[0.24em] text-[#C6AC7E]">
          <span>B2B Commerce Engine</span>
          <span>Indian MSMEs</span>
        </div>

        <div className="relative z-10 my-auto py-4">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 items-center">
            {stages.map((stage, i) => (
              <div
                key={stage}
                className="border-[0.75px] border-[#B69A68]/45 bg-[#101010]/85 px-2.5 py-3 text-center"
              >
                <span className="block font-editorial text-lg text-[#C6AC7E] leading-none">
                  0{i + 1}
                </span>
                <span className="mt-1.5 block text-[8.5px] tracking-[0.18em] text-[#F5EFE5]/85">
                  {stage}
                </span>
              </div>
            ))}
          </div>
          {!compact && (
            <p className="mt-4 text-center font-editorial italic text-base text-[#C6AC7E]/85">
              FastAPI · PostgreSQL · JWT/RBAC · Real-Time WebSockets
            </p>
          )}
        </div>

        <div className="relative z-10 flex items-center justify-between text-[9.5px] uppercase tracking-[0.2em] text-[#F5EFE5]/50">
          <span>Architecture Schematic</span>
          <span className="text-[#B69A68]">Screenshots Pending</span>
        </div>
      </div>
    );
  }

  /* Bespoke Multi-Agent schematic for FinSight AI */
  if (project.visualMotif === 'multi-agent-fintech') {
    const agents = [
      'Credit Risk',
      'Fraud Shield',
      'Customer Intel',
      'Collections',
      'Portfolio',
      'Liquidity',
    ];
    return (
      <div className="relative w-full h-full bg-[#101010] text-[#F5EFE5] p-6 sm:p-8 flex flex-col justify-between overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-3.5 border-[0.5px] border-[#B69A68]/30"
        />
        <div className="relative z-10 flex items-center justify-between text-[9.5px] uppercase tracking-[0.24em] text-[#C6AC7E]">
          <span>Multi-Agent AI Network</span>
          <span>NBFC Intelligence</span>
        </div>

        <div className="relative z-10 my-auto py-3">
          <div className="grid grid-cols-3 gap-2 sm:gap-2.5">
            {agents.map((agent) => (
              <div
                key={agent}
                className="border-[0.5px] border-[#B69A68]/40 bg-[#191817]/90 px-2 py-2.5 text-center"
              >
                <span className="block w-1.5 h-1.5 rotate-45 bg-[#C6AC7E] mx-auto mb-1.5" />
                <span className="block text-[9px] uppercase tracking-[0.14em] text-[#F5EFE5]/85">
                  {agent}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="relative z-10 flex items-center justify-between text-[9.5px] uppercase tracking-[0.2em] text-[#F5EFE5]/50">
          <span>PSG Tech E-Summit Pitch</span>
          <span className="text-[#B69A68]">Screenshots Pending</span>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`w-full h-full flex items-center justify-center p-6 ${
        isLightCard ? 'bg-[#191817] text-[#F5EFE5]' : 'bg-[#141312] text-[#F5EFE5]'
      }`}
    >
      <span className="font-editorial text-4xl font-light text-[#C6AC7E]">{project.title}</span>
    </div>
  );
}

export default function ProjectsSection({ onSelectProject, isDetailOpen = false }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const total = FEATURED_PROJECTS.length;

  const goTo = useCallback(
    (targetIdx) => {
      const normalized = ((targetIdx % total) + total) % total;
      if (normalized === activeIndex) return;
      const forwardDist = (normalized - activeIndex + total) % total;
      setDirection(forwardDist <= total / 2 ? 1 : -1);
      setActiveIndex(normalized);
    },
    [activeIndex, total]
  );

  const goNext = useCallback(() => {
    setDirection(1);
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const goPrev = useCallback(() => {
    setDirection(-1);
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  // Keyboard arrow navigation when section is in viewport & modal is closed
  useEffect(() => {
    if (isDetailOpen) return;
    const onKeyDown = (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      const section = document.getElementById('projects');
      if (!section) return;
      const rect = section.getBoundingClientRect();
      const inView = rect.top < window.innerHeight * 0.65 && rect.bottom > window.innerHeight * 0.35;
      if (!inView) return;
      if (e.key === 'ArrowRight') goNext();
      if (e.key === 'ArrowLeft') goPrev();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [goNext, goPrev, isDetailOpen]);

  const handleDragEnd = (_, info) => {
    if (info.offset.x < -50 || info.velocity.x < -280) {
      goNext();
    } else if (info.offset.x > 50 || info.velocity.x > 280) {
      goPrev();
    }
  };

  const activeProject = FEATURED_PROJECTS[activeIndex];
  const prevProject = FEATURED_PROJECTS[(activeIndex - 1 + total) % total];
  const nextProject = FEATURED_PROJECTS[(activeIndex + 1) % total];

  const isActiveBeige = activeProject.cardTheme === 'beige';
  const isActiveWarm = activeProject.cardTheme === 'warm-personal';
  const isActiveLight = isActiveBeige || isActiveWarm;

  return (
    <section
      id="projects"
      className="relative bg-[#101010] text-[#F5EFE5] py-24 sm:py-32 overflow-x-clip border-y border-[#B69A68]/35"
    >
      {/* Subtle luminous gold atmospheric glow behind the active exhibition stage */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 left-1/2 -translate-x-1/2 w-[900px] h-[420px] bg-[radial-gradient(ellipse_at_center,rgba(182,154,104,0.09)_0%,rgba(16,16,16,0)_72%)]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* SECTION MASTHEAD */}
        <EditorialReveal>
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-4 flex-1 min-w-[200px]">
              <span className="label-micro text-[#C6AC7E] shrink-0">03 — Featured Projects</span>
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.95, ease: EASE_EDITORIAL }}
                style={{ transformOrigin: '0% 50%' }}
                className="gold-hairline-left flex-1"
              />
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              <DiamondSparkle className="w-2.5 h-2.5 text-[#C6AC7E]" />
              <span className="label-micro text-[#C6AC7E]/90">
                {PROJECTS_SECTION_META.eyebrow}
              </span>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-16">
            <div className="max-w-3xl">
              <h2 className="font-monument uppercase text-4xl sm:text-5xl md:text-6xl font-normal tracking-[0.01em] leading-[1.02] text-[#F5EFE5]">
                {PROJECTS_SECTION_META.heading}
              </h2>
              <p className="mt-4 text-sm sm:text-base text-[#F5EFE5]/68 leading-[1.78] max-w-2xl">
                {PROJECTS_SECTION_META.statement}
              </p>
            </div>

            {/* Slide Counter & Arrow Controls */}
            <div className="flex items-center gap-5 shrink-0">
              <div className="font-editorial text-2xl sm:text-3xl tracking-wider text-[#C6AC7E] select-none">
                <span>{String(activeIndex + 1).padStart(2, '0')}</span>
                <span className="text-[#F5EFE5]/30 text-xl mx-1.5">/</span>
                <span className="text-[#F5EFE5]/55 text-xl">
                  {String(total).padStart(2, '0')}
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous project"
                  className="w-11 h-11 flex items-center justify-center border-[0.75px] border-[#B69A68]/50 text-[#F5EFE5] hover:border-[#C6AC7E] hover:bg-[#B69A68]/12 hover:shadow-[0_0_18px_rgba(198,172,126,0.18)] transition-all cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next project"
                  className="w-11 h-11 flex items-center justify-center border-[0.75px] border-[#B69A68]/50 text-[#F5EFE5] hover:border-[#C6AC7E] hover:bg-[#B69A68]/12 hover:shadow-[0_0_18px_rgba(198,172,126,0.18)] transition-all cursor-pointer"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </EditorialReveal>

        {/* =================================================================
            FLOATING HORIZONTAL EDITORIAL SLIDESHOW
           ================================================================= */}
        <div className="relative py-2 lg:py-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 xl:gap-7 items-center">
            {/* FLOATING LEFT NEIGHBOR (Partially Visible, Elevated Depth) */}
            <motion.button
              type="button"
              key={`left-${prevProject.id}`}
              onClick={goPrev}
              initial={{ opacity: 0, x: -24, scale: 0.92 }}
              animate={{ opacity: 0.56, x: 0, y: 18, scale: 0.93 }}
              whileHover={{ opacity: 0.9, y: 10, scale: 0.96 }}
              transition={{ duration: 0.5, ease: EASE_EDITORIAL }}
              aria-label={`Activate previous project: ${prevProject.title}`}
              className="hidden lg:flex lg:col-span-3 flex-col text-left bg-[#191817] border-[0.75px] border-[#B69A68]/30 hover:border-[#C6AC7E]/75 shadow-[0_24px_55px_-22px_rgba(0,0,0,0.85)] overflow-hidden group cursor-pointer"
            >
              <div className="aspect-[16/10] w-full overflow-hidden border-b border-[#B69A68]/20">
                <ProjectCoverVisual project={prevProject} compact />
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between min-h-[165px]">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="label-micro text-[#C6AC7E]">{prevProject.index}</span>
                    <span className="text-[9.5px] uppercase tracking-[0.2em] text-[#F5EFE5]/45">
                      Previous
                    </span>
                  </div>
                  <h3 className="mt-2 font-editorial text-2xl font-light text-[#F5EFE5] leading-tight">
                    {prevProject.title}
                  </h3>
                  <p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-[#B69A68]/85 truncate">
                    {prevProject.category}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-[#C6AC7E]">
                  <ArrowLeft className="w-3 h-3" />
                  <span>Bring Forward</span>
                </span>
              </div>
            </motion.button>

            {/* CENTER PROMINENT ACTIVE PROJECT CARD (Swipe & Drag Enabled) */}
            <div className="lg:col-span-6 relative z-20">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.article
                  key={activeProject.id}
                  custom={direction}
                  drag="x"
                  dragDirectionLock
                  dragSnapToOrigin
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.18}
                  onDragEnd={handleDragEnd}
                  initial={{ opacity: 0, x: direction * 38, scale: 0.97 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: direction * -38, scale: 0.97 }}
                  transition={{ duration: 0.48, ease: EASE_EDITORIAL }}
                  whileHover={{ y: -4 }}
                  className="cursor-grab active:cursor-grabbing group"
                >
                  <GoldCornerFrame
                    dark={!isActiveLight}
                    cornerSize={15}
                    className={`overflow-hidden shadow-[0_34px_95px_-28px_rgba(0,0,0,0.92)] ${
                      isActiveWarm
                        ? 'bg-[#E9DFD0] text-[#101010] ring-1 ring-[#C6AC7E]/35'
                        : isActiveBeige
                          ? 'bg-[#E9DFD0] text-[#101010]'
                          : 'bg-[#191817] text-[#F5EFE5]'
                    }`}
                  >
                    {/* Visual Showcase Stage */}
                    <div
                      onClick={() => onSelectProject(activeProject)}
                      className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#B69A68]/30 cursor-pointer"
                    >
                      <ProjectCoverVisual project={activeProject} />

                      {/* Top Overlay Index & Special Badges */}
                      <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2 pointer-events-none">
                        <span className="px-3 py-1 bg-[#101010]/88 backdrop-blur-xs border-[0.75px] border-[#B69A68]/55 text-[10px] uppercase tracking-[0.22em] text-[#C6AC7E]">
                          {activeProject.index} · {activeProject.year}
                        </span>

                        {activeProject.specialLabel && (
                          <span
                            className={`inline-flex items-center gap-1.5 px-3 py-1 backdrop-blur-xs border-[0.75px] text-[10px] uppercase tracking-[0.18em] ${
                              isActiveWarm
                                ? 'bg-[#E9DFD0]/92 border-[#B69A68] text-[#101010] font-medium'
                                : 'bg-[#101010]/85 border-[#C6AC7E]/65 text-[#C6AC7E]'
                            }`}
                          >
                            {isActiveWarm && <Heart className="w-3 h-3 text-[#B69A68]" />}
                            {activeProject.specialLabel}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Editorial Body */}
                    <div className="p-6 sm:p-8">
                      <p
                        className={`text-[10.5px] uppercase tracking-[0.2em] ${
                          isActiveLight ? 'text-[#B69A68]' : 'text-[#C6AC7E]'
                        }`}
                      >
                        {activeProject.category}
                      </p>

                      <div className="mt-2 flex flex-wrap items-baseline justify-between gap-3">
                        <h3
                          className={`font-monument text-3xl sm:text-4xl font-normal tracking-[0.01em] ${
                            isActiveLight ? 'text-[#101010]' : 'text-[#F5EFE5]'
                          }`}
                        >
                          {activeProject.title}
                        </h3>
                        <span
                          className={`font-editorial italic text-base ${
                            isActiveLight ? 'text-[#4B4035]/75' : 'text-[#C6AC7E]/75'
                          }`}
                        >
                          No. {activeProject.index}
                        </span>
                      </div>

                      <div className="w-14 h-[0.75px] bg-[#B69A68]/70 my-4" />

                      <p
                        className={`text-sm sm:text-[15px] leading-[1.72] ${
                          isActiveLight ? 'text-[#4B4035]' : 'text-[#F5EFE5]/76'
                        }`}
                      >
                        {activeProject.oneLiner}
                      </p>

                      {/* Special warm personal touch for Pawtopia */}
                      {isActiveWarm && activeProject.personalReflection && (
                        <p className="mt-4 pl-3.5 border-l-[0.75px] border-[#B69A68] font-editorial italic text-base text-[#4B4035] leading-relaxed line-clamp-2">
                          &ldquo;{activeProject.personalReflection}&rdquo;
                        </p>
                      )}

                      {/* Tech Stack Preview */}
                      {activeProject.techStack?.length > 0 && (
                        <div className="mt-5 flex flex-wrap gap-1.5">
                          {activeProject.techStack.slice(0, 5).map((tech) => (
                            <span
                              key={tech}
                              className={`px-2.5 py-1 text-[10px] uppercase tracking-[0.14em] border-[0.5px] ${
                                isActiveLight
                                  ? 'border-[#B69A68]/50 bg-[#E3D6C4]/75 text-[#101010]'
                                  : 'border-[#B69A68]/35 bg-[#101010]/85 text-[#F5EFE5]/85'
                              }`}
                            >
                              {tech}
                            </span>
                          ))}
                          {activeProject.techStack.length > 5 && (
                            <span className="px-2 py-1 text-[10px] uppercase tracking-[0.14em] text-[#B69A68]">
                              +{activeProject.techStack.length - 5}
                            </span>
                          )}
                        </div>
                      )}

                      {/* Action Buttons Row */}
                      <div
                        className={`mt-7 pt-5 border-t flex flex-wrap items-center justify-between gap-3 ${
                          isActiveLight ? 'border-[#B69A68]/35' : 'border-[#B69A68]/25'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => onSelectProject(activeProject)}
                          className={`inline-flex items-center gap-2.5 px-5 py-2.5 text-[10.5px] uppercase tracking-[0.22em] font-medium transition-all cursor-pointer ${
                            isActiveLight
                              ? 'bg-[#101010] text-[#F5EFE5] border-[0.75px] border-[#101010] hover:border-[#B69A68] hover:shadow-[0_0_20px_rgba(182,154,104,0.2)]'
                              : 'bg-[#E9DFD0] text-[#101010] hover:bg-[#C6AC7E]'
                          }`}
                        >
                          <span>Explore Project</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </button>

                        {/* External Verified Links — rendered ONLY when configured */}
                        <div className="flex items-center gap-3">
                          {activeProject.githubUrl && (
                            <a
                              href={activeProject.githubUrl}
                              target="_blank"
                              rel="noreferrer"
                              className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-[10px] uppercase tracking-[0.2em] border-[0.75px] transition-colors ${
                                isActiveLight
                                  ? 'border-[#B69A68]/60 text-[#101010] hover:bg-[#101010] hover:text-[#F5EFE5]'
                                  : 'border-[#B69A68]/50 text-[#F5EFE5] hover:border-[#C6AC7E] hover:text-[#C6AC7E]'
                              }`}
                            >
                              <Github className="w-3.5 h-3.5" />
                              <span>View GitHub</span>
                            </a>
                          )}

                          {activeProject.liveUrl && (
                            <a
                              href={activeProject.liveUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-[10px] uppercase tracking-[0.2em] border-[0.75px] border-[#C6AC7E] text-[#C6AC7E] hover:bg-[#C6AC7E] hover:text-[#101010] transition-colors"
                            >
                              <span>Live Demo</span>
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </GoldCornerFrame>
                </motion.article>
              </AnimatePresence>
            </div>

            {/* FLOATING RIGHT NEIGHBOR (Partially Visible, Elevated Depth) */}
            <motion.button
              type="button"
              key={`right-${nextProject.id}`}
              onClick={goNext}
              initial={{ opacity: 0, x: 24, scale: 0.92 }}
              animate={{ opacity: 0.56, x: 0, y: -16, scale: 0.93 }}
              whileHover={{ opacity: 0.9, y: -24, scale: 0.96 }}
              transition={{ duration: 0.5, ease: EASE_EDITORIAL }}
              aria-label={`Activate next project: ${nextProject.title}`}
              className="hidden lg:flex lg:col-span-3 flex-col text-left bg-[#191817] border-[0.75px] border-[#B69A68]/30 hover:border-[#C6AC7E]/75 shadow-[0_24px_55px_-22px_rgba(0,0,0,0.85)] overflow-hidden group cursor-pointer"
            >
              <div className="aspect-[16/10] w-full overflow-hidden border-b border-[#B69A68]/20">
                <ProjectCoverVisual project={nextProject} compact />
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between min-h-[165px]">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="label-micro text-[#C6AC7E]">{nextProject.index}</span>
                    <span className="text-[9.5px] uppercase tracking-[0.2em] text-[#F5EFE5]/45">
                      Next
                    </span>
                  </div>
                  <h3 className="mt-2 font-editorial text-2xl font-light text-[#F5EFE5] leading-tight">
                    {nextProject.title}
                  </h3>
                  <p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-[#B69A68]/85 truncate">
                    {nextProject.category}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-[#C6AC7E]">
                  <span>Bring Forward</span>
                  <ArrowRight className="w-3 h-3" />
                </span>
              </div>
            </motion.button>
          </div>

          {/* Mobile Touch Swipe Indicator Dots */}
          <div className="mt-6 flex lg:hidden items-center justify-center gap-2.5">
            {FEATURED_PROJECTS.map((proj, idx) => (
              <button
                key={proj.id}
                type="button"
                onClick={() => goTo(idx)}
                aria-label={`Go to project ${proj.index}: ${proj.title}`}
                className={`h-[3px] transition-all duration-300 cursor-pointer ${
                  idx === activeIndex
                    ? 'w-9 bg-[#C6AC7E]'
                    : 'w-3 bg-[#B69A68]/35 hover:bg-[#B69A68]/65'
                }`}
              />
            ))}
          </div>

          {/* Interactive 6-Project Editorial Index Selector */}
          <div className="mt-10 pt-6 border-t border-[#B69A68]/25 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
            {FEATURED_PROJECTS.map((proj, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={proj.id}
                  type="button"
                  onClick={() => goTo(idx)}
                  className={`group text-left px-3.5 py-3 border-[0.75px] transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'border-[#C6AC7E] bg-[#191817] shadow-[0_0_22px_rgba(182,154,104,0.14)]'
                      : 'border-[#B69A68]/20 hover:border-[#B69A68]/55 bg-transparent'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1">
                    <span
                      className={`text-[10px] tracking-[0.22em] ${
                        isActive ? 'text-[#C6AC7E]' : 'text-[#F5EFE5]/40'
                      }`}
                    >
                      {proj.index}
                    </span>
                    {proj.cardTheme === 'warm-personal' && (
                      <Heart className="w-2.5 h-2.5 text-[#C6AC7E]" />
                    )}
                  </div>
                  <p
                    className={`mt-1.5 font-editorial text-lg leading-tight truncate ${
                      isActive ? 'text-[#F5EFE5]' : 'text-[#F5EFE5]/60 group-hover:text-[#F5EFE5]'
                    }`}
                  >
                    {proj.title}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
