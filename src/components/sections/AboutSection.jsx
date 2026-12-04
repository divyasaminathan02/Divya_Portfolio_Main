import { motion } from 'framer-motion';
import { MapPin, GraduationCap, Compass } from 'lucide-react';
import { EDUCATION_DATA, PERSONAL_INFO } from '../../data/personal';
import {
  DiamondSparkle,
  EditorialReveal,
} from '../ui/EditorialPrimitives';

const EASE_EDITORIAL = [0.22, 1, 0.36, 1];

const FOCUS_PILLARS = [
  'Artificial Intelligence & Machine Learning',
  'Generative AI',
  'Full-Stack Development',
];

export default function AboutSection({ onOpenLightbox }) {
  const { school, college } = EDUCATION_DATA;
  // Ready for future user-provided personal photographs without altering the layout
  const futurePersonalPhotos = PERSONAL_INFO.aboutImages || [];

  return (
    <section
      id="about"
      className="relative bg-[#F5EFE5] text-[#382B29] py-24 sm:py-28 overflow-x-clip border-t border-[#C6AC7E]/70"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* SECTION MASTHEAD */}
        <EditorialReveal>
          <div className="flex items-center gap-4 mb-12 sm:mb-14">
            <span className="label-micro text-[#663448] shrink-0">
              02 — About Me &amp; Education
            </span>
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.9, ease: EASE_EDITORIAL }}
              style={{ transformOrigin: '0% 50%' }}
              className="gold-hairline-left flex-1"
            />
            <DiamondSparkle className="w-2.5 h-2.5 text-[#C6AC7E] shrink-0" />
          </div>
        </EditorialReveal>

        {/* =================================================================
            PART 1 — PREMIUM TEXT-FOCUSED TWO-COLUMN EDITORIAL ABOUT LAYOUT
            (Zero images or blank containers; effortlessly extensible later)
           ================================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* LEFT 7 COLS — INTRODUCTION, BIOGRAPHY & ENGINEERING DIRECTION */}
          <EditorialReveal className="lg:col-span-7">
            <p className="label-micro text-[#79465A] mb-3">Biography &amp; Direction</p>
            <h2 className="font-monument uppercase text-4xl sm:text-5xl lg:text-[54px] font-normal tracking-[-0.015em] leading-[1.03] text-[#542638]">
              {PERSONAL_INFO.aboutHeading}
            </h2>

            <div className="w-24 h-[1.5px] bg-[#C6AC7E] my-6 sm:my-7" />

            <div className="space-y-5 max-w-2xl">
              <p className="font-editorial text-2xl sm:text-[27px] font-semibold text-[#542638] leading-[1.42]">
                {PERSONAL_INFO.aboutParagraphs[0]}
              </p>

              <p className="text-base sm:text-[17px] text-[#382B29] leading-[1.82]">
                {PERSONAL_INFO.aboutParagraphs[1]}
              </p>

              <p className="pl-5 border-l-2 border-[#C6AC7E] text-base sm:text-[17px] text-[#382B29] leading-[1.82]">
                {PERSONAL_INFO.aboutParagraphs[2]}
              </p>
            </div>

            {/* Clean Focus Domain Pills */}
            <div className="mt-8 flex flex-wrap gap-2.5">
              {FOCUS_PILLARS.map((domain) => (
                <span
                  key={domain}
                  className="px-4 py-2 rounded-[4px] bg-[#E9DFD0] text-[#542638] border border-[#C6AC7E] text-xs font-semibold uppercase tracking-[0.14em]"
                >
                  {domain}
                </span>
              ))}
            </div>

            {/* Optional Future Personal Photographs Hook (renders ONLY when user adds photos later) */}
            {futurePersonalPhotos.length > 0 && (
              <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 gap-4">
                {futurePersonalPhotos.map((img, idx) => (
                  <button
                    key={`${img.src}-${idx}`}
                    type="button"
                    onClick={() =>
                      onOpenLightbox?.({
                        type: 'gallery',
                        title: PERSONAL_INFO.fullName,
                        subtitle: 'Personal Gallery',
                        images: futurePersonalPhotos,
                        startIndex: idx,
                      })
                    }
                    className="overflow-hidden rounded-[6px] gold-border-fine bg-[#E9DFD0] cursor-pointer"
                  >
                    <img
                      src={img.src}
                      alt={img.alt || PERSONAL_INFO.fullName}
                      loading="lazy"
                      className="w-full aspect-[4/3] object-cover hover:scale-[1.03] transition-transform duration-500"
                    />
                  </button>
                ))}
              </div>
            )}
          </EditorialReveal>

          {/* RIGHT 5 COLS — STRUCTURED EDITORIAL PERSPECTIVE PANEL (01 — 04) */}
          <EditorialReveal className="lg:col-span-5" delay={0.08}>
            <div className="bg-[#E9DFD0] gold-border-fine p-7 sm:p-9">
              <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#C6AC7E]/65">
                <span className="label-micro text-[#663448]">Engineering Perspective</span>
                <Compass className="w-4 h-4 text-[#79465A]" />
              </div>

              <div className="divide-y divide-[#C6AC7E]/50">
                {college.editorialBlocks.map((block) => (
                  <div key={block.number} className="py-5 first:pt-6 last:pb-1">
                    <div className="flex items-baseline gap-3.5">
                      <span className="font-monument text-2xl text-[#663448] shrink-0">
                        {block.number}
                      </span>
                      <div>
                        <h3 className="label-micro text-[#542638]">{block.title}</h3>
                        <p className="mt-1.5 text-[15px] text-[#382B29] leading-[1.72]">
                          {block.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </EditorialReveal>
        </div>

        {/* =================================================================
            PART 2 — CLEAN ACADEMIC TIMELINE & EDUCATION (NO INSTITUTIONAL IMAGES)
           ================================================================= */}
        <div className="mt-20 sm:mt-24 pt-16 border-t border-[#C6AC7E]/65">
          <EditorialReveal>
            <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
              <div>
                <p className="label-micro text-[#79465A]">Academic Journey · 2021 — 2028</p>
                <h3 className="mt-2 font-monument uppercase text-3xl sm:text-4xl font-normal text-[#542638] leading-[1.08]">
                  Education
                </h3>
              </div>
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#663448]">
                <GraduationCap className="w-4 h-4 text-[#C6AC7E]" />
                <span>Verified Academic Record</span>
              </span>
            </div>
          </EditorialReveal>

          {/* Clean Chronological Milestone Strip */}
          <EditorialReveal delay={0.05} className="mb-8">
            <div className="relative bg-[#E9DFD0] gold-border-fine p-6 sm:p-7">
              <div
                aria-hidden="true"
                className="hidden md:block absolute top-1/2 left-14 right-14 h-[1.5px] -translate-y-1/2 bg-[#C6AC7E]/75"
              />
              <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-6">
                {school.milestones.map((m, idx) => (
                  <div
                    key={m.period}
                    className="flex items-center md:flex-col md:text-center gap-4 md:gap-2 bg-[#E9DFD0] md:px-4"
                  >
                    <span className="w-8 h-8 shrink-0 rounded-full bg-[#F5EFE5] border-[1.5px] border-[#663448] flex items-center justify-center">
                      <span className="w-2 h-2 rounded-full bg-[#542638]" />
                    </span>
                    <div>
                      <span className="label-micro text-[#79465A] block">{m.period}</span>
                      <span className="font-monument text-2xl sm:text-3xl text-[#542638] block mt-0.5">
                        {m.score}
                      </span>
                      <span className="text-xs text-[#5A4A47] block">
                        {idx === 0 ? school.institution : 'Higher Secondary Milestone'}
                      </span>
                    </div>
                  </div>
                ))}

                <div className="flex items-center md:flex-col md:text-center gap-4 md:gap-2 bg-[#542638] text-[#F5EFE5] p-4 rounded-[6px] border border-[#C6AC7E]">
                  <span className="w-8 h-8 shrink-0 rounded-full bg-[#663448] border border-[#D2B77F] flex items-center justify-center">
                    <GraduationCap className="w-4 h-4 text-[#D2B77F]" />
                  </span>
                  <div>
                    <span className="label-micro text-[#D2B77F] block">{college.period}</span>
                    <span className="font-monument text-2xl sm:text-3xl text-[#F5EFE5] block mt-0.5">
                      {college.cgpa} CGPA
                    </span>
                    <span className="text-xs text-[#E9DFD0] block">
                      {college.institution}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </EditorialReveal>

          {/* Balanced Two-Tier Education Cards (Zero College Image / Zero Blank Slots) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
            {/* Sri Eshwar College of Engineering — Dominant Deep Burgundy Card (7 cols) */}
            <EditorialReveal delay={0.07} className="lg:col-span-7 flex flex-col">
              <div className="flex-1 bg-[#542638] text-[#F5EFE5] gold-border-dark p-7 sm:p-10 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-[#C6AC7E]/45">
                    <span className="label-micro text-[#D2B77F]">
                      {college.label} · {college.eyebrow}
                    </span>
                    <span className="px-3.5 py-1 rounded-[4px] bg-[#40202E] border border-[#C6AC7E]/75 text-xs font-semibold uppercase tracking-[0.18em] text-[#F5EFE5]">
                      {college.period}
                    </span>
                  </div>

                  <h4 className="mt-6 font-monument uppercase text-3xl sm:text-4xl font-normal text-[#F5EFE5] leading-[1.1]">
                    {college.institution}
                  </h4>

                  <p className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#D2B77F]">
                    <MapPin className="w-3.5 h-3.5 shrink-0" />
                    <span>{college.location}</span>
                  </p>

                  <p className="mt-4 font-editorial text-2xl text-[#F5EFE5] leading-snug">
                    {college.degree}
                  </p>

                  <p className="mt-4 text-base text-[#E9DFD0] leading-[1.8]">
                    {college.journeySummary}
                  </p>
                </div>

                {/* Integrated CGPA Record Strip */}
                <div className="mt-8 pt-6 border-t border-[#C6AC7E]/45 flex flex-wrap items-baseline justify-between gap-4">
                  <div className="flex items-baseline gap-3">
                    <span className="font-monument text-5xl sm:text-6xl text-[#D2B77F] leading-none">
                      {college.cgpa}
                    </span>
                    <span className="label-micro text-[#F5EFE5]">CGPA</span>
                  </div>
                  <p className="text-sm text-[#E9DFD0] max-w-xs">
                    {college.cgpaContext}.
                  </p>
                </div>
              </div>
            </EditorialReveal>

            {/* St. Ignatius Convent Higher Secondary School — Warm Beige Card (5 cols) */}
            <EditorialReveal delay={0.11} className="lg:col-span-5 flex flex-col">
              <div className="flex-1 bg-[#E9DFD0] text-[#382B29] gold-border-fine p-7 sm:p-9 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 pb-5 border-b border-[#C6AC7E]/60">
                    <span className="label-micro text-[#663448]">{school.eyebrow}</span>
                    <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#5A4A47]">
                      {school.label}
                    </span>
                  </div>

                  <h4 className="mt-6 font-editorial text-3xl font-semibold text-[#542638] leading-snug">
                    {school.institution}
                  </h4>

                  <p className="mt-4 text-[15.5px] text-[#382B29] leading-[1.8]">
                    {school.reflection}
                  </p>
                </div>

                <div className="mt-7 grid grid-cols-2 gap-4">
                  {school.milestones.map((milestone) => (
                    <div
                      key={milestone.period}
                      className="p-4 rounded-[6px] bg-[#F5EFE5] border border-[#C6AC7E]"
                    >
                      <span className="label-micro text-[#79465A] block">
                        {milestone.period}
                      </span>
                      <span className="mt-2 block font-monument text-3xl sm:text-4xl text-[#542638] leading-none">
                        {milestone.score}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </EditorialReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
