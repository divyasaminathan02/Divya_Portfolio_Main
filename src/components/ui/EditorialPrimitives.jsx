import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Download, FileText, Image as ImageIcon } from 'lucide-react';

export function DiamondSparkle({ className = 'w-3 h-3 text-[#E4C77E]' }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M8 0L9.4 6.6L16 8L9.4 9.4L8 16L6.6 9.4L0 8L6.6 6.6L8 0Z" />
    </svg>
  );
}

/**
 * Recurring Luxury Motif: Subtle Champagne-Gold Orbital Arc & Nodes
 */
export function OrbitalMotif({ className = '', dark = true }) {
  const strokeColor = dark ? '#D6B875' : '#9E8050';
  return (
    <svg
      viewBox="0 0 360 360"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <circle
        cx="180"
        cy="180"
        r="164"
        stroke={strokeColor}
        strokeOpacity={dark ? '0.24' : '0.26'}
        strokeWidth="1"
        strokeDasharray="4 8"
      />
      <circle
        cx="180"
        cy="180"
        r="124"
        stroke={strokeColor}
        strokeOpacity={dark ? '0.18' : '0.2'}
        strokeWidth="1"
      />
      <ellipse
        cx="180"
        cy="180"
        rx="164"
        ry="62"
        transform="rotate(-24 180 180)"
        stroke={strokeColor}
        strokeOpacity={dark ? '0.22' : '0.24'}
        strokeWidth="1.1"
      />
      <circle cx="328" cy="114" r="3.5" fill={strokeColor} fillOpacity="0.65" />
      <circle cx="48" cy="242" r="3" fill={strokeColor} fillOpacity="0.55" />
      <circle cx="180" cy="16" r="2.8" fill={strokeColor} fillOpacity="0.6" />
    </svg>
  );
}

/**
 * Recurring Luxury Motif: Oversized Translucent Editorial Initials ("SD")
 */
