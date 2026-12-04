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
import { DiamondSparkle, GoldCornerFrame } from '../ui/EditorialPrimitives';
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
        dark={dark}
        cornerSize={12}
        className={`p-8 sm:p-12 text-center ${
          dark ? 'bg-[#191817] text-[#F5EFE5]' : 'bg-[#E3D6C4]/85 text-[#101010]'
        }`}
      >
        <Images className="w-6 h-6 text-[#B69A68] mx-auto mb-3 stroke-[1.4]" />
        <p className="font-editorial text-2xl sm:text-3xl font-light">
          {project.title} — Screenshot Gallery Ready
        </p>
        <p
          className={`mt-2 text-xs sm:text-sm max-w-lg mx-auto leading-relaxed ${
            dark ? 'text-[#F5EFE5]/62' : 'text-[#4B4035]'
          }`}
        >
          Add unlimited screenshots to{' '}
          <code className="text-[#C6AC7E]">public/assets/projects/{project.slug}/</code> and register
          their paths &amp; captions in <code className="text-[#C6AC7E]">src/data/projects.js</code>.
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
        className="overflow-hidden bg-[#141312]"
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
                className="max-h-[70vh] w-auto max-w-full object-contain border-[0.5px] border-[#B69A68]/30 select-none"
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
            className="absolute top-4 right-4 inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#101010]/88 backdrop-blur-xs border-[0.75px] border-[#B69A68]/55 text-[10px] uppercase tracking-[0.2em] text-[#F5EFE5] hover:border-[#C6AC7E] transition-colors cursor-pointer"
            aria-label="Open full-screen lightbox"
          >
            <Expand className="w-3 h-3 text-[#C6AC7E]" />
            <span>Full Screen</span>
          </button>

          {images.length > 1 && (
            <>
              <button
                type="button"
                onClick={prev}
                aria-label="Previous screenshot"
                className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-[#101010]/85 border-[0.75px] border-[#B69A68]/50 text-[#F5EFE5] hover:border-[#C6AC7E] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next screenshot"
                className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-[#101010]/85 border-[0.75px] border-[#B69A68]/50 text-[#F5EFE5] hover:border-[#C6AC7E] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </>
          )}
        </div>

        {/* Caption & Slide Counter */}
        <div className="px-5 py-4 bg-[#191817] border-t border-[#B69A68]/25 flex flex-wrap items-center justify-between gap-3">
          <div>
            {current.featureContext && (
              <span className="block text-[10px] uppercase tracking-[0.2em] text-[#C6AC7E] mb-0.5">
                {current.featureContext}
              </span>
            )}
            <p className="text-xs sm:text-sm text-[#F5EFE5]/82 leading-relaxed">
              {current.caption || current.alt || `${project.title} — Screen ${slideIdx + 1}`}
            </p>
          </div>
          <span className="label-micro text-[#C6AC7E] shrink-0">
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
              className={`relative h-16 w-28 shrink-0 overflow-hidden bg-[#191817] border-[0.75px] transition-all cursor-pointer ${
                i === slideIdx
                  ? 'border-[#C6AC7E] opacity-100 shadow-[0_0_16px_rgba(198,172,126,0.22)]'
                  : 'border-[#B69A68]/25 opacity-55 hover:opacity-90'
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
        className={`fixed inset-0 z-50 overflow-y-auto ${
          isWarmPersonal ? 'bg-[#E9DFD0] text-[#101010]' : 'bg-[#101010] text-[#F5EFE5]'
        }`}
        role="dialog"
        aria-modal="true"
        aria-label={`${project.title} — Engineering Case Study`}
      >
        {/* =================================================================
            STICKY EDITORIAL CASE-STUDY HEADER BAR
           ================================================================= */}
        <div
          className={`sticky top-0 z-40 backdrop-blur-md border-b border-[#B69A68]/35 ${
            isLightHero
              ? 'bg-[#E9DFD0]/92 text-[#101010]'
              : 'bg-[#101010]/92 text-[#F5EFE5]'
          }`}
        >
          <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={onClose}
              className={`inline-flex items-center gap-2.5 text-[11px] uppercase tracking-[0.22em] transition-colors cursor-pointer ${
                isLightHero
                  ? 'text-[#101010] hover:text-[#B69A68]'
                  : 'text-[#C6AC7E] hover:text-[#F5EFE5]'
              }`}
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to All Projects</span>
            </button>

            <div className="hidden md:flex items-center gap-3">
              <span className="label-micro text-[#B69A68]">Case Study {project.index} / 06</span>
              <span className="text-[#B69A68]/45">·</span>
              <span className="font-editorial text-xl tracking-wide">{project.title}</span>
            </div>

            <div className="flex items-center gap-2.5">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-[10px] uppercase tracking-[0.2em] border-[0.75px] transition-colors ${
                    isLightHero
                      ? 'border-[#101010] bg-[#101010] text-[#F5EFE5] hover:border-[#B69A68]'
                      : 'border-[#B69A68]/60 text-[#F5EFE5] hover:border-[#C6AC7E] hover:bg-[#B69A68]/12'
                  }`}
                >
                  <Github className="w-3.5 h-3.5 text-[#C6AC7E]" />
                  <span>View GitHub</span>
                </a>
              )}

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-[10px] uppercase tracking-[0.2em] bg-[#C6AC7E] text-[#101010] font-medium hover:bg-[#E9DFD0] transition-colors"
                >
                  <span>Live Demo</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              )}
            </div>
          </div>
        </div>

        {/* =================================================================
            BAND 01 — PROJECT HERO, TITLE, CATEGORY, TAGLINE & LEAD VISUAL
           ================================================================= */}
        <header
          className={`border-b border-[#B69A68]/35 py-14 sm:py-20 ${
            isWarmPersonal
              ? 'bg-[#E3D6C4] text-[#101010]'
              : isLightHero
                ? 'bg-[#E9DFD0] text-[#101010]'
                : 'bg-[#101010] text-[#F5EFE5]'
          }`}
        >
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE }}
            >
              {/* 02. Category & Edition Badges */}
              <div className="flex flex-wrap items-center gap-3 mb-5">
                <span className="label-micro text-[#B69A68]">
                  01 — Case Study {project.index} · {project.year}
                </span>
                <span className="text-[#B69A68]/45">/</span>
                <span
                  className={`label-micro ${
                    isLightHero ? 'text-[#4B4035]' : 'text-[#F5EFE5]/72'
                  }`}
                >
                  {project.category}
                </span>

                {project.specialLabel && (
                  <span
                    className={`inline-flex items-center gap-1.5 px-3 py-1 text-[10px] uppercase tracking-[0.2em] border-[0.75px] ${
                      isWarmPersonal
                        ? 'bg-[#101010] text-[#C6AC7E] border-[#101010]'
                        : 'bg-[#B69A68]/15 text-[#C6AC7E] border-[#C6AC7E]/65'
                    }`}
                  >
                    {isWarmPersonal && <Heart className="w-3 h-3" />}
                    {project.specialLabel}
                  </span>
                )}
              </div>

              {/* 01. Monumental Serif Project Title */}
              <h1 className="font-monument text-4xl sm:text-6xl lg:text-7xl font-normal tracking-[-0.015em] leading-[1.02]">
                {project.title}
              </h1>

              {/* Exact Tagline */}
              {project.tagline ? (
                <p
                  className={`mt-5 font-editorial italic text-2xl sm:text-3xl font-light max-w-3xl leading-[1.35] ${
                    isLightHero ? 'text-[#4B4035]' : 'text-[#C6AC7E]'
                  }`}
                >
                  &ldquo;{project.tagline}&rdquo;
                </p>
              ) : (
                <p className="mt-4 text-sm text-[#F5EFE5]/55 italic">
                  Configurable project tagline — editable in{' '}
                  <code className="text-[#C6AC7E]">src/data/projects.js</code>
                </p>
              )}

              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.85, delay: 0.12, ease: EASE }}
                style={{ transformOrigin: '0% 50%' }}
                className="w-28 h-[0.75px] bg-gradient-to-r from-[#B69A68] via-[#C6AC7E] to-transparent my-7"
              />

              {/* Asymmetric Lead Visual + Action Strip when a real screenshot exists */}
              {heroLeadImage && (
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.15, ease: EASE }}
                  className="mt-8"
                >
                  <GoldCornerFrame
                    dark={!isLightHero}
                    cornerSize={14}
                    className="overflow-hidden bg-[#141312] p-2 sm:p-3 group cursor-pointer"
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
                      className="relative overflow-hidden bg-[#101010] flex items-center justify-center"
                    >
                      <img
                        src={heroLeadImage.src}
                        alt={heroLeadImage.alt || project.title}
                        className="w-full max-h-[64vh] object-contain transition-transform duration-700 group-hover:scale-[1.015]"
                      />
                      <span className="absolute bottom-3.5 right-3.5 inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#101010]/85 border-[0.5px] border-[#B69A68]/55 text-[10px] uppercase tracking-[0.2em] text-[#F5EFE5]">
                        <Expand className="w-3 h-3 text-[#C6AC7E]" />
                        <span>Inspect Full Screen</span>
                      </span>
                    </div>
                  </GoldCornerFrame>
                  {heroLeadImage.caption && (
                    <p
                      className={`mt-3 text-xs tracking-wide ${
                        isLightHero ? 'text-[#4B4035]/85' : 'text-[#F5EFE5]/60'
                      }`}
                    >
                      {heroLeadImage.caption}
                    </p>
                  )}
                </motion.div>
              )}

              {/* Special Warm Personal Reflection Banner for Pawtopia */}
              {isWarmPersonal && project.personalReflection && (
                <div className="mt-10 p-6 sm:p-9 bg-[#101010] text-[#F5EFE5] border-[0.75px] border-[#B69A68]/65">
                  <div className="flex items-center gap-2 label-micro text-[#C6AC7E] mb-3">
                    <Heart className="w-3.5 h-3.5" />
                    <span>Early Full-Stack Milestone · My First MERN Project</span>
                  </div>
                  <p className="font-editorial italic text-xl sm:text-2xl text-[#F5EFE5]/92 leading-relaxed">
                    &ldquo;{project.personalReflection}&rdquo;
                  </p>
                </div>
              )}
            </motion.div>
          </div>
        </header>

        {/* =================================================================
            BAND 02 — OVERVIEW, PROBLEM STATEMENT & PROPOSED SOLUTION
            (Alternating Warm Beige Band for Dark Heroes / Soft Sand for Warm)
           ================================================================= */}
        <section className="bg-[#E9DFD0] text-[#101010] py-16 sm:py-24 border-b border-[#B69A68]/35">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-12">
            {/* 03. Project Overview */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-4">
                <span className="label-micro text-[#B69A68]">03 — Project Overview</span>
                <h2 className="mt-2 font-editorial text-3xl sm:text-4xl font-light text-[#101010]">
                  Context &amp; <span className="italic text-[#4B4035]">Purpose</span>
                </h2>
              </div>

              <div className="lg:col-span-8">
                {project.overview ? (
                  <p className="text-[15.5px] sm:text-base text-[#4B4035] leading-[1.85]">
                    {project.overview}
                  </p>
                ) : (
                  <div className="p-6 bg-[#E3D6C4] border-[0.75px] border-dashed border-[#B69A68]/60">
                    <div className="flex items-start gap-3">
                      <Edit3 className="w-4 h-4 text-[#B69A68] shrink-0 mt-1" />
                      <div>
                        <p className="label-micro text-[#101010]">Editable Case Study</p>
                        <p className="mt-2 text-sm text-[#4B4035] leading-relaxed">
                          {project.editableHint}
                        </p>
                        {project.editableFields?.length > 0 && (
                          <div className="mt-4 flex flex-wrap gap-1.5">
                            {project.editableFields.map((field) => (
                              <span
                                key={field}
                                className="px-2.5 py-1 text-[10px] uppercase tracking-[0.14em] bg-[#E9DFD0] border-[0.5px] border-[#B69A68]/50 text-[#4B4035]"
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
              <div className="pt-10 border-t border-[#B69A68]/35 grid grid-cols-1 lg:grid-cols-2 gap-8">
                {project.problemStatement && (
                  <div className="p-7 sm:p-9 bg-[#E3D6C4]/85 gold-border-fine">
                    <span className="label-micro text-[#B69A68]">04 — Problem Statement</span>
                    <h3 className="mt-2 font-editorial text-2xl sm:text-3xl font-normal text-[#101010]">
                      The Challenge
                    </h3>
                    <p className="mt-4 text-sm sm:text-[15px] text-[#4B4035] leading-[1.82]">
                      {project.problemStatement}
                    </p>
                  </div>
                )}

                {project.proposedSolution && (
                  <div className="p-7 sm:p-9 bg-[#101010] text-[#F5EFE5] border-[0.75px] border-[#B69A68]/55">
                    <span className="label-micro text-[#C6AC7E]">05 — Proposed Solution</span>
                    <h3 className="mt-2 font-editorial text-2xl sm:text-3xl font-light text-[#F5EFE5]">
                      Designed Direction
                    </h3>
                    <p className="mt-4 text-sm sm:text-[15px] text-[#F5EFE5]/80 leading-[1.82]">
                      {project.proposedSolution}
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        </section>

        {/* =================================================================
            BAND 03 — KEY FEATURES & ARCHITECTURE WORKFLOW (DEEP BLACK BAND)
           ================================================================= */}
        <section className="bg-[#101010] text-[#F5EFE5] py-16 sm:py-24 border-b border-[#B69A68]/35">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-16 sm:space-y-20">
            {/* 06. Key Features (+ Contextual Feature Visual Pairing for Multi-Screen Projects) */}
            {(project.keyFeatures?.length > 0 || project.plannedModules?.length > 0) && (
              <div>
                <div className="flex items-center gap-4 mb-9">
                  <span className="label-micro text-[#C6AC7E] shrink-0">
                    06 — Key Features &amp; Capabilities
                  </span>
                  <div className="gold-hairline-left flex-1" />
                  <DiamondSparkle className="w-2.5 h-2.5 text-[#C6AC7E] shrink-0" />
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
                    <GoldCornerFrame dark cornerSize={10} className="p-7 sm:p-9 bg-[#191817]">
                      <p className="label-micro text-[#C6AC7E] mb-5">
                        {project.plannedModules?.length > 0
                          ? 'Core Capabilities & Implemented Scope'
                          : 'Implemented Capabilities'}
                      </p>
                      <ul className="space-y-4">
                        {project.keyFeatures.map((feat, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-3.5 text-sm sm:text-[15px] text-[#F5EFE5]/84 leading-relaxed"
                          >
                            <CheckCircle2 className="w-4 h-4 text-[#C6AC7E] shrink-0 mt-1 stroke-[1.5]" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </GoldCornerFrame>
                  </div>

                  {/* Either Planned Modules (DealFlow360 / FinSight AI) OR Second Real Screenshot Paired with Feature Explanation (AccessAI / Pawtopia) */}
                  {project.plannedModules?.length > 0 ? (
                    <div className="lg:col-span-6 p-7 sm:p-9 bg-[#141312] border-[0.75px] border-dashed border-[#B69A68]/45">
                      <p className="label-micro text-[#B69A68] mb-5">
                        Planned / Proposed Modules
                      </p>
                      <ul className="space-y-4">
                        {project.plannedModules.map((mod, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-3.5 text-sm sm:text-[15px] text-[#F5EFE5]/70 leading-relaxed"
                          >
                            <Compass className="w-4 h-4 text-[#B69A68]/80 shrink-0 mt-1 stroke-[1.5]" />
                            <span>{mod}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : (
                    hasMultipleScreens && (
                      <div className="lg:col-span-5 space-y-4">
                        <GoldCornerFrame
                          dark
                          cornerSize={10}
                          className="overflow-hidden bg-[#191817] p-2.5 group cursor-pointer"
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
                            className="overflow-hidden bg-[#101010]"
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
                              <p className="text-[10px] uppercase tracking-[0.2em] text-[#C6AC7E]">
                                {project.images[1].featureContext}
                              </p>
                            )}
                            <p className="mt-1 text-xs text-[#F5EFE5]/72 leading-relaxed">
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
                <span className="label-micro text-[#C6AC7E] shrink-0">
                  07 — System Architecture &amp; Workflow
                </span>
                <div className="gold-hairline-left flex-1" />
                <DiamondSparkle className="w-2.5 h-2.5 text-[#C6AC7E] shrink-0" />
              </div>

              <ProjectArchitectureDiagram project={project} dark />

              {project.scopeNote && (
                <div className="mt-6 p-4 sm:p-5 bg-[#191817] border-l-2 border-[#B69A68] flex items-start gap-3">
                  <Info className="w-4 h-4 text-[#C6AC7E] shrink-0 mt-0.5" />
                  <p className="text-xs sm:text-sm text-[#F5EFE5]/72 leading-relaxed">
                    {project.scopeNote}
                  </p>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* =================================================================
            BAND 04 — TECHNOLOGY STACK & MY IMPLEMENTATION / CONTRIBUTIONS
            (Alternating Soft Beige Band)
           ================================================================= */}
        <section className="bg-[#E3D6C4] text-[#101010] py-16 sm:py-24 border-b border-[#B69A68]/35">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* 08. Technology Stack */}
            <div className="lg:col-span-5">
              <p className="label-micro text-[#B69A68] mb-3 flex items-center gap-2">
                <Layers className="w-3.5 h-3.5" />
                <span>08 — Technology Stack</span>
              </p>
              <h2 className="font-editorial text-3xl font-light text-[#101010] mb-5">
                Tools &amp; Foundations
              </h2>

              {project.techStack?.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-3.5 py-2 text-xs uppercase tracking-[0.14em] bg-[#E9DFD0] text-[#101010] gold-border-fine"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="p-4 text-xs text-[#4B4035] border-[0.75px] border-dashed border-[#B69A68]/60 bg-[#E9DFD0]/70 leading-relaxed">
                  {project.techStackEditableNote ||
                    `Technology stack for ${project.title} is kept editable in src/data/projects.js until verified repository details are provided.`}
                </p>
              )}
            </div>

            {/* 09. My Implementation & Contributions */}
            <div className="lg:col-span-7 lg:border-l lg:border-[#B69A68]/35 lg:pl-10">
              <p className="label-micro text-[#B69A68] mb-3 flex items-center gap-2">
                <UserCheck className="w-3.5 h-3.5" />
                <span>09 — My Implementation &amp; Contributions</span>
              </p>
              <h2 className="font-editorial text-3xl font-light text-[#101010] mb-4">
                Engineering Ownership
              </h2>
              {project.contribution ? (
                <p className="text-sm sm:text-base text-[#4B4035] leading-[1.85]">
                  {project.contribution}
                </p>
              ) : (
                <p className="text-sm text-[#4B4035]/75 italic">
                  Configurable contribution summary — editable in{' '}
                  <code className="text-[#101010]">src/data/projects.js</code>.
                </p>
              )}

              {/* 11 & 12. Verified Repository & Deployment Links */}
              {(project.githubUrl || project.liveUrl) && (
                <div className="mt-7 pt-6 border-t border-[#B69A68]/35 flex flex-wrap gap-3">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2.5 px-5 py-3 bg-[#101010] text-[#F5EFE5] text-[11px] uppercase tracking-[0.22em] border-[0.75px] border-[#101010] hover:border-[#B69A68] transition-colors"
                    >
                      <Github className="w-4 h-4 text-[#C6AC7E]" />
                      <span>View GitHub Repository</span>
                      <ExternalLink className="w-3.5 h-3.5 text-[#C6AC7E]" />
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2.5 px-5 py-3 bg-[#E9DFD0] text-[#101010] text-[11px] uppercase tracking-[0.22em] gold-border-fine hover:bg-[#101010] hover:text-[#F5EFE5]"
                    >
                      <span>Open Live Deployment</span>
                      <ExternalLink className="w-3.5 h-3.5 text-[#B69A68]" />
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
        <section className="bg-[#101010] text-[#F5EFE5] py-16 sm:py-24">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-16">
            {/* 10. Interactive Screenshot Gallery */}
            <div>
              <div className="flex items-center gap-4 mb-8">
                <span className="label-micro text-[#C6AC7E] shrink-0">
                  10 — Project Screenshots &amp; Interactive Gallery
                </span>
                <div className="gold-hairline-left flex-1" />
                <DiamondSparkle className="w-2.5 h-2.5 text-[#C6AC7E] shrink-0" />
              </div>

              <ProjectGallery
                project={project}
                dark
                onOpenLightbox={onOpenLightbox}
              />
            </div>

            {/* 13. Exact-Order Previous / Back / Next Project Navigation */}
            <footer className="pt-12 border-t border-[#B69A68]/30">
              <p className="label-micro text-[#B69A68] text-center mb-6">
                Continue Exploring Selected Works
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
                <button
                  type="button"
                  onClick={() => onSelectProject?.(prevProject)}
                  className="text-left p-5 bg-[#191817] gold-border-dark flex flex-col justify-between cursor-pointer group"
                >
                  <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.22em] text-[#C6AC7E]">
                    <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1" />
                    Previous Project · {prevProject.index}
                  </span>
                  <p className="mt-2 font-editorial text-2xl sm:text-3xl font-light text-[#F5EFE5]">
                    {prevProject.title}
                  </p>
                  <span className="mt-1 text-[10.5px] uppercase tracking-[0.16em] text-[#F5EFE5]/50 truncate">
                    {prevProject.category}
                  </span>
                </button>

                <div className="flex items-center justify-center">
                  <button
                    type="button"
                    onClick={onClose}
                    className="w-full md:w-auto px-7 py-4 bg-[#E9DFD0] text-[#101010] text-[11px] uppercase tracking-[0.24em] font-medium hover:bg-[#C6AC7E] transition-colors cursor-pointer"
                  >
                    Back to All Projects
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectProject?.(nextProject)}
                  className="text-right p-5 bg-[#191817] gold-border-dark flex flex-col justify-between items-end cursor-pointer group"
                >
                  <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.22em] text-[#C6AC7E]">
                    Next Project · {nextProject.index}
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                  <p className="mt-2 font-editorial text-2xl sm:text-3xl font-light text-[#F5EFE5]">
                    {nextProject.title}
                  </p>
                  <span className="mt-1 text-[10.5px] uppercase tracking-[0.16em] text-[#F5EFE5]/50 truncate max-w-full">
                    {nextProject.category}
                  </span>
                </button>
              </div>

              {isEditableCaseStudy && (
                <p className="mt-8 text-center text-[11px] text-[#F5EFE5]/45">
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
