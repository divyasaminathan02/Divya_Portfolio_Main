import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Expand, ChevronDown, GraduationCap, Sparkles, Compass } from 'lucide-react';
import { EDUCATION_DATA, PERSONAL_INFO } from '../../data/personal';
import {
  DiamondSparkle,
  EditorialReveal,
  EditorialWatermark,
  FolioTag,
  GoldCornerFrame,
  OrbitalMotif,
} from '../ui/EditorialPrimitives';
import { TechIcon } from '../ui/TechIcons';

const EASE_EDITORIAL = [0.22, 1, 0.36, 1];

// Existing authentic photographs already uploaded by Sri Divya Dharshini V S
const AUTHENTIC_ABOUT_FRAMES = {
  portrait: PERSONAL_INFO.portraitImages?.[0] || {
    src: '/assets/profile/divya-portrait.jpg',
    alt: 'Sri Divya Dharshini V S — Personal Portrait',
    caption: 'Sri Divya Dharshini V S — B.Tech CSBS',
  },
  campusAction: {
    src: '/assets/beyond-academics/mentoring/mentoring-session-2.jpg',
    alt: 'Sri Divya Dharshini guiding students in campus engineering lab at Coimbatore',
    caption: 'Campus Engineering Lab · Peer Technical Session',
  },
  stagePitch: {
    src: '/assets/hackathons/fintech-esummit/psg-stage-presentation.jpg',
    alt: 'Sri Divya Dharshini presenting FinSight AI on stage',
    caption: 'Presenting Applied AI · National E-Summit Stage',
  },
  hackathonBuild: {
    src: '/assets/hackathons/odoo-2026/odoo-team-working.jpg',
    alt: 'Team building software during Odoo Hackathon 2026',
    caption: 'Collaborative Engineering · 36-Hour Sprint',
  },
};

const FLOATING_DOMAIN_LABELS = [
  { label: 'AI / ML', icon: 'Machine Learning' },
  { label: 'Generative AI', icon: 'Generative AI' },
  { label: 'Full-Stack Development', icon: 'React.js' },
];

