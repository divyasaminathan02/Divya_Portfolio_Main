import { motion } from 'framer-motion';
import { Award, BadgeCheck, Sparkles, Eye, ExternalLink, Images, FileText } from 'lucide-react';
import {
  CERTIFICATIONS_SECTION_META,
  UNIFIED_CREDENTIALS,
} from '../../data/certifications';
import {
  DiamondSparkle,
  EditorialReveal,
  GoldCornerFrame,
} from '../ui/EditorialPrimitives';

const EASE = [0.22, 1, 0.36, 1];

export default function CertificationsSection({ onPreviewDocument }) {
  const openCredential = (item) => {
    if (!item.files?.length) return;
    const first = item.files[0];
    const isPdf =
      first.type === 'pdf' || first.src.toLowerCase().endsWith('.pdf');
    const subtitle = `${item.issuer} · ${item.year} · ${item.typeLabel}`;

    if (item.files.length === 1 && isPdf) {
      onPreviewDocument?.({
        type: 'document',
        title: item.title,
        subtitle,
        file: first.src,
        fileType: 'pdf',
        downloadUrl: first.src,
      });
      return;
    }

    onPreviewDocument?.({
      type: 'gallery',
      title: item.title,
      subtitle,
      images: item.files.map((f) => ({
        src: f.src,
        alt: f.caption || item.title,
        caption: f.caption,
      })),
      startIndex: 0,
    });
  };

  return (
    <section
      id="certifications"
      className="relative section-obsidian text-[#F4EBD9] py-24 sm:py-28 border-b border-[#D8BD83]/35 overflow-x-clip"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* SECTION MASTHEAD */}
        <EditorialReveal>
          <div className="flex items-center gap-4 mb-6">
            <span className="label-micro text-[#E4C77E] shrink-0">
              07 — {CERTIFICATIONS_SECTION_META.eyebrow}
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

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end mb-12 sm:mb-16">
            <div className="lg:col-span-7">
              <h2 className="font-monument uppercase text-4xl sm:text-5xl lg:text-[56px] font-normal tracking-[-0.015em] leading-[1.02] text-[#F4EBD9]">
                {CERTIFICATIONS_SECTION_META.heading}
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-base sm:text-[17px] text-[#CDBFA9] leading-[1.82] border-l-2 border-[#E4C77E] pl-5">
                {CERTIFICATIONS_SECTION_META.introduction}
              </p>
            </div>
          </div>
        </EditorialReveal>

        {/* ONE SINGLE CONTINUOUS ROYAL NOIR CREDENTIAL GALLERY */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
          {UNIFIED_CREDENTIALS.map((item, idx) => {
            const hasFiles = item.files?.length > 0;
            const firstFile = hasFiles ? item.files[0] : null;
            const isPdf =
              firstFile &&
              (firstFile.type === 'pdf' ||
                firstFile.src.toLowerCase().endsWith('.pdf'));
            const isBadge = item.typeLabel === 'BADGE';
            const isWorkshop = item.typeLabel === 'WORKSHOP';
            const cardSurface =
              idx % 3 === 0
                ? 'surface-espresso'
                : idx % 3 === 1
                  ? 'surface-charcoal-bronze'
                  : 'surface-wine-charcoal';

            return (
              <EditorialReveal key={item.id} delay={(idx % 3) * 0.05} className="h-full">
                <motion.article
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.3, ease: EASE }}
                  className="h-full"
                >
                  <GoldCornerFrame
                    className={`h-full ${cardSurface} text-[#F4EBD9] p-5 sm:p-6 flex flex-col justify-between group/card`}
                  >
                    <div>
                      {/* Top Strip: Type Label (CERTIFICATE | BADGE | WORKSHOP) & Year */}
                      <div className="flex items-center justify-between gap-2 pb-3.5 border-b border-[#D8BD83]/40">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[4px] surface-burgundy-bronze border border-[#E4C77E]/65 text-[#F4EBD9] text-[10.5px] font-semibold uppercase tracking-[0.2em]">
                          {isBadge ? (
                            <BadgeCheck className="w-3.5 h-3.5 text-[#F0DDA7] shrink-0" />
                          ) : isWorkshop ? (
                            <Sparkles className="w-3.5 h-3.5 text-[#F0DDA7] shrink-0" />
                          ) : (
                            <Award className="w-3.5 h-3.5 text-[#F0DDA7] shrink-0" />
                          )}
                          <span>{item.typeLabel}</span>
                        </span>

                        <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#E8D9B8] text-right">
                          {item.year}
                        </span>
                      </div>

                      {/* Actual Unmodified Certificate / Badge Artwork Preview */}
                      {hasFiles ? (
                        <button
                          type="button"
                          onClick={() => openCredential(item)}
                          className="mt-4 relative block w-full overflow-hidden rounded-[4px] border border-[#D8BD83]/50 group-hover/card:border-[#F0DDA7] bg-[#171412] cursor-pointer transition-colors"
                          aria-label={`Inspect ${item.title}`}
                        >
                          {isPdf ? (
                            <div className="aspect-[16/10] flex flex-col items-center justify-center p-4 surface-obsidian-luxury">
                              <FileText className="w-8 h-8 text-[#F0DDA7] mb-2 stroke-[1.4]" />
                              <span className="label-micro text-[#E4C77E]">
                                PDF Credential
                              </span>
                            </div>
                          ) : (
                            <div className="aspect-[16/10] w-full overflow-hidden bg-[#171412] flex items-center justify-center">
                              <img
                                src={firstFile.src}
                                alt={firstFile.caption || item.title}
                                loading="lazy"
                                className={`w-full h-full transition-transform duration-700 group-hover/card:scale-[1.035] ${
                                  item.isBadgeArtwork
                                    ? 'object-contain p-1.5 bg-[#171412]'
                                    : 'object-cover object-top'
                                }`}
                              />
                            </div>
                          )}

                          {item.files.length > 1 && (
                            <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 px-2.5 py-1 rounded-[4px] bg-[#171412]/94 border border-[#E4C77E] text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#F4EBD9]">
                              <Images className="w-3 h-3 text-[#F0DDA7]" />
                              {item.files.length} Files
                            </span>
                          )}
                        </button>
                      ) : (
                        /* Clean Text-Based Credential Accent (No Fake Preview) */
                        <div className="mt-4 px-4 py-5 rounded-[4px] surface-obsidian-luxury border border-[#D8BD83]/45 flex items-center justify-between gap-3">
                          <div>
                            <span className="text-[10.5px] font-semibold uppercase tracking-[0.2em] text-[#E4C77E] block">
                              Verified Resume Record
                            </span>
                            <span className="mt-1 block font-editorial italic text-lg text-[#E8D9B8]">
                              {item.issuer} · {item.year}
                            </span>
                          </div>
                          <Award className="w-6 h-6 text-[#F0DDA7] shrink-0 stroke-[1.35]" />
                        </div>
                      )}

                      {/* Issuer, Credential Title & Authentic Note */}
                      <div className="mt-4">
                        <p className="label-micro text-[#E4C77E]">{item.issuer}</p>
                        <h3 className="mt-1.5 font-editorial text-2xl font-medium text-[#F4EBD9] group-hover/card:text-[#F0DDA7] transition-colors leading-snug">
                          {item.title}
                        </h3>
                        {item.note && (
                          <p className="mt-2 text-sm text-[#CDBFA9] leading-relaxed">
                            {item.note}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Footer Action Bar */}
                    {hasFiles ? (
                      <div className="mt-5 pt-4 border-t border-[#D8BD83]/35 flex items-center justify-between gap-2.5">
                        <button
                          type="button"
                          onClick={() => openCredential(item)}
                          className="inline-flex items-center gap-2 px-4 py-2.5 text-xs uppercase tracking-[0.18em] btn-gold-primary cursor-pointer"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>{item.ctaLabel || (isBadge ? 'View Badge' : 'View Certificate')}</span>
                        </button>

                        <a
                          href={firstFile.src}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`Open ${item.title} in new tab`}
                          title="Open original in new tab"
                          className="p-2.5 btn-outline-dark"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    ) : (
                      <div className="mt-5 pt-4 border-t border-[#D8BD83]/35 flex items-center justify-between text-xs font-semibold uppercase tracking-[0.18em] text-[#E4C77E]">
                        <span>Recorded Credential</span>
                        <DiamondSparkle className="w-2.5 h-2.5 text-[#F0DDA7]" />
                      </div>
                    )}
                  </GoldCornerFrame>
                </motion.article>
              </EditorialReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
