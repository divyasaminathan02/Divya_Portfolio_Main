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
      <GoldCornerFrame showCorners cornerSize={12} className="surface-espresso p-8 sm:p-12 text-center">
        <Images className="w-6 h-6 text-[#F0DDA7] mx-auto mb-3 stroke-[1.4]" />
        <p className="font-editorial text-2xl text-[#F4EBD9]">Project Visuals Ready</p>
        <p className="mt-2 text-xs text-[#CDBFA9]">
          Add screenshots inside <code className="text-[#F0DDA7]">{internship.folderHint}</code> and
          register them in <code className="text-[#F0DDA7]">src/data/internships.js</code>.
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
      <GoldCornerFrame dark cornerSize={14} className="overflow-hidden bg-[#121110]">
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
                className="max-h-[66vh] w-auto max-w-full object-contain border-[1.5px] border-[#D6B875]/80 select-none"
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
            className="absolute top-4 right-4 inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#121110]/94 border-[1.5px] border-[#9E8050]/55 text-xs uppercase tracking-[0.2em] text-[#F5F0E8] hover:border-[#9E8050] transition-colors cursor-pointer"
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
                className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-[#121110]/92 border-[1.5px] border-[#D6B875]/90 text-[#F5F0E8] hover:border-[#9E8050] flex items-center justify-center cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next screenshot"
                className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-[#121110]/92 border-[1.5px] border-[#D6B875]/90 text-[#F5F0E8] hover:border-[#9E8050] flex items-center justify-center cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </>
          )}
        </div>

        <div className="px-5 py-4 surface-espresso border-t border-[#D8BD83]/45 flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs sm:text-sm text-[#F4EBD9] leading-relaxed">
            {current.caption || current.alt}
          </p>
          <span className="label-micro text-[#F0DDA7] shrink-0">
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
              className={`relative h-16 w-28 shrink-0 overflow-hidden rounded-[4px] bg-[#171412] border-[1.25px] transition-all cursor-pointer ${
                i === idx
                  ? 'border-[#F0DDA7] opacity-100'
                  : 'border-[#D8BD83]/45 opacity-55 hover:opacity-90'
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
        className="fixed inset-0 z-50 overflow-y-auto section-obsidian text-[#F4EBD9]"
        role="dialog"
        aria-modal="true"
        aria-label={`${internship.organization} — ${internship.role} Case Study`}
      >
        {/* Sticky Editorial Header */}
        <div className="sticky top-0 z-40 bg-[#171412]/95 backdrop-blur-md border-b border-[#D8BD83]/45">
          <div className="max-w-5xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-2.5 text-xs uppercase tracking-[0.22em] text-[#E4C77E] hover:text-[#F0DDA7] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Experience</span>
            </button>

            <div className="hidden sm:flex items-center gap-2.5">
              <span className="label-micro text-[#E4C77E]">{internship.year}</span>
              <span className="text-[#D8BD83]/45">·</span>
              <span className="font-editorial text-xl text-[#F4EBD9]">
                {internship.organization}
              </span>
            </div>

            <span className="label-micro text-[#F0DDA7]">{internship.role}</span>
          </div>
        </div>

        {/* BAND 1 — SMOKY BRONZE HEADER */}
        <header className="surface-smoky-bronze text-[#F4EBD9] border-b border-[#D8BD83]/45 py-14 sm:py-20">
          <div className="max-w-5xl mx-auto px-5 sm:px-8">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: EASE }}
            >
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-[4px] badge-champagne text-xs uppercase tracking-[0.22em]">
                  <Briefcase className="w-3 h-3" />
                  {internship.role}
                </span>
                <span className="label-micro text-[#E8D9B8]">{internship.year}</span>
              </div>

              <h1 className="font-monument uppercase text-4xl sm:text-6xl font-normal text-[#F4EBD9] leading-[1.03]">
                {internship.organization}
              </h1>

              <p className="mt-4 font-editorial italic text-2xl sm:text-3xl text-[#E8D9B8]">
                Associated Project:{' '}
                <span className="text-gold-metallic not-italic font-medium">{internship.projectTitle}</span>
              </p>

              <div className="w-28 h-[1.5px] bg-gradient-to-r from-[#F0DDA7] via-[#D8BD83] to-transparent my-7" />

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                <div className="lg:col-span-6">
                  <p className="label-micro text-[#E4C77E] mb-2">Internship Overview</p>
                  <p className="text-sm sm:text-base text-[#E8D9B8]/92 leading-[1.82]">
                    {internship.overview}
                  </p>
                </div>
                <div className="lg:col-span-6 lg:border-l lg:border-[#D8BD83]/45 lg:pl-8">
                  <p className="label-micro text-[#E4C77E] mb-2">
                    Project — {internship.projectTitle}
                  </p>
                  <p className="text-sm sm:text-base text-[#E8D9B8]/92 leading-[1.82]">
                    {internship.projectDescription}
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </header>

        {/* BAND 2 — GALLERY, TECHNOLOGIES & CERTIFICATE */}
        <div className="max-w-5xl mx-auto px-5 sm:px-8 py-14 sm:py-20 space-y-16">
          {/* Associated Project Gallery */}
          <section>
            <div className="flex items-center gap-4 mb-7">
              <span className="label-micro text-[#E4C77E] shrink-0">
                {internship.projectTitle} — Project Gallery
              </span>
              <div className="gold-hairline-left flex-1" />
              <DiamondSparkle className="w-2.5 h-2.5 text-[#F0DDA7] shrink-0" />
            </div>

            <ExperienceGallery internship={internship} onOpenLightbox={onOpenLightbox} />
          </section>

          {/* Technologies Used */}
          <section>
            <div className="flex items-center gap-4 mb-7">
              <span className="label-micro text-[#E4C77E] shrink-0 flex items-center gap-2">
                <Layers className="w-3.5 h-3.5" />
                Technologies &amp; Skills Used
              </span>
              <div className="gold-hairline-left flex-1" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {internship.techGroups.map((group, gIdx) => (
                <GoldCornerFrame
                  key={group.label}
                  showCorners
                  cornerSize={10}
                  className={`${gIdx % 2 === 0 ? 'surface-espresso' : 'surface-charcoal-bronze'} p-6 sm:p-7`}
                >
                  <p className="label-micro text-[#E4C77E] mb-4">{group.label}</p>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1.5 rounded-[4px] text-xs uppercase tracking-[0.14em] text-[#F4EBD9] border border-[#D8BD83]/50 surface-obsidian-luxury"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </GoldCornerFrame>
              ))}
            </div>
          </section>

          {/* Certificate Section */}
          {internship.certificate && (
            <section>
              <div className="flex items-center gap-4 mb-7">
                <span className="label-micro text-[#E4C77E] shrink-0">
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
          <footer className="pt-10 border-t border-[#D8BD83]/45 flex flex-col sm:flex-row items-center justify-between gap-4">
            <button
              type="button"
              onClick={onClose}
              className="w-full sm:w-auto px-7 py-3.5 text-xs uppercase tracking-[0.2em] btn-gold-primary cursor-pointer"
            >
              Back to Experience
            </button>

            {otherInternship && (
              <button
                type="button"
                onClick={() => onSelectInternship?.(otherInternship)}
                className="w-full sm:w-auto inline-flex items-center justify-between sm:justify-end gap-3 px-6 py-3.5 surface-espresso gold-border-dark text-[#F4EBD9] cursor-pointer group"
              >
                <div className="text-left sm:text-right">
                  <span className="block text-xs uppercase tracking-[0.2em] text-[#E4C77E]">
                    Explore Other Experience ({otherInternship.year})
                  </span>
                  <span className="font-editorial text-xl text-[#F4EBD9]">
                    {otherInternship.organization} — {otherInternship.role}
                  </span>
                </div>
                <ArrowRight className="w-4 h-4 text-[#F0DDA7] transition-transform group-hover:translate-x-1" />
              </button>
            )}
          </footer>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
