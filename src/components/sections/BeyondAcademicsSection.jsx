import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Expand,
  Mic,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize2,
  Images,
  Film,
} from 'lucide-react';
import { BEYOND_ACADEMICS } from '../../data/beyondAcademics';
import {
  DiamondSparkle,
  EditorialReveal,
  GoldCornerFrame,
} from '../ui/EditorialPrimitives';

const EASE = [0.22, 1, 0.36, 1];

/**
 * Minimalist Luxury Editorial Chessboard Composition
 * Styled strictly in Deep Black (#101010), Warm Beige (#E9DFD0), and Champagne Gold (#B69A68).
 */
function EditorialChessComposition() {
  const files = ['a', 'b', 'c', 'd', 'e', 'f'];
  const ranks = ['6', '5', '4', '3', '2', '1'];

  // Minimal fine-line chess pieces placed strategically on the 6x6 art board
  const pieces = {
    '1-4': { symbol: '♔', name: 'King' },
    '2-1': { symbol: '♕', name: 'Queen' },
    '3-3': { symbol: '♘', name: 'Knight' },
    '4-5': { symbol: '♖', name: 'Rook' },
  };

  return (
    <GoldCornerFrame dark cornerSize={14} className="bg-[#191817] p-5 sm:p-7">
      <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.24em] text-[#C6AC7E] pb-4 mb-4 border-b border-[#B69A68]/25">
        <span>64 Squares · Foresight</span>
        <span>State-Level Competitor</span>
      </div>

      <div className="relative aspect-square w-full max-w-[400px] mx-auto border-[0.75px] border-[#B69A68]/55 p-2 bg-[#101010]">
        <div className="grid grid-cols-6 grid-rows-6 w-full h-full border-[0.5px] border-[#B69A68]/35">
          {ranks.map((rank, rIdx) =>
            files.map((file, fIdx) => {
              const isLight = (rIdx + fIdx) % 2 === 0;
              const piece = pieces[`${rIdx}-${fIdx}`];
              return (
                <motion.div
                  key={`${file}${rank}`}
                  whileHover={{ scale: 0.96 }}
                  transition={{ duration: 0.25 }}
                  className={`relative flex items-center justify-center select-none transition-colors ${
                    isLight
                      ? 'bg-[#E9DFD0]/90 text-[#101010]'
                      : 'bg-[#141312] text-[#C6AC7E]'
                  }`}
                >
                  {rIdx === 5 && (
                    <span
                      className={`absolute bottom-0.5 right-1 text-[8px] font-sans opacity-45 ${
                        isLight ? 'text-[#4B4035]' : 'text-[#C6AC7E]'
                      }`}
                    >
                      {file}
                    </span>
                  )}
                  {fIdx === 0 && (
                    <span
                      className={`absolute top-0.5 left-1 text-[8px] font-sans opacity-45 ${
                        isLight ? 'text-[#4B4035]' : 'text-[#C6AC7E]'
                      }`}
                    >
                      {rank}
                    </span>
                  )}
                  {piece && (
                    <motion.span
                      initial={{ opacity: 0, y: 6 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{ duration: 0.65, delay: 0.12 + rIdx * 0.08, ease: EASE }}
                      className={`text-2xl sm:text-3xl leading-none ${
                        isLight ? 'text-[#101010]' : 'text-[#C6AC7E]'
                      }`}
                      title={piece.name}
                    >
                      {piece.symbol}
                    </motion.span>
                  )}
                </motion.div>
              );
            })
          )}
        </div>
      </div>

      <div className="mt-4 pt-3.5 border-t border-[#B69A68]/20 flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-[#F5EFE5]/50">
        <span>Analytical Reasoning</span>
        <DiamondSparkle className="w-2.5 h-2.5 text-[#C6AC7E]" />
        <span>Measured Precision</span>
      </div>
    </GoldCornerFrame>
  );
}

/**
 * Speakers Club Media Module
 * - Renders functional multi-video HTML5 player ONLY when actual video(s) are supplied.
 * - Renders event photograph gallery when photos exist.
 * - Never renders a broken video player or fabricated media.
 */
function SpeakersClubMedia({ images = [], videos = [], onOpenLightbox }) {
  const videoRef = useRef(null);
  const [selectedVideoIdx, setSelectedVideoIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  const currentVideo = videos[selectedVideoIdx] || null;

  const togglePlay = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      el.play();
      setIsPlaying(true);
    } else {
      el.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const el = videoRef.current;
    if (!el) return;
    el.muted = !el.muted;
    setIsMuted(el.muted);
  };

  const handleFullscreen = () => {
    const el = videoRef.current;
    if (el?.requestFullscreen) el.requestFullscreen();
  };

  const hasVideos = videos.length > 0;
  const hasImages = images.length > 0;

  if (!hasVideos && !hasImages) {
    return (
      <GoldCornerFrame
        dark
        cornerSize={12}
        className="bg-[#101010] p-8 sm:p-10 text-center flex flex-col items-center justify-center min-h-[280px]"
      >
        <div className="w-14 h-14 rounded-full border-[0.75px] border-[#C6AC7E]/60 flex items-center justify-center mb-5">
          <Mic className="w-5 h-5 text-[#C6AC7E] stroke-[1.4]" />
        </div>
        <p className="font-editorial text-2xl sm:text-3xl font-light text-[#F5EFE5]">
          Stage &amp; Media Archive
        </p>
        <p className="mt-2.5 text-xs sm:text-sm text-[#F5EFE5]/62 max-w-md leading-relaxed">
          Event photographs and speech recordings will appear automatically here once added to{' '}
          <code className="text-[#C6AC7E]">public/assets/beyond-academics/speakers-club/</code>.
        </p>
        <div className="mt-5 flex flex-wrap justify-center gap-3 text-[10px] uppercase tracking-[0.2em] text-[#C6AC7E]/75">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 border-[0.5px] border-[#B69A68]/35">
            <Images className="w-3 h-3" />
            Photo Gallery Ready
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 border-[0.5px] border-[#B69A68]/35">
            <Film className="w-3 h-3" />
            Multi-Video Player Ready
          </span>
        </div>
      </GoldCornerFrame>
    );
  }

  return (
    <div className="space-y-6">
      {/* Functional Video Player (rendered ONLY when real video files are provided) */}
      {hasVideos && currentVideo && (
        <div className="space-y-3">
          <GoldCornerFrame dark cornerSize={12} className="bg-[#101010] overflow-hidden">
            <div className="relative aspect-video bg-[#101010]">
              <video
                ref={videoRef}
                key={currentVideo.src}
                src={currentVideo.src}
                poster={currentVideo.poster || undefined}
                controls
                playsInline
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="px-5 py-3.5 bg-[#191817] border-t border-[#B69A68]/25 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-editorial text-xl text-[#F5EFE5] leading-tight">
                  {currentVideo.title}
                </p>
                {currentVideo.caption && (
                  <p className="text-xs text-[#F5EFE5]/60 mt-0.5">{currentVideo.caption}</p>
                )}
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={isPlaying ? 'Pause video' : 'Play video'}
                  className="p-2 border-[0.75px] border-[#B69A68]/45 text-[#C6AC7E] hover:border-[#C6AC7E] cursor-pointer"
                >
                  {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                </button>
                <button
                  type="button"
                  onClick={toggleMute}
                  aria-label={isMuted ? 'Unmute video' : 'Mute video'}
                  className="p-2 border-[0.75px] border-[#B69A68]/45 text-[#C6AC7E] hover:border-[#C6AC7E] cursor-pointer"
                >
                  {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                </button>
                <button
                  type="button"
                  onClick={handleFullscreen}
                  aria-label="Fullscreen video"
                  className="p-2 border-[0.75px] border-[#B69A68]/45 text-[#C6AC7E] hover:border-[#C6AC7E] cursor-pointer"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </GoldCornerFrame>

          {videos.length > 1 && (
            <div className="flex flex-wrap gap-2">
              {videos.map((v, i) => (
                <button
                  key={v.src}
                  type="button"
                  onClick={() => {
                    setSelectedVideoIdx(i);
                    setIsPlaying(false);
                  }}
                  className={`px-3.5 py-2 text-[10px] uppercase tracking-[0.18em] border-[0.75px] transition-colors cursor-pointer ${
                    i === selectedVideoIdx
                      ? 'bg-[#E9DFD0] text-[#101010] border-[#E9DFD0]'
                      : 'bg-transparent text-[#F5EFE5]/70 border-[#B69A68]/35 hover:border-[#C6AC7E]'
                  }`}
                >
                  {String(i + 1).padStart(2, '0')} · {v.title}
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Event Photograph Gallery */}
      {hasImages && (
        <div
          className={`grid grid-cols-1 ${
            images.length > 1 ? 'sm:grid-cols-2' : ''
          } gap-4`}
        >
          {images.map((img, i) => (
            <button
              key={`${img.src}-${i}`}
              type="button"
              onClick={() =>
                onOpenLightbox?.({
                  type: 'gallery',
                  title: 'Speakers Club',
                  subtitle: 'Public Speaking & Communication',
                  images,
                  startIndex: i,
                })
              }
              className="group relative block w-full overflow-hidden bg-[#101010] p-2 gold-border-dark cursor-pointer"
            >
              <div className="aspect-[16/10] w-full overflow-hidden">
                <img
                  src={img.src}
                  alt={img.alt || `Speakers Club ${i + 1}`}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
              {img.caption && (
                <p className="mt-2 px-1 text-left text-xs text-[#F5EFE5]/75">{img.caption}</p>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default function BeyondAcademicsSection({ onOpenLightbox }) {
  const { chess, art, mentoring, speakersClub } = BEYOND_ACADEMICS;
  const primaryArt = art.images.slice(0, 3);
  const additionalArt = art.images.slice(3);

  const openGallery = (title, subtitle, images, startIndex = 0) => {
    onOpenLightbox?.({
      type: 'gallery',
      title,
      subtitle,
      images,
      startIndex,
    });
  };

  return (
    <section
      id="beyond-academics"
      className="relative bg-[#E9DFD0] text-[#101010] overflow-x-clip border-t border-[#B69A68]/35"
    >
      {/* ===================================================================
          CHAPTER I — CHESS: BEYOND CODE — THE STRATEGIC MIND (DEEP BLACK BAND)
         =================================================================== */}
      <div className="bg-[#101010] text-[#F5EFE5] py-24 sm:py-32 border-b border-[#B69A68]/35">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <EditorialReveal>
            <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
              <div className="flex items-center gap-4 flex-1 min-w-[200px]">
                <span className="label-micro text-[#C6AC7E] shrink-0">
                  09 · Chapter {chess.chapter} — {chess.eyebrow}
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
          </EditorialReveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <EditorialReveal className="lg:col-span-6 space-y-6">
              <span className="inline-block px-3.5 py-1 border-[0.75px] border-[#C6AC7E]/65 text-[10px] uppercase tracking-[0.22em] text-[#C6AC7E]">
                {chess.roleLabel}
              </span>

              <h2 className="font-monument uppercase text-4xl sm:text-5xl lg:text-6xl font-normal tracking-[-0.015em] leading-[1.02] text-[#F5EFE5]">
                {chess.heading}
              </h2>

              <div className="w-20 h-[0.75px] bg-[#B69A68]" />

              <p className="text-base sm:text-[17px] text-[#F5EFE5]/78 leading-[1.85] max-w-xl">
                {chess.description}
              </p>

              <div className="pt-4 flex flex-wrap gap-2.5">
                {chess.traits.map((trait) => (
                  <span
                    key={trait}
                    className="px-3.5 py-1.5 text-[10.5px] uppercase tracking-[0.18em] bg-[#191817] border-[0.75px] border-[#B69A68]/40 text-[#F5EFE5]/88"
                  >
                    {trait}
                  </span>
                ))}
              </div>
            </EditorialReveal>

            <EditorialReveal className="lg:col-span-6" delay={0.1}>
              {chess.images.length > 0 ? (
                <div className="space-y-4">
                  <button
                    type="button"
                    onClick={() => openGallery(chess.heading, chess.roleLabel, chess.images, 0)}
                    className="group relative block w-full bg-[#191817] p-2.5 gold-border-dark cursor-pointer"
                  >
                    <div className="aspect-[16/11] w-full overflow-hidden">
                      <img
                        src={chess.images[0].src}
                        alt={chess.images[0].alt || chess.heading}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                      />
                    </div>
                  </button>
                  {chess.images.length > 1 && (
                    <div className="grid grid-cols-3 gap-3">
                      {chess.images.slice(1).map((img, idx) => (
                        <button
                          key={img.src}
                          type="button"
                          onClick={() =>
                            openGallery(chess.heading, chess.roleLabel, chess.images, idx + 1)
                          }
                          className="aspect-[4/3] overflow-hidden border-[0.5px] border-[#B69A68]/40 cursor-pointer"
                        >
                          <img
                            src={img.src}
                            alt={img.alt || `Chess ${idx + 2}`}
                            className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                          />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <EditorialChessComposition />
              )}
            </EditorialReveal>
          </div>
        </div>
      </div>

      {/* ===================================================================
          CHAPTER II — ART & CREATIVE EXPRESSION (WARM BEIGE EXHIBITION)
         =================================================================== */}
      <div className="bg-[#E9DFD0] text-[#101010] py-24 sm:py-32 border-b border-[#B69A68]/35">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <EditorialReveal>
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div className="flex items-center gap-4 flex-1 min-w-[200px]">
                <span className="label-micro text-[#B69A68] shrink-0">
                  Chapter {art.chapter} — {art.eyebrow}
                </span>
                <div className="gold-hairline-left flex-1" />
              </div>
              <span className="label-micro text-[#4B4035]/75">{art.roleLabel}</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end mb-14">
              <div className="lg:col-span-7">
                <h2 className="font-monument uppercase text-4xl sm:text-5xl lg:text-6xl font-normal tracking-[-0.015em] leading-[1.02] text-[#101010]">
                  {art.heading}
                </h2>
              </div>
              <div className="lg:col-span-5">
                <p className="text-sm sm:text-[15.5px] text-[#4B4035] leading-[1.82] border-l-[0.75px] border-[#B69A68]/75 pl-5">
                  {art.description}
                </p>
              </div>
            </div>
          </EditorialReveal>

          {/* Asymmetric Fine-Art Museum Gallery (Varied Natural Proportions) */}
          {primaryArt.length > 0 && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-9 items-start">
              {/* Left 5 Cols — Tall Portrait Frame (Artwork 1) */}
              {primaryArt[0] && (
                <EditorialReveal className="lg:col-span-5" delay={0.04}>
                  <motion.button
                    type="button"
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.4, ease: EASE }}
                    onClick={() => openGallery(art.heading, art.roleLabel, art.images, 0)}
                    className="group block w-full text-left bg-[#191817] p-3 sm:p-4 gold-border-dark shadow-[0_28px_70px_-30px_rgba(16,16,16,0.45)] cursor-pointer"
                  >
                    <div className="aspect-[4/5] w-full overflow-hidden bg-[#101010]">
                      <img
                        src={primaryArt[0].src}
                        alt={primaryArt[0].alt}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                      />
                    </div>
                    <div className="pt-3.5 px-1 flex items-center justify-between gap-2 text-[#F5EFE5]/80">
                      <span className="label-micro text-[#C6AC7E]">
                        {primaryArt[0].caption || 'Plate 01'}
                      </span>
                      <Expand className="w-3.5 h-3.5 text-[#C6AC7E]" />
                    </div>
                  </motion.button>
                </EditorialReveal>
              )}

              {/* Right 7 Cols — Asymmetric Stacked Landscape Frames (Artworks 2 & 3) */}
              <div className="lg:col-span-7 space-y-7 lg:space-y-9">
                {primaryArt[1] && (
                  <EditorialReveal delay={0.1}>
                    <motion.button
                      type="button"
                      whileHover={{ y: -4 }}
                      transition={{ duration: 0.4, ease: EASE }}
                      onClick={() => openGallery(art.heading, art.roleLabel, art.images, 1)}
                      className="group block w-full text-left bg-[#191817] p-3 sm:p-4 gold-border-dark shadow-[0_24px_65px_-28px_rgba(16,16,16,0.42)] cursor-pointer"
                    >
                      <div className="aspect-[16/9] w-full overflow-hidden bg-[#101010]">
                        <img
                          src={primaryArt[1].src}
                          alt={primaryArt[1].alt}
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                        />
                      </div>
                      <div className="pt-3.5 px-1 flex items-center justify-between gap-2 text-[#F5EFE5]/80">
                        <span className="label-micro text-[#C6AC7E]">
                          {primaryArt[1].caption || 'Plate 02'}
                        </span>
                        <Expand className="w-3.5 h-3.5 text-[#C6AC7E]" />
                      </div>
                    </motion.button>
                  </EditorialReveal>
                )}

                {primaryArt[2] && (
                  <EditorialReveal delay={0.14} className="lg:pl-12">
                    <motion.button
                      type="button"
                      whileHover={{ y: -4 }}
                      transition={{ duration: 0.4, ease: EASE }}
                      onClick={() => openGallery(art.heading, art.roleLabel, art.images, 2)}
                      className="group block w-full text-left bg-[#E3D6C4] p-3 sm:p-4 gold-border-fine shadow-[0_22px_55px_-28px_rgba(16,16,16,0.28)] cursor-pointer"
                    >
                      <div className="aspect-[16/10] w-full overflow-hidden bg-[#191817]">
                        <img
                          src={primaryArt[2].src}
                          alt={primaryArt[2].alt}
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                        />
                      </div>
                      <div className="pt-3.5 px-1 flex items-center justify-between gap-2 text-[#4B4035]">
                        <span className="label-micro text-[#B69A68]">
                          {primaryArt[2].caption || 'Plate 03'}
                        </span>
                        <Expand className="w-3.5 h-3.5 text-[#B69A68]" />
                      </div>
                    </motion.button>
                  </EditorialReveal>
                )}
              </div>
            </div>
          )}

          {/* Unlimited Additional Artworks Automatically Flow Here */}
          {additionalArt.length > 0 && (
            <div className="mt-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {additionalArt.map((item, idx) => (
                <button
                  key={`${item.src}-${idx}`}
                  type="button"
                  onClick={() => openGallery(art.heading, art.roleLabel, art.images, idx + 3)}
                  className="group block w-full text-left bg-[#191817] p-3 gold-border-dark cursor-pointer"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#101010]">
                    <img
                      src={item.src}
                      alt={item.alt || `Artwork ${idx + 4}`}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="pt-3 px-1 flex items-center justify-between text-[#C6AC7E]">
                    <span className="label-micro">
                      {item.caption || `Plate ${String(idx + 4).padStart(2, '0')}`}
                    </span>
                    <Expand className="w-3.5 h-3.5" />
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* ===================================================================
          CHAPTER III — STUDENT MENTORING (SOFT BEIGE EDITORIAL SPREAD)
         =================================================================== */}
      <div className="bg-[#E3D6C4] text-[#101010] py-24 sm:py-32 border-b border-[#B69A68]/35">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <EditorialReveal>
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div className="flex items-center gap-4 flex-1 min-w-[200px]">
                <span className="label-micro text-[#B69A68] shrink-0">
                  Chapter {mentoring.chapter} — {mentoring.eyebrow}
                </span>
                <div className="gold-hairline-left flex-1" />
              </div>
              <span className="label-micro text-[#4B4035]/75">{mentoring.roleLabel}</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-12">
              <div className="lg:col-span-7">
                <h2 className="font-monument uppercase text-4xl sm:text-5xl lg:text-[54px] font-normal tracking-[-0.015em] leading-[1.04] text-[#101010]">
                  {mentoring.heading}
                </h2>
              </div>
              <div className="lg:col-span-5">
                <p className="text-sm sm:text-[15.5px] text-[#4B4035] leading-[1.82] border-l-[0.75px] border-[#B69A68]/75 pl-5">
                  {mentoring.description}
                </p>
              </div>
            </div>
          </EditorialReveal>

          {/* Asymmetric Dual Mentoring Session Photographs */}
          {mentoring.images.length > 0 && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
              <EditorialReveal className="lg:col-span-7">
                <motion.button
                  type="button"
                  whileHover={{ y: -3 }}
                  transition={{ duration: 0.35, ease: EASE }}
                  onClick={() =>
                    openGallery(mentoring.heading, mentoring.roleLabel, mentoring.images, 0)
                  }
                  className="group block w-full text-left bg-[#E9DFD0] p-2.5 sm:p-3 gold-border-fine cursor-pointer"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden bg-[#191817]">
                    <img
                      src={mentoring.images[0].src}
                      alt={mentoring.images[0].alt}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="pt-3 px-1 flex items-center justify-between text-xs text-[#4B4035]">
                    <span className="label-micro text-[#B69A68]">Mentoring Session · 01</span>
                    <Expand className="w-3.5 h-3.5 text-[#B69A68]" />
                  </div>
                </motion.button>
              </EditorialReveal>

              {mentoring.images[1] && (
                <EditorialReveal className="lg:col-span-5 lg:mt-10" delay={0.1}>
                  <motion.button
                    type="button"
                    whileHover={{ y: -3 }}
                    transition={{ duration: 0.35, ease: EASE }}
                    onClick={() =>
                      openGallery(mentoring.heading, mentoring.roleLabel, mentoring.images, 1)
                    }
                    className="group block w-full text-left bg-[#E9DFD0] p-2.5 sm:p-3 gold-border-fine cursor-pointer"
                  >
                    <div className="aspect-[16/10] w-full overflow-hidden bg-[#191817]">
                      <img
                        src={mentoring.images[1].src}
                        alt={mentoring.images[1].alt}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="pt-3 px-1 flex items-center justify-between text-xs text-[#4B4035]">
                      <span className="label-micro text-[#B69A68]">Mentoring Session · 02</span>
                      <Expand className="w-3.5 h-3.5 text-[#B69A68]" />
                    </div>
                  </motion.button>
                </EditorialReveal>
              )}
            </div>
          )}

          {/* Unlimited Additional Mentoring Photographs */}
          {mentoring.images.length > 2 && (
            <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {mentoring.images.slice(2).map((img, idx) => (
                <button
                  key={`${img.src}-${idx}`}
                  type="button"
                  onClick={() =>
                    openGallery(mentoring.heading, mentoring.roleLabel, mentoring.images, idx + 2)
                  }
                  className="group bg-[#E9DFD0] p-2 gold-border-fine cursor-pointer"
                >
                  <div className="aspect-[16/10] overflow-hidden bg-[#191817]">
                    <img
                      src={img.src}
                      alt={img.alt || `Mentoring ${idx + 3}`}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* ===================================================================
          CHAPTER IV — SPEAKERS CLUB (RICH CHARCOAL MEDIA SPREAD)
         =================================================================== */}
      <div className="bg-[#191817] text-[#F5EFE5] py-24 sm:py-32">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <EditorialReveal className="lg:col-span-5 space-y-6">
              <div className="flex items-center gap-3">
                <span className="label-micro text-[#C6AC7E]">
                  Chapter {speakersClub.chapter} — {speakersClub.eyebrow}
                </span>
                <DiamondSparkle className="w-2.5 h-2.5 text-[#C6AC7E]" />
              </div>

              <h2 className="font-monument uppercase text-4xl sm:text-5xl font-normal tracking-[-0.015em] leading-[1.04] text-[#F5EFE5]">
                {speakersClub.heading}
              </h2>

              <div className="w-20 h-[0.75px] bg-[#B69A68]" />

              <p className="text-base text-[#F5EFE5]/78 leading-[1.85]">
                {speakersClub.description}
              </p>

              <p className="label-micro text-[#C6AC7E]/80 pt-2">
                {speakersClub.roleLabel}
              </p>
            </EditorialReveal>

            <EditorialReveal className="lg:col-span-7" delay={0.1}>
              <SpeakersClubMedia
                images={speakersClub.images}
                videos={speakersClub.videos}
                onOpenLightbox={onOpenLightbox}
              />
            </EditorialReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
