import { motion } from 'framer-motion';
import { Briefcase, ArrowUpRight, Expand, Layers } from 'lucide-react';
import {
  INTERNSHIPS,
  INTERNSHIPS_SECTION_META,
  EXPERIENCE_TIMELINE,
} from '../../data/internships';
import {
  DiamondSparkle,
  EditorialReveal,
  EditorialWatermark,
  FolioTag,
  GoldCornerFrame,
  OrbitalMotif,
} from '../ui/EditorialPrimitives';
import { TechIcon } from '../ui/TechIcons';
import CertificatePreviewCard from '../ui/CertificatePreviewCard';

const EASE = [0.22, 1, 0.36, 1];

export default function InternshipsSection({
  onSelectInternship,
  onPreviewDocument,
}) {
  const codeboosters = INTERNSHIPS.find((i) => i.id === 'codeboosters-2026');
  const byts = INTERNSHIPS.find((i) => i.id === 'byts-2025');

  const scrollToDossier = (id) => {
    const el = document.getElementById(`dossier-${id}`);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <section
      id="internships"
      className="relative bg-[#312820] text-[#F5EFE5] py-24 sm:py-32 border-y-[1.5px] border-[#D2B77F]/80 overflow-x-clip"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 editorial-geo-dark opacity-65"
      />
      <OrbitalMotif
        dark
        className="hidden lg:block absolute -left-24 top-16 w-[380px] h-[380px] opacity-35 animate-orbit-slow"
      />
      <EditorialWatermark
        text="05"
        dark
        className="hidden lg:block absolute top-10 right-10 text-[clamp(9rem,16vw,15rem)]"
      />
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* =================================================================
            SECTION INTRODUCTION — EXPERIENCE THAT BUILDS
           ================================================================= */}
        <EditorialReveal>
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-4 flex-1 min-w-[200px]">
              <span className="label-micro text-[#D2B77F] shrink-0">
                05 — {INTERNSHIPS_SECTION_META.eyebrow}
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
              <DiamondSparkle className="w-2.5 h-2.5 text-[#D2B77F]" />
              <FolioTag index="05" total="10" dark />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end mb-14">
            <div className="lg:col-span-7">
              <h2 className="font-monument uppercase text-4xl sm:text-5xl lg:text-6xl font-normal tracking-[-0.015em] leading-[1.02] text-[#F5EFE5]">
                {INTERNSHIPS_SECTION_META.heading}
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm sm:text-[15px] text-[#E8DFD1] leading-[1.82] border-l-2 border-[#C6AC7E]/70 pl-5">
                {INTERNSHIPS_SECTION_META.introduction}
              </p>
            </div>
          </div>
        </EditorialReveal>

        {/* =================================================================
            INTERACTIVE EXPERIENCE TIMELINE (2025 BYTS → 2026 CODEBOOSTERS)
           ================================================================= */}
        <EditorialReveal delay={0.05} className="mb-14 sm:mb-20">
          <div className="relative bg-[#312E28] border-[1.5px] border-[#D2B77F]/75 p-6 sm:p-8 shadow-[0_0_12px_rgba(210,183,127,0.16)]">
            <div className="flex items-center justify-between gap-3 mb-6">
              <span className="label-micro text-[#D2B77F]">Experience Timeline</span>
              <span className="text-xs uppercase tracking-[0.2em] text-[#E8DFD1]">
                2025 — 2026
              </span>
            </div>

            {/* Responsive Horizontal (md+) / Vertical (mobile) Gold Timeline */}
            <div className="relative grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10">
              {/* Thin champagne-gold connecting line on desktop */}
              <motion.span
                aria-hidden="true"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.9, ease: EASE }}
                style={{ transformOrigin: '0% 50%' }}
                className="hidden md:block absolute top-[18px] left-[22%] right-[22%] h-[1.5px] bg-gradient-to-r from-[#B69A68]/75 via-[#C6AC7E] to-[#B69A68]/75"
              />

              {EXPERIENCE_TIMELINE.map((node) => (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => scrollToDossier(node.id)}
                  className="group relative text-left flex items-start md:flex-col md:items-center md:text-center gap-4 md:gap-3 cursor-pointer"
                >
                  <span className="relative z-10 w-9 h-9 shrink-0 bg-[#363129] border-[1.5px] border-[#D2B77F]/90 group-hover:bg-[#C6AC7E] flex items-center justify-center transition-colors duration-300">
                    <span className="w-2 h-2 rotate-45 bg-[#C6AC7E] group-hover:bg-[#292722] transition-colors" />
                  </span>

                  <div>
                    <span className="font-editorial text-2xl sm:text-3xl text-[#D2B77F] leading-none">
                      {node.year}
                    </span>
                    <p className="mt-1 text-sm sm:text-base font-medium tracking-wide text-[#F5EFE5] group-hover:text-[#D2B77F] transition-colors">
                      {node.organization}{' '}
                      <span className="text-[#B69A68]/65 mx-1">|</span> {node.role}
                    </p>
                    <p className="mt-1 text-xs uppercase tracking-[0.18em] text-[#E8DFD1]">
                      Project: {node.projectTitle}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </EditorialReveal>

        <div className="space-y-14 sm:space-y-20">
          {/* ===============================================================
              01 — CODEBOOSTERS: GENERATIVE AI INTERN (PRIMARY FEATURED)
             =============================================================== */}
          {codeboosters && (
            <EditorialReveal delay={0.06}>
              <article id={`dossier-${codeboosters.id}`}>
                <GoldCornerFrame
                  dark
                  cornerSize={16}
                  className="bg-[#292722] text-[#F5EFE5] p-6 sm:p-10 lg:p-14 shadow-[0_32px_90px_-34px_rgba(0,0,0,0.85)]"
                >
                  {/* Top Featured Meta Bar */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-[#D2B77F]/80 mb-8 lg:mb-10">
                    <div className="flex items-center gap-2.5">
                      <Briefcase className="w-4 h-4 text-[#D2B77F] stroke-[1.5]" />
                      <span className="label-micro text-[#D2B77F]">
                        {codeboosters.index} · Primary Featured Internship
                      </span>
                    </div>
                    <span className="font-editorial text-2xl sm:text-3xl font-light text-[#D2B77F] leading-none">
                      {codeboosters.year}
                    </span>
                  </div>

                  {/* Asymmetric 12-Col Layout: Details Left, Large NewsMind AI Pro Visual Right */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-9 lg:gap-12 items-center">
                    <div className="lg:col-span-6 space-y-6">
                      <div>
                        <p className="label-micro text-[#B69A68]">{codeboosters.role}</p>
                        <h3 className="mt-2 font-monument uppercase text-4xl sm:text-5xl font-normal text-[#F5EFE5] leading-[1.03]">
                          {codeboosters.organization}
                        </h3>
                      </div>

                      {/* Associated Project Spotlight */}
                      <div className="p-5 bg-[#49382C] border-l-2 border-[#D2B77F]">
                        <span className="text-xs uppercase tracking-[0.22em] text-[#D2B77F] block">
                          Associated Project
                        </span>
                        <p className="mt-1 font-editorial text-3xl text-[#F5EFE5] font-light">
                          {codeboosters.projectTitle}
                        </p>
                      </div>

                      <p className="text-sm sm:text-[15.5px] text-[#E8DFD1] leading-[1.82]">
                        {codeboosters.projectDescription}
                      </p>

                      <div className="pt-2 flex flex-wrap items-center gap-3">
                        <button
                          type="button"
                          onClick={() => onSelectInternship?.(codeboosters)}
                          className="inline-flex items-center gap-2.5 px-6 py-3 text-xs uppercase tracking-[0.2em] btn-gold-primary cursor-pointer"
                        >
                          <span>Explore Experience</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    {/* Right 6 Cols: Large NewsMind AI Pro Visual with Layered Architectural Offset Frame */}
                    <div className="lg:col-span-6">
                      {codeboosters.images?.[0] && (
                        <div className="relative">
                          <div
                            aria-hidden="true"
                            className="pointer-events-none hidden sm:block absolute -top-3 -right-3 bottom-3 left-3 border-[1.5px] border-[#D2B77F]/55"
                          />
                          <motion.div
                            whileHover={{ y: -3 }}
                            transition={{ duration: 0.4, ease: EASE }}
                            onClick={() =>
                              onPreviewDocument?.({
                                type: 'gallery',
                                title: `${codeboosters.organization} — ${codeboosters.projectTitle}`,
                                subtitle: `${codeboosters.role} · ${codeboosters.year}`,
                                images: codeboosters.images,
                                startIndex: 0,
                              })
                            }
                            className="relative z-10 group bg-[#363129] p-2.5 gold-border-dark cursor-pointer"
                          >
                            <div className="aspect-[16/10] w-full overflow-hidden bg-[#312820]">
                              <img
                                src={codeboosters.images[0].src}
                                alt={codeboosters.images[0].alt}
                                loading="lazy"
                                className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                              />
                            </div>
                            <div className="pt-3 px-1 flex items-center justify-between gap-2 text-xs text-[#E8DFD1]">
                              <span className="truncate">
                                NewsMind AI Pro — AI-Powered News Intelligence Platform
                              </span>
                              <Expand className="w-3.5 h-3.5 text-[#D2B77F] shrink-0" />
                            </div>
                          </motion.div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Dedicated Technology Stack Area with Recognizable Icons */}
                  <div className="mt-10 pt-7 border-t border-[#D2B77F]/75">
                    <div className="flex items-center gap-2 label-micro text-[#D2B77F] mb-4">
                      <Layers className="w-3.5 h-3.5" />
                      <span>Technologies &amp; Skills Applied</span>
                    </div>
                    <div className="flex flex-wrap gap-2.5">
                      {codeboosters.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="inline-flex items-center gap-2 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#F5EFE5] border-[1.5px] border-[#D2B77F]/75 bg-[#49382C] hover:bg-[#604936] hover:border-[#D2B77F] transition-colors"
                        >
                          <TechIcon name={tech} className="w-3.5 h-3.5 text-[#D2B77F]" />
                          <span>{tech}</span>
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Reusable Certificate Display (renders automatically once certificate is added) */}
                  {codeboosters.certificate && (
                    <div className="mt-8 pt-7 border-t border-[#D2B77F]/75">
                      <CertificatePreviewCard
                        certificate={codeboosters.certificate}
                        organization={codeboosters.organization}
                        role={codeboosters.role}
                        dark
                        onViewCertificate={onPreviewDocument}
                      />
                    </div>
                  )}
                </GoldCornerFrame>
              </article>
            </EditorialReveal>
          )}

          {/* ===============================================================
              02 — BYTS: MERN STACK INTERN (CONTRASTING WARM BEIGE SHOWCASE)
             =============================================================== */}
          {byts && (
            <EditorialReveal delay={0.08}>
              <article id={`dossier-${byts.id}`}>
                <GoldCornerFrame
                  dark={false}
                  cornerSize={16}
                  className="bg-[#E9DFD0] text-[#171511] p-6 sm:p-10 lg:p-14"
                >
                  {/* Top Header Row */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-[#D2B77F]/85 mb-8 lg:mb-10">
                    <div className="flex items-center gap-2.5">
                      <Briefcase className="w-4 h-4 text-[#B69A68] stroke-[1.5]" />
                      <span className="label-micro text-[#B69A68]">
                        {byts.index} · Full-Stack MERN Internship
                      </span>
                    </div>
                    <span className="font-editorial text-2xl sm:text-3xl font-normal text-[#39342C] leading-none">
                      {byts.year}
                    </span>
                  </div>

                  {/* Alternating Composition: Reused Pawtopia Visuals LEFT, BYTS Details RIGHT */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-9 lg:gap-12 items-start">
                    {/* Left 6 Cols: Existing Pawtopia Screenshots (Reused Without Duplication) */}
                    <div className="lg:col-span-6 space-y-4">
                      <motion.div
                        whileHover={{ y: -3 }}
                        transition={{ duration: 0.4, ease: EASE }}
                        onClick={() =>
                          onPreviewDocument?.({
                            type: 'gallery',
                            title: `${byts.organization} — ${byts.projectTitle}`,
                            subtitle: `${byts.role} · ${byts.year}`,
                            images: byts.images,
                            startIndex: 0,
                          })
                        }
                        className="group bg-[#E3D6C4] p-2.5 gold-border-fine cursor-pointer"
                      >
                        <div className="aspect-[16/10] w-full overflow-hidden bg-[#363129]">
                          <img
                            src={byts.images[0].src}
                            alt={byts.images[0].alt}
                            loading="lazy"
                            className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                          />
                        </div>
                        <div className="pt-2.5 px-1 flex items-center justify-between gap-2 text-xs text-[#39342C]">
                          <span className="truncate">Pawtopia — Pet Adoption Web Application</span>
                          <Expand className="w-3.5 h-3.5 text-[#B69A68] shrink-0" />
                        </div>
                      </motion.div>

                      {byts.images[1] && (
                        <button
                          type="button"
                          onClick={() =>
                            onPreviewDocument?.({
                              type: 'gallery',
                              title: `${byts.organization} — ${byts.projectTitle}`,
                              subtitle: `${byts.role} · ${byts.year}`,
                              images: byts.images,
                              startIndex: 1,
                            })
                          }
                          className="group w-full flex items-center gap-4 p-2.5 bg-[#E3D6C4]/80 gold-border-fine text-left cursor-pointer"
                        >
                          <div className="w-24 sm:w-28 aspect-[16/10] shrink-0 overflow-hidden bg-[#292722]">
                            <img
                              src={byts.images[1].src}
                              alt={byts.images[1].alt}
                              loading="lazy"
                              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                          </div>
                          <div className="min-w-0 flex-1">
                            <span className="text-xs uppercase tracking-[0.2em] text-[#B69A68] block">
                              Gallery Screen 02
                            </span>
                            <p className="text-xs sm:text-sm text-[#39342C] truncate mt-0.5">
                              About Pawtopia — Shelter Care &amp; Adoption Mission
                            </p>
                          </div>
                          <Expand className="w-3.5 h-3.5 text-[#B69A68] shrink-0 mr-1" />
                        </button>
                      )}
                    </div>

                    {/* Right 6 Cols: BYTS Role, Project & Structured Frontend/Backend MERN Stack */}
                    <div className="lg:col-span-6 space-y-6">
                      <div>
                        <p className="label-micro text-[#B69A68]">{byts.role}</p>
                        <h3 className="mt-2 font-monument uppercase text-4xl sm:text-5xl font-normal text-[#171511] leading-[1.03]">
                          {byts.organization}
                        </h3>
                      </div>

                      <div className="p-5 bg-[#E3D6C4] border-l-2 border-[#101010]">
                        <span className="text-xs uppercase tracking-[0.22em] text-[#39342C] block">
                          Associated Project
                        </span>
                        <p className="mt-1 font-editorial text-3xl text-[#171511] font-normal">
                          {byts.projectTitle}
                        </p>
                      </div>

                      <p className="text-sm sm:text-[15.5px] text-[#39342C] leading-[1.82]">
                        {byts.projectDescription}
                      </p>

                      {/* Structured Frontend & Backend MERN Breakdown */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                        {byts.techGroups.map((group) => (
                          <div
                            key={group.label}
                            className="p-4 bg-[#E3D6C4]/80 border-[1.5px] border-[#D2B77F]/90"
                          >
                            <p className="label-micro text-[#B69A68] mb-3">{group.label}</p>
                            <div className="flex flex-wrap gap-1.5">
                              {group.items.map((tech) => (
                                <span
                                  key={tech}
                                  className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold uppercase tracking-[0.12em] bg-[#E9DFD0] text-[#171511] border-[1.5px] border-[#9E8050]"
                                >
                                  <TechIcon name={tech} className="w-3.5 h-3.5 text-[#806B43]" />
                                  <span>{tech}</span>
                                </span>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="pt-2">
                        <button
                          type="button"
                          onClick={() => onSelectInternship?.(byts)}
                          className="inline-flex items-center gap-2.5 px-6 py-3 text-xs uppercase tracking-[0.2em] btn-obsidian-primary cursor-pointer"
                        >
                          <span>Explore Experience</span>
                          <ArrowUpRight className="w-3.5 h-3.5 text-[#D2B77F]" />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Verified BYTS Internship Certificate Preview */}
                  {byts.certificate && (
                    <div className="mt-10 pt-8 border-t border-[#D2B77F]/85">
                      <CertificatePreviewCard
                        certificate={byts.certificate}
                        organization={byts.organization}
                        role={byts.role}
                        dark={false}
                        onViewCertificate={onPreviewDocument}
                      />
                    </div>
                  )}
                </GoldCornerFrame>
              </article>
            </EditorialReveal>
          )}
        </div>
      </div>
    </section>
  );
}