export default function AboutSection({ onOpenLightbox }) {
  const { school, college } = EDUCATION_DATA;
  const [galleryExpanded, setGalleryExpanded] = useState(false);

  const primaryCollegePhoto = college.images?.[0] || AUTHENTIC_ABOUT_FRAMES.campusAction;
  const secondaryCollegePhoto = college.images?.[1] || AUTHENTIC_ABOUT_FRAMES.hackathonBuild;
  const extraCollegePhotos = college.images?.slice(1) || [];
  const schoolPhotos = school.images || [];

  const allAcademicPhotos = [
    ...(college.images.length > 0
      ? college.images.map((img) => ({ ...img, group: college.institution }))
      : [
          { ...AUTHENTIC_ABOUT_FRAMES.portrait, group: PERSONAL_INFO.fullName },
          { ...AUTHENTIC_ABOUT_FRAMES.campusAction, group: college.institution },
          { ...AUTHENTIC_ABOUT_FRAMES.stagePitch, group: 'Engineering Journey' },
          { ...AUTHENTIC_ABOUT_FRAMES.hackathonBuild, group: 'Engineering Journey' },
        ]),
    ...schoolPhotos.map((img) => ({ ...img, group: school.institution })),
  ];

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
      title: 'Personal & Academic Journey',
      subtitle: `${college.institution} · ${school.institution}`,
      images: allAcademicPhotos,
      startIndex,
    });
  };

  return (
    <section
      id="about"
      className="relative bg-[#E3D6C4] text-[#24151A] py-24 sm:py-32 overflow-x-clip border-t-2 border-[#B69A68]"
    >
      {/* Subtle architectural textures, geometric lines & oversized decorative SD monogram */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 editorial-geo-light opacity-70"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 editorial-grain opacity-60"
      />
      <EditorialWatermark
        text="SD"
        className="hidden md:block absolute top-14 -right-6 text-[clamp(11rem,22vw,20rem)]"
      />
      <OrbitalMotif className="hidden lg:block absolute -left-28 top-32 w-[420px] h-[420px] opacity-65 animate-orbit-slow" />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* SECTION MASTHEAD STRIP */}
        <EditorialReveal>
          <div className="flex flex-wrap items-center justify-between gap-4 mb-12 sm:mb-16">
            <div className="flex items-center gap-4 flex-1 min-w-[220px]">
              <span className="label-micro text-[#713448] shrink-0">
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
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <DiamondSparkle className="w-2.5 h-2.5 text-[#806B43]" />
              <FolioTag index="02" total="10" />
            </div>
          </div>
        </EditorialReveal>

        {/* =================================================================
            ACT I — PERSONAL EDITORIAL COMPOSITION:
            LEFT: LAYERED PORTRAIT + OVERLAPPING REAL PHOTO + FLOATING DOMAIN TAGS
            RIGHT: ELEGANT BIOGRAPHY + PERSONAL IDENTITY HIGHLIGHTS
           ================================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* LEFT 5 COLS — LAYERED PERSONAL PORTRAIT COMPOSITION */}
          <EditorialReveal className="lg:col-span-5">
            <div className="relative mx-auto max-w-[440px] lg:max-w-none pb-6 sm:pb-12">
              {/* Architectural offset champagne-gold frame behind primary portrait */}
              <div
                aria-hidden="true"
                className="pointer-events-none hidden sm:block absolute -top-4 -left-4 right-8 bottom-16 border-[1.5px] border-[#9E8050]/75"
              />

              {/* Primary Personal Portrait in Decorative Gold Frame */}
              <GoldCornerFrame
                dark={false}
                cornerSize={18}
                className="relative z-10 bg-[#E9DFD0] p-3 sm:p-3.5 shadow-[0_28px_72px_-26px_rgba(49,40,32,0.42)] group"
              >
                <button
                  type="button"
                  onClick={() => openPhotoInLightbox(AUTHENTIC_ABOUT_FRAMES.portrait.src)}
                  className="relative block w-full aspect-[4/4.4] overflow-hidden bg-[#E9DFD0] cursor-pointer"
                  aria-label="Inspect portrait in full screen"
                >
                  <motion.img
                    src={AUTHENTIC_ABOUT_FRAMES.portrait.src}
                    alt={AUTHENTIC_ABOUT_FRAMES.portrait.alt}
                    initial={{ scale: 1.04, opacity: 0.9 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.9, ease: EASE_EDITORIAL }}
                    className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#3F1828]/70 via-[#3F1828]/15 to-transparent"
                  />
                  <span className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between text-xs uppercase tracking-[0.18em] text-[#F5EFE5]">
                    <span>{PERSONAL_INFO.fullName}</span>
                    <Expand className="w-3.5 h-3.5 text-[#D2B77F]" />
                  </span>
                </button>
              </GoldCornerFrame>

              {/* Overlapping Secondary Real Frame (Stage Presentation) — Desktop overlap, clean mobile stack */}
              <motion.button
                type="button"
                whileHover={{ y: -4 }}
                transition={{ duration: 0.32, ease: EASE_EDITORIAL }}
                onClick={() => openPhotoInLightbox(AUTHENTIC_ABOUT_FRAMES.stagePitch.src)}
                className="mt-4 sm:mt-0 sm:absolute sm:-right-4 sm:bottom-0 sm:w-[54%] z-20 block w-full text-left bg-[#541F32] p-2 border-2 border-[#C6AC7E] shadow-[0_22px_54px_-16px_rgba(36,21,26,0.55),0_0_10px_rgba(198,172,126,0.28)] group cursor-pointer"
                aria-label="View stage presentation photograph"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#3F1828]">
                  <img
                    src={AUTHENTIC_ABOUT_FRAMES.stagePitch.src}
                    alt={AUTHENTIC_ABOUT_FRAMES.stagePitch.alt}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                  />
                </div>
                <div className="pt-2 px-1 flex items-center justify-between gap-2 text-[11px] uppercase tracking-[0.16em] text-[#D2B77F]">
                  <span className="truncate">In Action · National Stage</span>
                  <Expand className="w-3 h-3 shrink-0" />
                </div>
              </motion.button>

              {/* Floating Editorial Monogram Badge (Top-Right Accent on Desktop) */}
              <div
                aria-hidden="true"
                className="hidden sm:flex absolute -top-5 -right-4 z-20 w-16 h-16 bg-[#541F32] border-2 border-[#C6AC7E] shadow-[0_0_12px_rgba(198,172,126,0.3)] items-center justify-center animate-float-gentle"
              >
                <span className="font-monument text-2xl text-[#D2B77F] tracking-wider">SD</span>
              </div>
            </div>
          </EditorialReveal>

          {/* RIGHT 7 COLS — EDITORIAL BIOGRAPHY & FLOATING DOMAIN LABELS */}
          <EditorialReveal className="lg:col-span-7" delay={0.08}>
            <div className="inline-flex items-center gap-2.5 mb-3">
              <Sparkles className="w-4 h-4 text-[#713448]" />
              <p className="label-micro text-[#713448]">Personal Editorial · Biography</p>
            </div>

            <h2 className="font-monument uppercase text-4xl sm:text-5xl lg:text-[58px] font-normal tracking-[-0.015em] leading-[1.01] text-[#541F32]">
              {PERSONAL_INFO.aboutHeading}
            </h2>

            {/* Animated Luminous Gold Divider */}
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.85, delay: 0.1, ease: EASE_EDITORIAL }}
              style={{ transformOrigin: '0% 50%' }}
              className="w-36 h-[2px] bg-gradient-to-r from-[#541F32] via-[#C6AC7E] to-transparent shadow-[0_0_10px_rgba(198,172,126,0.3)] my-6 sm:my-7"
            />

            {/* Floating Information Labels for AI/ML, Generative AI & Full-Stack Development */}
            <div className="flex flex-wrap items-center gap-3 mb-7">
              {FLOATING_DOMAIN_LABELS.map((item, idx) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.45, delay: 0.1 + idx * 0.08, ease: EASE_EDITORIAL }}
                  whileHover={{ y: -3 }}
                  className={`inline-flex items-center gap-2.5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] border-[1.5px] shadow-[0_10px_24px_-14px_rgba(84,31,50,0.32)] transition-all duration-300 ${
                    idx === 1
                      ? 'bg-[#541F32] text-[#F5EFE5] border-[#C6AC7E] shadow-[0_0_10px_rgba(198,172,126,0.24)]'
                      : 'bg-[#F5EFE5] text-[#541F32] border-[#B69A68] hover:border-[#713448]'
                  }`}
                >
                  <TechIcon
                    name={item.icon}
                    className={`w-4 h-4 ${idx === 1 ? 'text-[#D2B77F]' : 'text-[#713448]'}`}
                  />
                  <span>{item.label}</span>
                </motion.div>
              ))}
            </div>

            {/* Layered Biography Card */}
            <div className="bg-[#F5EFE5]/95 gold-border-fine p-6 sm:p-8 lg:p-9 space-y-5">
              <p className="font-editorial text-2xl sm:text-[28px] font-semibold text-[#24151A] leading-[1.4]">
                {PERSONAL_INFO.aboutParagraphs[0]}
              </p>

              <p className="text-base sm:text-[17px] text-[#393036] leading-[1.82]">
                {PERSONAL_INFO.aboutParagraphs[1]}
              </p>

              <p className="pl-5 border-l-2 border-[#713448] text-base sm:text-[17px] text-[#393036] leading-[1.82]">
                {PERSONAL_INFO.aboutParagraphs[2]}
              </p>

              {/* Quick Verified Identity Strip */}
              <div className="pt-5 border-t-[1.5px] border-[#B69A68]/50 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                <div>
                  <span className="block uppercase tracking-[0.18em] text-[#713448] font-semibold">
                    Discipline
                  </span>
                  <span className="mt-1 block text-sm font-medium text-[#24151A]">
                    B.Tech CSBS
                  </span>
                </div>
                <div>
                  <span className="block uppercase tracking-[0.18em] text-[#713448] font-semibold">
                    Current Record
                  </span>
                  <span className="mt-1 block text-sm font-medium text-[#24151A]">
                    8.77 CGPA · 2024–2028
                  </span>
                </div>
                <div>
                  <span className="block uppercase tracking-[0.18em] text-[#713448] font-semibold">
                    Location
                  </span>
                  <span className="mt-1 block text-sm font-medium text-[#24151A]">
                    Coimbatore, India
                  </span>
                </div>
              </div>
            </div>
          </EditorialReveal>
        </div>

        {/* =================================================================
            ACT II — VISUAL ACADEMIC JOURNEY TIMELINE (SCHOOL → COLLEGE)
           ================================================================= */}
        <div className="mt-20 sm:mt-28">
          <EditorialReveal>
            <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
              <div>
                <span className="label-micro text-[#713448]">Academic Chronicle · 2021 — 2028</span>
                <h3 className="mt-2 font-monument uppercase text-3xl sm:text-4xl lg:text-[42px] font-normal text-[#541F32] leading-[1.06]">
                  Education &amp; Academic Foundation
                </h3>
              </div>
              <span className="inline-flex items-center gap-2 px-4 py-2 bg-[#F5EFE5] border-[1.5px] border-[#B69A68] text-xs font-semibold uppercase tracking-[0.18em] text-[#541F32]">
                <GraduationCap className="w-4 h-4 text-[#713448]" />
                <span>Chronological Milestones</span>
              </span>
            </div>
          </EditorialReveal>

          {/* Visual Horizontal Milestone Ribbon on Desktop / Vertical on Mobile */}
          <EditorialReveal delay={0.05} className="mb-10">
            <div className="relative bg-[#F5EFE5] border-[1.5px] border-[#B69A68] p-5 sm:p-7">
              <div
                aria-hidden="true"
                className="hidden md:block absolute top-1/2 left-12 right-12 h-[2px] -translate-y-1/2 bg-gradient-to-r from-[#B69A68] via-[#C6AC7E] to-[#541F32]"
              />
              <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-5">
                {school.milestones.map((m, idx) => (
                  <div
                    key={m.period}
                    className="flex items-center md:flex-col md:text-center gap-4 md:gap-2 bg-[#F5EFE5] md:px-4"
                  >
                    <span className="w-10 h-10 shrink-0 bg-[#E9DFD0] border-2 border-[#713448] flex items-center justify-center shadow-[0_0_10px_rgba(198,172,126,0.28)]">
                      <span className="w-2.5 h-2.5 rotate-45 bg-[#541F32]" />
                    </span>
                    <div>
                      <span className="label-micro text-[#713448] block">{m.period}</span>
                      <span className="font-monument text-2xl sm:text-3xl text-[#24151A] block mt-0.5">
                        {m.score}
                      </span>
                      <span className="text-xs text-[#51434A] block">
                        {idx === 0 ? 'St. Ignatius Convent HSS' : 'Higher Secondary Milestone'}
                      </span>
                    </div>
                  </div>
                ))}

                {/* Prominent College Node */}
                <div className="flex items-center md:flex-col md:text-center gap-4 md:gap-2 bg-[#541F32] text-[#F5EFE5] p-4 border-2 border-[#C6AC7E] shadow-[0_0_14px_rgba(198,172,126,0.3)]">
                  <span className="w-10 h-10 shrink-0 bg-[#713448] border-2 border-[#D2B77F] flex items-center justify-center">
                    <GraduationCap className="w-4 h-4 text-[#D2B77F]" />
                  </span>
                  <div>
                    <span className="label-micro text-[#D2B77F] block">{college.period}</span>
                    <span className="font-monument text-2xl sm:text-3xl text-[#F5EFE5] block mt-0.5">
                      {college.cgpa} CGPA
                    </span>
                    <span className="text-xs text-[#E3D6C4] block">
                      Sri Eshwar College of Engineering
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </EditorialReveal>

          {/* DOMINANT COLLEGE FEATURE (DEEP WINE MAROON & BURGUNDY) + REFINED SCHOOL FOUNDATION */}
          <div className="space-y-8">
            {/* PROMINENT COLLEGE SHOWCASE */}
            <EditorialReveal delay={0.07}>
              <GoldCornerFrame
                dark
                cornerSize={18}
                className="relative overflow-hidden bg-[#541F32] text-[#F5EFE5] p-7 sm:p-11 lg:p-14 shadow-[0_32px_88px_-32px_rgba(36,21,26,0.6)]"
              >
                {/* Subtle diagonal texture + orbital decoration inside Deep Wine Maroon feature */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 editorial-diagonal-weave opacity-80"
                />
                <OrbitalMotif
                  dark
                  className="hidden lg:block absolute -right-24 -top-24 w-[340px] h-[340px] opacity-40"
                />

                <div className="relative z-10">
                  {/* Top College Feature Header */}
                  <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b-[1.5px] border-[#C6AC7E]/65">
                    <div className="flex items-center gap-3">
                      <DiamondSparkle className="w-3 h-3 text-[#D2B77F]" />
                      <span className="label-micro text-[#D2B77F]">
                        {college.label} — {college.eyebrow}
                      </span>
                    </div>
                    <span className="px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.22em] border-[1.5px] border-[#D2B77F] text-[#F5EFE5] bg-[#3F1828] shadow-[0_0_10px_rgba(198,172,126,0.24)]">
                      {college.period}
                    </span>
                  </div>

                  {/* Main College Feature Grid */}
                  <div className="mt-9 lg:mt-11 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                    {/* Left 7 Cols: Institution, Degree, Oversized CGPA, Journey Narrative */}
                    <div className="lg:col-span-7 flex flex-col justify-between">
                      <div>
                        <h3 className="font-monument uppercase text-3xl sm:text-4xl lg:text-[46px] font-normal text-[#F5EFE5] leading-[1.06] tracking-[0.01em]">
                          {college.institution}
                        </h3>

                        <div className="mt-3.5 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#D2B77F]">
                          <span className="inline-flex items-center gap-1.5">
                            <MapPin className="w-4 h-4 stroke-[1.7]" />
                            {college.location}
                          </span>
                          <span aria-hidden="true" className="text-[#D2B77F]/60">
                            ·
                          </span>
                          <span className="text-[#E9DFD0]">{college.period}</span>
                        </div>

                        <p className="mt-5 font-editorial text-2xl sm:text-[27px] text-[#F5EFE5] font-medium leading-snug">
                          {college.degree}
                        </p>
                      </div>

                      {/* Prominent Typographic CGPA Display in Deep Burgundy Panel */}
                      <div className="my-8 p-6 sm:p-7 bg-[#3F1828] border-[1.5px] border-[#C6AC7E]/80 shadow-[0_0_12px_rgba(198,172,126,0.22)] grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
                        <div className="sm:col-span-5 flex items-baseline gap-3">
                          <span className="font-monument text-6xl sm:text-7xl lg:text-[82px] font-normal text-[#D2B77F] leading-none tracking-[-0.02em]">
                            {college.cgpa}
                          </span>
                          <span className="label-micro text-[#F5EFE5]">CGPA</span>
                        </div>

                        <div className="sm:col-span-7 sm:border-l-[1.5px] sm:border-[#C6AC7E]/50 sm:pl-6">
                          <p className="label-micro text-[#D2B77F]">Academic Record</p>
                          <p className="mt-2 text-base text-[#F5EFE5] leading-relaxed">
                            {college.cgpaContext}.
                          </p>
                        </div>
                      </div>

                      <p className="text-base sm:text-[17px] text-[#E9DFD0] leading-[1.82] max-w-2xl">
                        {college.journeySummary}
                      </p>
                    </div>

                    {/* Right 5 Cols: Layered Authentic College & Engineering Visual Composition */}
                    <div className="lg:col-span-5">
                      <div className="relative sm:pb-14">
                        <div
                          aria-hidden="true"
                          className="pointer-events-none hidden sm:block absolute -top-3.5 -right-3.5 bottom-16 left-4 border-[1.5px] border-[#C6AC7E]/60"
                        />

                        {/* Primary Authentic Lab / Campus Image */}
                        <GoldCornerFrame
                          dark
                          cornerSize={14}
                          className="relative z-10 bg-[#713448] p-2.5"
                        >
                          <button
                            type="button"
                            onClick={() => openPhotoInLightbox(primaryCollegePhoto.src)}
                            className="group relative block w-full aspect-[16/11] overflow-hidden bg-[#3F1828] cursor-pointer"
                          >
                            <img
                              src={primaryCollegePhoto.src}
                              alt={primaryCollegePhoto.alt || college.institution}
                              loading="lazy"
                              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                            />
                            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#3F1828]/92 via-[#3F1828]/35 to-transparent p-3.5 flex items-end justify-between gap-2">
                              <span className="text-xs text-[#F5EFE5] text-left">
                                {primaryCollegePhoto.caption || college.institution}
                              </span>
                              <Expand className="w-3.5 h-3.5 text-[#D2B77F] shrink-0" />
                            </div>
                          </button>
                        </GoldCornerFrame>

                        {/* Overlapping Secondary Real Engineering Photo */}
                        <motion.button
                          type="button"
                          whileHover={{ y: -4 }}
                          transition={{ duration: 0.32, ease: EASE_EDITORIAL }}
                          onClick={() => openPhotoInLightbox(secondaryCollegePhoto.src)}
                          className="mt-4 sm:mt-0 sm:absolute sm:right-3 sm:bottom-0 sm:w-[62%] z-20 block w-full text-left bg-[#3F1828] p-2 border-[1.5px] border-[#D2B77F] shadow-[0_22px_50px_-14px_rgba(36,21,26,0.75)] group cursor-pointer"
                        >
                          <div className="aspect-[16/9] w-full overflow-hidden bg-[#541F32]">
                            <img
                              src={secondaryCollegePhoto.src}
                              alt={secondaryCollegePhoto.alt || 'Engineering journey'}
                              loading="lazy"
                              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                            />
                          </div>
                          <div className="pt-2 px-1 flex items-center justify-between gap-2 text-[11px] uppercase tracking-[0.15em] text-[#D2B77F]">
                            <span className="truncate">
                              {secondaryCollegePhoto.caption || 'Engineering Collaboration'}
                            </span>
                            <Expand className="w-3 h-3 shrink-0" />
                          </div>
                        </motion.button>
                      </div>
                    </div>
                  </div>
                </div>
              </GoldCornerFrame>
            </EditorialReveal>

            {/* SCHOOL EDUCATION — REFINED WARM IVORY FOUNDATION PANEL */}
            <EditorialReveal delay={0.1}>
              <div className="bg-[#F5EFE5] gold-border-fine p-6 sm:p-9 lg:p-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <div className="lg:col-span-7">
                    <div className="flex flex-wrap items-center gap-3 mb-3">
                      <span className="label-micro text-[#713448]">{school.eyebrow}</span>
                      <span aria-hidden="true" className="text-[#B69A68]">·</span>
                      <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#51434A]">
                        {school.label}
                      </span>
                    </div>

                    <h3 className="font-editorial text-3xl sm:text-[34px] font-semibold uppercase tracking-[0.02em] text-[#541F32] leading-[1.15]">
                      {school.institution}
                    </h3>

                    <p className="mt-4 text-base text-[#393036] leading-[1.8] max-w-2xl">
                      {school.reflection}
                    </p>
                  </div>

                  {/* Visual Score Cards */}
                  <div className="lg:col-span-5">
                    <div className="relative grid grid-cols-2 gap-4">
                      {school.milestones.map((milestone) => (
                        <div
                          key={milestone.period}
                          className="p-5 bg-[#E9DFD0] border-[1.5px] border-[#B69A68] hover:border-[#713448] hover:-translate-y-1 transition-all duration-300"
                        >
                          <span className="label-micro text-[#713448] block">
                            {milestone.period}
                          </span>
                          <span className="mt-2 block font-monument text-4xl sm:text-[42px] font-normal text-[#541F32] leading-none">
                            {milestone.score}
                          </span>
                          <div className="mt-3 w-10 h-[1.5px] bg-[#B69A68]" />
                        </div>
                      ))}
                    </div>

                    {schoolPhotos.length > 0 && (
                      <div className="mt-4">
                        <button
                          type="button"
                          onClick={() => openPhotoInLightbox(schoolPhotos[0].src)}
                          className="group relative block w-full overflow-hidden gold-border-fine aspect-[16/9] bg-[#E3D6C4] cursor-pointer"
                        >
                          <img
                            src={schoolPhotos[0].src}
                            alt={schoolPhotos[0].alt || school.institution}
                            loading="lazy"
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                          />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </EditorialReveal>
          </div>
        </div>

        {/* =================================================================
            ACT III — ASYMMETRIC EDITORIAL GRID (01 — 04 PERSONAL FOCUS)
           ================================================================= */}
        <div className="mt-20 sm:mt-24">
          <EditorialReveal>
            <div className="flex flex-wrap items-baseline justify-between gap-4 mb-10 sm:mb-12">
              <div>
                <p className="label-micro text-[#713448]">Engineering Perspective</p>
                <h3 className="mt-2 font-editorial text-3xl sm:text-4xl font-medium text-[#541F32]">
                  How I Learn, Build &amp; <span className="italic text-[#713448]">Grow</span>
                </h3>
              </div>
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#51434A]">
                <Compass className="w-3.5 h-3.5 text-[#713448]" />
                <span>Personal Focus &amp; Direction</span>
              </span>
            </div>
          </EditorialReveal>

          {/* Staggered Two-Column Asymmetric Cards with Alternating Warm Ivory / Deep Burgundy Depth */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {college.editorialBlocks.map((block, idx) => {
              const isDarkAccent = idx === 1 || idx === 2;
              const isRightColumn = idx % 2 === 1;
              return (
                <EditorialReveal
                  key={block.number}
                  delay={idx * 0.08}
                  className={isRightColumn ? 'md:mt-8' : ''}
                >
                  <div
                    className={`group p-7 sm:p-8 transition-all duration-300 hover:-translate-y-1 ${
                      isDarkAccent
                        ? 'bg-[#541F32] text-[#F5EFE5] gold-border-dark'
                        : 'bg-[#F5EFE5] text-[#24151A] gold-border-fine'
                    }`}
                  >
                    <div className="flex items-start gap-5 sm:gap-6">
                      <span
                        className={`font-monument text-5xl sm:text-6xl font-normal leading-none shrink-0 transition-colors duration-300 ${
                          isDarkAccent
                            ? 'text-[#D2B77F]'
                            : 'text-[#713448] group-hover:text-[#541F32]'
                        }`}
                      >
                        {block.number}
                      </span>

                      <div className="pt-1">
                        <div className="flex items-center gap-2.5">
                          <DiamondSparkle
                            className={`w-2.5 h-2.5 shrink-0 ${
                              isDarkAccent ? 'text-[#D2B77F]' : 'text-[#B69A68]'
                            }`}
                          />
                          <h4
                            className={`label-micro tracking-[0.22em] ${
                              isDarkAccent ? 'text-[#D2B77F]' : 'text-[#713448]'
                            }`}
                          >
                            {block.title}
                          </h4>
                        </div>
                        <p
                          className={`mt-3 font-editorial text-2xl sm:text-[26px] font-medium leading-[1.38] ${
                            isDarkAccent ? 'text-[#F5EFE5]' : 'text-[#24151A]'
                          }`}
                        >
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
            (Preserves unlimited additional school/college photo support)
           ================================================================= */}
        {asymmetricGalleryPhotos.length > 0 && (
          <div className="mt-16 sm:mt-24 pt-12 border-t-[1.5px] border-[#9E8050]/65">
            <EditorialReveal>
              <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
                <div>
                  <p className="label-micro text-[#806B43]">Visual Chronicle</p>
                  <h3 className="mt-1.5 font-editorial text-3xl sm:text-4xl font-medium text-[#24151A]">
                    Moments from the <span className="italic text-[#51434A]">Academic Journey</span>
                  </h3>
                </div>
                <span className="label-micro text-[#51434A]">
                  {allAcademicPhotos.length} Photograph{allAcademicPhotos.length > 1 ? 's' : ''}
                </span>
              </div>
            </EditorialReveal>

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
                          <div
                            aria-hidden="true"
                            className={`pointer-events-none hidden md:block absolute -bottom-3 ${
                              imageOnLeft ? '-right-3 left-4' : '-left-3 right-4'
                            } top-4 border-[1.5px] border-[#9E8050]/65`}
                          />
                          <button
                            type="button"
                            onClick={() => openPhotoInLightbox(photo.src)}
                            className="group relative block w-full overflow-hidden bg-[#E9DFD0] p-2 gold-border-fine cursor-pointer"
                          >
                            <div className="aspect-[16/10] w-full overflow-hidden bg-[#3F1828]">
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
                        <span className="label-micro text-[#806B43]">
                          {String(idx + 1).padStart(2, '0')} · {photo.tag}
                        </span>
                        <div className="w-12 h-[1.5px] bg-[#9E8050] my-3.5" />
                        <p className="font-editorial text-2xl text-[#24151A] leading-snug">
                          {photo.caption || photo.alt || 'Academic Milestone'}
                        </p>
                        <button
                          type="button"
                          onClick={() => openPhotoInLightbox(photo.src)}
                          className="mt-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#51434A] hover:text-[#24151A] transition-colors cursor-pointer"
                        >
                          <Expand className="w-3.5 h-3.5 text-[#806B43]" />
                          <span>View Full Frame</span>
                        </button>
                      </div>
                    </div>
                  </EditorialReveal>
                );
              })}
            </div>

            {overflowGallerySlice.length > 0 && (
              <div className="mt-12">
                <div className="flex justify-center">
                  <button
                    type="button"
                    onClick={() => setGalleryExpanded((prev) => !prev)}
                    className="inline-flex items-center gap-3 px-6 py-3 text-xs uppercase tracking-[0.22em] btn-outline-light cursor-pointer"
                  >
                    <span>
                      {galleryExpanded
                        ? 'Collapse Additional Photographs'
                        : `Explore ${overflowGallerySlice.length} More Photograph${
                            overflowGallerySlice.length > 1 ? 's' : ''
                          }`}
                    </span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 text-[#806B43] transition-transform duration-300 ${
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
                            <div className="aspect-[4/3] w-full overflow-hidden bg-[#3F1828]">
                              <img
                                src={photo.src}
                                alt={photo.alt || photo.caption || 'Academic memory'}
                                loading="lazy"
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                              />
                            </div>
                            {photo.caption && (
                              <p className="mt-2.5 px-1 text-xs text-[#393036] truncate">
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
