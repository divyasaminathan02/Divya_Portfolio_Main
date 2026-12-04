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
  Palette,
  Users,
  Crown,
} from 'lucide-react';
import { BEYOND_ACADEMICS } from '../../data/beyondAcademics';
import { DiamondSparkle, EditorialReveal } from '../ui/EditorialPrimitives';

const EASE = [0.22, 1, 0.36, 1];

/**
 * Clean Minimalist Editorial Chessboard
 */
function EditorialChessComposition() {
  const files = ['a', 'b', 'c', 'd', 'e', 'f'];
  const ranks = ['6', '5', '4', '3', '2', '1'];

  const pieces = {
    '1-4': { symbol: '♔', name: 'King' },
    '2-1': { symbol: '♕', name: 'Queen' },
    '3-3': { symbol: '♘', name: 'Knight' },
    '4-5': { symbol: '♖', name: 'Rook' },
  };

  return (
    <div className="bg-[#40202E] rounded-[6px] border border-[#C6AC7E]/70 p-4 sm:p-5">
      <div className="relative aspect-square w-full max-w-[340px] mx-auto border border-[#C6AC7E]/65 p-1.5 bg-[#542638]">
        <div className="grid grid-cols-6 grid-rows-6 w-full h-full">
          {ranks.map((rank, rIdx) =>
            files.map((file, fIdx) => {
              const isLight = (rIdx + fIdx) % 2 === 0;
              const piece = pieces[`${rIdx}-${fIdx}`];
              return (
                <div
                  key={`${file}${rank}`}
                  className={`relative flex items-center justify-center select-none ${
                    isLight
                      ? 'bg-[#E9DFD0] text-[#542638]'
                      : 'bg-[#663448] text-[#D2B77F]'
                  }`}
                >
                  {piece && (
                    <span
                      className={`text-2xl leading-none ${
                        isLight ? 'text-[#542638]' : 'text-[#D2B77F]'
                      }`}
                      title={piece.name}
                    >
                      {piece.symbol}
                    </span>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}

/**
 * Speakers Club Media Module (renders player/gallery ONLY when real media exists)
 */
function SpeakersClubMedia({ images = [], videos = [], onOpenLightbox }) {
  const videoRef = useRef(null);
  const [selectedVideoIdx, setSelectedVideoIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  const currentVideo = videos[selectedVideoIdx] || null;
  const hasVideos = videos.length > 0;
  const hasImages = images.length > 0;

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

  if (!hasVideos && !hasImages) {
    return (
      <div className="rounded-[6px] bg-[#40202E] border border-[#C6AC7E]/60 p-7 text-center flex flex-col items-center justify-center min-h-[240px]">
        <div className="w-12 h-12 rounded-full border border-[#C6AC7E] flex items-center justify-center mb-4">
          <Mic className="w-5 h-5 text-[#D2B77F] stroke-[1.5]" />
        </div>
        <p className="font-editorial text-2xl text-[#F5EFE5]">Stage &amp; Media Archive</p>
        <p className="mt-2 text-sm text-[#E9DFD0] max-w-md leading-relaxed">
          Speaking photographs and recordings appear automatically once added to{' '}
          <code className="text-[#D2B77F]">public/assets/beyond-academics/speakers-club/</code>.
        </p>
        <div className="mt-4 flex flex-wrap justify-center gap-2.5 text-xs uppercase tracking-[0.16em] text-[#D2B77F]">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[4px] border border-[#C6AC7E]/60">
            <Images className="w-3 h-3" />
            Photo Ready
          </span>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[4px] border border-[#C6AC7E]/60">
            <Film className="w-3 h-3" />
            Video Ready
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {hasVideos && currentVideo && (
        <div className="rounded-[6px] overflow-hidden border border-[#C6AC7E] bg-[#40202E]">
          <div className="relative aspect-video">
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
          <div className="px-5 py-3.5 bg-[#542638] border-t border-[#C6AC7E]/50 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-editorial text-xl text-[#F5EFE5]">{currentVideo.title}</p>
              {currentVideo.caption && (
                <p className="text-xs text-[#E9DFD0]">{currentVideo.caption}</p>
              )}
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={togglePlay}
                aria-label={isPlaying ? 'Pause video' : 'Play video'}
                className="p-2 btn-outline-dark cursor-pointer"
              >
                {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              </button>
              <button
                type="button"
                onClick={toggleMute}
                aria-label={isMuted ? 'Unmute video' : 'Mute video'}
                className="p-2 btn-outline-dark cursor-pointer"
              >
                {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
              </button>
              <button
                type="button"
                onClick={handleFullscreen}
                aria-label="Fullscreen video"
                className="p-2 btn-outline-dark cursor-pointer"
              >
                <Maximize2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
          {videos.length > 1 && (
            <div className="p-3 flex flex-wrap gap-2 bg-[#40202E] border-t border-[#C6AC7E]/40">
              {videos.map((v, i) => (
                <button
                  key={v.src}
                  type="button"
                  onClick={() => {
                    setSelectedVideoIdx(i);
                    setIsPlaying(false);
                  }}
                  className={`px-3 py-1.5 text-xs uppercase tracking-[0.14em] rounded-[4px] border cursor-pointer ${
                    i === selectedVideoIdx
                      ? 'bg-[#D2B77F] text-[#40202E] border-[#D2B77F]'
                      : 'text-[#E9DFD0] border-[#C6AC7E]/60 hover:border-[#D2B77F]'
                  }`}
                >
                  {String(i + 1).padStart(2, '0')} · {v.title}
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {hasImages && (
        <div className={`grid grid-cols-1 ${images.length > 1 ? 'sm:grid-cols-2' : ''} gap-4`}>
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
              className="group block w-full overflow-hidden rounded-[6px] bg-[#40202E] p-2 border border-[#C6AC7E]/75 cursor-pointer"
            >
              <div className="aspect-[16/10] w-full overflow-hidden rounded-[4px]">
                <img
                  src={img.src}
                  alt={img.alt || `Speakers Club ${i + 1}`}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              {img.caption && (
                <p className="mt-2 px-1 text-left text-xs text-[#E9DFD0]">{img.caption}</p>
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
      className="relative bg-[#E9DFD0] text-[#382B29] py-24 sm:py-28 border-t border-[#C6AC7E]/70 overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 space-y-12 sm:space-y-14">
        {/* =================================================================
            A. CLEAN SECTION INTRODUCTION — BEYOND ACADEMICS
           ================================================================= */}
        <EditorialReveal>
          <div className="flex items-center gap-4 mb-6">
            <span className="label-micro text-[#663448] shrink-0">
              09 — Beyond Academics
            </span>
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.9, ease: EASE }}
              style={{ transformOrigin: '0% 50%' }}
              className="gold-hairline-left flex-1"
            />
            <DiamondSparkle className="w-2.5 h-2.5 text-[#C6AC7E] shrink-0" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end">
            <div className="lg:col-span-7">
              <h2 className="font-monument uppercase text-4xl sm:text-5xl lg:text-[54px] font-normal tracking-[-0.015em] leading-[1.03] text-[#542638]">
                BEYOND ACADEMICS
              </h2>
              <p className="mt-2.5 font-editorial italic text-2xl sm:text-[26px] text-[#663448]">
                Exploring technology, creativity and continuous learning beyond the classroom.
              </p>
            </div>
            <div className="lg:col-span-5">
              <p className="text-base sm:text-[17px] text-[#382B29] leading-[1.8] border-l-2 border-[#C6AC7E] pl-5">
                Strategic board play, visual art, peer mentoring, and public speaking shape the curiosity, patience, and communication I bring into engineering.
              </p>
            </div>
          </div>
        </EditorialReveal>

        {/* =================================================================
            1. STATE-LEVEL CHESS — DEEP BURGUNDY EDITORIAL FEATURE
           ================================================================= */}
        <EditorialReveal delay={0.04}>
          <article className="bg-[#542638] text-[#F5EFE5] gold-border-dark p-7 sm:p-10 lg:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-7 space-y-5">
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#D2B77F]">
                  <Crown className="w-4 h-4 shrink-0" />
                  <span>{chess.roleLabel}</span>
                </div>

                <h3 className="font-monument uppercase text-3xl sm:text-4xl font-normal text-[#F5EFE5] leading-[1.08]">
                  {chess.heading}
                </h3>

                <p className="text-base text-[#E9DFD0] leading-[1.82] max-w-2xl">
                  {chess.description}
                </p>

                <div className="pt-2 flex flex-wrap gap-2.5">
                  {chess.traits.map((trait) => (
                    <span
                      key={trait}
                      className="px-3.5 py-1.5 rounded-[4px] bg-[#40202E] border border-[#C6AC7E]/70 text-xs font-medium uppercase tracking-[0.14em] text-[#F5EFE5]"
                    >
                      {trait}
                    </span>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5">
                {chess.images.length > 0 ? (
                  <button
                    type="button"
                    onClick={() => openGallery(chess.heading, chess.roleLabel, chess.images, 0)}
                    className="group block w-full overflow-hidden rounded-[6px] bg-[#40202E] p-2 border border-[#C6AC7E] cursor-pointer"
                  >
                    <img
                      src={chess.images[0].src}
                      alt={chess.images[0].alt || chess.heading}
                      loading="lazy"
                      className="w-full aspect-[16/11] object-cover rounded-[4px] transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </button>
                ) : (
                  <EditorialChessComposition />
                )}
              </div>
            </div>
          </article>
        </EditorialReveal>

        {/* =================================================================
            2. CREATIVE ART & DRAWING — CLEAN LIGHT IVORY MUSEUM GALLERY
           ================================================================= */}
        <EditorialReveal delay={0.06}>
          <article className="bg-[#F5EFE5] text-[#382B29] gold-border-fine p-7 sm:p-10 lg:p-12">
            <div className="flex flex-wrap items-end justify-between gap-4 pb-6 border-b border-[#C6AC7E]/55 mb-8">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#79465A] mb-2">
                  <Palette className="w-4 h-4 shrink-0" />
                  <span>{art.roleLabel}</span>
                </div>
                <h3 className="font-monument uppercase text-3xl sm:text-4xl font-normal text-[#542638] leading-[1.08]">
                  {art.heading}
                </h3>
              </div>
              <p className="text-sm sm:text-base text-[#382B29] leading-relaxed max-w-md">
                {art.description}
              </p>
            </div>

            {art.images.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {art.images.map((piece, idx) => (
                  <button
                    key={`${piece.src}-${idx}`}
                    type="button"
                    onClick={() => openGallery(art.heading, art.roleLabel, art.images, idx)}
                    className="group text-left bg-[#E9DFD0] rounded-[6px] p-3 border border-[#C6AC7E]/80 hover:border-[#C6AC7E] hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col justify-between"
                  >
                    <div className="aspect-[4/3] w-full overflow-hidden rounded-[4px] bg-[#542638]">
                      <img
                        src={piece.src}
                        alt={piece.alt || `Artwork ${idx + 1}`}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                    </div>
                    <div className="pt-3 px-0.5 flex items-center justify-between gap-2">
                      <span className="label-micro text-[#663448] truncate">
                        {piece.caption || `Plate 0${idx + 1}`}
                      </span>
                      <Expand className="w-3.5 h-3.5 text-[#79465A] shrink-0" />
                    </div>
                  </button>
                ))}
              </div>
            )}
          </article>
        </EditorialReveal>

        {/* =================================================================
            3. STUDENT MENTORING — CLEAN BALANCED TWO-PHOTO EDITORIAL SPREAD
           ================================================================= */}
        <EditorialReveal delay={0.08}>
          <article className="bg-[#F5EFE5] text-[#382B29] gold-border-fine p-7 sm:p-10 lg:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end pb-6 border-b border-[#C6AC7E]/55 mb-8">
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#79465A] mb-2">
                  <Users className="w-4 h-4 shrink-0" />
                  <span>{mentoring.roleLabel}</span>
                </div>
                <h3 className="font-monument uppercase text-3xl sm:text-4xl font-normal text-[#542638] leading-[1.08]">
                  {mentoring.heading}
                </h3>
              </div>
              <div className="lg:col-span-5">
                <p className="text-base text-[#382B29] leading-[1.8]">
                  {mentoring.description}
                </p>
              </div>
            </div>

            {mentoring.images.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {mentoring.images.map((photo, idx) => (
                  <button
                    key={`${photo.src}-${idx}`}
                    type="button"
                    onClick={() => openGallery(mentoring.heading, mentoring.roleLabel, mentoring.images, idx)}
                    className="group text-left bg-[#E9DFD0] rounded-[6px] p-3 border border-[#C6AC7E]/80 hover:border-[#C6AC7E] hover:-translate-y-1 transition-all duration-300 cursor-pointer"
                  >
                    <div className="aspect-[16/10] w-full overflow-hidden rounded-[4px] bg-[#542638]">
                      <img
                        src={photo.src}
                        alt={photo.alt || `Mentoring session ${idx + 1}`}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="pt-3 px-0.5 flex items-center justify-between gap-2">
                      <span className="label-micro text-[#663448]">
                        Mentoring Session · 0{idx + 1}
                      </span>
                      <Expand className="w-3.5 h-3.5 text-[#79465A]" />
                    </div>
                  </button>
                ))}
              </div>
            )}
          </article>
        </EditorialReveal>

        {/* =================================================================
            4. SPEAKERS CLUB — ELEGANT BURGUNDY FEATURE CARD
           ================================================================= */}
        <EditorialReveal delay={0.1}>
          <article className="bg-[#663448] text-[#F5EFE5] gold-border-dark p-7 sm:p-10 lg:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-5 space-y-4">
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#D2B77F]">
                  <Mic className="w-4 h-4 shrink-0" />
                  <span>{speakersClub.roleLabel}</span>
                </div>

                <h3 className="font-monument uppercase text-3xl sm:text-4xl font-normal text-[#F5EFE5] leading-[1.08]">
                  {speakersClub.heading}
                </h3>

                <p className="text-base text-[#E9DFD0] leading-[1.82]">
                  {speakersClub.description}
                </p>
              </div>

              <div className="lg:col-span-7">
                <SpeakersClubMedia
                  images={speakersClub.images}
                  videos={speakersClub.videos}
                  onOpenLightbox={onOpenLightbox}
                />
              </div>
            </div>
          </article>
        </EditorialReveal>
      </div>
    </section>
  );
}
