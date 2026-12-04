import { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Clock,
  MapPin,
  Users,
  Trophy,
  Expand,
  FileCheck2,
  ExternalLink,
  CheckCircle2,
  Images,
  Info,
} from 'lucide-react';
import { HACKATHONS } from '../../data/hackathons';
import { DiamondSparkle, GoldCornerFrame } from '../ui/EditorialPrimitives';

const EASE = [0.22, 1, 0.36, 1];

function EventPhotoGallery({ event, onOpenLightbox }) {
  const [idx, setIdx] = useState(0);
  const images = event.images || [];

  useEffect(() => {
    setIdx(0);
  }, [event.id]);

  if (images.length === 0) {
    return (
      <GoldCornerFrame dark cornerSize={12} className="bg-[#191817] p-8 sm:p-12 text-center">
        <Images className="w-6 h-6 text-[#B69A68] mx-auto mb-3 stroke-[1.4]" />
        <p className="font-editorial text-2xl sm:text-3xl font-light text-[#F5EFE5]">
          {event.title} — Event Gallery Ready
        </p>
        <p className="mt-2 text-xs sm:text-sm text-[#F5EFE5]/60 max-w-md mx-auto leading-relaxed">
          Drop unlimited photographs, posters, or certificates into{' '}
          <code className="text-[#C6AC7E]">{event.folderHint}</code> and list them in{' '}
          <code className="text-[#C6AC7E]">src/data/hackathons.js</code>.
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
              key={`${event.id}-img-${idx}`}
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
                alt={current.alt || event.title}
                loading="lazy"
                className="max-h-[68vh] w-auto max-w-full object-contain border-[0.5px] border-[#B69A68]/30 select-none"
              />
            </motion.div>
          </AnimatePresence>

          <button
            type="button"
            onClick={() =>
              onOpenLightbox?.({
                type: 'gallery',
                title: event.title,
                subtitle: `${event.recognition} · ${event.year}`,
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
                aria-label="Previous photograph"
                className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-[#101010]/85 border-[0.75px] border-[#B69A68]/50 text-[#F5EFE5] hover:border-[#C6AC7E] flex items-center justify-center cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next photograph"
                className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-[#101010]/85 border-[0.75px] border-[#B69A68]/50 text-[#F5EFE5] hover:border-[#C6AC7E] flex items-center justify-center cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </>
          )}
        </div>

        <div className="px-5 py-4 bg-[#191817] border-t border-[#B69A68]/25 flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs sm:text-sm text-[#F5EFE5]/82 leading-relaxed">
            {current.caption || current.alt || event.title}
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
              key={`${img.src}-evthumb-${i}`}
              type="button"
              onClick={() => setIdx(i)}
              className={`relative h-16 w-28 shrink-0 overflow-hidden bg-[#191817] border-[0.75px] transition-all cursor-pointer ${
                i === idx
                  ? 'border-[#C6AC7E] opacity-100 shadow-[0_0_16px_rgba(198,172,126,0.22)]'
                  : 'border-[#B69A68]/25 opacity-55 hover:opacity-90'
              }`}
              aria-label={`View image ${i + 1}`}
            >
              <img
                src={img.src}
                alt={img.alt || `Thumbnail ${i + 1}`}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default function HackathonDetailModal({
  event,
  onClose,
  onSelectEvent,
  onOpenLightbox,
  hasActiveLightbox = false,
}) {
  const scrollRef = useRef(null);

  useEffect(() => {
    if (!event) return;
    scrollRef.current?.scrollTo({ top: 0, behavior: 'instant' });
  }, [event]);

  useEffect(() => {
    if (!event || hasActiveLightbox) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [event, hasActiveLightbox, onClose]);

  if (!event) return null;

  const currentIdx = HACKATHONS.findIndex((h) => h.id === event.id);
  const prevEvent = HACKATHONS[(currentIdx - 1 + HACKATHONS.length) % HACKATHONS.length];
  const nextEvent = HACKATHONS[(currentIdx + 1) % HACKATHONS.length];

  return (
    <AnimatePresence>
      <motion.div
        ref={scrollRef}
        key={event.id}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.28 }}
        className="fixed inset-0 z-50 overflow-y-auto bg-[#101010] text-[#F5EFE5]"
        role="dialog"
        aria-modal="true"
        aria-label={`${event.title} — Event Archive Detail`}
      >
        {/* Sticky Top Bar */}
        <div className="sticky top-0 z-40 bg-[#101010]/92 backdrop-blur-md border-b border-[#B69A68]/35">
          <div className="max-w-5xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-2.5 text-[11px] uppercase tracking-[0.22em] text-[#C6AC7E] hover:text-[#F5EFE5] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Achievements</span>
            </button>

            <div className="hidden md:flex items-center gap-2.5">
              <span className="label-micro text-[#B69A68]">
                {event.index} / {String(HACKATHONS.length).padStart(2, '0')}
              </span>
              <span className="text-[#B69A68]/45">·</span>
              <span className="font-editorial text-xl text-[#F5EFE5] truncate max-w-xs">
                {event.title}
              </span>
            </div>

            {event.certificate && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    onOpenLightbox?.({
                      type: 'document',
                      title: event.certificate.title,
                      subtitle: event.organizer,
                      file: event.certificate.src,
                      fileType: event.certificate.type,
                      downloadUrl: event.certificate.src,
                    })
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[10px] uppercase tracking-[0.2em] border-[0.75px] border-[#B69A68]/60 text-[#F5EFE5] hover:border-[#C6AC7E] hover:bg-[#B69A68]/12 transition-colors cursor-pointer"
                >
                  <FileCheck2 className="w-3.5 h-3.5 text-[#C6AC7E]" />
                  <span>View Certificate</span>
                </button>
                <a
                  href={event.certificate.src}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Open certificate in new tab"
                  className="p-1.5 border-[0.75px] border-[#B69A68]/45 text-[#C6AC7E] hover:border-[#C6AC7E] transition-colors"
                  title="Open in new tab"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            )}
          </div>
        </div>

        {/* BAND 1 — EVENT HERO (Warm Sand Beige Contrast Header) */}
        <header className="bg-[#E9DFD0] text-[#101010] border-b border-[#B69A68]/40 py-14 sm:py-20">
          <div className="max-w-5xl mx-auto px-5 sm:px-8">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: EASE }}
            >
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#101010] text-[#C6AC7E] text-[10px] uppercase tracking-[0.22em]">
                  <Trophy className="w-3 h-3" />
                  {event.recognition}
                </span>
                <span className="label-micro text-[#4B4035]">{event.year}</span>
              </div>

              <h1 className="font-monument text-4xl sm:text-5xl lg:text-6xl font-normal text-[#101010] leading-[1.04]">
                {event.title}
              </h1>

              {event.organizer && (
                <p className="mt-3 text-xs sm:text-sm uppercase tracking-[0.2em] text-[#4B4035]">
                  {event.organizer}
                </p>
              )}

              {event.projectName && (
                <p className="mt-4 font-editorial italic text-2xl sm:text-3xl text-[#4B4035]">
                  Project Presented: <span className="text-[#101010] not-italic">{event.projectName}</span>
                </p>
              )}

              <div className="w-24 h-[0.75px] bg-[#B69A68] my-7" />

              <p className="text-base sm:text-lg text-[#4B4035] leading-[1.82] max-w-3xl">
                {event.summary}
              </p>

              {/* Event Metadata Strip */}
              <div className="mt-8 pt-6 border-t border-[#B69A68]/40 grid grid-cols-1 sm:grid-cols-3 gap-5">
                <div className="flex items-center gap-3">
                  <Clock className="w-4 h-4 text-[#B69A68] shrink-0" />
                  <div>
                    <span className="block text-[10px] uppercase tracking-[0.18em] text-[#4B4035]/70">
                      Duration / Format
                    </span>
                    <span className="text-sm font-medium text-[#101010]">
                      {event.duration}
                      {event.durationSub ? ` (${event.durationSub})` : ''}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <MapPin className="w-4 h-4 text-[#B69A68] shrink-0" />
                  <div>
                    <span className="block text-[10px] uppercase tracking-[0.18em] text-[#4B4035]/70">
                      Location
                    </span>
                    <span className="text-sm font-medium text-[#101010]">{event.location}</span>
                  </div>
                </div>

                {event.team && (
                  <div className="flex items-center gap-3">
                    <Users className="w-4 h-4 text-[#B69A68] shrink-0" />
                    <div>
                      <span className="block text-[10px] uppercase tracking-[0.18em] text-[#4B4035]/70">
                        Team
                      </span>
                      <span className="text-sm font-medium text-[#101010]">{event.team}</span>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        </header>

        {/* BAND 2 — GALLERY, VERIFIED HIGHLIGHTS & PROGRESS SNAPSHOT (DEEP BLACK) */}
        <div className="max-w-5xl mx-auto px-5 sm:px-8 py-14 sm:py-20 space-y-14">
          {/* Interactive Multi-Photo & Certificate Gallery */}
          <section>
            <div className="flex items-center gap-4 mb-7">
              <span className="label-micro text-[#C6AC7E] shrink-0">
                Event Visual Archive ({event.images.length})
              </span>
              <div className="gold-hairline-left flex-1" />
              <DiamondSparkle className="w-2.5 h-2.5 text-[#C6AC7E] shrink-0" />
            </div>

            <EventPhotoGallery event={event} onOpenLightbox={onOpenLightbox} />
          </section>

          {/* Guidewire Historical Progress Snapshot (when present) */}
          {event.progressSnapshot && (
            <section>
              <GoldCornerFrame dark cornerSize={12} className="bg-[#191817] p-6 sm:p-9 space-y-7">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#B69A68]/25">
                  <span className="label-micro text-[#C6AC7E]">
                    Historical Dashboard Progress Snapshot
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#F5EFE5]/55">
                    Seed · Scale · Soar
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {event.progressSnapshot.phases.map((phase) => (
                    <div
                      key={phase.name}
                      className="p-4 bg-[#101010] border-[0.75px] border-[#B69A68]/45 flex items-center justify-between"
                    >
                      <div>
                        <p className="font-editorial text-2xl text-[#F5EFE5]">{phase.name}</p>
                        <p className="text-xs text-[#C6AC7E] mt-0.5">Completed · {phase.date}</p>
                      </div>
                      <CheckCircle2 className="w-4 h-4 text-[#C6AC7E] shrink-0" />
                    </div>
                  ))}
                </div>

                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2.5">
                    <span className="label-micro text-[#F5EFE5]/75">Overall Progress to Gold</span>
                    <span className="font-editorial text-2xl text-[#C6AC7E]">
                      {event.progressSnapshot.currentPoints}{' '}
                      <span className="text-sm text-[#F5EFE5]/50">
                        / {event.progressSnapshot.targetPoints} points
                      </span>
                    </span>
                  </div>
                  <div className="w-full h-2 bg-[#101010] border-[0.5px] border-[#B69A68]/40 overflow-hidden">
                    <div
                      style={{ width: `${event.progressSnapshot.progressPercent}%` }}
                      className="h-full bg-gradient-to-r from-[#B69A68] to-[#C6AC7E]"
                    />
                  </div>
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#F5EFE5]/70">
                    <span>Next milestone: {event.progressSnapshot.nextMilestone}</span>
                    <span className="text-[#C6AC7E]">
                      {event.progressSnapshot.remainingPoints} points remaining at snapshot time
                    </span>
                  </div>
                </div>

                <div className="p-4 bg-[#101010]/80 border-l-2 border-[#B69A68] flex items-start gap-3">
                  <Info className="w-4 h-4 text-[#C6AC7E] shrink-0 mt-0.5" />
                  <p className="text-xs text-[#F5EFE5]/68 leading-relaxed">
                    {event.progressSnapshot.disclaimer}
                  </p>
                </div>
              </GoldCornerFrame>
            </section>
          )}

          {/* Verified Highlights */}
          {event.highlights?.length > 0 && (
            <section>
              <p className="label-micro text-[#C6AC7E] mb-5">Verified Highlights &amp; Takeaways</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {event.highlights.map((h, i) => (
                  <div
                    key={i}
                    className="p-5 bg-[#191817] border-[0.75px] border-[#B69A68]/35 flex items-start gap-3"
                  >
                    <DiamondSparkle className="w-2.5 h-2.5 text-[#C6AC7E] shrink-0 mt-1.5" />
                    <p className="text-sm text-[#F5EFE5]/82 leading-relaxed">{h}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Previous / Back / Next Event Navigation */}
          <footer className="pt-10 border-t border-[#B69A68]/30 grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
            <button
              type="button"
              onClick={() => onSelectEvent?.(prevEvent)}
              className="text-left p-5 bg-[#191817] gold-border-dark flex flex-col justify-between cursor-pointer group"
            >
              <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-[#C6AC7E]">
                <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1" />
                Previous ({prevEvent.index})
              </span>
              <p className="mt-2 font-editorial text-2xl font-light text-[#F5EFE5] truncate">
                {prevEvent.title}
              </p>
            </button>

            <div className="flex items-center justify-center">
              <button
                type="button"
                onClick={onClose}
                className="w-full md:w-auto px-7 py-4 bg-[#E9DFD0] text-[#101010] text-[11px] uppercase tracking-[0.24em] font-medium hover:bg-[#C6AC7E] transition-colors cursor-pointer"
              >
                Back to Achievements
              </button>
            </div>

            <button
              type="button"
              onClick={() => onSelectEvent?.(nextEvent)}
              className="text-right p-5 bg-[#191817] gold-border-dark flex flex-col justify-between items-end cursor-pointer group"
            >
              <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-[#C6AC7E]">
                Next ({nextEvent.index})
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </span>
              <p className="mt-2 font-editorial text-2xl font-light text-[#F5EFE5] truncate max-w-full">
                {nextEvent.title}
              </p>
            </button>
          </footer>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