export function EditorialWatermark({ text = 'SD', dark = true, className = '' }) {
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none select-none font-monument leading-none tracking-[0.06em] ${
        dark ? 'text-[#D6B875]/[0.06]' : 'text-[#9E8050]/[0.06]'
      } ${className}`}
    >
      {text}
    </span>
  );
}

/**
 * Recurring Luxury Motif: Small Editorial Page / Folio Number
 */
export function FolioTag({ index = '01', total = '10', dark = true }) {
  return (
    <span
      className={`inline-flex items-center gap-2 px-3 py-1 rounded-[4px] text-[11px] font-semibold uppercase tracking-[0.22em] border ${
        dark
          ? 'border-[#D8BD83]/55 surface-obsidian-luxury text-[#F0DDA7]'
          : 'border-[#D8BD83]/55 surface-charcoal-bronze text-[#E8D9B8]'
      }`}
    >
      <span>Folio {index}</span>
      <span aria-hidden="true" className="opacity-50">/</span>
      <span>{total}</span>
    </span>
  );
}

export function GoldCornerFrame({
  children,
  className = '',
  cornerSize = 10,
  showCorners = false,
  hoverGlow = true,
}) {
  const borderClass = hoverGlow
    ? 'gold-border-dark'
    : 'border-[1.25px] border-[#D8BD83]/50 rounded-[6px]';

  return (
    <div className={`relative ${borderClass} ${className}`}>
      {/* Fine Top Metallic Champagne Specular Edge */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-4 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#F0DDA7]/55 to-transparent"
      />
      {showCorners && (
        <>
          <span
            aria-hidden="true"
            style={{ width: cornerSize, height: cornerSize }}
            className="pointer-events-none absolute -top-[1.5px] -left-[1.5px] border-t-2 border-l-2 border-[#F0DDA7] rounded-tl-[4px]"
          />
          <span
            aria-hidden="true"
            style={{ width: cornerSize, height: cornerSize }}
            className="pointer-events-none absolute -top-[1.5px] -right-[1.5px] border-t-2 border-r-2 border-[#E4C77E] rounded-tr-[4px]"
          />
          <span
            aria-hidden="true"
            style={{ width: cornerSize, height: cornerSize }}
            className="pointer-events-none absolute -bottom-[1.5px] -left-[1.5px] border-b-2 border-l-2 border-[#E4C77E] rounded-bl-[4px]"
          />
          <span
            aria-hidden="true"
            style={{ width: cornerSize, height: cornerSize }}
            className="pointer-events-none absolute -bottom-[1.5px] -right-[1.5px] border-b-2 border-r-2 border-[#F0DDA7] rounded-br-[4px]"
          />
        </>
      )}
      {children}
    </div>
  );
}

export function SectionHeader({
  number,
  eyebrow,
  title,
  subtitle,
  dark = true,
  rightSlot = null,
}) {
  return (
    <div className="mb-12 md:mb-16">
      <div className="flex items-center gap-4 mb-5">
        <span className="label-micro text-[#D6B875] shrink-0">
          {number} — {eyebrow}
        </span>
        <div className="gold-hairline-left flex-1" />
        <DiamondSparkle className="w-2.5 h-2.5 text-[#D6B875] shrink-0" />
      </div>

      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="max-w-3xl">
          <h2
            className={`font-editorial text-4xl sm:text-5xl md:text-6xl font-light tracking-[-0.015em] leading-[1.04] ${
              dark ? 'text-[#F5F0E8]' : 'text-[#F1E6D2]'
            }`}
          >
            {title}
          </h2>
          {subtitle && (
            <p className="mt-4 text-sm sm:text-base leading-relaxed max-w-2xl text-[#C9BBA8]">
              {subtitle}
            </p>
          )}
        </div>
        {rightSlot && <div className="shrink-0">{rightSlot}</div>}
      </div>
    </div>
  );
}

export function CircularSeal({ monogram = 'SD', ringText = 'AI ENGINEER • FULL-STACK • PORTFOLIO • 2026 • ' }) {
  return (
    <div className="relative w-28 h-28 sm:w-32 sm:h-32 flex items-center justify-center select-none">
      <svg viewBox="0 0 120 120" className="w-full h-full animate-seal">
        <defs>
          <path
            id="sealCirclePath"
            d="M 60, 60 m -44, 0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
          />
        </defs>
        <text
          fill="#D6B875"
          fontSize="7.6"
          fontWeight="600"
          letterSpacing="2.3"
          className="uppercase font-sans"
        >
          <textPath href="#sealCirclePath" startOffset="0%">
            {ringText}
          </textPath>
        </text>
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="font-editorial text-3xl sm:text-4xl font-semibold tracking-wider text-[#F5F0E8]">
          {monogram}
        </span>
      </div>
    </div>
  );
}

export function EditorialReveal({ children, className = '', delay = 0, y = 24 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.72, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Honest, refined media frame:
 * Renders real photographs when `images` is populated; otherwise renders
 * a luxury architectural placeholder showing the exact asset folder path.
 */
export function MediaGalleryFrame({
  images = [],
  aspectClass = 'aspect-[16/10]',
  dark = true,
  folderHint = 'public/assets/',
  emptyTitle = 'Visual Archive Slot',
  emptySubtitle = 'Add photographs to display gallery',
  monogram = 'SD',
  onOpenLightbox,
}) {
  const [activeIdx, setActiveIdx] = useState(0);

  if (images.length > 0) {
    const current = images[activeIdx] || images[0];
    return (
      <div className="space-y-3">
        <GoldCornerFrame dark={dark} className="overflow-hidden group">
          <div
            className="relative w-full overflow-hidden cursor-pointer bg-[#121110]"
            onClick={() => onOpenLightbox?.(images, activeIdx)}
          >
            <div className={`relative ${aspectClass} w-full overflow-hidden`}>
              <img
                src={current.src}
                alt={current.alt || current.caption || emptyTitle}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
              {current.caption && (
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#121110]/90 via-[#121110]/45 to-transparent px-4 py-3">
                  <p className="text-xs tracking-wide text-[#F5F0E8]">{current.caption}</p>
                </div>
              )}
            </div>
          </div>
        </GoldCornerFrame>

        {images.length > 1 && (
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              {images.map((img, i) => (
                <button
                  key={`${img.src}-${i}`}
                  type="button"
                  onClick={() => setActiveIdx(i)}
                  className={`relative h-11 w-16 shrink-0 overflow-hidden transition-all ${
                    i === activeIdx
                      ? 'ring-1 ring-[#D6B875] opacity-100'
                      : 'opacity-55 hover:opacity-90'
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
            <span className="label-micro text-[#D6B875] shrink-0">
              {String(activeIdx + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
            </span>
          </div>
        )}
      </div>
    );
  }

  return (
    <GoldCornerFrame
      dark={dark}
      className="relative w-full overflow-hidden flex flex-col items-center justify-center p-6 text-center surface-charcoal-bronze"
    >
      <div className={`relative ${aspectClass} w-full flex flex-col items-center justify-center`}>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-4 border-[0.5px] border-[#9E8050]/35"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none font-editorial text-7xl sm:text-8xl font-light select-none leading-none text-[#D6B875]/10"
        >
          {monogram}
        </span>
        <div className="relative z-10 -mt-5 flex flex-col items-center">
          <ImageIcon className="w-4 h-4 text-[#D6B875] mb-2.5 stroke-[1.4]" />
          <p className="font-editorial text-xl tracking-wide text-[#F5F0E8]">
            {emptyTitle}
          </p>
          <p className="mt-1 text-xs max-w-xs leading-relaxed text-[#C9BBA8]">
            {emptySubtitle}
          </p>
          <code className="mt-3 px-2.5 py-1 text-[10px] tracking-wider border-[0.5px] border-[#9E8050]/55 bg-[#121110]/80 text-[#D6B875]">
            {folderHint}
          </code>
        </div>
      </div>
    </GoldCornerFrame>
  );
}

