import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowUpRight, Star, Expand } from 'lucide-react';
import { CODING_PROFILES, CODING_SECTION_META } from '../../data/codingProfiles';
import {
  DiamondSparkle,
  EditorialReveal,
  GoldCornerFrame,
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
      className="relative section-charcoal text-[#F4EBD9] py-24 sm:py-28 overflow-x-clip border-b border-[#D8BD83]/35"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* SECTION MASTHEAD */}
        <EditorialReveal>
          <div className="flex items-center gap-4 mb-6">
            <span className="label-micro text-[#E4C77E] shrink-0">
              08 — {CODING_SECTION_META.eyebrow}
            </span>
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.9, ease: EASE }}
              style={{ transformOrigin: '0% 50%' }}
              className="gold-hairline-left flex-1"
            />
            <DiamondSparkle className="w-2.5 h-2.5 text-[#F0DDA7] shrink-0" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end mb-12 sm:mb-14">
            <div className="lg:col-span-7">
              <h2 className="font-monument uppercase text-4xl sm:text-5xl lg:text-[54px] font-normal tracking-[-0.015em] leading-[1.03] text-[#F4EBD9]">
                {CODING_SECTION_META.heading}
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-base sm:text-[17px] text-[#CDBFA9] leading-[1.82] border-l-2 border-[#E4C77E] pl-5">
                {CODING_SECTION_META.introduction}
              </p>
            </div>
          </div>
        </EditorialReveal>

        {/* =================================================================
            ASYMMETRIC EDITORIAL CODING COMPOSITION (SMOKY BRONZE & WINE DEPTH)
           ================================================================= */}
        <div className="space-y-6">
          {/* TOP ROW — ASYMMETRIC 7/5 SPLIT: LEETCODE (250+) + SKILLRACK (1200+) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* LEETCODE — Obsidian Luxury Feature (7 columns) */}
            <EditorialReveal className="lg:col-span-7 flex flex-col">
              <GoldCornerFrame
                showCorners
                cornerSize={14}
                className="relative overflow-hidden flex-1 surface-obsidian-luxury text-[#F4EBD9] p-7 sm:p-10 lg:p-12 flex flex-col justify-between group"
              >
                <div className="relative z-10">
                  <div className="flex items-center justify-between gap-3 pb-5 border-b border-[#D8BD83]/45">
                    <div className="flex items-center gap-3">
                      <span className="font-editorial text-2xl text-gold-metallic">
                        {leetcode.index}
                      </span>
                      <span className="label-micro text-[#F4EBD9]">{leetcode.platform}</span>
                    </div>
                    <span className="text-xs tracking-[0.18em] text-[#E4C77E]">
                      @{leetcode.handle}
                    </span>
                  </div>

                  {/* Monumental Metallic Gold Number Reveal */}
                  <div className="mt-9 grid grid-cols-1 sm:grid-cols-12 gap-6 items-end">
                    <div className="sm:col-span-7">
                      <p className="font-monument text-7xl sm:text-8xl font-normal text-gold-metallic leading-none tracking-[-0.02em]">
                        <AnimatedMetric
                          target={leetcode.targetNumber}
                          suffix={leetcode.suffix}
                        />
                      </p>
                      <p className="mt-3 label-micro text-[#E8D9B8]">
                        {leetcode.metricLabel}
                      </p>
                    </div>

                    <div className="sm:col-span-5 sm:border-l sm:border-[#D8BD83]/45 sm:pl-6">
                      <p className="text-xs uppercase tracking-[0.22em] text-[#CDBFA9]">
                        {leetcode.secondaryLabel}
                      </p>
                      <p className="mt-1.5 font-editorial text-3xl sm:text-4xl font-light text-[#F4EBD9]">
                        {leetcode.secondaryValue}
                      </p>
                    </div>
                  </div>

                  {/* Optional Profile Screenshot Preview */}
                  {leetcode.images?.length > 0 && (
                    <button
                      type="button"
                      onClick={() => openProfileImage(leetcode)}
                      className="mt-7 group/img relative block w-full overflow-hidden rounded-[4px] border-[1.25px] border-[#D8BD83]/55 hover:border-[#F0DDA7] bg-[#171412] transition-colors cursor-pointer"
                    >
                      <img
                        src={leetcode.images[0].src}
                        alt={leetcode.images[0].alt || 'LeetCode Profile'}
                        loading="lazy"
                        className="w-full max-h-44 object-cover object-top transition-transform duration-700 group-hover/img:scale-[1.03]"
                      />
                      <span className="absolute bottom-2 right-2 p-1.5 bg-[#171412]/90 border border-[#E4C77E]/70 text-[#F0DDA7]">
                        <Expand className="w-3.5 h-3.5" />
                      </span>
                    </button>
                  )}
                </div>

                {/* Visit Profile CTA */}
                <div className="mt-9 pt-6 border-t border-[#D8BD83]/45 flex flex-wrap items-center justify-between gap-4">
                  <span className="text-xs text-[#CDBFA9]">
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

            {/* SKILLRACK — Smoky Bronze Editorial Pillar (5 columns) */}
            <EditorialReveal className="lg:col-span-5 flex flex-col" delay={0.08}>
              <GoldCornerFrame
                showCorners
                cornerSize={12}
                className="flex-1 surface-smoky-bronze text-[#F4EBD9] p-7 sm:p-10 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 pb-5 border-b border-[#D8BD83]/45">
                    <div className="flex items-center gap-3">
                      <span className="font-editorial text-2xl text-gold-metallic">
                        {skillrack.index}
                      </span>
                      <span className="label-micro text-[#F4EBD9]">{skillrack.platform}</span>
                    </div>
                    <span className="text-xs uppercase tracking-[0.2em] text-[#E8D9B8]">
                      Consistent Practice
                    </span>
                  </div>

                  <div className="mt-9">
                    <p className="font-monument text-6xl sm:text-7xl lg:text-[74px] font-normal text-gold-metallic leading-none tracking-[-0.02em]">
                      <AnimatedMetric
                        target={skillrack.targetNumber}
                        suffix={skillrack.suffix}
                      />
                    </p>
                    <p className="mt-3 label-micro text-[#E8D9B8]">
                      {skillrack.metricLabel}
                    </p>
                  </div>

                  <div className="mt-7 pt-5 border-t border-[#D8BD83]/40 flex items-baseline justify-between gap-3">
                    <span className="text-xs uppercase tracking-[0.2em] text-[#E8D9B8]">
                      {skillrack.secondaryLabel}
                    </span>
                    <span className="font-editorial text-3xl text-[#F4EBD9]">
                      {skillrack.secondaryValue}
                    </span>
                  </div>

                  {skillrack.images?.length > 0 && (
                    <button
                      type="button"
                      onClick={() => openProfileImage(skillrack)}
                      className="mt-6 group/img relative block w-full overflow-hidden rounded-[4px] border-[1.25px] border-[#D8BD83]/60 hover:border-[#F0DDA7] transition-colors cursor-pointer"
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
                <div className="mt-8 pt-5 border-t border-[#D8BD83]/45 flex items-center justify-between gap-3">
                  {skillrack.profileUrl ? (
                    <a
                      href={skillrack.profileUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-xs uppercase tracking-[0.22em] btn-gold-primary"
                    >
                      <span>Visit Profile</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  ) : (
                    <>
                      <span className="text-xs text-[#E8D9B8]">Verified Resume Record</span>
                      <DiamondSparkle className="w-2.5 h-2.5 text-[#F0DDA7]" />
                    </>
                  )}
                </div>
              </GoldCornerFrame>
            </EditorialReveal>
          </div>

          {/* BOTTOM ROW — FULL-WIDTH ARCHITECTURAL HACKERRANK BAND (BURGUNDY-TO-ESPRESSO) */}
          <EditorialReveal delay={0.12}>
            <GoldCornerFrame
              showCorners
              cornerSize={12}
              className="surface-burgundy-bronze text-[#F4EBD9] p-7 sm:p-10"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-4 lg:border-r lg:border-[#D8BD83]/45 lg:pr-8">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="font-editorial text-2xl text-gold-metallic">
                      {hackerrank.index}
                    </span>
                    <span className="label-micro text-[#F0DDA7]">Verified Badges</span>
                  </div>
                  <h3 className="font-monument uppercase text-3xl sm:text-4xl font-normal text-[#F4EBD9]">
                    {hackerrank.platform}
                  </h3>
                  <p className="mt-1.5 text-xs tracking-[0.16em] text-[#E8D9B8]">
                    @{hackerrank.handle}
                  </p>
                </div>

                {/* C Language & SQL Star Achievements */}
                <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {hackerrank.achievements.map((item) => (
                    <div
                      key={item.language}
                      className="p-5 rounded-[6px] surface-obsidian-luxury border-[1.25px] border-[#D8BD83]/55 hover:border-[#F0DDA7] flex flex-col justify-between hover:-translate-y-0.5 transition-all duration-300"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="label-micro text-[#E8D9B8]">{item.language}</span>
                        <span className="w-7 h-7 flex items-center justify-center rounded-[4px] surface-burgundy-bronze border border-[#E4C77E]/65 text-[#F0DDA7]">
                          <TechIcon
                            name={item.language.toLowerCase().includes('sql') ? 'SQL' : 'C'}
                            className="w-3.5 h-3.5"
                          />
                        </span>
                      </div>
                      <div className="mt-3 flex items-center justify-between gap-2">
                        <span className="font-editorial text-3xl text-gold-metallic leading-none">
                          {item.stars} Stars
                        </span>
                        <div className="flex items-center gap-1" aria-label={`${item.stars} stars`}>
                          {Array.from({ length: item.stars }).map((_, sIdx) => (
                            <Star
                              key={sIdx}
                              className="w-4 h-4 fill-[#E4C77E] text-[#F0DDA7]"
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
                <div className="mt-6 pt-6 border-t border-[#D8BD83]/45">
                  <button
                    type="button"
                    onClick={() => openProfileImage(hackerrank)}
                    className="group/img relative block w-full overflow-hidden rounded-[4px] border-[1.25px] border-[#D8BD83]/55 hover:border-[#F0DDA7] transition-colors cursor-pointer"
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
