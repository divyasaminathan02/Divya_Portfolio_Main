import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Expand, Images, ChevronDown } from 'lucide-react';
import { EDUCATION_DATA, PERSONAL_INFO } from '../../data/personal';
import {
  DiamondSparkle,
  EditorialReveal,
  GoldCornerFrame,
} from '../ui/EditorialPrimitives';

const EASE_EDITORIAL = [0.22, 1, 0.36, 1];

export default function AboutSection({ onOpenLightbox }) {
  const { school, college } = EDUCATION_DATA;
  const [galleryExpanded, setGalleryExpanded] = useState(false);

  const primaryCollegePhoto = college.images?.[0] || null;
  const extraCollegePhotos = college.images?.slice(1) || [];
  const schoolPhotos = school.images || [];
  const allAcademicPhotos = [
    ...college.images.map((img) => ({ ...img, group: college.institution })),
    ...schoolPhotos.map((img) => ({ ...img, group: school.institution })),
  ];

  // Combine remaining college photos + additional school photos for the alternating asymmetrical gallery
  const asymmetricGalleryPhotos = [
    ...extraCollegePhotos.map((img) => ({ ...img, tag: 'College Journey' })),
    ...schoolPhotos.slice(1).map((img) => ({ ...img, tag: 'Early Academics' })),
  ];
  const initialGallerySlice = asymmetricGalleryPhotos.slice(0, 4);
  const overflowGallerySlice = asymmetricGalleryPhotos.slice(4);

  const openPhotoInLightbox = (targetSrc) => {
    const startIndex = Math.max(
      0,
      allAcademicPhotos.findIndex((p) => p.src === targetSrc)
    );
    onOpenLightbox?.({
      type: 'gallery',
      title: 'Academic Journey',
      subtitle: `${college.institution} · ${school.institution}`,
      images: allAcademicPhotos,
      startIndex,
    });
  };

  return (
    <section
      id="about"
      className="relative bg-[#E3D6C4] text-[#101010] py-24 sm:py-32 overflow-x-clip border-t-[1.5px] border-[#A88955]"
    >
      {/* Subtle architectural paper grain */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 editorial-grain opacity-50"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* SECTION MASTHEAD STRIP */}
        <EditorialReveal>
          <div className="flex items-center gap-4 mb-12 sm:mb-16">
            <span className="label-micro text-[#8C6D3B] shrink-0">
              02 — About Me &amp; Education
            </span>
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.95, ease: EASE_EDITORIAL }}
              style={{ transformOrigin: '0% 50%' }}
              className="gold-hairline-left flex-1"
            />
            <DiamondSparkle className="w-2.5 h-2.5 text-[#B69A68] shrink-0" />
          </div>
        </EditorialReveal>

        {/* =================================================================
            ACT I — A LITTLE ABOUT ME (LEFT) + COMPACT SCHOOLING (RIGHT)
           ================================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 items-start">
          {/* LEFT — EDITORIAL BIOGRAPHY (7 columns) */}
          <EditorialReveal className="lg:col-span-7">
            <p className="label-micro text-[#8C6D3B] mb-3">Biography</p>
            <h2 className="font-monument uppercase text-4xl sm:text-5xl lg:text-[56px] font-normal tracking-[-0.015em] leading-[1.02] text-[#101010]">
              {PERSONAL_INFO.aboutHeading}
            </h2>

            {/* Animated champagne-gold divider */}
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.85, delay: 0.1, ease: EASE_EDITORIAL }}
              style={{ transformOrigin: '0% 50%' }}
              className="w-28 h-[2px] bg-gradient-to-r from-[#A88955] via-[#C6AC7E] to-transparent shadow-[0_0_8px_rgba(198,172,126,0.28)] my-7 sm:my-8"
            />

            <div className="space-y-5 max-w-2xl">
              <p className="font-editorial text-2xl sm:text-[28px] font-medium text-[#101010] leading-[1.42]">
                {PERSONAL_INFO.aboutParagraphs[0]}
              </p>

              <p className="text-base sm:text-[17px] text-[#2C251F] leading-[1.82]">
                {PERSONAL_INFO.aboutParagraphs[1]}
              </p>

              <p className="pl-5 border-l-2 border-[#A88955] text-base sm:text-[17px] text-[#2C251F] leading-[1.82]">
                {PERSONAL_INFO.aboutParagraphs[2]}
              </p>
            </div>
          </EditorialReveal>

          {/* RIGHT — COMPACT SCHOOL EDUCATION: WHERE IT BEGAN (5 columns) */}
          <EditorialReveal className="lg:col-span-5" delay={0.12}>
            <div className="bg-[#E9DFD0] gold-border-fine p-6 sm:p-8">
              <div className="flex items-center justify-between gap-3 pb-4 border-b-[1.5px] border-[#A88955]/60">
                <span className="label-micro text-[#8C6D3B]">{school.eyebrow}</span>
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#2C251F]">
                  {school.label}
                </span>
              </div>

              <h3 className="mt-5 font-editorial text-2xl sm:text-[28px] font-semibold uppercase tracking-[0.02em] text-[#101010] leading-[1.2]">
                {school.institution}
              </h3>

              {/* Compact Academic Timeline */}
              <div className="mt-6 relative pl-6 space-y-5 before:content-[''] before:absolute before:left-[5px] before:top-2 before:bottom-2 before:w-[1.5px] before:bg-[#A88955]">
                {school.milestones.map((milestone, i) => (
                  <motion.div
                    key={milestone.period}
                    initial={{ opacity: 0, x: -8 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.55, delay: 0.12 + i * 0.1, ease: EASE_EDITORIAL }}
                    className="relative flex items-baseline justify-between gap-4 pb-4 border-b border-[#A88955]/45 last:border-b-0 last:pb-0"
                  >
                    <span
                      aria-hidden="true"
                      className="absolute -left-[24px] top-1.5 w-3 h-3 rotate-45 bg-[#E9DFD0] border-[1.5px] border-[#8C6D3B]"
                    />
                    <span className="label-micro text-[#2C251F]">{milestone.period}</span>
                    <span className="font-editorial text-3xl sm:text-[36px] font-semibold text-[#101010] leading-none tracking-tight">
                      {milestone.score}
                    </span>
                  </motion.div>
                ))}
              </div>

              <p className="mt-5 pt-5 border-t-[1.5px] border-[#A88955]/55 text-sm sm:text-[15px] text-[#2C251F] leading-[1.78]">
                {school.reflection}
              </p>

              {/* Renders school photograph gracefully if uploaded */}
              {schoolPhotos.length > 0 && (
                <div className="mt-5 pt-5 border-t border-[#B69A68]/25">
                  <button
                    type="button"
                    onClick={() => openPhotoInLightbox(schoolPhotos[0].src)}
                    className="group relative block w-full overflow-hidden gold-border-fine aspect-[16/10] bg-[#E3D6C4] cursor-pointer"
                  >
                    <img
                      src={schoolPhotos[0].src}
                      alt={schoolPhotos[0].alt || school.institution}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                    {schoolPhotos[0].caption && (
                      <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#101010]/80 to-transparent px-3.5 py-2.5 text-left text-[11px] text-[#F5EFE5]/90">
                        {schoolPhotos[0].caption}
                      </span>
                    )}
                  </button>
                </div>
              )}
            </div>
          </EditorialReveal>
        </div>

        {/* =================================================================
            ACT II — COLLEGE EDUCATION: MY ENGINEERING JOURNEY (DOMINANT FEATURE)
           ================================================================= */}
        <EditorialReveal delay={0.06} className="mt-16 sm:mt-24">
          <GoldCornerFrame
            dark
            cornerSize={16}
            className="bg-[#101010] text-[#F5EFE5] p-7 sm:p-11 lg:p-14 shadow-[0_30px_80px_-34px_rgba(16,16,16,0.55)]"
          >
            {/* Top College Feature Header */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b-[1.5px] border-[#C6AC7E]/45">
              <div className="flex items-center gap-3">
                <DiamondSparkle className="w-3 h-3 text-[#C6AC7E]" />
                <span className="label-micro text-[#C6AC7E]">
                  {college.label} — {college.eyebrow}
                </span>
              </div>
              <span className="px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.22em] border-[1.5px] border-[#C6AC7E]/75 text-[#F5EFE5] bg-[#191817]">
                {college.period}
              </span>
            </div>

            {/* Main College Feature Grid */}
            <div className="mt-9 lg:mt-11 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left: Institution, Degree, Oversized CGPA, Journey Narrative */}
              <div className="lg:col-span-7 flex flex-col justify-between">
                <div>
                  <h3 className="font-monument uppercase text-3xl sm:text-4xl lg:text-[46px] font-normal text-[#F5EFE5] leading-[1.06] tracking-[0.01em]">
                    {college.institution}
                  </h3>

                  <div className="mt-3.5 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#C6AC7E]">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="w-4 h-4 stroke-[1.7]" />
                      {college.location}
                    </span>
                    <span aria-hidden="true" className="text-[#C6AC7E]/60">
                      ·
                    </span>
                    <span className="text-[#E3D6C4]">{college.period}</span>
                  </div>

                  <p className="mt-5 font-editorial text-2xl sm:text-[26px] text-[#F5EFE5] font-normal leading-snug">
                    {college.degree}
                  </p>
                </div>

                {/* Prominent Typographic CGPA Display */}
                <div className="my-8 py-7 border-y-[1.5px] border-[#C6AC7E]/45 grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
                  <div className="sm:col-span-5 flex items-baseline gap-3">
                    <span className="font-monument text-6xl sm:text-7xl lg:text-[82px] font-normal text-[#C6AC7E] leading-none tracking-[-0.02em]">
                      {college.cgpa}
                    </span>
                    <span className="label-micro text-[#E3D6C4]">CGPA</span>
                  </div>

                  <div className="sm:col-span-7 sm:border-l-[1.5px] sm:border-[#C6AC7E]/45 sm:pl-6">
                    <p className="label-micro text-[#C6AC7E]">Academic Record</p>
                    <p className="mt-2 text-base text-[#F5EFE5] leading-relaxed">
                      {college.cgpaContext}.
                    </p>
                  </div>
                </div>

                <p className="text-base sm:text-[16.5px] text-[#E3D6C4] leading-[1.82] max-w-2xl">
                  {college.journeySummary}
                </p>
              </div>

              {/* Right: Prominent College Photograph Slot */}
              <div className="lg:col-span-5 flex justify-center lg:justify-end">
                <div className="relative w-full max-w-[420px]">
                  {/* Subtle offset architectural hairline behind image on desktop */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none hidden sm:block absolute -top-3 -right-3 bottom-3 left-3 border-[0.5px] border-[#B69A68]/30"
                  />

                  <GoldCornerFrame dark cornerSize={12} className="relative bg-[#191817] p-2.5">
                    {primaryCollegePhoto ? (
                      <button
                        type="button"
                        onClick={() => openPhotoInLightbox(primaryCollegePhoto.src)}
                        className="group relative block w-full aspect-[4/5] overflow-hidden bg-[#101010] cursor-pointer"
                      >
                        <motion.img
                          src={primaryCollegePhoto.src}
                          alt={primaryCollegePhoto.alt || college.institution}
                          initial={{ scale: 1.04, opacity: 0.85 }}
                          whileInView={{ scale: 1, opacity: 1 }}
                          viewport={{ once: true, amount: 0.25 }}
                          transition={{ duration: 0.9, ease: EASE_EDITORIAL }}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                        />
                        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#101010]/85 via-[#101010]/30 to-transparent p-4 flex items-end justify-between gap-2">
                          <span className="text-xs text-[#F5EFE5]/90 text-left">
                            {primaryCollegePhoto.caption || college.institution}
                          </span>
                          <Expand className="w-3.5 h-3.5 text-[#C6AC7E] shrink-0" />
                        </div>
                      </button>
                    ) : (
                      <div className="relative aspect-[4/5] w-full bg-gradient-to-b from-[#191817] to-[#121110] flex flex-col justify-between p-6 sm:p-8 text-center">
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-3.5 border-[0.5px] border-[#B69A68]/22"
                        />
                        <div className="relative z-10 flex items-center justify-between text-[10px] uppercase tracking-[0.22em] text-[#C6AC7E]/80">
                          <span>Campus Feature</span>
                          <span>{college.period}</span>
                        </div>

                        <div className="relative z-10 my-auto py-4">
                          <span className="font-monument text-5xl sm:text-6xl font-normal text-[#B69A68]/20 block leading-none select-none">
                            SECE
                          </span>
                          <p className="mt-4 font-editorial text-2xl font-light text-[#F5EFE5]">
                            College Photograph
                          </p>
                          <p className="mt-2 text-xs text-[#F5EFE5]/55 leading-relaxed max-w-[230px] mx-auto">
                            Add campus or engineering photographs in{' '}
                            <code className="text-[#C6AC7E]">src/data/personal.js</code>
                          </p>
                        </div>

                        <div className="relative z-10 pt-3 border-t border-[#B69A68]/20 flex items-center justify-center gap-2 text-[10px] uppercase tracking-[0.2em] text-[#C6AC7E]/75">
                          <Images className="w-3.5 h-3.5" />
                          <span>public/assets/academics/</span>
                        </div>
                      </div>
                    )}
                  </GoldCornerFrame>
                </div>
              </div>
            </div>
          </GoldCornerFrame>
        </EditorialReveal>

        {/* =================================================================
            ACT III — ASYMMETRIC EDITORIAL GRID (01 — 04 PERSONAL FOCUS)
           ================================================================= */}
        <div className="mt-16 sm:mt-24">
          <EditorialReveal>
            <div className="flex flex-wrap items-baseline justify-between gap-4 mb-10 sm:mb-12">
              <div>
                <p className="label-micro text-[#B69A68]">Engineering Perspective</p>
                <h3 className="mt-2 font-editorial text-3xl sm:text-4xl font-light text-[#101010]">
                  How I Learn, Build &amp; <span className="italic text-[#4B4035]">Grow</span>
                </h3>
              </div>
              <span className="text-xs uppercase tracking-[0.2em] text-[#4B4035]/70">
                Personal Focus &amp; Direction
              </span>
            </div>
          </EditorialReveal>

          {/* Staggered Two-Column Asymmetric Editorial Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 lg:gap-x-16 gap-y-10">
            {college.editorialBlocks.map((block, idx) => {
              const isRightColumn = idx % 2 === 1;
              return (
                <EditorialReveal
                  key={block.number}
                  delay={idx * 0.08}
                  className={isRightColumn ? 'md:mt-10' : ''}
                >
                  <div className="group pt-7 pb-6 border-t-[1.5px] border-[#A88955] hover:border-[#101010] transition-colors duration-300">
                    <div className="flex items-start gap-5 sm:gap-7">
                      <span className="font-editorial text-5xl sm:text-6xl font-medium text-[#8C6D3B] group-hover:text-[#101010] transition-colors duration-300 leading-none shrink-0">
                        {block.number}
                      </span>

                      <div className="pt-1">
                        <div className="flex items-center gap-2.5">
                          <DiamondSparkle className="w-2.5 h-2.5 text-[#8C6D3B] shrink-0" />
                          <h4 className="label-micro text-[#101010] tracking-[0.22em]">
                            {block.title}
                          </h4>
                        </div>
                        <p className="mt-3 font-editorial text-2xl sm:text-[26px] font-medium text-[#2C251F] group-hover:text-[#101010] transition-colors duration-300 leading-[1.38]">
                          {block.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </EditorialReveal>
              );
            })}
          </div>
        </div>

        {/* =================================================================
            ACT IV — ALTERNATING ASYMMETRICAL PHOTOGRAPH GALLERY & EXPANDABLE ARCHIVE
           ================================================================= */}
        {asymmetricGalleryPhotos.length > 0 && (
          <div className="mt-16 sm:mt-24 pt-12 border-t border-[#B69A68]/35">
            <EditorialReveal>
              <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
                <div>
                  <p className="label-micro text-[#B69A68]">Visual Chronicle</p>
                  <h3 className="mt-1.5 font-editorial text-3xl sm:text-4xl font-light text-[#101010]">
                    Moments from the <span className="italic text-[#4B4035]">Academic Journey</span>
                  </h3>
                </div>
                <span className="label-micro text-[#4B4035]/75">
                  {allAcademicPhotos.length} Photograph{allAcademicPhotos.length > 1 ? 's' : ''}
                </span>
              </div>
            </EditorialReveal>

            {/* Alternating Left / Right Asymmetric Pairs (Unlimited Photos Supported) */}
            <div className="space-y-10 sm:space-y-14">
              {initialGallerySlice.map((photo, idx) => {
                const imageOnLeft = idx % 2 === 0;
                return (
                  <EditorialReveal key={`${photo.src}-${idx}`} delay={0.05}>
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-center">
                      <div
                        className={`md:col-span-7 ${
                          imageOnLeft ? 'md:order-1' : 'md:order-2 md:col-start-6'
                        }`}
                      >
                        <div className="relative">
                          {/* Subtle overlapping gold frame offset on desktop only */}
                          <div
                            aria-hidden="true"
                            className={`pointer-events-none hidden md:block absolute -bottom-3 ${
                              imageOnLeft ? '-right-3 left-4' : '-left-3 right-4'
                            } top-4 border-[0.75px] border-[#B69A68]/45`}
                          />
                          <button
                            type="button"
                            onClick={() => openPhotoInLightbox(photo.src)}
                            className="group relative block w-full overflow-hidden bg-[#E9DFD0] p-2 gold-border-fine cursor-pointer"
                          >
                            <div className="aspect-[16/10] w-full overflow-hidden bg-[#191817]">
                              <img
                                src={photo.src}
                                alt={photo.alt || photo.caption || 'Academic photograph'}
                                loading="lazy"
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                              />
                            </div>
                          </button>
                        </div>
                      </div>

                      <div
                        className={`md:col-span-4 ${
                          imageOnLeft ? 'md:order-2 md:col-start-9' : 'md:order-1 md:col-start-1'
                        }`}
                      >
                        <span className="label-micro text-[#B69A68]">
                          {String(idx + 1).padStart(2, '0')} · {photo.tag}
                        </span>
                        <div className="w-12 h-[0.75px] bg-[#B69A68]/65 my-3.5" />
                        <p className="font-editorial text-2xl text-[#101010] leading-snug">
                          {photo.caption || photo.alt || 'Academic Milestone'}
                        </p>
                        <button
                          type="button"
                          onClick={() => openPhotoInLightbox(photo.src)}
                          className="mt-4 inline-flex items-center gap-2 text-[10.5px] uppercase tracking-[0.2em] text-[#4B4035] hover:text-[#101010] transition-colors cursor-pointer"
                        >
                          <Expand className="w-3.5 h-3.5 text-[#B69A68]" />
                          <span>View Full Frame</span>
                        </button>
                      </div>
                    </div>
                  </EditorialReveal>
                );
              })}
            </div>

            {/* Expandable Gallery for Unlimited Additional Photographs */}
            {overflowGallerySlice.length > 0 && (
              <div className="mt-12">
                <div className="flex justify-center">
                  <button
                    type="button"
                    onClick={() => setGalleryExpanded((prev) => !prev)}
                    className="inline-flex items-center gap-3 px-6 py-3 bg-[#E9DFD0] text-[#101010] text-[11px] uppercase tracking-[0.22em] gold-border-fine hover:bg-[#101010] hover:text-[#F5EFE5] cursor-pointer"
                  >
                    <span>
                      {galleryExpanded
                        ? 'Collapse Additional Photographs'
                        : `Explore ${overflowGallerySlice.length} More Photograph${
                            overflowGallerySlice.length > 1 ? 's' : ''
                          }`}
                    </span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 text-[#B69A68] transition-transform duration-300 ${
                        galleryExpanded ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                </div>

                <AnimatePresence initial={false}>
                  {galleryExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.45, ease: EASE_EDITORIAL }}
                      className="overflow-hidden"
                    >
                      <div className="pt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {overflowGallerySlice.map((photo, idx) => (
                          <button
                            key={`${photo.src}-extra-${idx}`}
                            type="button"
                            onClick={() => openPhotoInLightbox(photo.src)}
                            className="group text-left bg-[#E9DFD0] p-2 gold-border-fine cursor-pointer"
                          >
                            <div className="aspect-[4/3] w-full overflow-hidden bg-[#191817]">
                              <img
                                src={photo.src}
                                alt={photo.alt || photo.caption || 'Academic memory'}
                                loading="lazy"
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                              />
                            </div>
                            {photo.caption && (
                              <p className="mt-2.5 px-1 text-xs text-[#4B4035] truncate">
                                {photo.caption}
                              </p>
                            )}
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