/**
 * Unified Modal for Certificate Previews (Image or PDF) & Photo Lightbox
 */
export function AssetViewerModal({ modalState, onClose }) {
  const [index, setIndex] = useState(modalState?.startIndex || 0);

  useEffect(() => {
    setIndex(modalState?.startIndex || 0);
  }, [modalState]);

  useEffect(() => {
    if (!modalState) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (modalState.type === 'gallery' && modalState.images?.length > 1) {
        if (e.key === 'ArrowRight') {
          setIndex((prev) => (prev + 1) % modalState.images.length);
        } else if (e.key === 'ArrowLeft') {
          setIndex((prev) => (prev - 1 + modalState.images.length) % modalState.images.length);
        }
      }
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [modalState, onClose]);

  return (
    <AnimatePresence>
      {modalState && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[60] bg-[#171412]/94 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-5xl rounded-[6px] surface-charcoal-bronze border-[1.5px] border-[#E4C77E] shadow-[0_24px_64px_-16px_rgba(0,0,0,0.88)] p-5 sm:p-7 max-h-[90vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#9E8050]/55">
              <div>
                {modalState.subtitle && (
                  <p className="label-micro text-[#D6B875] mb-1">{modalState.subtitle}</p>
                )}
                <h3 className="font-editorial text-2xl sm:text-3xl text-[#F5F0E8] font-normal">
                  {modalState.title || 'Preview'}
                </h3>
              </div>
              <div className="flex items-center gap-3">
                {modalState.downloadUrl && (
                  <a
                    href={modalState.downloadUrl}
                    download={modalState.downloadName || true}
                    className="inline-flex items-center gap-2 px-4 py-2 text-xs uppercase tracking-[0.18em] btn-gold-primary"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download</span>
                  </a>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  className="p-2 text-[#F5F0E8] btn-outline-dark cursor-pointer"
                  aria-label="Close preview"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Body */}
            <div className="mt-5 flex-1 overflow-auto flex items-center justify-center min-h-[300px]">
              {modalState.type === 'gallery' && modalState.images?.length > 0 && (
                <div className="relative w-full flex flex-col items-center">
                  <img
                    src={modalState.images[index]?.src}
                    alt={modalState.images[index]?.alt || modalState.title}
                    className="max-h-[65vh] w-auto object-contain border border-[#9E8050]/45"
                  />
                  {modalState.images[index]?.caption && (
                    <p className="mt-3 text-xs text-[#C9BBA8] tracking-wide text-center">
                      {modalState.images[index].caption}
                    </p>
                  )}
                  {modalState.images.length > 1 && (
                    <div className="mt-4 flex items-center gap-4">
                      <button
                        type="button"
                        onClick={() =>
                          setIndex((prev) => (prev - 1 + modalState.images.length) % modalState.images.length)
                        }
                        className="p-2 border border-[#9E8050]/65 text-[#F5F0E8] hover:border-[#D6B875] hover:text-[#D6B875] transition-colors cursor-pointer"
                        aria-label="Previous image"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <span className="label-micro text-[#D6B875]">
                        {String(index + 1).padStart(2, '0')} / {String(modalState.images.length).padStart(2, '0')}
                      </span>
                      <button
                        type="button"
                        onClick={() => setIndex((prev) => (prev + 1) % modalState.images.length)}
                        className="p-2 border border-[#9E8050]/65 text-[#F5F0E8] hover:border-[#D6B875] hover:text-[#D6B875] transition-colors cursor-pointer"
                        aria-label="Next image"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>
              )}

              {modalState.type === 'document' && modalState.file && (
                modalState.fileType === 'pdf' || modalState.file.toLowerCase().endsWith('.pdf') ? (
                  <iframe
                    src={modalState.file}
                    title={modalState.title}
                    className="w-full h-[68vh] border border-[#9E8050]/45 bg-[#121110]"
                  />
                ) : (
                  <img
                    src={modalState.file}
                    alt={modalState.title}
                    className="max-h-[68vh] w-auto object-contain border border-[#9E8050]/45"
                  />
                )
              )}

              {modalState.type === 'document' && !modalState.file && (
                <div className="text-center py-12 px-6 max-w-md">
                  <FileText className="w-8 h-8 text-[#D6B875] mx-auto mb-4 stroke-[1.25]" />
                  <p className="font-editorial text-2xl text-[#F5F0E8]">
                    Credential File Ready to Connect
                  </p>
                  <p className="mt-2 text-xs sm:text-sm text-[#C9BBA8] leading-relaxed">
                    Place your verified PDF or image inside{' '}
                    <code className="text-[#D6B875]">{modalState.folderHint || 'public/assets/certificates/'}</code>{' '}
                    and add its path in the corresponding data file to enable live preview and instant download.
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
