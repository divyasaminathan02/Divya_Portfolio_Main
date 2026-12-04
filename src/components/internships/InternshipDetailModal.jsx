import { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Expand,
  Briefcase,
  Layers,
  Images,
} from 'lucide-react';
import { INTERNSHIPS } from '../../data/internships';
import { DiamondSparkle, GoldCornerFrame } from '../ui/EditorialPrimitives';
import CertificatePreviewCard from '../ui/CertificatePreviewCard';

const EASE = [0.22, 1, 0.36, 1];

function ExperienceGallery({ internship, onOpenLightbox }) {
  const [idx, setIdx] = useState(0);
  const images = internship.images || [];

  useEffect(() => {
    setIdx(0);
  }, [internship.id]);

  if (images.length === 0) {
    return (
      <GoldCornerFrame dark cornerSize={12} className="bg-[#191817] p-8 sm:p-12 text-center">
        <Images className="w-6 h-6 text-[#B69A68] mx-auto mb-3 stroke-[1.4]" />
        <p className="font-editorial text-2xl text-[#F5EFE5]">Project Visuals Ready</p>
        <p className="mt-2 text-xs text-[#F5EFE5]/60">
          Add screenshots inside <code className="text-[#C6AC7E]">{internship.folderHint}</code> and
          register them in <code className="text-[#C6AC7E]">src/data/internships.js</code>.
        </p>
      </GoldCornerFrame>
    );
  }

  const current = images[idx] || images[0];
  const prev = () => setIdx((i) => (i - 1 + images.length) % images.length);
  const next = () => setIdx((i) => (i + 1) % images.length);

  const handleDragEnd = (_, info) => {
    if (images.length <= 1) return;
    if (info.offset.x < -45 || info.velocity.x < -250) next();
    else if (info.offset.x > 45 || info.velocity.x > 250) prev();
  };

  return (
    <div className="space-y-4">
      <GoldCornerFrame dark cornerSize={14} className="overflow-hidden bg-[#141312]">
        <div className="relative overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${internship.id}-gal-${idx}`}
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
              className={`relative flex items-center justify-center p-4 sm:p-6 min-h-[240px] sm:min-h-[400px] ${
                images.length > 1 ? 'cursor-grab active:cursor-grabbing' : ''
              }`}
            >
              <img
                src={current.src}
                alt={current.alt || internship.projectTitle}
                loading="lazy"
                className="max-h-[66vh] w-auto max-w-full object-contain border-[0.5px] border-[#B69A68]/30 select-none"
              />
            </motion.div>
          </AnimatePresence>

          <button
            type="button"
            onClick={() =>
              onOpenLightbox?.({
                type: 'gallery',
                title: `${internship.organization} — ${internship.projectTitle}`,
                subtitle: `${internship.role} · ${internship.year}`,
                images,
                startIndex: idx,
              })
            }
            className="absolute top-4 right-4 inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#101010]/88 border-[0.75px] border-[#B69A68]/55 text-[10px] uppercase tracking-[0.2em] text-[#F5EFE5] hover:border-[#C6AC7E] transition-colors cursor-pointer"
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
                className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-[#101010]/85 border-[0.75px] border-[#B69A68]/50 text-[#F5EFE5] hover:border-[#C6AC7E] flex items-center justify-center cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next screenshot"
                className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-[#101010]/85 border-[0.75px] border-[#B69A68]/50 text-[#F5EFE5] hover:border-[#C6AC7E] flex items-center justify-center cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </>
          )}
        </div>

        <div className="px-5 py-4 bg-[#191817] border-t border-[#B69A68]/25 flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs sm:text-sm text-[#F5EFE5]/82 leading-relaxed">
            {current.caption || current.alt}
          </p>
          <span className="label-micro text-[#C6AC7E] shrink-0">
            {String(idx + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
          </span>
        </div>
      </GoldCornerFrame>

      {images.length > 1 && (
        <div className="flex items-center gap-3 overflow-x-auto pb-1">
          {images.map((img, i) => (
            <button
              key={`${img.src}-expthumb-${i}`}
              type="button"
              onClick={() => setIdx(i)}
              className={`relative h-16 w-28 shrink-0 overflow-hidden bg-[#191817] border-[0.75px] transition-all cursor-pointer ${
                i === idx
                  ? 'border-[#C6AC7E] opacity-100'
                  : 'border-[#B69A68]/25 opacity-55 hover:opacity-90'
              }`}
              aria-label={`View screenshot ${i + 1}`}
            >
              <img src={img.src} alt={img.alt || `Screen ${i + 1}`} className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default function InternshipDetailModal({
  internship,
  onClose,
  onSelectInternship,
  onOpenLightbox,
  hasActiveLightbox = false,
}) {
  const scrollRef = useRef(null);

  useEffect(() => {
    if (!internship) return;
    scrollRef.current?.scrollTo({ top: 0, behavior: 'instant' });
  }, [internship]);

  useEffect(() => {
    if (!internship || hasActiveLightbox) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [internship, hasActiveLightbox, onClose]);

  if (!internship) return null;

  const idx = INTERNSHIPS.findIndex((item) => item.id === internship.id);
  const otherInternship = INTERNSHIPS[(idx + 1) % INTERNSHIPS.length];

  return (
    <AnimatePresence>
      <motion.div
        ref={scrollRef}
        key={internship.id}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.28 }}
        className="fixed inset-0 z-50 overflow-y-auto bg-[#101010] text-[#F5EFE5]"
        role="dialog"
        aria-modal="true"
        aria-label={`${internship.organization} — ${internship.role} Case Study`}
      >
        {/* Sticky Editorial Header */}
        <div className="sticky top-0 z-40 bg-[#101010]/92 backdrop-blur-md border-b border-[#B69A68]/35">
          <div className="max-w-5xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-2.5 text-[11px] uppercase tracking-[0.22em] text-[#C6AC7E] hover:text-[#F5EFE5] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Experience</span>
            </button>

            <div className="hidden sm:flex items-center gap-2.5">
              <span className="label-micro text-[#B69A68]">{internship.year}</span>
              <span className="text-[#B69A68]/45">·</span>
              <span className="font-editorial text-xl text-[#F5EFE5]">
                {internship.organization}
              </span>
            </div>

            <span className="label-micro text-[#C6AC7E]">{internship.role}</span>
          </div>
        </div>

        {/* BAND 1 — WARM BEIGE HEADER */}
        <header className="bg-[#E9DFD0] text-[#101010] border-b border-[#B69A68]/40 py-14 sm:py-20">
          <div className="max-w-5xl mx-auto px-5 sm:px-8">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: EASE }}
            >
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <span className="inline-flex items-center gap-2 px-3 py-1 bg-[#101010] text-[#C6AC7E] text-[10px] uppercase tracking-[0.22em]">
                  <Briefcase className="w-3 h-3" />
                  {internship.role}
                </span>
                <span className="label-micro text-[#4B4035]">{internship.year}</span>
              </div>

              <h1 className="font-monument uppercase text-4xl sm:text-6xl font-normal text-[#101010] leading-[1.03]">
                {internship.organization}
              </h1>

              <p className="mt-4 font-editorial italic text-2xl sm:text-3xl text-[#4B4035]">
                Associated Project:{' '}
                <span className="text-[#101010] not-italic">{internship.projectTitle}</span>
              </p>

              <div className="w-24 h-[0.75px] bg-[#B69A68] my-7" />

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                <div className="lg:col-span-6">
                  <p className="label-micro text-[#B69A68] mb-2">Internship Overview</p>
                  <p className="text-sm sm:text-base text-[#4B4035] leading-[1.82]">
                    {internship.overview}
                  </p>
                </div>
                <div className="lg:col-span-6 lg:border-l lg:border-[#B69A68]/35 lg:pl-8">
                  <p className="label-micro text-[#B69A68] mb-2">
                    Project — {internship.projectTitle}
                  </p>
                  <p className="text-sm sm:text-base text-[#101010] leading-[1.82]">
                    {internship.projectDescription}
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </header>

        {/* BAND 2 — GALLERY, TECHNOLOGIES & CERTIFICATE (DEEP BLACK) */}
        <div className="max-w-5xl mx-auto px-5 sm:px-8 py-14 sm:py-20 space-y-16">
          {/* Associated Project Gallery */}
          <section>
            <div className="flex items-center gap-4 mb-7">
              <span className="label-micro text-[#C6AC7E] shrink-0">
                {internship.projectTitle} — Project Gallery
              </span>
              <div className="gold-hairline-left flex-1" />
              <DiamondSparkle className="w-2.5 h-2.5 text-[#C6AC7E] shrink-0" />
            </div>

            <ExperienceGallery internship={internship} onOpenLightbox={onOpenLightbox} />
          </section>

          {/* Technologies Used (Grouped cleanly e.g. Frontend / Backend or AI / Dev) */}
          <section>
            <div className="flex items-center gap-4 mb-7">
              <span className="label-micro text-[#C6AC7E] shrink-0 flex items-center gap-2">
                <Layers className="w-3.5 h-3.5" />
                Technologies &amp; Skills Used
              </span>
              <div className="gold-hairline-left flex-1" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {internship.techGroups.map((group) => (
                <GoldCornerFrame
                  key={group.label}
                  dark
                  cornerSize={10}
                  className="bg-[#191817] p-6 sm:p-7"
                >
                  <p className="label-micro text-[#C6AC7E] mb-4">{group.label}</p>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1.5 text-xs uppercase tracking-[0.14em] text-[#F5EFE5]/88 border-[0.75px] border-[#B69A68]/40 bg-[#101010]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </GoldCornerFrame>
              ))}
            </div>
          </section>

          {/* Certificate Section — rendered ONLY if real certificate exists */}
          {internship.certificate && (
            <section>
              <div className="flex items-center gap-4 mb-7">
                <span className="label-micro text-[#C6AC7E] shrink-0">
                  Official Certificate of Completion
                </span>
                <div className="gold-hairline-left flex-1" />
              </div>

              <CertificatePreviewCard
                certificate={internship.certificate}
                organization={internship.organization}
                role={internship.role}
                dark
                onViewCertificate={onOpenLightbox}
              />
            </section>
          )}

          {/* Bottom Navigation */}
          <footer className="pt-10 border-t border-[#B69A68]/30 flex flex-col sm:flex-row items-center justify-between gap-4">
            <button
              type="button"
              onClick={onClose}
              className="w-full sm:w-auto px-7 py-3.5 bg-[#E9DFD0] text-[#101010] text-[11px] uppercase tracking-[0.22em] font-medium hover:bg-[#C6AC7E] transition-colors cursor-pointer"
            >
              Back to Experience
            </button>

            {otherInternship && (
              <button
                type="button"
                onClick={() => onSelectInternship?.(otherInternship)}
                className="w-full sm:w-auto inline-flex items-center justify-between sm:justify-end gap-3 px-6 py-3.5 bg-[#191817] gold-border-dark text-[#F5EFE5] cursor-pointer group"
              >
                <div className="text-left sm:text-right">
                  <span className="block text-[9.5px] uppercase tracking-[0.2em] text-[#C6AC7E]">
                    Explore Other Experience ({otherInternship.year})
                  </span>
                  <span className="font-editorial text-xl">
                    {otherInternship.organization} — {otherInternship.role}
                  </span>
                </div>
                <ArrowRight className="w-4 h-4 text-[#C6AC7E] transition-transform group-hover:translate-x-1" />
              </button>
            )}
          </footer>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
