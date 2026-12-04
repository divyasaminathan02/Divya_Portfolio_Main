import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowUpRight, Star, Expand } from 'lucide-react';
import { CODING_PROFILES, CODING_SECTION_META } from '../../data/codingProfiles';
import {
  DiamondSparkle,
  EditorialReveal,
  EditorialWatermark,
  FolioTag,
  GoldCornerFrame,
  OrbitalMotif,
} from '../ui/EditorialPrimitives';
import { TechIcon } from '../ui/TechIcons';

const EASE = [0.22, 1, 0.36, 1];

/**
 * Smooth editorial count-up reveal for static verified resume statistics.
 */
function AnimatedMetric({ target, suffix = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.45 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 1100;
    const startTime = performance.now();
    let frameId;

    const tick = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(target * eased));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [inView, target]);

  return (
    <span ref={ref} className="tabular-nums">
      {display}
      {suffix}
    </span>
  );
}

export default function CodingProfilesSection({ onOpenLightbox }) {
  const { leetcode, skillrack, hackerrank } = CODING_PROFILES;

  const openProfileImage = (profile) => {
    if (!profile.images?.length) return;
    onOpenLightbox?.({
      type: 'gallery',
      title: `${profile.platform} Profile`,
      subtitle: profile.handle,
      images: profile.images,
      startIndex: 0,
    });
  };

  return (
    <section
      id="coding-profiles"
      className="relative bg-[#E3D6C4] text-[#171511] py-24 sm:py-32 overflow-x-clip"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 editorial-geo-light opacity-60"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 editorial-grain opacity-50"
      />
      <EditorialWatermark
        text="08"
        className="hidden lg:block absolute top-10 right-10 text-[clamp(9rem,16vw,15rem)]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* SECTION MASTHEAD */}
        <EditorialReveal>
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-4 flex-1 min-w-[200px]">
              <span className="label-micro text-[#806B43] shrink-0">
                08 — {CODING_SECTION_META.eyebrow}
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
            <div className="flex items-center gap-3 shrink-0">
              <DiamondSparkle className="w-2.5 h-2.5 text-[#806B43]" />
              <FolioTag index="08" total="10" />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end mb-14 sm:mb-16">
            <div className="lg:col-span-7">
              <h2 className="font-monument uppercase text-4xl sm:text-5xl lg:text-6xl font-normal tracking-[-0.015em] leading-[1.02] text-[#171511]">
                {CODING_SECTION_META.heading}
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm sm:text-[15px] text-[#39342C] leading-[1.82] border-l-2 border-[#C6AC7E]/75 pl-5">
                {CODING_SECTION_META.introduction}
              </p>
            </div>
          </div>
        </EditorialReveal>

        {/* =================================================================
            ASYMMETRIC EDITORIAL CODING COMPOSITION (ALTERNATING DARK & BEIGE)
           ================================================================= */}
        <div className="space-y-6">
          {/* TOP ROW — ASYMMETRIC 7/5 SPLIT: SKILLRACK (1200+) + LEETCODE (250+) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* LEETCODE — Dark Architectural Feature (7 columns) */}
            <EditorialReveal className="lg:col-span-7 flex flex-col">
              <GoldCornerFrame
                dark
                cornerSize={14}
                className="relative overflow-hidden flex-1 bg-[#312820] text-[#F5EFE5] p-7 sm:p-10 lg:p-12 flex flex-col justify-between group shadow-[0_24px_65px_-28px_rgba(16,16,16,0.55)]"
              >
                <OrbitalMotif
                  dark
                  className="hidden sm:block absolute -right-16 -bottom-16 w-[260px] h-[260px] opacity-35"
                />
                <div className="relative z-10">
                  <div className="flex items-center justify-between gap-3 pb-5 border-b border-[#D2B77F]/75">
                    <div className="flex items-center gap-3">
                      <span className="font-editorial text-2xl text-[#D2B77F]">
                        {leetcode.index}
                      </span>
                      <span className="label-micro text-[#F5EFE5]">{leetcode.platform}</span>
                    </div>
                    <span className="text-xs tracking-[0.18em] text-[#D2B77F]/85">
                      @{leetcode.handle}
                    </span>
                  </div>

                  {/* Monumental Serif Number Reveal */}
                  <div className="mt-9 grid grid-cols-1 sm:grid-cols-12 gap-6 items-end">
                    <div className="sm:col-span-7">
                      <p className="font-monument text-7xl sm:text-8xl font-normal text-[#D2B77F] leading-none tracking-[-0.02em]">
                        <AnimatedMetric
                          target={leetcode.targetNumber}
                          suffix={leetcode.suffix}
                        />
                      </p>
                      <p className="mt-3 label-micro text-[#F5EFE5]">
                        {leetcode.metricLabel}
                      </p>
                    </div>

                    <div className="sm:col-span-5 sm:border-l sm:border-[#D2B77F]/75 sm:pl-6">
                      <p className="text-xs uppercase tracking-[0.22em] text-[#E8DFD1]">
                        {leetcode.secondaryLabel}
                      </p>
                      <p className="mt-1.5 font-editorial text-3xl sm:text-4xl font-light text-[#F5EFE5]">
                        {leetcode.secondaryValue}
                      </p>
                    </div>
                  </div>

                  {/* Optional Profile Screenshot Preview */}
                  {leetcode.images?.length > 0 && (
                    <button
                      type="button"
                      onClick={() => openProfileImage(leetcode)}
                      className="mt-7 group/img relative block w-full overflow-hidden border-[1.5px] border-[#D2B77F]/85 bg-[#363129] cursor-pointer"
                    >
                      <img
                        src={leetcode.images[0].src}
                        alt={leetcode.images[0].alt || 'LeetCode Profile'}
                        loading="lazy"
                        className="w-full max-h-44 object-cover object-top transition-transform duration-700 group-hover/img:scale-[1.03]"
                      />
                      <span className="absolute bottom-2 right-2 p-1.5 bg-[#312820]/92 text-[#D2B77F]">
                        <Expand className="w-3.5 h-3.5" />
                      </span>
                    </button>
                  )}
                </div>

                {/* Visit Profile CTA */}
                <div className="mt-9 pt-6 border-t border-[#D2B77F]/75 flex flex-wrap items-center justify-between gap-4">
                  <span className="text-xs text-[#E8DFD1]">
                    Verified Resume Record · LeetCode
                  </span>
                  {leetcode.profileUrl && (
                    <a
                      href={leetcode.profileUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2.5 px-5 py-2.5 text-xs uppercase tracking-[0.2em] btn-gold-primary"
                    >
                      <span>Visit Profile</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </GoldCornerFrame>
            </EditorialReveal>

            {/* SKILLRACK — Warm Sand Editorial Pillar (5 columns) */}
            <EditorialReveal className="lg:col-span-5 flex flex-col" delay={0.08}>
              <GoldCornerFrame
                dark={false}
                cornerSize={14}
                className="flex-1 bg-[#E9DFD0] text-[#171511] p-7 sm:p-10 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 pb-5 border-b border-[#D2B77F]/85">
                    <div className="flex items-center gap-3">
                      <span className="font-editorial text-2xl text-[#B69A68]">
                        {skillrack.index}
                      </span>
                      <span className="label-micro text-[#171511]">{skillrack.platform}</span>
                    </div>
                    <span className="text-xs uppercase tracking-[0.2em] text-[#39342C]">
                      Consistent Practice
                    </span>
                  </div>

                  <div className="mt-9">
                    <p className="font-monument text-6xl sm:text-7xl lg:text-[74px] font-normal text-[#171511] leading-none tracking-[-0.02em]">
                      <AnimatedMetric
                        target={skillrack.targetNumber}
                        suffix={skillrack.suffix}
                      />
                    </p>
                    <p className="mt-3 label-micro text-[#806B43]">
                      {skillrack.metricLabel}
                    </p>
                  </div>

                  <div className="mt-7 pt-5 border-t border-[#D2B77F]/80 flex items-baseline justify-between gap-3">
                    <span className="text-xs uppercase tracking-[0.2em] text-[#39342C]">
                      {skillrack.secondaryLabel}
                    </span>
                    <span className="font-editorial text-3xl text-[#171511]">
                      {skillrack.secondaryValue}
                    </span>
                  </div>

                  {skillrack.images?.length > 0 && (
                    <button
                      type="button"
                      onClick={() => openProfileImage(skillrack)}
                      className="mt-6 group/img relative block w-full overflow-hidden border-[1.5px] border-[#D2B77F]/90 cursor-pointer"
                    >
                      <img
                        src={skillrack.images[0].src}
                        alt={skillrack.images[0].alt || 'Skillrack Profile'}
                        loading="lazy"
                        className="w-full max-h-40 object-cover object-top transition-transform duration-700 group-hover/img:scale-[1.03]"
                      />
                    </button>
                  )}
                </div>

                {/* Only display Visit Profile if real Skillrack URL is configured */}
                <div className="mt-8 pt-5 border-t border-[#D2B77F]/80 flex items-center justify-between gap-3">
                  {skillrack.profileUrl ? (
                    <a
                      href={skillrack.profileUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#292722] text-[#F5EFE5] text-xs uppercase tracking-[0.22em] hover:border-[#C6AC7E] transition-colors"
                    >
                      <span>Visit Profile</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#D2B77F]" />
                    </a>
                  ) : (
                    <>
                      <span className="text-xs text-[#39342C]">Verified Resume Record</span>
                      <DiamondSparkle className="w-2.5 h-2.5 text-[#B69A68]" />
                    </>
                  )}
                </div>
              </GoldCornerFrame>
            </EditorialReveal>
          </div>

          {/* BOTTOM ROW — FULL-WIDTH ARCHITECTURAL HACKERRANK BAND (RICH CHARCOAL) */}
          <EditorialReveal delay={0.12}>
            <GoldCornerFrame
              dark
              cornerSize={12}
              className="bg-[#49382C] text-[#F5EFE5] p-7 sm:p-10 shadow-[0_24px_65px_-28px_rgba(16,16,16,0.5)]"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-4 lg:border-r lg:border-[#D2B77F]/75 lg:pr-8">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="font-editorial text-2xl text-[#D2B77F]">
                      {hackerrank.index}
                    </span>
                    <span className="label-micro text-[#D2B77F]">Verified Badges</span>
                  </div>
                  <h3 className="font-monument uppercase text-3xl sm:text-4xl font-normal text-[#F5EFE5]">
                    {hackerrank.platform}
                  </h3>
                  <p className="mt-1.5 text-xs tracking-[0.16em] text-[#E8DFD1]">
                    @{hackerrank.handle}
                  </p>
                </div>

                {/* C Language & SQL Star Achievements */}
                <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {hackerrank.achievements.map((item) => (
                    <div
                      key={item.language}
                      className="p-5 bg-[#292722] border-[1.5px] border-[#D2B77F]/85 flex flex-col justify-between hover:-translate-y-0.5 transition-transform duration-300"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="label-micro text-[#E8DFD1]">{item.language}</span>
                        <span className="w-7 h-7 flex items-center justify-center bg-[#363129] border border-[#D2B77F]/60 text-[#D2B77F]">
                          <TechIcon
                            name={item.language.toLowerCase().includes('sql') ? 'SQL' : 'C'}
                            className="w-3.5 h-3.5"
                          />
                        </span>
                      </div>
                      <div className="mt-3 flex items-center justify-between gap-2">
                        <span className="font-editorial text-3xl text-[#D2B77F] leading-none">
                          {item.stars} Stars
                        </span>
                        <div className="flex items-center gap-1" aria-label={`${item.stars} stars`}>
                          {Array.from({ length: item.stars }).map((_, sIdx) => (
                            <Star
                              key={sIdx}
                              className="w-4 h-4 fill-[#C6AC7E] text-[#D2B77F]"
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Verified HackerRank Profile Action */}
                <div className="lg:col-span-3 flex lg:justify-end">
                  {hackerrank.profileUrl && (
                    <a
                      href={hackerrank.profileUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="w-full lg:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3 text-xs uppercase tracking-[0.2em] btn-gold-primary"
                    >
                      <span>Visit Profile</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>

              {hackerrank.images?.length > 0 && (
                <div className="mt-6 pt-6 border-t border-[#D2B77F]/75">
                  <button
                    type="button"
                    onClick={() => openProfileImage(hackerrank)}
                    className="group/img relative block w-full overflow-hidden border-[1.5px] border-[#D2B77F]/85 cursor-pointer"
                  >
                    <img
                      src={hackerrank.images[0].src}
                      alt={hackerrank.images[0].alt || 'HackerRank Profile'}
                      loading="lazy"
                      className="w-full max-h-56 object-cover object-top transition-transform duration-700 group-hover/img:scale-[1.02]"
                    />
                  </button>
                </div>
              )}
            </GoldCornerFrame>
          </EditorialReveal>
        </div>
      </div>
    </section>
  );
}
