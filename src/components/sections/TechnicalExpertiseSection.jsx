import { motion } from 'framer-motion';
import {
  Code2,
  Layout,
  Server,
  Cpu,
  Database,
  Wrench,
  Cloud,
  BookOpen,
} from 'lucide-react';
import { SKILLS_SECTION_META, TECHNICAL_EXPERTISE } from '../../data/skills';
import { DiamondSparkle, EditorialReveal } from '../ui/EditorialPrimitives';

const EASE = [0.22, 1, 0.36, 1];

const ICON_MAP = {
  code: Code2,
  layout: Layout,
  server: Server,
  cpu: Cpu,
  database: Database,
  wrench: Wrench,
  cloud: Cloud,
  book: BookOpen,
};

const CLEAN_DOMAIN_TITLES = {
  programming: 'Programming Languages',
  frontend: 'Frontend Development',
  backend: 'Backend Development',
  'ai-ml-genai': 'AI & Generative AI',
  databases: 'Databases',
  tools: 'Developer Tools',
  'cloud-devops': 'Cloud & DevOps',
  'core-cs': 'Core Computer Science',
};

export default function TechnicalExpertiseSection() {
  return (
    <section
      id="expertise"
      className="relative bg-[#F5EFE5] text-[#382B29] py-24 sm:py-28 border-y border-[#C6AC7E]/70 overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* SECTION MASTHEAD */}
        <EditorialReveal>
          <div className="flex items-center gap-4 mb-6">
            <span className="label-micro text-[#663448] shrink-0">
              06 — Technical Knowledge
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

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end mb-12 sm:mb-14">
            <div className="lg:col-span-7">
              <h2 className="font-monument uppercase text-4xl sm:text-5xl lg:text-[54px] font-normal tracking-[-0.015em] leading-[1.03] text-[#542638]">
                {SKILLS_SECTION_META.heading}
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-base sm:text-[17px] text-[#382B29] leading-[1.8] border-l-2 border-[#C6AC7E] pl-5">
                {SKILLS_SECTION_META.introduction}
              </p>
            </div>
          </div>
        </EditorialReveal>

        {/* CLEAN, STRUCTURED 8-DOMAIN TECHNICAL KNOWLEDGE GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {TECHNICAL_EXPERTISE.map((domain, idx) => {
            const Icon = ICON_MAP[domain.iconKey] || Code2;
            const title = CLEAN_DOMAIN_TITLES[domain.id] || domain.category;

            return (
              <EditorialReveal key={domain.id} delay={(idx % 4) * 0.05} className="h-full">
                <article className="h-full bg-[#E9DFD0] gold-border-fine p-6 flex flex-col justify-between hover:-translate-y-1 transition-all duration-300 group">
                  <div>
                    {/* Simple Icon + Domain Heading */}
                    <div className="flex items-center gap-3.5 pb-4 border-b border-[#C6AC7E]/55">
                      <span className="w-10 h-10 shrink-0 rounded-[4px] bg-[#542638] text-[#D2B77F] flex items-center justify-center">
                        <Icon className="w-4 h-4 stroke-[1.6]" />
                      </span>
                      <h3 className="font-editorial text-2xl font-semibold text-[#542638] leading-snug">
                        {title}
                      </h3>
                    </div>

                    {/* Short Description */}
                    <p className="mt-3.5 text-sm text-[#5A4A47] leading-relaxed">
                      {domain.tagline}
                    </p>

                    {/* Verified Skills & Technologies */}
                    <div className="mt-5 flex flex-wrap gap-2">
                      {domain.items.map((skill) => (
                        <span
                          key={skill}
                          className="px-3 py-1.5 rounded-[4px] bg-[#F5EFE5] text-[#382B29] border border-[#C6AC7E]/75 text-xs font-medium tracking-[0.04em] group-hover:border-[#C6AC7E] transition-colors"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              </EditorialReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
