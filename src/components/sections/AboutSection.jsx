import { motion } from 'framer-motion';
import { MapPin, GraduationCap } from 'lucide-react';
import { EDUCATION_DATA, PERSONAL_INFO } from '../../data/personal';
import { DiamondSparkle, EditorialReveal, GoldCornerFrame } from '../ui/EditorialPrimitives';

const EASE_EDITORIAL = [0.22, 1, 0.36, 1];

const FOCUS_DOMAINS = [
  'AI / Machine Learning',
  'Generative AI',
  'Full-Stack Development',
  'Cloud Computing',
  'Business Analytics',
];

export default function AboutSection() {
  const { school, college } = EDUCATION_DATA;
  const aboutPortrait = PERSONAL_INFO.aboutPortrait || {
    src: '/assets/profile/divya-about-portrait.jpg',
    alt: 'Sri Divya Dharshini V S — Personal Portrait',
  };

  return (
    <section
      id="about"
      className="relative bg-[#201C19] text-[#F5F0E8] pt-16 sm:pt-20 pb-24 sm:pb-28 overflow-x-clip border-b border-[#9E8050]/50"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* SECTION MASTHEAD */}
        <EditorialReveal>
          <div className="flex items-center gap-4 mb-12 sm:mb-14">
            <span className="label-micro text-[#D6B875] shrink-0">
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
            <DiamondSparkle className="w-2.5 h-2.5 text-[#D6B875] shrink-0" />
          </div>
        </EditorialReveal>

        {/* =================================================================
            PART 1 — TWO-COLUMN ROYAL NOIR EDITORIAL ABOUT LAYOUT
            LEFT: BIOGRAPHY & DIRECTION | RIGHT: UPLOADED PERSONAL PORTRAIT
           ================================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* LEFT 7 COLS — INTRODUCTION, INTERESTS & ENGINEERING DIRECTION */}
          <EditorialReveal className="lg:col-span-7 order-1">
            <p className="label-micro text-[#D6B875] mb-3">Biography &amp; Direction</p>
            <h2 className="font-monument uppercase text-4xl sm:text-5xl lg:text-[54px] font-normal tracking-[-0.015em] leading-[1.03] text-[#F5F0E8]">
              {PERSONAL_INFO.aboutHeading}
            </h2>

            <div className="w-28 h-[1.5px] bg-gradient-to-r from-[#D6B875] via-[#9E8050] to-transparent my-6 sm:my-7" />

            <div className="space-y-5 max-w-2xl">
              <p className="font-editorial text-2xl sm:text-[27px] font-medium text-[#F1E6D2] leading-[1.42]">
                {PERSONAL_INFO.aboutParagraphs[0]}
              </p>

              <p className="text-base sm:text-[17px] text-[#C9BBA8] leading-[1.82]">
                {PERSONAL_INFO.aboutParagraphs[1]} Alongside full-stack web engineering and applied
                AI, I am deeply interested in Cloud Computing and Business Analytics — understanding
                how scalable infrastructure and data-driven insight strengthen real-world systems.
              </p>

              <p className="pl-5 border-l-2 border-[#D6B875] text-base sm:text-[17px] text-[#C9BBA8] leading-[1.82]">
                {PERSONAL_INFO.aboutParagraphs[2]} My aspiration is to engineer thoughtful,
                intelligent software products that bridge strong computer science fundamentals with
                meaningful everyday impact.
              </p>
            </div>

            {/* Domain Pills in Espresso Brown with Champagne Gold Outlines */}
            <div className="mt-7 flex flex-wrap gap-2.5">
              {FOCUS_DOMAINS.map((domain, idx) => (
                <span
                  key={domain}
                  className={`px-3.5 py-2 rounded-[4px] border text-xs font-semibold uppercase tracking-[0.13em] ${
                    idx === 1
                      ? 'bg-[#542638] text-[#F5F0E8] border-[#D6B875]'
                      : 'bg-[#382B25] text-[#F1E6D2] border-[#9E8050]/75'
                  }`}
                >
                  {domain}
                </span>
              ))}
            </div>
          </EditorialReveal>

          {/* RIGHT 5 COLS — UPLOADED PERSONAL PHOTOGRAPH IN REFINED DARK GOLD FRAME */}
          <EditorialReveal className="lg:col-span-5 order-2 flex justify-center lg:justify-end" delay={0.08}>
            <GoldCornerFrame
              showCorners
              cornerSize={12}
              className="w-full max-w-[390px] rounded-[8px] bg-[#29231F] p-3"
            >
              <figure>
                <div className="overflow-hidden rounded-[4px] bg-[#121110]">
                  <img
                    src={aboutPortrait.src}
                    alt={aboutPortrait.alt}
                    loading="lazy"
                    className="w-full h-auto block object-contain brightness-[1.04] contrast-[1.05]"
                  />
                </div>
                <figcaption className="pt-3.5 pb-1 px-1 flex items-center justify-between gap-2 text-xs font-semibold uppercase tracking-[0.16em]">
                  <span className="text-[#F5F0E8]">{PERSONAL_INFO.fullName}</span>
                  <span className="text-[#D6B875]">CSBS · SECE</span>
                </figcaption>
              </figure>
            </GoldCornerFrame>
          </EditorialReveal>
        </div>

        {/* STRUCTURED 01–04 ENGINEERING PERSPECTIVE STRIP */}
        <EditorialReveal delay={0.06} className="mt-14 sm:mt-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {college.editorialBlocks.map((block) => (
              <div
                key={block.number}
                className="bg-[#382B25] gold-border-dark p-6 flex flex-col justify-between hover:-translate-y-1 transition-all duration-300"
              >
                <div>
                  <span className="font-monument text-2xl text-[#D6B875] block">
                    {block.number}
                  </span>
                  <h3 className="mt-2 label-micro text-[#F5F0E8]">{block.title}</h3>
                  <p className="mt-2 text-sm sm:text-[15px] text-[#C9BBA8] leading-[1.72]">
                    {block.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </EditorialReveal>

        {/* =================================================================
            PART 2 — CLEAN ROYAL NOIR ACADEMIC TIMELINE & EDUCATION (NO IMAGES)
           ================================================================= */}
        <div className="mt-20 sm:mt-24 pt-16 border-t border-[#9E8050]/45">
          <EditorialReveal>
            <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
              <div>
                <p className="label-micro text-[#D6B875]">Academic Journey · 2021 — 2028</p>
                <h3 className="mt-2 font-monument uppercase text-3xl sm:text-4xl font-normal text-[#F5F0E8] leading-[1.08]">
                  Education
                </h3>
              </div>
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#F1E6D2]">
                <GraduationCap className="w-4 h-4 text-[#D6B875]" />
                <span>Verified Academic Record</span>
              </span>
            </div>
          </EditorialReveal>

          {/* Clean Chronological Milestone Strip */}
          <EditorialReveal delay={0.05} className="mb-8">
            <div className="relative bg-[#29231F] gold-border-dark p-6 sm:p-7">
              <div
                aria-hidden="true"
                className="hidden md:block absolute top-1/2 left-14 right-14 h-[1.5px] -translate-y-1/2 bg-gradient-to-r from-[#9E8050] via-[#D6B875] to-[#9E8050]"
              />
              <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-6">
                {school.milestones.map((m, idx) => (
                  <div
                    key={m.period}
                    className="flex items-center md:flex-col md:text-center gap-4 md:gap-2 bg-[#29231F] md:px-4"
                  >
                    <span className="w-8 h-8 shrink-0 rounded-full bg-[#382B25] border-[1.5px] border-[#D6B875] flex items-center justify-center">
                      <span className="w-2 h-2 rounded-full bg-[#D6B875]" />
                    </span>
                    <div>
                      <span className="label-micro text-[#D6B875] block">{m.period}</span>
                      <span className="font-monument text-2xl sm:text-3xl text-[#F5F0E8] block mt-0.5">
                        {m.score}
                      </span>
                      <span className="text-xs text-[#C9BBA8] block">
                        {idx === 0 ? school.institution : 'Higher Secondary Milestone'}
                      </span>
                    </div>
                  </div>
                ))}

                <div className="flex items-center md:flex-col md:text-center gap-4 md:gap-2 bg-[#542638] text-[#F5F0E8] p-4 rounded-[6px] border border-[#D6B875]">
                  <span className="w-8 h-8 shrink-0 rounded-full bg-[#201C19] border border-[#D6B875] flex items-center justify-center">
                    <GraduationCap className="w-4 h-4 text-[#D6B875]" />
                  </span>
                  <div>
                    <span className="label-micro text-[#E5CA8A] block">{college.period}</span>
                    <span className="font-monument text-2xl sm:text-3xl text-[#F5F0E8] block mt-0.5">
                      {college.cgpa} CGPA
                    </span>
                    <span className="text-xs text-[#F1E6D2] block">
                      {college.institution}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </EditorialReveal>

          {/* Balanced Two-Tier Education Cards (Deep Burgundy College + Espresso School) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
            <EditorialReveal delay={0.07} className="lg:col-span-7 flex flex-col">
              <GoldCornerFrame
                showCorners
                cornerSize={14}
                className="flex-1 bg-[#542638] text-[#F5F0E8] p-7 sm:p-10 flex flex-col justify-between"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-[#D6B875]/45">
                    <span className="label-micro text-[#E5CA8A]">
                      {college.label} · {college.eyebrow}
                    </span>
                    <span className="px-3.5 py-1 rounded-[4px] bg-[#201C19] border border-[#D6B875]/80 text-xs font-semibold uppercase tracking-[0.18em] text-[#D6B875]">
                      {college.period}
                    </span>
                  </div>

                  <h4 className="mt-6 font-monument uppercase text-3xl sm:text-4xl font-normal text-[#F5F0E8] leading-[1.1]">
                    {college.institution}
                  </h4>

                  <p className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#E5CA8A]">
                    <MapPin className="w-3.5 h-3.5 shrink-0" />
                    <span>{college.location}</span>
                  </p>

                  <p className="mt-4 font-editorial text-2xl text-[#F1E6D2] leading-snug">
                    {college.degree}
                  </p>

                  <p className="mt-4 text-base text-[#F1E6D2] leading-[1.8]">
                    {college.journeySummary}
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-[#D6B875]/45 flex flex-wrap items-baseline justify-between gap-4">
                  <div className="flex items-baseline gap-3">
                    <span className="font-monument text-5xl sm:text-6xl text-[#E5CA8A] leading-none">
                      {college.cgpa}
                    </span>
                    <span className="label-micro text-[#F5F0E8]">CGPA</span>
                  </div>
                  <p className="text-sm text-[#F1E6D2] max-w-xs">
                    {college.cgpaContext}.
                  </p>
                </div>
              </GoldCornerFrame>
            </EditorialReveal>

            <EditorialReveal delay={0.11} className="lg:col-span-5 flex flex-col">
              <div className="flex-1 bg-[#382B25] text-[#F5F0E8] gold-border-dark p-7 sm:p-9 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 pb-5 border-b border-[#9E8050]/55">
                    <span className="label-micro text-[#D6B875]">{school.eyebrow}</span>
                    <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C9BBA8]">
                      {school.label}
                    </span>
                  </div>

                  <h4 className="mt-6 font-editorial text-3xl font-semibold text-[#F5F0E8] leading-snug">
                    {school.institution}
                  </h4>

                  <p className="mt-4 text-[15.5px] text-[#C9BBA8] leading-[1.8]">
                    {school.reflection}
                  </p>
                </div>

                <div className="mt-7 grid grid-cols-2 gap-4">
                  {school.milestones.map((milestone) => (
                    <div
                      key={milestone.period}
                      className="p-4 rounded-[6px] bg-[#201C19] border border-[#9E8050]/75"
                    >
                      <span className="label-micro text-[#D6B875] block">
                        {milestone.period}
                      </span>
                      <span className="mt-2 block font-monument text-3xl sm:text-4xl text-[#F5F0E8] leading-none">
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
