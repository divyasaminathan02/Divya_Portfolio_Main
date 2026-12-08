import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Clock,
  MapPin,
  Users,
  Trophy,
  FileCheck2,
  ExternalLink,
  CheckCircle2,
  Expand,
  Award,
} from 'lucide-react';
import { HACKATHONS, HACKATHONS_SECTION_META } from '../../data/hackathons';
import {
  DiamondSparkle,
  EditorialReveal,
  GoldCornerFrame,
} from '../ui/EditorialPrimitives';

const EASE = [0.22, 1, 0.36, 1];

export default function HackathonsSection({
  onSelectEvent,
  onOpenLightbox,
}) {
  const byId = Object.fromEntries(HACKATHONS.map((h) => [h.id, h]));

  const odoo = byId['odoo-2026'];
  const fintech = byId['fintech-esummit'];
  const guidewire = byId['guidewire-devtrails'];
  const amazon = byId['amazon-ml'];
  const msme = byId['msme-neuroband'];
  const freshathon = byId['freshathon'];
  const xenathon = byId['xenathon'];
  const flipkart = byId['flipkart'];
  const adobe = byId['adobe'];

  const openCert = (cert, subtitle) => {
    if (!cert) return;
    onOpenLightbox?.({
      type: 'document',
      title: cert.title,
      subtitle,
      file: cert.src,
      fileType: cert.type,
      downloadUrl: cert.src,
    });
  };

  return (
    <section
      id="hackathons"
      className="relative section-charcoal text-[#F4EBD9] py-24 sm:py-28 overflow-x-clip border-b border-[#D8BD83]/35"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* =================================================================
            SECTION INTRODUCTION — BEYOND THE CLASSROOM
           ================================================================= */}
        <EditorialReveal>
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-4 flex-1 min-w-[200px]">
              <span className="label-micro text-[#E4C77E] shrink-0">
                04 — Hackathons &amp; Achievements
              </span>
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.9, ease: EASE }}
                style={{ transformOrigin: '0% 50%' }}
                className="gold-hairline-left flex-1"
              />
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              <DiamondSparkle className="w-2.5 h-2.5 text-[#F0DDA7]" />
              <span className="label-micro text-[#E4C77E]">
                {HACKATHONS_SECTION_META.eyebrow}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end mb-12">
            <div className="lg:col-span-7">
              <h2 className="font-monument uppercase text-4xl sm:text-5xl lg:text-[54px] font-normal tracking-[-0.015em] leading-[1.03] text-[#F4EBD9]">
                {HACKATHONS_SECTION_META.mainHeading}
              </h2>
              <p className="mt-2.5 font-editorial italic text-2xl sm:text-3xl text-[#E4C77E]">
                {HACKATHONS_SECTION_META.secondaryHeading}
              </p>
            </div>
            <div className="lg:col-span-5">
              <p className="text-base sm:text-[17px] text-[#CDBFA9] leading-[1.8] border-l-2 border-[#E4C77E] pl-5">
                {HACKATHONS_SECTION_META.introduction}
              </p>
            </div>
          </div>
        </EditorialReveal>

        {/* SUBTLE HORIZONTAL INTERACTIVE TIMELINE STRIP */}
        <EditorialReveal delay={0.05} className="mb-14">
          <div className="relative py-3.5 border-y border-[#D8BD83]/45 overflow-x-auto surface-obsidian-luxury px-3 rounded-[4px]">
            <div className="flex items-center gap-3 min-w-max pr-4">
              {HACKATHONS.map((item, idx) => (
                <div key={item.id} className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onSelectEvent?.(item)}
                    className="group inline-flex items-center gap-2.5 px-3 py-1.5 rounded-[4px] text-left text-[#F4EBD9] hover:bg-[#382B25]/70 hover:text-[#F0DDA7] transition-colors cursor-pointer"
                  >
                    <span className="text-xs font-semibold tracking-[0.18em] text-[#E4C77E]">
                      {item.index}
                    </span>
                    <span className="text-xs uppercase tracking-[0.14em] font-semibold whitespace-nowrap">
                      {item.title.replace(' University Hackathon 2026', '').replace('National E-Summit — ', 'PSG ')}
                    </span>
                  </button>
                  {idx < HACKATHONS.length - 1 && (
                    <span aria-hidden="true" className="w-4 h-[1px] bg-[#D8BD83]/50 shrink-0" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </EditorialReveal>

        {/* =================================================================
            ACT I — FEATURED EVENT: ODOO HACKATHON 2026 (WINE-TO-ESPRESSO GRADIENT)
           ================================================================= */}
        <EditorialReveal delay={0.06} className="mb-14 sm:mb-20">
          <GoldCornerFrame
            showCorners
            cornerSize={14}
            className="surface-burgundy-bronze text-[#F4EBD9] p-6 sm:p-10 lg:p-14 shadow-[0_32px_85px_-34px_rgba(0,0,0,0.85)]"
          >
            {/* Top Featured Banner Row */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-[#D8BD83]/45 mb-8 lg:mb-10">
              <div className="flex items-center gap-2.5">
                <Trophy className="w-4 h-4 text-[#F0DDA7] stroke-[1.5]" />
                <span className="label-micro text-[#E4C77E]">
                  Featured Event · {odoo.organizer}
                </span>
              </div>
              <span className="px-3.5 py-1 rounded-[4px] badge-champagne text-xs font-semibold uppercase tracking-[0.22em]">
                {odoo.recognition}
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* LEFT 7 COLS — ASYMMETRIC OVERLAPPING DUAL-PHOTO COMPOSITION */}
              <div className="lg:col-span-7">
                <div className="relative sm:pb-16">
                  {/* Primary Large Team Photograph at Computers */}
                  <motion.div
                    whileHover={{ y: -3 }}
                    transition={{ duration: 0.4, ease: EASE }}
                    onClick={() =>
                      onOpenLightbox?.({
                        type: 'gallery',
                        title: odoo.title,
                        subtitle: `${odoo.recognition} · ${odoo.location}`,
                        images: odoo.images,
                        startIndex: 0,
                      })
                    }
                    className="group relative overflow-hidden surface-obsidian-luxury p-2 gold-border-dark cursor-pointer"
                  >
                    <div className="aspect-[16/11] w-full overflow-hidden rounded-[4px] bg-[#171412]">
                      <img
                        src={odoo.images[0].src}
                        alt={odoo.images[0].alt}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                      />
                    </div>
                    <div className="pt-2.5 pb-0.5 px-1 flex items-center justify-between gap-2 text-xs text-[#CDBFA9]">
                      <span className="truncate">{odoo.images[0].caption}</span>
                      <Expand className="w-3.5 h-3.5 text-[#F0DDA7] shrink-0" />
                    </div>
                  </motion.div>

                  {/* Overlapping Secondary Gujarat Selfie Photograph */}
                  <motion.div
                    whileHover={{ y: -4 }}
                    transition={{ duration: 0.4, ease: EASE }}
                    onClick={() =>
                      onOpenLightbox?.({
                        type: 'gallery',
                        title: odoo.title,
                        subtitle: `${odoo.recognition} · ${odoo.location}`,
                        images: odoo.images,
                        startIndex: 1,
                      })
                    }
                    className="mt-4 sm:mt-0 sm:absolute sm:right-4 sm:bottom-0 sm:w-[46%] z-20 group overflow-hidden rounded-[6px] surface-obsidian-luxury p-1.5 border-[1.25px] border-[#E4C77E] shadow-[0_24px_60px_-18px_rgba(0,0,0,0.92)] cursor-pointer"
                  >
                    <div className="aspect-[16/10] w-full overflow-hidden rounded-[4px] bg-[#171412]">
                      <img
                        src={odoo.images[1].src}
                        alt={odoo.images[1].alt}
                        loading="lazy"
                        className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      />
                    </div>
                    <p className="pt-2 px-1 text-xs uppercase tracking-[0.16em] text-[#F0DDA7] truncate">
                      Gujarat Experience · Gandhinagar
                    </p>
                  </motion.div>

                  {/* Floating Certificate Thumbnail Medallion */}
                  {odoo.certificate && (
                    <motion.button
                      type="button"
                      whileHover={{ y: -3, scale: 1.03 }}
                      transition={{ duration: 0.3, ease: EASE }}
                      onClick={() => openCert(odoo.certificate, odoo.organizer)}
                      className="hidden sm:flex items-center gap-2.5 absolute left-3 bottom-1 z-20 rounded-[6px] surface-espresso border-[1.25px] border-[#E4C77E] p-2 pr-3.5 shadow-[0_18px_40px_-12px_rgba(0,0,0,0.88),0_0_16px_rgba(240,221,167,0.22)] cursor-pointer group/cert"
                      aria-label="Inspect Odoo Hackathon 2026 Certificate"
                    >
                      <div className="w-14 h-10 overflow-hidden rounded-[3px] border border-[#E4C77E]/65 bg-[#171412] shrink-0">
                        <img
                          src={odoo.certificate.src}
                          alt={odoo.certificate.title}
                          loading="lazy"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="text-left">
                        <span className="block text-[10px] uppercase tracking-[0.18em] text-[#E4C77E]">
                          Verified Proof
                        </span>
                        <span className="block text-xs font-semibold text-[#F4EBD9] group-hover/cert:text-[#F0DDA7] transition-colors">
                          Finalist Certificate ↗
                        </span>
                      </div>
                    </motion.button>
                  )}
                </div>
              </div>

              {/* RIGHT 5 COLS — ODOO EDITORIAL DETAILS */}
              <div className="lg:col-span-5 flex flex-col justify-between">
                <div>
                  <span className="font-editorial text-3xl text-gold-metallic">{odoo.index}</span>
                  <h3 className="mt-2 font-monument uppercase text-3xl sm:text-4xl lg:text-[42px] font-normal text-[#F4EBD9] leading-[1.05]">
                    {odoo.title}
                  </h3>

                  {/* Key Highlight Pillars */}
                  <div className="my-7 py-5 border-y border-[#D8BD83]/45 grid grid-cols-2 gap-5">
                    <div>
                      <span className="font-editorial text-4xl font-light text-gold-metallic leading-none block">
                        36h
                      </span>
                      <span className="mt-1.5 block text-xs uppercase tracking-[0.2em] text-[#E8D9B8]">
                        Continuous Challenge
                      </span>
                    </div>
                    <div className="border-l border-[#D8BD83]/45 pl-5">
                      <span className="font-editorial text-4xl font-light text-gold-metallic leading-none block">
                        Top 100
                      </span>
                      <span className="mt-1.5 block text-xs uppercase tracking-[0.2em] text-[#E8D9B8]">
                        Finalists
                      </span>
                    </div>
                  </div>

                  <p className="text-sm sm:text-[15.5px] text-[#E8D9B8]/92 leading-[1.8]">
                    {odoo.summary}
                  </p>

                  <div className="mt-5 space-y-2 text-xs text-[#E8D9B8]">
                    <p className="flex items-center gap-2.5">
                      <Users className="w-3.5 h-3.5 text-[#F0DDA7] shrink-0" />
                      <span>{odoo.team}</span>
                    </p>
                    <p className="flex items-center gap-2.5">
                      <MapPin className="w-3.5 h-3.5 text-[#F0DDA7] shrink-0" />
                      <span>Gujarat Experience · {odoo.organizer}</span>
                    </p>
                  </div>
                </div>

                {/* Actions */}
                <div className="mt-8 pt-6 border-t border-[#D8BD83]/45 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onSelectEvent?.(odoo)}
                    className="inline-flex items-center gap-2.5 px-6 py-3 text-xs uppercase tracking-[0.2em] btn-gold-primary cursor-pointer"
                  >
                    <span>{odoo.ctaLabel}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>

                  {odoo.certificate && (
                    <button
                      type="button"
                      onClick={() => openCert(odoo.certificate, odoo.organizer)}
                      className="inline-flex items-center gap-2 px-4 py-3 text-xs uppercase tracking-[0.2em] btn-outline-dark cursor-pointer"
                    >
                      <FileCheck2 className="w-3.5 h-3.5 text-[#F0DDA7]" />
                      <span>Certificate</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          </GoldCornerFrame>
        </EditorialReveal>

        {/* =================================================================
            ACT II — NATIONAL E-SUMMIT FINTECH HACKATHON (CHARCOAL-BRONZE GRADIENT)
           ================================================================= */}
        <EditorialReveal delay={0.08} className="mb-14 sm:mb-20">
          <GoldCornerFrame
            showCorners
            cornerSize={12}
            className="surface-charcoal-bronze p-6 sm:p-10 lg:p-12"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Left 5 Cols — Presentation Story */}
              <div className="lg:col-span-5 order-2 lg:order-1 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#D8BD83]/45 mb-6">
                    <span className="label-micro text-[#E4C77E]">
                      {fintech.index} · National E-Summit
                    </span>
                    <span className="text-xs uppercase tracking-[0.2em] text-[#E8D9B8]">
                      {fintech.year}
                    </span>
                  </div>

                  <h3 className="font-monument uppercase text-3xl sm:text-4xl font-normal text-[#F4EBD9] leading-[1.08]">
                    {fintech.title}
                  </h3>

                  <p className="mt-2.5 text-xs uppercase tracking-[0.2em] text-[#E8D9B8] flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5 text-[#F0DDA7] shrink-0" />
                    <span>{fintech.organizer}</span>
                  </p>

                  {/* Presented Project Highlight */}
                  <div className="my-6 py-4 border-y border-[#D8BD83]/45 flex items-baseline justify-between gap-3">
                    <span className="label-micro text-[#CDBFA9]">Project Presented</span>
                    <span className="font-editorial text-3xl text-gold-metallic font-medium">
                      {fintech.projectName}
                    </span>
                  </div>

                  <p className="text-sm sm:text-[15px] text-[#CDBFA9] leading-[1.8]">
                    {fintech.summary}
                  </p>
                </div>

                <div className="mt-7 pt-5 border-t border-[#D8BD83]/45 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onSelectEvent?.(fintech)}
                    className="inline-flex items-center gap-2.5 px-5 py-3 text-xs uppercase tracking-[0.2em] btn-maroon-primary cursor-pointer"
                  >
                    <span>{fintech.ctaLabel}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#F0DDA7]" />
                  </button>

                  {fintech.certificate && (
                    <button
                      type="button"
                      onClick={() => openCert(fintech.certificate, fintech.organizer)}
                      className="inline-flex items-center gap-2 px-4 py-3 text-xs uppercase tracking-[0.2em] btn-outline-dark cursor-pointer"
                    >
                      <FileCheck2 className="w-3.5 h-3.5 text-[#F0DDA7]" />
                      <span>View Certificate</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Right 7 Cols — Prominent On-Stage Presentation Photograph + Floating Certificate Preview */}
              <div className="lg:col-span-7 order-1 lg:order-2">
                <div className="relative sm:pb-12">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none hidden sm:block absolute -top-3 -right-3 bottom-14 left-4 rounded-[6px] border border-[#E4C77E]/45"
                  />
                  <motion.div
                    whileHover={{ y: -3 }}
                    transition={{ duration: 0.4, ease: EASE }}
                    onClick={() =>
                      onOpenLightbox?.({
                        type: 'gallery',
                        title: fintech.title,
                        subtitle: `${fintech.projectName} · ${fintech.organizer}`,
                        images: fintech.images,
                        startIndex: 0,
                      })
                    }
                    className="relative z-10 group surface-obsidian-luxury p-2.5 gold-border-fine cursor-pointer"
                  >
                    <div className="aspect-[16/11] w-full overflow-hidden rounded-[4px] bg-[#171412]">
                      <img
                        src={fintech.images[0].src}
                        alt={fintech.images[0].alt}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="pt-3 px-1 flex items-center justify-between gap-2 text-xs text-[#CDBFA9]">
                      <span>Stage Pitch — FinSight AI at National Level FinTech Hackathon</span>
                      <Expand className="w-3.5 h-3.5 text-[#F0DDA7] shrink-0" />
                    </div>
                  </motion.div>

                  {/* Floating PSG Certificate Thumbnail on Desktop */}
                  {fintech.certificate && (
                    <motion.button
                      type="button"
                      whileHover={{ y: -4 }}
                      transition={{ duration: 0.32, ease: EASE }}
                      onClick={() => openCert(fintech.certificate, fintech.organizer)}
                      className="hidden sm:flex items-center gap-3 absolute left-4 bottom-0 z-20 rounded-[6px] surface-espresso border-[1.25px] border-[#E4C77E] p-2 pr-4 shadow-[0_20px_44px_-14px_rgba(0,0,0,0.8),0_0_16px_rgba(240,221,167,0.22)] cursor-pointer group/psg"
                      aria-label="Inspect PSG National E-Summit Certificate"
                    >
                      <div className="w-16 h-11 overflow-hidden rounded-[3px] border border-[#E4C77E]/65 bg-[#171412] shrink-0">
                        <img
                          src={fintech.certificate.src}
                          alt={fintech.certificate.title}
                          loading="lazy"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="text-left">
                        <span className="block text-[10px] uppercase tracking-[0.18em] text-[#E4C77E]">
                          PSG Tech E-Summit
                        </span>
                        <span className="block text-xs font-semibold text-[#F4EBD9] group-hover/psg:text-[#F0DDA7] transition-colors">
                          View Official Certificate ↗
                        </span>
                      </div>
                    </motion.button>
                  )}
                </div>
              </div>
            </div>
          </GoldCornerFrame>
        </EditorialReveal>

        {/* =================================================================
            ACT III — GUIDEWIRE DEVTRAILS UNIVERSITY HACKATHON 2026 (SMOKY BRONZE)
           ================================================================= */}
        <EditorialReveal delay={0.08} className="mb-14 sm:mb-20">
          <GoldCornerFrame
            showCorners
            cornerSize={14}
            className="surface-smoky-bronze text-[#F4EBD9] p-6 sm:p-10 lg:p-12 shadow-[0_28px_70px_-30px_rgba(0,0,0,0.75)]"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-[#D8BD83]/45 mb-8">
              <div className="flex items-center gap-2.5">
                <Award className="w-4 h-4 text-[#F0DDA7] stroke-[1.5]" />
                <span className="label-micro text-[#E4C77E]">
                  {guidewire.index} · {guidewire.organizer}
                </span>
              </div>
              <span className="px-3 py-1 rounded-[4px] badge-champagne text-xs uppercase tracking-[0.2em]">
                {guidewire.recognition}
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-9 lg:gap-11 items-start">
              {/* Left 6 Cols: Title, Seed/Scale/Soar Historical Progress Snapshot & Actions */}
              <div className="lg:col-span-6 space-y-6">
                <div>
                  <h3 className="font-monument uppercase text-3xl sm:text-4xl font-normal text-[#F4EBD9] leading-[1.08]">
                    {guidewire.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-[15px] text-[#E8D9B8]/90 leading-[1.78]">
                    {guidewire.summary}
                  </p>
                </div>

                {/* Seed · Scale · Soar Historical Dashboard Snapshot */}
                <div className="p-5 sm:p-6 rounded-[6px] surface-obsidian-luxury border border-[#D8BD83]/50 space-y-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="label-micro text-[#E4C77E]">
                      Historical Progress Snapshot
                    </span>
                    <span className="text-xs uppercase tracking-[0.18em] text-[#CDBFA9]">
                      Uploaded Dashboard
                    </span>
                  </div>

                  {/* Completed Phases */}
                  <div className="grid grid-cols-3 gap-2.5">
                    {guidewire.progressSnapshot.phases.map((p) => (
                      <div
                        key={p.name}
                        className="p-3 rounded-[4px] surface-espresso border border-[#D8BD83]/45 text-center"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#F0DDA7] mx-auto mb-1.5" />
                        <p className="font-editorial text-xl text-[#F4EBD9] leading-none">
                          {p.name}
                        </p>
                        <p className="mt-1 text-xs uppercase tracking-[0.14em] text-[#E4C77E]">
                          {p.date}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Progress to Gold Bar */}
                  <div>
                    <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs mb-2">
                      <span className="uppercase tracking-[0.16em] text-[#CDBFA9]">
                        Overall Progress to Gold
                      </span>
                      <span className="font-editorial text-xl text-gold-metallic">
                        {guidewire.progressSnapshot.currentPoints}{' '}
                        <span className="text-xs text-[#CDBFA9]">
                          / {guidewire.progressSnapshot.targetPoints} pts
                        </span>
                      </span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-[#171412] border border-[#D8BD83]/55 overflow-hidden">
                      <div
                        style={{ width: `${guidewire.progressSnapshot.progressPercent}%` }}
                        className="h-full bg-gradient-to-r from-[#9E7942] via-[#E4C77E] to-[#F0DDA7]"
                      />
                    </div>
                    <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-[#CDBFA9]">
                      <span>Next milestone: {guidewire.progressSnapshot.nextMilestone}</span>
                      <span className="text-[#F0DDA7]">
                        {guidewire.progressSnapshot.remainingPoints} pts remaining at snapshot
                      </span>
                    </div>
                  </div>
                </div>

                {/* Certificate & Explore Actions */}
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => openCert(guidewire.certificate, guidewire.organizer)}
                    className="inline-flex items-center gap-2 px-5 py-3 text-xs uppercase tracking-[0.2em] btn-gold-primary cursor-pointer"
                  >
                    <FileCheck2 className="w-3.5 h-3.5" />
                    <span>View Certificate</span>
                  </button>

                  <a
                    href={guidewire.certificate.src}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-3 text-xs uppercase tracking-[0.2em] btn-outline-dark"
                  >
                    <span>Open Original</span>
                    <ExternalLink className="w-3.5 h-3.5 text-[#F0DDA7]" />
                  </a>

                  <button
                    type="button"
                    onClick={() => onSelectEvent?.(guidewire)}
                    className="inline-flex items-center gap-1.5 px-3 py-3 text-xs uppercase tracking-[0.2em] text-[#E4C77E] hover:text-[#F0DDA7] transition-colors cursor-pointer"
                  >
                    <span>Details</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Right 6 Cols: Actual Certificate Preview + Progress Dashboard Visual */}
              <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-5">
                {/* Actual Certificate Visual */}
                <motion.div
                  whileHover={{ y: -2 }}
                  onClick={() => openCert(guidewire.certificate, guidewire.organizer)}
                  className="group surface-obsidian-luxury p-2 gold-border-dark cursor-pointer"
                >
                  <div className="aspect-[16/10] overflow-hidden rounded-[4px] bg-[#171412]">
                    <img
                      src={guidewire.certificate.src}
                      alt={guidewire.certificate.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="pt-2 px-1 flex items-center justify-between text-xs uppercase tracking-[0.18em] text-[#E4C77E]">
                    <span>Certificate of Participation</span>
                    <Expand className="w-3 h-3" />
                  </div>
                </motion.div>

                {/* Progress Dashboard Screenshot */}
                <motion.div
                  whileHover={{ y: -2 }}
                  onClick={() =>
                    onOpenLightbox?.({
                      type: 'gallery',
                      title: guidewire.title,
                      subtitle: 'Historical Progress Dashboard Snapshot',
                      images: guidewire.images,
                      startIndex: 0,
                    })
                  }
                  className="group surface-obsidian-luxury p-2 gold-border-dark cursor-pointer"
                >
                  <div className="aspect-[16/9] overflow-hidden rounded-[4px] bg-[#171412]">
                    <img
                      src={guidewire.images[0].src}
                      alt={guidewire.images[0].alt}
                      loading="lazy"
                      className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="pt-2 px-1 flex items-center justify-between text-xs uppercase tracking-[0.18em] text-[#CDBFA9]">
                    <span>Progress Dashboard Snapshot</span>
                    <Expand className="w-3 h-3 text-[#F0DDA7]" />
                  </div>
                </motion.div>
              </div>
            </div>
          </GoldCornerFrame>
        </EditorialReveal>

        {/* =================================================================
            ACT IV — COMPETITIVE ARCHIVE (LAYERED GRADIENT DEPTH)
           ================================================================= */}
        <div className="space-y-6 mb-12 sm:mb-16">
          {/* Row 1: Amazon ML Challenge (5 cols Obsidian Luxury) + MSME Neuroband (7 cols Espresso Bronze) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* 04 — Amazon ML Challenge */}
            <EditorialReveal className="lg:col-span-5 flex flex-col">
              <motion.button
                type="button"
                whileHover={{ y: -4 }}
                transition={{ duration: 0.35, ease: EASE }}
                onClick={() => onSelectEvent?.(amazon)}
                className="flex-1 text-left surface-obsidian-luxury text-[#F4EBD9] p-7 sm:p-9 gold-border-dark flex flex-col justify-between group cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 pb-4 border-b border-[#D8BD83]/45">
                    <span className="label-micro text-[#E4C77E]">{amazon.index} · Sprint</span>
                    <span className="text-xs uppercase tracking-[0.2em] text-[#CDBFA9]">
                      {amazon.durationSub}
                    </span>
                  </div>

                  {/* Prominent Typographic 72 HOURS Highlight */}
                  <div className="mt-7 mb-5">
                    <span className="font-monument text-5xl sm:text-6xl font-normal text-gold-metallic leading-none block">
                      72 HOURS
                    </span>
                    <span className="mt-1.5 inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.22em] text-[#E8D9B8]">
                      <Clock className="w-3 h-3 text-[#F0DDA7]" />
                      Three-Day ML Challenge
                    </span>
                  </div>

                  <h3 className="font-editorial text-3xl font-light text-[#F4EBD9]">
                    {amazon.title}
                  </h3>
                  <p className="mt-3 text-sm text-[#CDBFA9] leading-relaxed">
                    {amazon.summary}
                  </p>
                </div>

                <div className="mt-7 pt-4 border-t border-[#D8BD83]/45 flex items-center justify-between text-xs uppercase tracking-[0.2em] text-[#F0DDA7]">
                  <span>{amazon.ctaLabel}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </motion.button>
            </EditorialReveal>

            {/* 05 — MSME Idea Hackathon: Neuroband */}
            <EditorialReveal className="lg:col-span-7 flex flex-col" delay={0.07}>
              <motion.button
                type="button"
                whileHover={{ y: -4 }}
                transition={{ duration: 0.35, ease: EASE }}
                onClick={() => onSelectEvent?.(msme)}
                className="flex-1 text-left surface-espresso text-[#F4EBD9] p-7 sm:p-9 gold-border-fine flex flex-col justify-between group cursor-pointer"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#D8BD83]/45">
                    <span className="label-micro text-[#E4C77E]">
                      {msme.index} · {msme.title}
                    </span>
                    <span className="px-3 py-1 rounded-[4px] badge-champagne text-xs uppercase tracking-[0.2em]">
                      {msme.recognition}
                    </span>
                  </div>

                  <p className="mt-6 label-micro text-[#E4C77E]">Proposed Innovation Concept</p>
                  <h3 className="mt-2 font-monument text-3xl sm:text-4xl font-normal text-[#F4EBD9] leading-[1.12]">
                    {msme.projectName}
                  </h3>

                  <div className="w-20 h-[1.5px] bg-gradient-to-r from-[#F0DDA7] to-transparent my-5" />

                  <p className="text-sm sm:text-[15px] text-[#E8D9B8]/90 leading-[1.8] max-w-2xl">
                    {msme.summary}
                  </p>
                </div>

                <div className="mt-7 pt-4 border-t border-[#D8BD83]/45 flex items-center justify-between text-xs uppercase tracking-[0.2em] text-[#F0DDA7]">
                  <span>{msme.ctaLabel}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </motion.button>
            </EditorialReveal>
          </div>

          {/* Row 2: Freshathon — Voltshare (Wine-Charcoal) + Xenathon — Street Safety (Charcoal-Bronze) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            {/* 06 — Freshathon: Voltshare */}
            <EditorialReveal className="flex flex-col">
              <motion.button
                type="button"
                whileHover={{ y: -4 }}
                transition={{ duration: 0.35, ease: EASE }}
                onClick={() => onSelectEvent?.(freshathon)}
                className="flex-1 text-left surface-wine-charcoal text-[#F4EBD9] p-7 sm:p-9 gold-border-fine flex flex-col justify-between group cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 pb-4 border-b border-[#D8BD83]/45">
                    <span className="label-micro text-[#E4C77E]">
                      {freshathon.index} · {freshathon.title} ({freshathon.year})
                    </span>
                    <span className="px-3 py-1 rounded-[4px] badge-champagne text-xs uppercase tracking-[0.2em]">
                      {freshathon.recognition}
                    </span>
                  </div>

                  <h3 className="mt-6 font-editorial text-3xl sm:text-4xl font-normal text-[#F4EBD9] leading-tight">
                    {freshathon.projectName}
                  </h3>
                  <p className="mt-3.5 text-sm sm:text-[15px] text-[#E8D9B8]/90 leading-[1.78]">
                    {freshathon.summary}
                  </p>
                </div>

                <div className="mt-7 pt-4 border-t border-[#D8BD83]/45 flex items-center justify-between text-xs uppercase tracking-[0.2em] text-[#F0DDA7]">
                  <span>{freshathon.ctaLabel}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </motion.button>
            </EditorialReveal>

            {/* 07 — Xenathon: AI-Enabled Street Safety System */}
            <EditorialReveal className="flex flex-col" delay={0.07}>
              <motion.button
                type="button"
                whileHover={{ y: -4 }}
                transition={{ duration: 0.35, ease: EASE }}
                onClick={() => onSelectEvent?.(xenathon)}
                className="flex-1 text-left surface-charcoal-bronze text-[#F4EBD9] p-7 sm:p-9 gold-border-dark flex flex-col justify-between group cursor-pointer"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 pb-4 border-b border-[#D8BD83]/45">
                    <span className="label-micro text-[#E4C77E]">
                      {xenathon.index} · {xenathon.title} ({xenathon.year})
                    </span>
                    <span className="px-3 py-1 rounded-[4px] badge-champagne text-xs uppercase tracking-[0.2em]">
                      {xenathon.recognition}
                    </span>
                  </div>

                  <h3 className="mt-6 font-editorial text-3xl sm:text-4xl font-light text-[#F4EBD9] leading-tight">
                    {xenathon.projectName}
                  </h3>
                  <p className="mt-3.5 text-sm sm:text-[15px] text-[#CDBFA9] leading-[1.78]">
                    {xenathon.summary}
                  </p>
                </div>

                <div className="mt-7 pt-4 border-t border-[#D8BD83]/45 flex items-center justify-between text-xs uppercase tracking-[0.2em] text-[#F0DDA7]">
                  <span>{xenathon.ctaLabel}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </motion.button>
            </EditorialReveal>
          </div>
        </div>

        {/* =================================================================
            ACT V — SELECTION MILESTONES: FLIPKART & ADOBE
           ================================================================= */}
        <EditorialReveal delay={0.06}>
          <div className="pt-8 border-t border-[#D8BD83]/40">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
              <span className="label-micro text-[#E4C77E]">
                National Engineering Selection Milestones
              </span>
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#CDBFA9]">
                First-Round Selection Recognition
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* 08 — Flipkart */}
              <motion.div
                whileHover={{ y: -3 }}
                transition={{ duration: 0.35, ease: EASE }}
                onClick={() => onSelectEvent?.(flipkart)}
                className="surface-espresso gold-border-fine p-6 sm:p-7 flex flex-col justify-between cursor-pointer group"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="font-editorial text-2xl text-gold-metallic">{flipkart.index}</span>
                    <span className="text-xs uppercase tracking-[0.2em] text-[#E8D9B8]">
                      Selection Milestone
                    </span>
                  </div>
                  <h3 className="font-monument uppercase text-2xl sm:text-3xl text-[#F4EBD9]">
                    {flipkart.title}
                  </h3>
                  <p className="mt-2 font-editorial italic text-xl text-[#F0DDA7]">
                    {flipkart.recognition}
                  </p>
                  <p className="mt-2.5 text-xs sm:text-sm text-[#CDBFA9] leading-relaxed">
                    {flipkart.summary}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#D8BD83]/45 flex items-center justify-between text-xs uppercase tracking-[0.2em] text-[#F0DDA7]">
                  <span>{flipkart.ctaLabel}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </div>
              </motion.div>

              {/* 09 — Adobe (with Verified Participation Certificate) */}
              <motion.div
                whileHover={{ y: -3 }}
                transition={{ duration: 0.35, ease: EASE }}
                className="surface-charcoal-bronze gold-border-fine p-6 sm:p-7 flex flex-col justify-between group"
              >
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
                  <div className="sm:col-span-7">
                    <div className="flex items-center justify-between gap-2 mb-2.5">
                      <span className="font-editorial text-2xl text-gold-metallic">{adobe.index}</span>
                      <span className="text-xs uppercase tracking-[0.2em] text-[#E8D9B8]">
                        Selection Milestone
                      </span>
                    </div>
                    <h3 className="font-monument uppercase text-2xl sm:text-3xl text-[#F4EBD9]">
                      {adobe.title}
                    </h3>
                    <p className="mt-1.5 font-editorial italic text-xl text-[#F0DDA7]">
                      {adobe.recognition}
                    </p>
                    <p className="mt-2 text-xs sm:text-sm text-[#CDBFA9] leading-relaxed">
                      {adobe.summary}
                    </p>
                  </div>

                  {/* Verified Adobe Participation Certificate Thumbnail */}
                  {adobe.certificate && (
                    <button
                      type="button"
                      onClick={() => openCert(adobe.certificate, adobe.organizer)}
                      className="sm:col-span-5 overflow-hidden surface-obsidian-luxury p-1.5 gold-border-fine cursor-pointer group/cert"
                      aria-label="Preview Adobe University Hackathon Certificate"
                    >
                      <div className="aspect-[16/11] overflow-hidden rounded-[3px] bg-[#171412]">
                        <img
                          src={adobe.certificate.src}
                          alt={adobe.certificate.title}
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-700 group-hover/cert:scale-[1.04]"
                        />
                      </div>
                    </button>
                  )}
                </div>

                <div className="mt-5 pt-4 border-t border-[#D8BD83]/45 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => openCert(adobe.certificate, adobe.organizer)}
                    className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.2em] text-[#E8D9B8] hover:text-[#F0DDA7] transition-colors cursor-pointer"
                  >
                    <FileCheck2 className="w-3.5 h-3.5 text-[#F0DDA7]" />
                    <span>View Certificate</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onSelectEvent?.(adobe)}
                    className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.2em] text-[#F0DDA7] hover:text-[#F4EBD9] transition-colors cursor-pointer"
                  >
                    <span>Event Details</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </motion.div>
            </div>
          </div>
        </EditorialReveal>
      </div>
    </section>
  );
}
