import { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Github,
  Heart,
  Expand,
  CheckCircle2,
  Compass,
  Layers,
  UserCheck,
  Images,
  Edit3,
  Info,
} from 'lucide-react';
import { FEATURED_PROJECTS } from '../../data/projects';
import {
  DiamondSparkle,
  EditorialWatermark,
  GoldCornerFrame,
  OrbitalMotif,
} from '../ui/EditorialPrimitives';
import { TechIcon } from '../ui/TechIcons';
import ProjectArchitectureDiagram from './ProjectArchitectureDiagram';

const EASE = [0.22, 1, 0.36, 1];

/**
 * Interactive, aspect-preserving, swipe-enabled gallery for unlimited project screenshots.
 */
function ProjectGallery({ project, dark = true, onOpenLightbox }) {
  const [slideIdx, setSlideIdx] = useState(0);
  const images = project.images || [];

  useEffect(() => {
    setSlideIdx(0);
  }, [project.id]);

  if (images.length === 0) {
    return (
      <GoldCornerFrame
        showCorners
        cornerSize={12}
        className="p-8 sm:p-12 text-center surface-espresso text-[#F4EBD9]"
      >
        <Images className="w-6 h-6 text-[#F0DDA7] mx-auto mb-3 stroke-[1.4]" />
        <p className="font-editorial text-2xl sm:text-3xl font-light text-[#F4EBD9]">
          {project.title} — Screenshot Gallery Ready
        </p>
        <p className="mt-2 text-xs sm:text-sm max-w-lg mx-auto leading-relaxed text-[#CDBFA9]">
          Add unlimited screenshots to{' '}
          <code className="text-[#F0DDA7]">public/assets/projects/{project.slug}/</code> and register
          their paths &amp; captions in <code className="text-[#F0DDA7]">src/data/projects.js</code>.
        </p>
      </GoldCornerFrame>
    );
  }

  const current = images[slideIdx] || images[0];
  const prev = () => setSlideIdx((i) => (i - 1 + images.length) % images.length);
  const next = () => setSlideIdx((i) => (i + 1) % images.length);

  const handleDragEnd = (_, info) => {
    if (images.length <= 1) return;
    if (info.offset.x < -45 || info.velocity.x < -250) next();
    else if (info.offset.x > 45 || info.velocity.x > 250) prev();
  };

  return (
    <div className="space-y-4">
      <GoldCornerFrame
        dark={dark}
        cornerSize={14}
        className="overflow-hidden bg-[#121110]"
      >
        <div className="relative overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${project.id}-gallery-${slideIdx}`}
              drag={images.length > 1 ? 'x' : false}
              dragDirectionLock
              dragSnapToOrigin
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.16}
              onDragEnd={handleDragEnd}
              initial={{ opacity: 0, scale: 0.99 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.99 }}
              transition={{ duration: 0.35, ease: EASE }}
              className={`relative flex items-center justify-center p-4 sm:p-6 min-h-[240px] sm:min-h-[420px] ${
                images.length > 1 ? 'cursor-grab active:cursor-grabbing' : ''
              }`}
            >
              <img
                src={current.src}
                alt={current.alt || `${project.title} screenshot ${slideIdx + 1}`}
                loading="lazy"
                className="max-h-[70vh] w-auto max-w-full object-contain border-[1.5px] border-[#D6B875]/80 select-none"
              />
            </motion.div>
          </AnimatePresence>

          {/* Full-screen Lightbox Button */}
          <button
            type="button"
            onClick={() =>
              onOpenLightbox?.({
                type: 'gallery',
                title: project.title,
                subtitle: project.category,
                images,
                startIndex: slideIdx,
              })
            }
            className="absolute top-4 right-4 inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#121110]/94 backdrop-blur-xs border-[1.5px] border-[#D6B875]/75 text-xs uppercase tracking-[0.2em] text-[#F5F0E8] hover:border-[#9E8050] transition-colors cursor-pointer"
            aria-label="Open full-screen lightbox"
          >
            <Expand className="w-3 h-3 text-[#D6B875]" />
            <span>Full Screen</span>
          </button>

          {images.length > 1 && (
            <>
              <button
                type="button"
                onClick={prev}
                aria-label="Previous screenshot"
                className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-[#121110]/92 border-[1.5px] border-[#9E8050]/80 text-[#F5F0E8] hover:border-[#9E8050] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next screenshot"
                className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-[#121110]/92 border-[1.5px] border-[#9E8050]/80 text-[#F5F0E8] hover:border-[#9E8050] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </>
          )}
        </div>

        {/* Caption & Slide Counter */}
        <div className="px-5 py-4 surface-espresso border-t border-[#D8BD83]/45 flex flex-wrap items-center justify-between gap-3">
          <div>
            {current.featureContext && (
              <span className="block text-xs uppercase tracking-[0.2em] text-[#E4C77E] mb-0.5">
                {current.featureContext}
              </span>
            )}
            <p className="text-xs sm:text-sm text-[#F4EBD9] leading-relaxed">
              {current.caption || current.alt || `${project.title} — Screen ${slideIdx + 1}`}
            </p>
          </div>
          <span className="label-micro text-[#F0DDA7] shrink-0">
            {String(slideIdx + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
          </span>
        </div>
      </GoldCornerFrame>

      {images.length > 1 && (
        <div className="flex items-center gap-3 overflow-x-auto pb-1">
          {images.map((img, i) => (
            <button
              key={`${img.src}-thumb-${i}`}
              type="button"
              onClick={() => setSlideIdx(i)}
              className={`relative h-16 w-28 shrink-0 overflow-hidden rounded-[4px] bg-[#171412] border-[1.25px] transition-all cursor-pointer ${
                i === slideIdx
                  ? 'border-[#F0DDA7] opacity-100 shadow-[0_0_16px_rgba(240,221,167,0.24)]'
                  : 'border-[#D8BD83]/45 opacity-55 hover:opacity-90'
              }`}
              aria-label={`Select screenshot ${i + 1}`}
            >
              <img
                src={img.src}
                alt={img.alt || `Thumbnail ${i + 1}`}
                className="w-full h-full object-cover object-top"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default function ProjectDetailPage({
  project,
  onClose,
  onSelectProject,
  onOpenLightbox,
  hasActiveLightbox = false,
}) {
  const scrollRef = useRef(null);

  useEffect(() => {
    if (!project) return;
    scrollRef.current?.scrollTo({ top: 0, behavior: 'instant' });
  }, [project]);

  useEffect(() => {
    if (!project || hasActiveLightbox) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [project, hasActiveLightbox, onClose]);

  if (!project) return null;

  const idx = FEATURED_PROJECTS.findIndex((p) => p.id === project.id);
  const prevProject =
    FEATURED_PROJECTS[(idx - 1 + FEATURED_PROJECTS.length) % FEATURED_PROJECTS.length];
  const nextProject = FEATURED_PROJECTS[(idx + 1) % FEATURED_PROJECTS.length];

  const isWarmPersonal = project.layoutVariant === 'warm-personal';
  const isLightHero =
    project.layoutVariant === 'warm-personal' || project.layoutVariant === 'editorial-split';
  const isEditableCaseStudy = project.layoutVariant === 'dossier-minimal';
  const hasMultipleScreens = (project.images?.length || 0) >= 2;
  const heroLeadImage = project.images?.[0] || null;

  return (
    <AnimatePresence>
      <motion.div
        ref={scrollRef}
        key={project.id}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="fixed inset-0 z-50 overflow-y-auto section-obsidian text-[#F4EBD9]"
        role="dialog"
        aria-modal="true"
        aria-label={`${project.title} — Engineering Case Study`}
      >
        {/* =================================================================
            STICKY EDITORIAL CASE-STUDY HEADER BAR
           ================================================================= */}
        <div className="sticky top-0 z-40 backdrop-blur-md border-b border-[#D8BD83]/45 bg-[#171412]/96 text-[#F4EBD9]">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#E4C77E] hover:text-[#F0DDA7] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to All Projects</span>
            </button>

            <div className="hidden md:flex items-center gap-3">
              <span className="label-micro text-[#E4C77E]">
                Case Study {project.index} / 06
              </span>
              <span className="text-[#D8BD83]">·</span>
              <span className="font-editorial text-xl font-medium tracking-wide text-[#F4EBD9]">
                {project.title}
              </span>
            </div>

            <div className="flex items-center gap-2.5">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs uppercase tracking-[0.18em] btn-outline-dark"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>View GitHub</span>
                </a>
              )}

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs uppercase tracking-[0.18em] btn-gold-primary"
                >
                  <span>Live Demo</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>

        {/* =================================================================
            BAND 01 — PROJECT HERO, TITLE, CATEGORY, TAGLINE & LEAD VISUAL
           ================================================================= */}
        <header
          className={`relative overflow-hidden border-b border-[#D8BD83]/45 py-14 sm:py-20 text-[#F4EBD9] ${
            isWarmPersonal
              ? 'surface-smoky-bronze'
              : isLightHero
                ? 'surface-burgundy-bronze'
                : 'surface-charcoal-bronze'
          }`}
        >
          <OrbitalMotif
            dark
            className="hidden lg:block absolute -right-20 -top-20 w-[360px] h-[360px] opacity-30"
          />
          <EditorialWatermark
            text={project.index}
            dark
            className="hidden md:block absolute top-6 right-10 text-[clamp(8rem,15vw,14rem)]"
          />
          <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE }}
            >
              {/* 02. Category & Edition Badges */}
              <div className="flex flex-wrap items-center gap-3 mb-5">
                <span className="label-micro text-[#E4C77E]">
                  01 — Case Study {project.index} · {project.year}
                </span>
                <span className="text-[#D8BD83]/45">/</span>
                <span className="label-micro text-[#E8D9B8]">
                  {project.category}
                </span>

                {project.specialLabel && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[4px] text-xs uppercase tracking-[0.2em] badge-champagne">
                    {isWarmPersonal && <Heart className="w-3 h-3" />}
                    {project.specialLabel}
                  </span>
                )}
              </div>

              {/* 01. Monumental Serif Project Title */}
              <h1 className="font-monument text-4xl sm:text-6xl lg:text-7xl font-normal tracking-[-0.015em] leading-[1.02] text-[#F4EBD9]">
                {project.title}
              </h1>

              {/* Exact Tagline */}
              {project.tagline ? (
                <p className="mt-5 font-editorial italic text-2xl sm:text-3xl font-light max-w-3xl leading-[1.35] text-[#F0DDA7]">
                  &ldquo;{project.tagline}&rdquo;
                </p>
              ) : (
                <p className="mt-4 text-sm text-[#CDBFA9] italic">
                  Configurable project tagline — editable in{' '}
                  <code className="text-[#F0DDA7]">src/data/projects.js</code>
                </p>
              )}

              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.85, delay: 0.12, ease: EASE }}
                style={{ transformOrigin: '0% 50%' }}
                className="w-32 h-[1.5px] bg-gradient-to-r from-[#F0DDA7] via-[#D8BD83] to-transparent my-7"
              />

              {/* Floating Quick Tech Stack Preview Pills */}
              {project.techStack?.length > 0 && (
                <div className="mb-8 flex flex-wrap gap-2">
                  {project.techStack.slice(0, 6).map((tech) => (
                    <span
                      key={tech}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[4px] text-xs font-semibold uppercase tracking-[0.12em] border border-[#D8BD83]/55 surface-obsidian-luxury text-[#F4EBD9]"
                    >
                      <TechIcon name={tech} className="w-3.5 h-3.5 text-[#F0DDA7]" />
                      <span>{tech}</span>
                    </span>
                  ))}
                </div>
              )}

              {/* Asymmetric Lead Visual + Layered Architectural Gold Frame */}
              {heroLeadImage && (
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.15, ease: EASE }}
                  className="mt-8 relative"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none hidden sm:block absolute -inset-2.5 rounded-[8px] border border-[#E4C77E]/45"
                  />
                  <GoldCornerFrame
                    showCorners
                    cornerSize={16}
                    className="relative overflow-hidden bg-[#171412] p-2.5 sm:p-3.5 gold-glow-frame group cursor-pointer"
                  >
                    <div
                      onClick={() =>
                        onOpenLightbox?.({
                          type: 'gallery',
                          title: project.title,
                          subtitle: project.category,
                          images: project.images,
                          startIndex: 0,
                        })
                      }
                      className="relative overflow-hidden rounded-[4px] bg-[#171412] flex items-center justify-center"
                    >
                      <img
                        src={heroLeadImage.src}
                        alt={heroLeadImage.alt || project.title}
                        className="w-full max-h-[64vh] object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                      />
                      <span className="absolute bottom-3.5 right-3.5 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[4px] bg-[#171412]/95 border border-[#E4C77E] text-xs font-semibold uppercase tracking-[0.18em] text-[#F4EBD9] shadow-[0_0_14px_rgba(240,221,167,0.28)]">
                        <Expand className="w-3.5 h-3.5 text-[#F0DDA7]" />
                        <span>Inspect Full Screen</span>
                      </span>
                    </div>
                  </GoldCornerFrame>
                  {heroLeadImage.caption && (
                    <p className="mt-3 text-xs tracking-wide text-[#E8D9B8]">
                      {heroLeadImage.caption}
                    </p>
                  )}
                </motion.div>
              )}

              {/* Special Warm Personal Reflection Banner for Pawtopia */}
              {isWarmPersonal && project.personalReflection && (
                <div className="mt-10 p-6 sm:p-9 rounded-[6px] surface-obsidian-luxury text-[#F4EBD9] border border-[#E4C77E]/60">
                  <div className="flex items-center gap-2 label-micro text-[#F0DDA7] mb-3">
                    <Heart className="w-3.5 h-3.5" />
                    <span>Early Full-Stack Milestone · My First MERN Project</span>
                  </div>
                  <p className="font-editorial italic text-xl sm:text-2xl text-[#F4EBD9] leading-relaxed">
                    &ldquo;{project.personalReflection}&rdquo;
                  </p>
                </div>
              )}
            </motion.div>
          </div>
        </header>

        {/* =================================================================
            BAND 02 — OVERVIEW, PROBLEM STATEMENT & PROPOSED SOLUTION
           ================================================================= */}
        <section className="section-charcoal text-[#F4EBD9] py-16 sm:py-24 border-b border-[#D8BD83]/40">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-12">
            {/* 03. Project Overview */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-4">
                <span className="label-micro text-[#E4C77E]">03 — Project Overview</span>
                <h2 className="mt-2 font-editorial text-3xl sm:text-4xl font-light text-[#F4EBD9]">
                  Context &amp; <span className="italic text-[#F0DDA7]">Purpose</span>
                </h2>
              </div>

              <div className="lg:col-span-8">
                {project.overview ? (
                  <p className="text-base sm:text-[17px] text-[#CDBFA9] leading-[1.85]">
                    {project.overview}
                  </p>
                ) : (
                  <div className="p-6 rounded-[6px] surface-obsidian-luxury border border-dashed border-[#D8BD83]/60">
                    <div className="flex items-start gap-3">
                      <Edit3 className="w-4 h-4 text-[#F0DDA7] shrink-0 mt-1" />
                      <div>
                        <p className="label-micro text-[#E4C77E]">Editable Case Study</p>
                        <p className="mt-2 text-sm text-[#CDBFA9] leading-relaxed">
                          {project.editableHint}
                        </p>
                        {project.editableFields?.length > 0 && (
                          <div className="mt-4 flex flex-wrap gap-1.5">
                            {project.editableFields.map((field) => (
                              <span
                                key={field}
                                className="px-2.5 py-1 rounded-[4px] text-xs uppercase tracking-[0.14em] surface-espresso border border-[#D8BD83]/50 text-[#F4EBD9]"
                              >
                                {field}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* 04 & 05. Problem Statement + Proposed Solution */}
            {(project.problemStatement || project.proposedSolution) && (
              <div className="pt-10 border-t border-[#D8BD83]/40 grid grid-cols-1 lg:grid-cols-2 gap-8">
                {project.problemStatement && (
                  <div className="p-7 sm:p-9 surface-espresso gold-border-fine">
                    <span className="label-micro text-[#E4C77E]">04 — Problem Statement</span>
                    <h3 className="mt-2 font-editorial text-2xl sm:text-3xl font-normal text-[#F4EBD9]">
                      The Challenge
                    </h3>
                    <p className="mt-4 text-sm sm:text-[15px] text-[#E8D9B8]/90 leading-[1.82]">
                      {project.problemStatement}
                    </p>
                  </div>
                )}

                {project.proposedSolution && (
                  <div className="p-7 sm:p-9 surface-burgundy-bronze text-[#F4EBD9] gold-border-dark">
                    <span className="label-micro text-[#F0DDA7]">05 — Proposed Solution</span>
                    <h3 className="mt-2 font-editorial text-2xl sm:text-3xl font-light text-[#F4EBD9]">
                      Designed Direction
                    </h3>
                    <p className="mt-4 text-sm sm:text-[15px] text-[#E8D9B8]/92 leading-[1.82]">
                      {project.proposedSolution}
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        </section>

        {/* =================================================================
            BAND 03 — KEY FEATURES & ARCHITECTURE WORKFLOW
           ================================================================= */}
        <section className="section-obsidian text-[#F4EBD9] py-16 sm:py-24 border-b border-[#D8BD83]/40">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-16 sm:space-y-20">
            {/* 06. Key Features */}
            {(project.keyFeatures?.length > 0 || project.plannedModules?.length > 0) && (
              <div>
                <div className="flex items-center gap-4 mb-9">
                  <span className="label-micro text-[#E4C77E] shrink-0">
                    06 — Key Features &amp; Capabilities
                  </span>
                  <div className="gold-hairline-left flex-1" />
                  <DiamondSparkle className="w-2.5 h-2.5 text-[#F0DDA7] shrink-0" />
                </div>

                <div
                  className={`grid grid-cols-1 ${
                    project.plannedModules?.length > 0 || hasMultipleScreens ? 'lg:grid-cols-12' : ''
                  } gap-8 items-start`}
                >
                  {/* Primary Feature Column */}
                  <div
                    className={
                      project.plannedModules?.length > 0
                        ? 'lg:col-span-6'
                        : hasMultipleScreens
                          ? 'lg:col-span-7'
                          : ''
                    }
                  >
                    <GoldCornerFrame showCorners cornerSize={10} className="p-7 sm:p-9 surface-espresso">
                      <p className="label-micro text-[#E4C77E] mb-5">
                        {project.plannedModules?.length > 0
                          ? 'Core Capabilities & Implemented Scope'
                          : 'Implemented Capabilities'}
                      </p>
                      <ul className="space-y-4">
                        {project.keyFeatures.map((feat, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-3.5 text-sm sm:text-[15px] text-[#F4EBD9] leading-relaxed"
                          >
                            <CheckCircle2 className="w-4 h-4 text-[#F0DDA7] shrink-0 mt-1 stroke-[1.5]" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </GoldCornerFrame>
                  </div>

                  {/* Planned Modules OR Second Real Screenshot */}
                  {project.plannedModules?.length > 0 ? (
                    <div className="lg:col-span-6 p-7 sm:p-9 rounded-[6px] surface-obsidian-luxury border border-dashed border-[#D8BD83]/60">
                      <p className="label-micro text-[#E4C77E] mb-5">
                        Planned / Proposed Modules
                      </p>
                      <ul className="space-y-4">
                        {project.plannedModules.map((mod, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-3.5 text-sm sm:text-[15px] text-[#CDBFA9] leading-relaxed"
                          >
                            <Compass className="w-4 h-4 text-[#E4C77E] shrink-0 mt-1 stroke-[1.5]" />
                            <span>{mod}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : (
                    hasMultipleScreens && (
                      <div className="lg:col-span-5 space-y-4">
                        <GoldCornerFrame
                          showCorners
                          cornerSize={10}
                          className="overflow-hidden surface-charcoal-bronze p-2.5 group cursor-pointer"
                        >
                          <div
                            onClick={() =>
                              onOpenLightbox?.({
                                type: 'gallery',
                                title: project.title,
                                subtitle: project.category,
                                images: project.images,
                                startIndex: 1,
                              })
                            }
                            className="overflow-hidden rounded-[4px] bg-[#171412]"
                          >
                            <img
                              src={project.images[1].src}
                              alt={project.images[1].alt || project.title}
                              loading="lazy"
                              className="w-full h-auto object-contain transition-transform duration-700 group-hover:scale-[1.02]"
                            />
                          </div>
                          <div className="pt-3 px-1.5">
                            {project.images[1].featureContext && (
                              <p className="text-xs uppercase tracking-[0.2em] text-[#E4C77E]">
                                {project.images[1].featureContext}
                              </p>
                            )}
                            <p className="mt-1 text-xs text-[#CDBFA9] leading-relaxed">
                              {project.images[1].caption}
                            </p>
                          </div>
                        </GoldCornerFrame>
                      </div>
                    )
                  )}
                </div>
              </div>
            )}

            {/* 07. System Architecture & Workflow */}
            <div>
              <div className="flex items-center gap-4 mb-9">
                <span className="label-micro text-[#E4C77E] shrink-0">
                  07 — System Architecture &amp; Workflow
                </span>
                <div className="gold-hairline-left flex-1" />
                <DiamondSparkle className="w-2.5 h-2.5 text-[#F0DDA7] shrink-0" />
              </div>

              <ProjectArchitectureDiagram project={project} dark />

              {project.scopeNote && (
                <div className="mt-6 p-4 sm:p-5 rounded-[4px] surface-espresso border-l-2 border-[#E4C77E] flex items-start gap-3">
                  <Info className="w-4 h-4 text-[#F0DDA7] shrink-0 mt-0.5" />
                  <p className="text-xs sm:text-sm text-[#E8D9B8]/90 leading-relaxed">
                    {project.scopeNote}
                  </p>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* =================================================================
            BAND 04 — TECHNOLOGY STACK & MY IMPLEMENTATION / CONTRIBUTIONS
           ================================================================= */}
        <section className="section-charcoal text-[#F4EBD9] py-16 sm:py-24 border-b border-[#D8BD83]/40">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* 08. Technology Stack */}
            <div className="lg:col-span-5">
              <p className="label-micro text-[#E4C77E] mb-3 flex items-center gap-2">
                <Layers className="w-3.5 h-3.5" />
                <span>08 — Technology Stack</span>
              </p>
              <h2 className="font-editorial text-3xl font-light text-[#F4EBD9] mb-5">
                Tools &amp; Foundations
              </h2>

              {project.techStack?.length > 0 ? (
                <div className="flex flex-wrap gap-2.5">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.14em] surface-espresso text-[#F4EBD9] gold-border-fine"
                    >
                      <TechIcon name={tech} className="w-3.5 h-3.5 text-[#F0DDA7]" />
                      <span>{tech}</span>
                    </span>
                  ))}
                </div>
              ) : (
                <p className="p-4 rounded-[4px] text-xs text-[#CDBFA9] border border-dashed border-[#D8BD83]/60 surface-obsidian-luxury leading-relaxed">
                  {project.techStackEditableNote ||
                    `Technology stack for ${project.title} is kept editable in src/data/projects.js until verified repository details are provided.`}
                </p>
              )}
            </div>

            {/* 09. My Implementation & Contributions */}
            <div className="lg:col-span-7 lg:border-l lg:border-[#D8BD83]/40 lg:pl-10">
              <p className="label-micro text-[#E4C77E] mb-3 flex items-center gap-2">
                <UserCheck className="w-3.5 h-3.5" />
                <span>09 — My Implementation &amp; Contributions</span>
              </p>
              <h2 className="font-editorial text-3xl font-light text-[#F4EBD9] mb-4">
                Engineering Ownership
              </h2>
              {project.contribution ? (
                <p className="text-sm sm:text-base text-[#CDBFA9] leading-[1.85]">
                  {project.contribution}
                </p>
              ) : (
                <p className="text-sm text-[#CDBFA9] italic">
                  Configurable contribution summary — editable in{' '}
                  <code className="text-[#F0DDA7]">src/data/projects.js</code>.
                </p>
              )}

              {/* 11 & 12. Verified Repository & Deployment Links */}
              {(project.githubUrl || project.liveUrl) && (
                <div className="mt-7 pt-6 border-t border-[#D8BD83]/40 flex flex-wrap gap-3">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2.5 px-5 py-3 text-xs uppercase tracking-[0.2em] btn-maroon-primary"
                    >
                      <Github className="w-4 h-4 text-[#F0DDA7]" />
                      <span>View GitHub Repository</span>
                      <ExternalLink className="w-3.5 h-3.5 text-[#F0DDA7]" />
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2.5 px-5 py-3 text-xs uppercase tracking-[0.22em] btn-outline-dark"
                    >
                      <span>Open Live Deployment</span>
                      <ExternalLink className="w-3.5 h-3.5 text-[#F0DDA7]" />
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* =================================================================
            BAND 05 — INTERACTIVE SCREENSHOTS GALLERY & PROJECT NAVIGATION
           ================================================================= */}
        <section className="section-obsidian text-[#F4EBD9] py-16 sm:py-24">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-16">
            {/* 10. Interactive Screenshot Gallery */}
            <div>
              <div className="flex items-center gap-4 mb-8">
                <span className="label-micro text-[#E4C77E] shrink-0">
                  10 — Project Screenshots &amp; Interactive Gallery
                </span>
                <div className="gold-hairline-left flex-1" />
                <DiamondSparkle className="w-2.5 h-2.5 text-[#F0DDA7] shrink-0" />
              </div>

              <ProjectGallery
                project={project}
                dark
                onOpenLightbox={onOpenLightbox}
              />
            </div>

            {/* 13. Exact-Order Previous / Back / Next Project Navigation */}
            <footer className="pt-12 border-t border-[#D8BD83]/45">
              <p className="label-micro text-[#E4C77E] text-center mb-6">
                Continue Exploring Selected Works
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
                <button
                  type="button"
                  onClick={() => onSelectProject?.(prevProject)}
                  className="text-left p-5 surface-charcoal-bronze gold-border-dark flex flex-col justify-between gap-4 cursor-pointer group transition-all duration-300 hover:-translate-y-1"
                >
                  {prevProject.images?.[0] ? (
                    <div className="aspect-[16/9] w-full overflow-hidden rounded-[4px] border border-[#D8BD83]/45 bg-[#171412]">
                      <img
                        src={prevProject.images[0].src}
                        alt={prevProject.title}
                        loading="lazy"
                        className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                  ) : (
                    <div className="aspect-[16/9] w-full rounded-[4px] border border-[#D8BD83]/45 surface-obsidian-luxury flex items-center justify-center">
                      <span className="font-monument text-3xl text-gold-metallic">
                        {prevProject.index}
                      </span>
                    </div>
                  )}
                  <div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#E4C77E]">
                      <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
                      Previous · {prevProject.index}
                    </span>
                    <p className="mt-1.5 font-editorial text-2xl sm:text-3xl font-medium text-[#F4EBD9]">
                      {prevProject.title}
                    </p>
                    <span className="mt-1 block text-xs uppercase tracking-[0.14em] text-[#E8D9B8] truncate">
                      {prevProject.category}
                    </span>
                  </div>
                </button>

                <div className="flex items-center justify-center">
                  <button
                    type="button"
                    onClick={onClose}
                    className="w-full md:w-auto px-8 py-4 text-xs uppercase tracking-[0.22em] btn-gold-primary cursor-pointer"
                  >
                    Back to All Projects
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectProject?.(nextProject)}
                  className="text-right p-5 surface-charcoal-bronze gold-border-dark flex flex-col justify-between items-end gap-4 cursor-pointer group transition-all duration-300 hover:-translate-y-1"
                >
                  {nextProject.images?.[0] ? (
                    <div className="aspect-[16/9] w-full overflow-hidden rounded-[4px] border border-[#D8BD83]/45 bg-[#171412]">
                      <img
                        src={nextProject.images[0].src}
                        alt={nextProject.title}
                        loading="lazy"
                        className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                  ) : (
                    <div className="aspect-[16/9] w-full rounded-[4px] border border-[#D8BD83]/45 surface-obsidian-luxury flex items-center justify-center">
                      <span className="font-monument text-3xl text-gold-metallic">
                        {nextProject.index}
                      </span>
                    </div>
                  )}
                  <div className="w-full">
                    <span className="inline-flex items-center justify-end gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#E4C77E]">
                      Next · {nextProject.index}
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </span>
                    <p className="mt-1.5 font-editorial text-2xl sm:text-3xl font-medium text-[#F4EBD9]">
                      {nextProject.title}
                    </p>
                    <span className="mt-1 block text-xs uppercase tracking-[0.14em] text-[#E8D9B8] truncate max-w-full">
                      {nextProject.category}
                    </span>
                  </div>
                </button>
              </div>

              {isEditableCaseStudy && (
                <p className="mt-8 text-center text-xs text-[#CDBFA9]">
                  All six project case studies follow the sequence: AccessAI → DealFlow360 → ASCENDRA → FinSight AI → Sentinel AI → Pawtopia.
                </p>
              )}
            </footer>
          </div>
        </section>
      </motion.div>
    </AnimatePresence>
  );
}
