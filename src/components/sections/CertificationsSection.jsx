import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Award,
  BadgeCheck,
  ChevronDown,
  Eye,
  ExternalLink,
  Images,
  Sparkles,
  FileText,
} from 'lucide-react';
import {
  CERTIFICATIONS_SECTION_META,
  CERTIFICATION_GROUPS,
  GOOGLE_ML_CRASH_COURSE,
  WORKSHOPS,
} from '../../data/certifications';
import {
  DiamondSparkle,
  EditorialReveal,
  GoldCornerFrame,
} from '../ui/EditorialPrimitives';

const EASE = [0.22, 1, 0.36, 1];

export default function CertificationsSection({ onPreviewDocument }) {
  // All four expandable categories start open so recruiters can explore immediately, and each collapses/expands smoothly
  const [openGroups, setOpenGroups] = useState(() =>
    Object.fromEntries(CERTIFICATION_GROUPS.map((g) => [g.id, true]))
  );

  const toggleGroup = (id) => {
    setOpenGroups((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const openCredential = (item, subtitle) => {
    if (!item.files?.length) return;
    const first = item.files[0];
    const isPdf =
      first.type === 'pdf' || first.src.toLowerCase().endsWith('.pdf');

    if (item.files.length === 1 && isPdf) {
      onPreviewDocument?.({
        type: 'document',
        title: item.title,
        subtitle,
        file: first.src,
        fileType: 'pdf',
        downloadUrl: first.src,
      });
      return;
    }

    onPreviewDocument?.({
      type: 'gallery',
      title: item.title,
      subtitle,
      images: item.files.map((f) => ({
        src: f.src,
        alt: f.caption || item.title,
        caption: f.caption,
      })),
      startIndex: 0,
    });
  };

  const openMlccBadgeLightbox = (startIndex = 0) => {
    const badges = GOOGLE_ML_CRASH_COURSE.badges || [];
    if (!badges.length) return;
    onPreviewDocument?.({
      type: 'gallery',
      title: GOOGLE_ML_CRASH_COURSE.course,
      subtitle: `${GOOGLE_ML_CRASH_COURSE.platform} · ${GOOGLE_ML_CRASH_COURSE.category}`,
      images: badges.map((b) => ({
        src: b.image,
        alt: b.title,
        caption: `${b.title} — ${b.earnedDate}`,
      })),
      startIndex,
    });
  };

  return (
    <section
      id="certifications"
      className="relative bg-[#101010] text-[#F5EFE5] py-24 sm:py-32 border-y border-[#B69A68]/35 overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* =================================================================
            SECTION MASTHEAD
           ================================================================= */}
        <EditorialReveal>
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-4 flex-1 min-w-[200px]">
              <span className="label-micro text-[#C6AC7E] shrink-0">
                07 — {CERTIFICATIONS_SECTION_META.eyebrow}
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
            <DiamondSparkle className="w-2.5 h-2.5 text-[#C6AC7E] shrink-0" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end mb-14 sm:mb-16">
            <div className="lg:col-span-7">
              <h2 className="font-monument uppercase text-4xl sm:text-5xl lg:text-[56px] font-normal tracking-[-0.015em] leading-[1.03] text-[#F5EFE5]">
                {CERTIFICATIONS_SECTION_META.heading}
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm sm:text-[15px] text-[#F5EFE5]/70 leading-[1.82] border-l-[0.75px] border-[#B69A68]/70 pl-5">
                {CERTIFICATIONS_SECTION_META.introduction}
              </p>
            </div>
          </div>
        </EditorialReveal>

        {/* =================================================================
            PART 1 — EXPANDABLE PROFESSIONAL CERTIFICATION CATEGORIES
           ================================================================= */}
        <div className="space-y-6">
          {CERTIFICATION_GROUPS.map((group, gIdx) => {
            const isOpen = Boolean(openGroups[group.id]);
            const openMlccBadgeLightbox = (startIndex = 0) => {
    const badges = GOOGLE_ML_CRASH_COURSE.badges || [];
    if (!badges.length) return;
    onPreviewDocument?.({
      type: 'gallery',
      title: GOOGLE_ML_CRASH_COURSE.course,
      subtitle: `${GOOGLE_ML_CRASH_COURSE.platform} · ${GOOGLE_ML_CRASH_COURSE.category}`,
      images: badges.map((b) => ({
        src: b.image,
        alt: b.title,
        caption: `${b.title} — ${b.earnedDate}`,
      })),
      startIndex,
    });
  };

  return (
              <EditorialReveal key={group.id} delay={gIdx * 0.05}>
                <div className="border-[0.75px] border-[#B69A68]/35 bg-[#191817]/75">
                  {/* Expandable Category Header */}
                  <button
                    type="button"
                    onClick={() => toggleGroup(group.id)}
                    aria-expanded={isOpen}
                    className="w-full text-left px-5 sm:px-8 py-6 flex items-center justify-between gap-4 hover:bg-[#191817] transition-colors cursor-pointer group"
                  >
                    <div className="flex items-baseline gap-4 sm:gap-6 min-w-0">
                      <span className="font-editorial text-3xl sm:text-4xl font-light text-[#C6AC7E] leading-none shrink-0">
                        {group.index}
                      </span>
                      <div className="min-w-0">
                        <h3 className="font-editorial text-2xl sm:text-3xl font-light text-[#F5EFE5] leading-snug">
                          {group.title}
                        </h3>
                        <p className="mt-0.5 text-xs text-[#F5EFE5]/55 truncate">
                          {group.subtitle}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <span className="hidden sm:inline text-[10px] uppercase tracking-[0.2em] text-[#C6AC7E]/80">
                        {group.items.length} {group.items.length === 1 ? 'Credential' : 'Credentials'}
                      </span>
                      <span className="w-8 h-8 flex items-center justify-center border-[0.75px] border-[#B69A68]/45 group-hover:border-[#C6AC7E] transition-colors">
                        <ChevronDown
                          className={`w-4 h-4 text-[#C6AC7E] transition-transform duration-300 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </span>
                    </div>
                  </button>

                  {/* Category Credentials Gallery */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.38, ease: EASE }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 sm:px-8 pb-8 pt-2 border-t border-[#B69A68]/20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                          {group.items.map((item) => {
                            const hasFiles = item.files?.length > 0;
                            const firstFile = hasFiles ? item.files[0] : null;
                            const isPdf =
                              firstFile &&
                              (firstFile.type === 'pdf' ||
                                firstFile.src.toLowerCase().endsWith('.pdf'));
                            const isBadge = item.kind === 'badge';
                            const subtitle = `${item.issuer} · ${item.year}`;

                            const openMlccBadgeLightbox = (startIndex = 0) => {
    const badges = GOOGLE_ML_CRASH_COURSE.badges || [];
    if (!badges.length) return;
    onPreviewDocument?.({
      type: 'gallery',
      title: GOOGLE_ML_CRASH_COURSE.course,
      subtitle: `${GOOGLE_ML_CRASH_COURSE.platform} · ${GOOGLE_ML_CRASH_COURSE.category}`,
      images: badges.map((b) => ({
        src: b.image,
        alt: b.title,
        caption: `${b.title} — ${b.earnedDate}`,
      })),
      startIndex,
    });
  };

  return (
                              <motion.article
                                key={item.id}
                                whileHover={{ y: -3 }}
                                transition={{ duration: 0.3, ease: EASE }}
                                className="h-full"
                              >
                                <GoldCornerFrame
                                  dark
                                  cornerSize={10}
                                  className={`h-full p-5 sm:p-6 flex flex-col justify-between group/card ${
                                    isBadge ? 'bg-[#141312]' : 'bg-[#101010]'
                                  }`}
                                >
                                  <div>
                                    {/* Issuer & Year Strip */}
                                    <div className="flex items-center justify-between gap-2 pb-3.5 border-b border-[#B69A68]/22">
                                      <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-[#C6AC7E]">
                                        {isBadge ? (
                                          <BadgeCheck className="w-3.5 h-3.5 stroke-[1.6]" />
                                        ) : (
                                          <Award className="w-3.5 h-3.5 stroke-[1.5]" />
                                        )}
                                        {item.issuer}
                                      </span>
                                      <span className="text-[10px] uppercase tracking-[0.18em] text-[#F5EFE5]/55">
                                        {item.year}
                                      </span>
                                    </div>

                                    {/* Real Document / Badge Preview (ONLY when actual file exists) */}
                                    {hasFiles && (
                                      <button
                                        type="button"
                                        onClick={() => openCredential(item, subtitle)}
                                        className="mt-4 relative block w-full overflow-hidden border-[0.5px] border-[#B69A68]/35 bg-[#191817] cursor-pointer"
                                        aria-label={`Preview ${item.title}`}
                                      >
                                        {isPdf ? (
                                          <div className="aspect-[16/10] flex flex-col items-center justify-center p-4">
                                            <FileText className="w-7 h-7 text-[#C6AC7E] mb-2 stroke-[1.3]" />
                                            <span className="label-micro text-[#C6AC7E]">
                                              PDF Document
                                            </span>
                                          </div>
                                        ) : (
                                          <div className="aspect-[16/10] w-full overflow-hidden bg-[#191817] flex items-center justify-center">
                                            <img
                                              src={firstFile.src}
                                              alt={firstFile.caption || item.title}
                                              loading="lazy"
                                              className={`w-full h-full transition-transform duration-700 group-hover/card:scale-[1.04] ${
                                                isBadge
                                                  ? 'object-contain bg-[#F5EFE5] p-2'
                                                  : 'object-cover object-top'
                                              }`}
                                            />
                                          </div>
                                        )}

                                        {item.files.length > 1 && (
                                          <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 px-2 py-0.5 bg-[#101010]/88 border-[0.5px] border-[#B69A68]/55 text-[9.5px] uppercase tracking-[0.16em] text-[#C6AC7E]">
                                            <Images className="w-3 h-3" />
                                            {item.files.length} Files
                                          </span>
                                        )}
                                      </button>
                                    )}

                                    {/* Title & Credential Type Tag */}
                                    <div className="mt-4">
                                      {isBadge && (
                                        <span className="inline-block mb-2 px-2.5 py-0.5 text-[9.5px] uppercase tracking-[0.2em] border-[0.5px] border-[#C6AC7E]/55 text-[#C6AC7E]">
                                          Verified Badge
                                        </span>
                                      )}
                                      <h4 className="font-editorial text-2xl font-light text-[#F5EFE5] leading-snug">
                                        {item.title}
                                      </h4>
                                    </div>
                                  </div>

                                  {/* Action Footer: ONLY rendered when real file(s) exist */}
                                  {hasFiles ? (
                                    <div className="mt-5 pt-4 border-t border-[#B69A68]/20 flex items-center justify-between gap-2">
                                      <button
                                        type="button"
                                        onClick={() => openCredential(item, subtitle)}
                                        className="inline-flex items-center gap-2 text-[10.5px] uppercase tracking-[0.2em] text-[#C6AC7E] hover:text-[#F5EFE5] transition-colors cursor-pointer"
                                      >
                                        <Eye className="w-3.5 h-3.5" />
                                        <span>{item.ctaLabel || 'View Certificate'}</span>
                                      </button>

                                      <a
                                        href={firstFile.src}
                                        target="_blank"
                                        rel="noreferrer"
                                        aria-label={`Open ${item.title} in new tab`}
                                        className="p-1.5 border-[0.5px] border-[#B69A68]/40 text-[#C6AC7E] hover:border-[#C6AC7E] transition-colors"
                                        title="Open original in new tab"
                                      >
                                        <ExternalLink className="w-3 h-3" />
                                      </a>
                                    </div>
                                  ) : (
                                    <div className="mt-5 pt-4 border-t border-[#B69A68]/15 flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-[#F5EFE5]/40">
                                      <span>Recorded Credential</span>
                                      <DiamondSparkle className="w-2 h-2 text-[#B69A68]/50" />
                                    </div>
                                  )}
                                </GoldCornerFrame>
                              </motion.article>
                            );
                          })}
                        </div>

                        {/* Dedicated Visually Distinct Subsection under AI & Machine Learning:
                            GOOGLE MACHINE LEARNING CRASH COURSE BADGES */}
                        {group.id === 'ai-ml' && GOOGLE_ML_CRASH_COURSE.badges.length > 0 && (
                          <div className="px-5 sm:px-8 pb-8">
                            <div className="mt-2 pt-8 border-t border-[#B69A68]/35 bg-[#101010] border-[0.75px] border-[#B69A68]/40 p-6 sm:p-8">
                              <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-[#B69A68]/25 mb-6">
                                <div className="flex items-center gap-2.5">
                                  <BadgeCheck className="w-4 h-4 text-[#C6AC7E] stroke-[1.5]" />
                                  <span className="label-micro text-[#C6AC7E]">
                                    {GOOGLE_ML_CRASH_COURSE.platform} · Module Achievement Badges
                                  </span>
                                </div>
                                <span className="text-[10px] uppercase tracking-[0.2em] text-[#F5EFE5]/55">
                                  {GOOGLE_ML_CRASH_COURSE.badges.length} Badges Earned
                                </span>
                              </div>

                              <div className="mb-8 max-w-3xl">
                                <h4 className="font-monument uppercase text-2xl sm:text-3xl font-normal text-[#F5EFE5] tracking-[0.01em] leading-snug">
                                  {GOOGLE_ML_CRASH_COURSE.heading}
                                </h4>
                                <p className="mt-2 font-editorial italic text-xl sm:text-2xl text-[#C6AC7E]">
                                  {GOOGLE_ML_CRASH_COURSE.supportingHeading}
                                </p>
                                <p className="mt-2.5 text-xs sm:text-sm text-[#F5EFE5]/65 leading-relaxed">
                                  {GOOGLE_ML_CRASH_COURSE.recognition} — displayed individually as
                                  distinct learning credentials separate from NVIDIA and Google
                                  Generative AI certifications.
                                </p>
                              </div>

                              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                                {GOOGLE_ML_CRASH_COURSE.badges.map((badge, bIdx) => (
                                  <motion.article
                                    key={badge.id}
                                    whileHover={{ y: -3 }}
                                    transition={{ duration: 0.3, ease: EASE }}
                                    className="h-full"
                                  >
                                    <GoldCornerFrame
                                      dark
                                      cornerSize={9}
                                      className="h-full bg-[#191817] p-4 sm:p-5 flex flex-col justify-between group/mlcc"
                                    >
                                      <div>
                                        <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#B69A68]/20">
                                          <span className="text-[9.5px] uppercase tracking-[0.2em] text-[#C6AC7E]">
                                            {badge.moduleName}
                                          </span>
                                          <span className="text-[9.5px] tracking-[0.14em] text-[#F5EFE5]/50">
                                            {badge.earnedDate}
                                          </span>
                                        </div>

                                        {/* Original Unmodified Badge Artwork Preview */}
                                        <button
                                          type="button"
                                          onClick={() => openMlccBadgeLightbox(bIdx)}
                                          className="mt-4 block w-full overflow-hidden border-[0.5px] border-[#B69A68]/35 bg-[#101010] cursor-pointer"
                                          aria-label={`Inspect ${badge.title} in lightbox`}
                                        >
                                          <div className="aspect-square w-full overflow-hidden bg-[#141312] flex items-center justify-center">
                                            <img
                                              src={badge.image}
                                              alt={badge.title}
                                              loading="lazy"
                                              className="w-full h-full object-contain transition-transform duration-700 group-hover/mlcc:scale-[1.035]"
                                            />
                                          </div>
                                        </button>

                                        <h5 className="mt-4 font-editorial text-xl sm:text-2xl font-light text-[#F5EFE5] leading-snug">
                                          {badge.title}
                                        </h5>
                                        <p className="mt-1.5 text-xs text-[#F5EFE5]/65 leading-relaxed">
                                          {badge.description}
                                        </p>
                                      </div>

                                      <div className="mt-5 pt-3.5 border-t border-[#B69A68]/20 flex items-center justify-between gap-2">
                                        <button
                                          type="button"
                                          onClick={() => openMlccBadgeLightbox(bIdx)}
                                          className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-[#C6AC7E] hover:text-[#F5EFE5] transition-colors cursor-pointer"
                                        >
                                          <Eye className="w-3.5 h-3.5" />
                                          <span>View Badge</span>
                                        </button>

                                        {badge.verificationUrl && (
                                          <a
                                            href={badge.verificationUrl}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.18em] text-[#F5EFE5]/80 hover:text-[#C6AC7E] transition-colors"
                                          >
                                            <span>View Achievement</span>
                                            <ExternalLink className="w-3 h-3" />
                                          </a>
                                        )}
                                      </div>
                                    </GoldCornerFrame>
                                  </motion.article>
                                ))}
                              </div>
                            </div>
                          </div>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </EditorialReveal>
            );
          })}
        </div>

        {/* =================================================================
            PART 2 — VISUALLY DISTINCT SUBSECTION: WORKSHOPS & TECHNICAL LEARNING
           ================================================================= */}
        <EditorialReveal delay={0.08} className="mt-16 sm:mt-24">
          <div className="bg-[#E9DFD0] text-[#101010] border-[0.75px] border-[#B69A68]/65 p-7 sm:p-10 lg:p-12">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-[#B69A68]/40 mb-8">
              <div className="flex items-center gap-2.5">
                <Sparkles className="w-4 h-4 text-[#B69A68] stroke-[1.5]" />
                <span className="label-micro text-[#B69A68]">
                  Workshops &amp; Technical Learning
                </span>
              </div>
              <span className="text-[10px] uppercase tracking-[0.22em] text-[#4B4035]/75">
                Participation Record · Distinct from Professional Certifications
              </span>
            </div>

            <div className="space-y-8">
              {WORKSHOPS.map((ws) => (
                <div
                  key={ws.id}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center"
                >
                  {/* Left: Workshop Details */}
                  <div className="lg:col-span-6 space-y-4">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="px-3 py-1 bg-[#101010] text-[#C6AC7E] text-[10px] uppercase tracking-[0.2em]">
                        {ws.recognition}
                      </span>
                      <span className="label-micro text-[#4B4035]">{ws.year}</span>
                    </div>

                    <h3 className="font-monument uppercase text-3xl sm:text-4xl font-normal text-[#101010] leading-[1.08]">
                      {ws.title}
                    </h3>

                    <div className="py-3.5 border-y border-[#B69A68]/35 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                      <div>
                        <span className="block uppercase tracking-[0.18em] text-[#4B4035]/70">
                          Organized Under
                        </span>
                        <span className="mt-1 block font-medium text-[#101010]">
                          {ws.organizedUnder}
                        </span>
                      </div>
                      <div>
                        <span className="block uppercase tracking-[0.18em] text-[#4B4035]/70">
                          Organization
                        </span>
                        <span className="mt-1 block font-medium text-[#101010]">
                          {ws.organization}
                        </span>
                      </div>
                    </div>

                    <p className="text-sm sm:text-[15px] text-[#4B4035] leading-[1.8]">
                      {ws.description}
                    </p>

                    {ws.files?.length > 0 && (
                      <div className="pt-2 flex flex-wrap items-center gap-3">
                        <button
                          type="button"
                          onClick={() =>
                            openCredential(
                              ws,
                              `${ws.organization} · ${ws.organizedUnder}`
                            )
                          }
                          className="inline-flex items-center gap-2.5 px-5 py-3 bg-[#101010] text-[#F5EFE5] text-[10.5px] uppercase tracking-[0.22em] border-[0.75px] border-[#101010] hover:border-[#B69A68] transition-colors cursor-pointer"
                        >
                          <Eye className="w-3.5 h-3.5 text-[#C6AC7E]" />
                          <span>View Certificate</span>
                        </button>

                        <a
                          href={ws.files[0].src}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-3 text-[10.5px] uppercase tracking-[0.2em] text-[#101010] gold-border-fine bg-[#E3D6C4] hover:bg-[#101010] hover:text-[#F5EFE5]"
                        >
                          <span>Open Original</span>
                          <ExternalLink className="w-3.5 h-3.5 text-[#B69A68]" />
                        </a>
                      </div>
                    )}
                  </div>

                  {/* Right: Actual Uploaded Workshop Certificate Preview */}
                  {ws.files?.[0] && (
                    <div className="lg:col-span-6">
                      <motion.button
                        type="button"
                        whileHover={{ y: -3 }}
                        transition={{ duration: 0.35, ease: EASE }}
                        onClick={() =>
                          openCredential(
                            ws,
                            `${ws.organization} · ${ws.organizedUnder}`
                          )
                        }
                        className="group block w-full bg-[#E3D6C4] p-2.5 gold-border-fine cursor-pointer"
                        aria-label={`View ${ws.title} certificate`}
                      >
                        <div className="aspect-[16/11] w-full overflow-hidden bg-[#191817]">
                          <img
                            src={ws.files[0].src}
                            alt={ws.files[0].caption}
                            loading="lazy"
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                          />
                        </div>
                      </motion.button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </EditorialReveal>
      </div>
    </section>
  );
}
