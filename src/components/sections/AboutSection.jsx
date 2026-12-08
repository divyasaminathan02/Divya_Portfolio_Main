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
      className="relative section-charcoal text-[#F4EBD9] pt-16 sm:pt-20 pb-24 sm:pb-28 overflow-x-clip border-b border-[#D8BD83]/35"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* SECTION MASTHEAD */}
        <EditorialReveal>
          <div className="flex items-center gap-4 mb-12 sm:mb-14">
            <span className="label-micro text-[#E4C77E] shrink-0">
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
            <DiamondSparkle className="w-2.5 h-2.5 text-[#F0DDA7] shrink-0" />
          </div>
        </EditorialReveal>

        {/* =================================================================
            PART 1 — TWO-COLUMN ROYAL NOIR EDITORIAL ABOUT LAYOUT
            LEFT: BIOGRAPHY & DIRECTION | RIGHT: UPLOADED PERSONAL PORTRAIT
           ================================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* LEFT 7 COLS — INTRODUCTION, INTERESTS & ENGINEERING DIRECTION */}
          <EditorialReveal className="lg:col-span-7 order-1">
            <p className="label-micro text-[#E4C77E] mb-3">Biography &amp; Direction</p>
            <h2 className="font-monument uppercase text-4xl sm:text-5xl lg:text-[54px] font-normal tracking-[-0.015em] leading-[1.03] text-[#F4EBD9]">
              {PERSONAL_INFO.aboutHeading}
            </h2>

            <div className="w-32 h-[1.5px] bg-gradient-to-r from-[#F0DDA7] via-[#D8BD83] to-transparent my-6 sm:my-7" />

            <div className="space-y-5 max-w-2xl">
              <p className="font-editorial text-2xl sm:text-[27px] font-medium text-[#E8D9B8] leading-[1.42]">
                {PERSONAL_INFO.aboutParagraphs[0]}
              </p>

              <p className="text-base sm:text-[17px] text-[#CDBFA9] leading-[1.82]">
                {PERSONAL_INFO.aboutParagraphs[1]} Alongside full-stack web engineering and applied
                AI, I am deeply interested in Cloud Computing and Business Analytics — understanding
                how scalable infrastructure and data-driven insight strengthen real-world systems.
              </p>

              <p className="pl-5 border-l-2 border-[#E4C77E] text-base sm:text-[17px] text-[#CDBFA9] leading-[1.82]">
                {PERSONAL_INFO.aboutParagraphs[2]} My aspiration is to engineer thoughtful,
                intelligent software products that bridge strong computer science fundamentals with
                meaningful everyday impact.
              </p>
            </div>

            {/* Domain Pills in Layered Smoky Espresso & Burgundy-Bronze Gradients */}
            <div className="mt-7 flex flex-wrap gap-2.5">
              {FOCUS_DOMAINS.map((domain, idx) => (
                <span
                  key={domain}
                  className={`px-3.5 py-2 rounded-[4px] border text-xs font-semibold uppercase tracking-[0.13em] ${
                    idx === 1
                      ? 'surface-burgundy-bronze text-[#F4EBD9] border-[#E4C77E]/85'
                      : 'surface-espresso text-[#E8D9B8] border-[#D8BD83]/45'
                  }`}
                >
                  {domain}
                </span>
              ))}
            </div>
          </EditorialReveal>

          {/* RIGHT 5 COLS — UPLOADED PERSONAL PHOTOGRAPH IN SMOKY BRONZE GOLD FRAME */}
          <EditorialReveal className="lg:col-span-5 order-2 flex justify-center lg:justify-end" delay={0.08}>
            <GoldCornerFrame
              showCorners
              cornerSize={12}
              className="w-full max-w-[390px] rounded-[8px] surface-charcoal-bronze p-3"
            >
              <figure>
                <div className="overflow-hidden rounded-[4px] bg-[#171412]">
                  <img
                    src={aboutPortrait.src}
                    alt={aboutPortrait.alt}
                    loading="lazy"
                    className="w-full h-auto block object-contain brightness-[1.04] contrast-[1.05]"
                  />
                </div>
                <figcaption className="pt-3.5 pb-1 px-1 flex items-center justify-between gap-2 text-xs font-semibold uppercase tracking-[0.16em]">
                  <span className="text-[#F4EBD9]">{PERSONAL_INFO.fullName}</span>
                  <span className="text-[#F0DDA7]">CSBS · SECE</span>
                </figcaption>
              </figure>
            </GoldCornerFrame>
          </EditorialReveal>
        </div>

        {/* STRUCTURED 01–04 ENGINEERING PERSPECTIVE STRIP */}
        <EditorialReveal delay={0.06} className="mt-14 sm:mt-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {college.editorialBlocks.map((block, idx) => (
              <div
                key={block.number}
                className={`${
                  idx % 2 === 0 ? 'surface-espresso' : 'surface-charcoal-bronze'
                } gold-border-dark p-6 flex flex-col justify-between hover:-translate-y-1 transition-all duration-300`}
              >
                <div>
                  <span className="font-monument text-2xl text-gold-metallic block">
                    {block.number}
                  </span>
                  <h3 className="mt-2 label-micro text-[#F4EBD9]">{block.title}</h3>
                  <p className="mt-2 text-sm sm:text-[15px] text-[#CDBFA9] leading-[1.72]">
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
        <div className="mt-20 sm:mt-24 pt-16 border-t border-[#D8BD83]/35">
          <EditorialReveal>
            <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
              <div>
                <p className="label-micro text-[#E4C77E]">Academic Journey · 2021 — 2028</p>
                <h3 className="mt-2 font-monument uppercase text-3xl sm:text-4xl font-normal text-[#F4EBD9] leading-[1.08]">
                  Education
                </h3>
              </div>
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#E8D9B8]">
                <GraduationCap className="w-4 h-4 text-[#F0DDA7]" />
                <span>Verified Academic Record</span>
              </span>
            </div>
          </EditorialReveal>

          {/* Clean Chronological Milestone Strip */}
          <EditorialReveal delay={0.05} className="mb-8">
            <div className="relative surface-obsidian-luxury gold-border-dark p-6 sm:p-7">
              <div
                aria-hidden="true"
                className="hidden md:block absolute top-1/2 left-14 right-14 h-[1.5px] -translate-y-1/2 bg-gradient-to-r from-[#B08A4D] via-[#F0DDA7] to-[#B08A4D]"
              />
              <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-6">
                {school.milestones.map((m, idx) => (
                  <div
                    key={m.period}
                    className="flex items-center md:flex-col md:text-center gap-4 md:gap-2 surface-charcoal-bronze border border-[#D8BD83]/30 rounded-[6px] p-4"
                  >
                    <span className="w-8 h-8 shrink-0 rounded-full surface-espresso border-[1.25px] border-[#E4C77E] flex items-center justify-center">
                      <span className="w-2 h-2 rounded-full bg-[#F0DDA7]" />
                    </span>
                    <div>
                      <span className="label-micro text-[#E4C77E] block">{m.period}</span>
                      <span className="font-monument text-2xl sm:text-3xl text-[#F4EBD9] block mt-0.5">
                        {m.score}
                      </span>
                      <span className="text-xs text-[#CDBFA9] block">
                        {idx === 0 ? school.institution : 'Higher Secondary Milestone'}
                      </span>
                    </div>
                  </div>
                ))}

                <div className="flex items-center md:flex-col md:text-center gap-4 md:gap-2 surface-burgundy-bronze text-[#F4EBD9] p-4 rounded-[6px] border border-[#E4C77E]/85">
                  <span className="w-8 h-8 shrink-0 rounded-full bg-[#171412]/80 border border-[#F0DDA7] flex items-center justify-center">
                    <GraduationCap className="w-4 h-4 text-[#F0DDA7]" />
                  </span>
                  <div>
                    <span className="label-micro text-[#F0DDA7] block">{college.period}</span>
                    <span className="font-monument text-2xl sm:text-3xl text-gold-metallic block mt-0.5">
                      {college.cgpa} CGPA
                    </span>
                    <span className="text-xs text-[#E8D9B8] block">
                      {college.institution}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </EditorialReveal>

          {/* Balanced Two-Tier Education Cards (Burgundy-to-Espresso College + Smoky Bronze School) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
            <EditorialReveal delay={0.07} className="lg:col-span-7 flex flex-col">
              <GoldCornerFrame
                showCorners
                cornerSize={14}
                className="flex-1 surface-burgundy-bronze text-[#F4EBD9] p-7 sm:p-10 flex flex-col justify-between"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-[#D8BD83]/40">
                    <span className="label-micro text-[#F0DDA7]">
                      {college.label} · {college.eyebrow}
                    </span>
                    <span className="px-3.5 py-1 rounded-[4px] bg-[#171412]/70 border border-[#E4C77E]/75 text-xs font-semibold uppercase tracking-[0.18em] text-[#F0DDA7]">
                      {college.period}
                    </span>
                  </div>

                  <h4 className="mt-6 font-monument uppercase text-3xl sm:text-4xl font-normal text-[#F4EBD9] leading-[1.1]">
                    {college.institution}
                  </h4>

                  <p className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#F0DDA7]">
                    <MapPin className="w-3.5 h-3.5 shrink-0" />
                    <span>{college.location}</span>
                  </p>

                  <p className="mt-4 font-editorial text-2xl text-[#E8D9B8] leading-snug">
                    {college.degree}
                  </p>

                  <p className="mt-4 text-base text-[#E8D9B8] leading-[1.8]">
                    {college.journeySummary}
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-[#D8BD83]/40 flex flex-wrap items-baseline justify-between gap-4">
                  <div className="flex items-baseline gap-3">
                    <span className="font-monument text-5xl sm:text-6xl text-gold-metallic leading-none">
                      {college.cgpa}
                    </span>
                    <span className="label-micro text-[#F4EBD9]">CGPA</span>
                  </div>
                  <p className="text-sm text-[#E8D9B8] max-w-xs">
                    {college.cgpaContext}.
                  </p>
                </div>
              </GoldCornerFrame>
            </EditorialReveal>

            <EditorialReveal delay={0.11} className="lg:col-span-5 flex flex-col">
              <div className="flex-1 surface-smoky-bronze text-[#F4EBD9] gold-border-dark p-7 sm:p-9 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 pb-5 border-b border-[#D8BD83]/45">
                    <span className="label-micro text-[#E4C77E]">{school.eyebrow}</span>
                    <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#CDBFA9]">
                      {school.label}
                    </span>
                  </div>

                  <h4 className="mt-6 font-editorial text-3xl font-semibold text-[#F4EBD9] leading-snug">
                    {school.institution}
                  </h4>

                  <p className="mt-4 text-[15.5px] text-[#E8D9B8]/90 leading-[1.8]">
                    {school.reflection}
                  </p>
                </div>

                <div className="mt-7 grid grid-cols-2 gap-4">
                  {school.milestones.map((milestone) => (
                    <div
                      key={milestone.period}
                      className="p-4 rounded-[6px] surface-obsidian-luxury border border-[#D8BD83]/50"
                    >
                      <span className="label-micro text-[#E4C77E] block">
                        {milestone.period}
                      </span>
                      <span className="mt-2 block font-monument text-3xl sm:text-4xl text-gold-metallic leading-none">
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
