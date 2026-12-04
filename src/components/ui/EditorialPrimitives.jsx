import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Download, FileText, Image as ImageIcon } from 'lucide-react';

export function DiamondSparkle({ className = 'w-3 h-3 text-[#B69A68]' }) {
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

export function GoldCornerFrame({
  children,
  className = '',
  dark = false,
  cornerSize = 10,
  hoverGlow = true,
}) {
  const borderClass = dark
    ? hoverGlow
      ? 'gold-border-dark'
      : 'border-[0.75px] border-[#B69A68]/35'
    : hoverGlow
      ? 'gold-border-fine'
      : 'border-[0.75px] border-[#B69A68]/45';

  return (
    <div className={`relative ${borderClass} ${className}`}>
      {/* Fine champagne-gold corner ticks */}
      <span
        aria-hidden="true"
        style={{ width: cornerSize, height: cornerSize }}
        className="pointer-events-none absolute -top-px -left-px border-t border-l border-[#C6AC7E]"
      />
      <span
        aria-hidden="true"
        style={{ width: cornerSize, height: cornerSize }}
        className="pointer-events-none absolute -top-px -right-px border-t border-r border-[#C6AC7E]"
      />
      <span
        aria-hidden="true"
        style={{ width: cornerSize, height: cornerSize }}
        className="pointer-events-none absolute -bottom-px -left-px border-b border-l border-[#C6AC7E]"
      />
      <span
        aria-hidden="true"
        style={{ width: cornerSize, height: cornerSize }}
        className="pointer-events-none absolute -bottom-px -right-px border-b border-r border-[#C6AC7E]"
      />
      {children}
    </div>
  );
}

export function SectionHeader({
  number,
  eyebrow,
  title,
  subtitle,
  dark = false,
  rightSlot = null,
}) {
  return (
    <div className="mb-12 md:mb-16">
      <div className="flex items-center gap-4 mb-5">
        <span className="label-micro text-[#B69A68] shrink-0">
          {number} — {eyebrow}
        </span>
        <div className="gold-hairline-left flex-1" />
        <DiamondSparkle className="w-2.5 h-2.5 text-[#B69A68] shrink-0" />
      </div>

      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="max-w-3xl">
          <h2
            className={`font-editorial text-4xl sm:text-5xl md:text-6xl font-light tracking-[-0.015em] leading-[1.04] ${
              dark ? 'text-[#F5EFE5]' : 'text-[#101010]'
            }`}
          >
            {title}
          </h2>
          {subtitle && (
            <p
              className={`mt-4 text-sm sm:text-base leading-relaxed max-w-2xl ${
                dark ? 'text-[#F5EFE5]/70' : 'text-[#4B4035]'
              }`}
            >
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
          fill="#4B4035"
          fontSize="7.4"
          fontWeight="500"
          letterSpacing="2.35"
          className="uppercase font-sans"
        >
          <textPath href="#sealCirclePath" startOffset="0%">
            {ringText}
          </textPath>
        </text>
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="font-editorial text-3xl sm:text-4xl font-light tracking-wider text-[#B69A68]">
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
  dark = false,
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
            className={`relative ${aspectClass} w-full overflow-hidden cursor-pointer ${
              dark ? 'bg-[#191817]' : 'bg-[#E3D6C4]'
            }`}
            onClick={() => onOpenLightbox?.(images, activeIdx)}
          >
            <img
              src={current.src}
              alt={current.alt || current.caption || emptyTitle}
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
            {current.caption && (
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#101010]/85 via-[#101010]/40 to-transparent px-4 py-3">
                <p className="text-xs tracking-wide text-[#F5EFE5]/90">{current.caption}</p>
              </div>
            )}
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
                      ? 'ring-1 ring-[#C6AC7E] opacity-100'
                      : 'opacity-50 hover:opacity-85'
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
            <span className="label-micro text-[#B69A68] shrink-0">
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
      className={`relative ${aspectClass} w-full overflow-hidden flex flex-col items-center justify-center p-6 text-center ${
        dark ? 'bg-[#191817]' : 'bg-[#E3D6C4]/75'
      }`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 border-[0.5px] border-[#B69A68]/25"
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none font-editorial text-7xl sm:text-8xl font-light select-none leading-none ${
          dark ? 'text-[#B69A68]/10' : 'text-[#4B4035]/10'
        }`}
      >
        {monogram}
      </span>
      <div className="relative z-10 -mt-5 flex flex-col items-center">
        <ImageIcon className="w-4 h-4 text-[#B69A68] mb-2.5 stroke-[1.4]" />
        <p
          className={`font-editorial text-xl tracking-wide ${
            dark ? 'text-[#F5EFE5]' : 'text-[#101010]'
          }`}
        >
          {emptyTitle}
        </p>
        <p
          className={`mt-1 text-xs max-w-xs leading-relaxed ${
            dark ? 'text-[#F5EFE5]/55' : 'text-[#4B4035]/80'
          }`}
        >
          {emptySubtitle}
        </p>
        <code
          className={`mt-3 px-2.5 py-1 text-[10px] tracking-wider border-[0.5px] border-[#B69A68]/35 ${
            dark ? 'bg-[#101010]/70 text-[#C6AC7E]' : 'bg-[#E9DFD0]/90 text-[#4B4035]'
          }`}
        >
          {folderHint}
        </code>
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
          className="fixed inset-0 z-[60] bg-[#101010]/94 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-5xl bg-[#191817] border-[0.75px] border-[#B69A68]/50 p-5 sm:p-7 max-h-[90vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#B69A68]/25">
              <div>
                {modalState.subtitle && (
                  <p className="label-micro text-[#B69A68] mb-1">{modalState.subtitle}</p>
                )}
                <h3 className="font-editorial text-2xl sm:text-3xl text-[#F5EFE5] font-light">
                  {modalState.title || 'Preview'}
                </h3>
              </div>
              <div className="flex items-center gap-3">
                {modalState.downloadUrl && (
                  <a
                    href={modalState.downloadUrl}
                    download={modalState.downloadName || true}
                    className="inline-flex items-center gap-2 px-3.5 py-2 text-xs uppercase tracking-[0.18em] text-[#F5EFE5] border-[0.75px] border-[#B69A68]/60 hover:border-[#C6AC7E] hover:bg-[#B69A68]/15 transition-colors"
                  >
                    <Download className="w-3.5 h-3.5 text-[#C6AC7E]" />
                    <span>Download</span>
                  </a>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  className="p-2 text-[#F5EFE5]/70 hover:text-[#F5EFE5] border-[0.75px] border-[#B69A68]/35 hover:border-[#C6AC7E] transition-colors cursor-pointer"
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
                    className="max-h-[65vh] w-auto object-contain border-[0.5px] border-[#B69A68]/30"
                  />
                  {modalState.images[index]?.caption && (
                    <p className="mt-3 text-xs text-[#F5EFE5]/75 tracking-wide text-center">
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
                        className="p-2 border-[0.75px] border-[#B69A68]/45 text-[#F5EFE5] hover:border-[#C6AC7E] cursor-pointer"
                        aria-label="Previous image"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <span className="label-micro text-[#C6AC7E]">
                        {String(index + 1).padStart(2, '0')} / {String(modalState.images.length).padStart(2, '0')}
                      </span>
                      <button
                        type="button"
                        onClick={() => setIndex((prev) => (prev + 1) % modalState.images.length)}
                        className="p-2 border-[0.75px] border-[#B69A68]/45 text-[#F5EFE5] hover:border-[#C6AC7E] cursor-pointer"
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
                    className="w-full h-[68vh] border-[0.5px] border-[#B69A68]/30 bg-[#101010]"
                  />
                ) : (
                  <img
                    src={modalState.file}
                    alt={modalState.title}
                    className="max-h-[68vh] w-auto object-contain border-[0.5px] border-[#B69A68]/30"
                  />
                )
              )}

              {modalState.type === 'document' && !modalState.file && (
                <div className="text-center py-12 px-6 max-w-md">
                  <FileText className="w-8 h-8 text-[#B69A68] mx-auto mb-4 stroke-[1.25]" />
                  <p className="font-editorial text-2xl text-[#F5EFE5]">
                    Credential File Ready to Connect
                  </p>
                  <p className="mt-2 text-xs sm:text-sm text-[#F5EFE5]/65 leading-relaxed">
                    Place your verified PDF or image inside{' '}
                    <code className="text-[#C6AC7E]">{modalState.folderHint || 'public/assets/certificates/'}</code>{' '}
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
