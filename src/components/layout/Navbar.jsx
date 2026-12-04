import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion';
import { Menu, X, Download, ArrowUpRight } from 'lucide-react';
import { NAV_SECTIONS } from '../../data/navigation';
import { PERSONAL_INFO } from '../../data/personal';
import { DiamondSparkle } from '../ui/EditorialPrimitives';

const DARK_SECTION_IDS = new Set(['projects', 'internships', 'certifications', 'contact']);

export default function Navbar({ activeSection }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const isDarkZone = DARK_SECTION_IDS.has(activeSection);

  const handleNavClick = (e, id) => {
    e.preventDefault();
    setMobileOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-400 ${
          scrolled
            ? isDarkZone
              ? 'bg-[#101010]/96 backdrop-blur-md border-b-[1.5px] border-[#C6AC7E]/65 shadow-[0_6px_24px_-12px_rgba(0,0,0,0.75)]'
              : 'bg-[#E9DFD0]/96 backdrop-blur-md border-b-[1.5px] border-[#A88955] shadow-[0_6px_24px_-14px_rgba(16,16,16,0.2)]'
            : 'bg-[#E9DFD0]/80 backdrop-blur-sm border-b border-[#A88955]/45'
        }`}
      >
        {/* Crisp luminous champagne-gold scroll progress line */}
        <motion.div
          style={{ scaleX: smoothProgress, transformOrigin: '0% 50%' }}
          className="absolute top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-[#B69A68] via-[#C6AC7E] to-[#B69A68] shadow-[0_0_8px_rgba(198,172,126,0.55)]"
        />

        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 h-16 sm:h-[74px] flex items-center justify-between gap-4">
          {/* Brand Monogram */}
          <a
            href="#hero"
            onClick={(e) => handleNavClick(e, 'hero')}
            className="flex items-center gap-3 group shrink-0"
          >
            <span
              className={`w-9 h-9 flex items-center justify-center border-[1.5px] font-editorial text-base font-semibold tracking-widest transition-all duration-300 group-hover:scale-105 ${
                scrolled && isDarkZone
                  ? 'border-[#C6AC7E] text-[#F5EFE5] bg-[#191817] group-hover:shadow-[0_0_10px_rgba(198,172,126,0.35)]'
                  : 'border-[#A88955] text-[#101010] bg-[#E3D6C4]/70 group-hover:border-[#101010]'
              }`}
            >
              {PERSONAL_INFO.monogram}
            </span>
            <div className="hidden sm:block leading-none">
              <span
                className={`block text-xs font-semibold uppercase tracking-[0.2em] transition-colors ${
                  scrolled && isDarkZone ? 'text-[#F5EFE5]' : 'text-[#101010]'
                }`}
              >
                {PERSONAL_INFO.shortName}
              </span>
              <span
                className={`block text-[10px] font-semibold tracking-[0.2em] uppercase mt-1 ${
                  scrolled && isDarkZone ? 'text-[#C6AC7E]' : 'text-[#8C6D3B]'
                }`}
              >
                AI &amp; Full-Stack
              </span>
            </div>
          </a>

          {/* Desktop Editorial Navigation */}
          <nav aria-label="Primary navigation" className="hidden xl:flex items-center gap-5">
            {NAV_SECTIONS.filter((item) => item.desktop !== false).map((item) => {
              const active =
                activeSection === item.id ||
                (item.id === 'beyond-academics' && activeSection === 'coding-profiles');
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => handleNavClick(e, item.id)}
                  className={`relative py-2 text-[11.5px] font-semibold uppercase tracking-[0.15em] whitespace-nowrap transition-all duration-250 group ${
                    active
                      ? scrolled && isDarkZone
                        ? 'text-[#C6AC7E]'
                        : 'text-[#101010]'
                      : scrolled && isDarkZone
                        ? 'text-[#E3D6C4] hover:text-[#F5EFE5]'
                        : 'text-[#2C251F] hover:text-[#101010]'
                  }`}
                >
                  {item.label}
                  {active ? (
                    <motion.span
                      layoutId="activeNavGoldLine"
                      transition={{ type: 'spring', stiffness: 320, damping: 30 }}
                      className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#C6AC7E] shadow-[0_0_8px_rgba(198,172,126,0.55)]"
                    />
                  ) : (
                    <span className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#B69A68] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-2.5 shrink-0">
            <a
              href={PERSONAL_INFO.resumeFile}
              download={PERSONAL_INFO.resumeFileName}
              className={`hidden md:inline-flex items-center gap-1.5 px-4 py-2 text-[11px] uppercase tracking-[0.18em] ${
                scrolled && isDarkZone ? 'btn-gold-primary' : 'btn-obsidian-primary'
              }`}
            >
              <Download className="w-3.5 h-3.5" />
              <span>Resume</span>
            </a>

            <a
              href={PERSONAL_INFO.resumeFile}
              target="_blank"
              rel="noreferrer"
              aria-label="Open Resume PDF in new tab"
              title="Open Resume PDF in new tab"
              className={`hidden md:inline-flex items-center justify-center p-2 ${
                scrolled && isDarkZone ? 'btn-outline-dark' : 'btn-outline-light'
              }`}
            >
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className={`xl:hidden inline-flex items-center gap-2 px-3.5 py-2 cursor-pointer ${
                scrolled && isDarkZone ? 'btn-outline-dark' : 'btn-outline-light'
              }`}
              aria-label="Open menu"
            >
              <span className="text-xs font-semibold uppercase tracking-[0.18em] hidden sm:inline">
                Menu
              </span>
              <Menu className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Luxury Full-Screen Mobile / Tablet Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 bg-[#101010] text-[#F5EFE5] flex flex-col"
          >
            <div className="px-6 sm:px-10 h-16 sm:h-[72px] flex items-center justify-between border-b border-[#B69A68]/25">
              <div className="flex items-center gap-3">
                <DiamondSparkle className="w-3 h-3 text-[#C6AC7E]" />
                <span className="label-micro text-[#C6AC7E]">Portfolio Index</span>
              </div>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="p-2 border-[0.75px] border-[#B69A68]/45 text-[#F5EFE5] hover:border-[#C6AC7E] cursor-pointer"
                aria-label="Close navigation menu"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 sm:px-12 py-8">
              <div className="max-w-xl mx-auto divide-y divide-[#B69A68]/20">
                {NAV_SECTIONS.map((item, idx) => {
                  const active = activeSection === item.id;
                  return (
                    <motion.a
                      key={item.id}
                      href={`#${item.id}`}
                      onClick={(e) => handleNavClick(e, item.id)}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.035, duration: 0.35 }}
                      className="flex items-baseline justify-between py-4 group"
                    >
                      <div className="flex items-baseline gap-4">
                        <span className="label-micro text-[#B69A68]">{item.number}</span>
                        <span
                          className={`font-editorial text-2xl sm:text-3xl font-light transition-colors ${
                            active ? 'text-[#C6AC7E]' : 'text-[#F5EFE5] group-hover:text-[#C6AC7E]'
                          }`}
                        >
                          {item.fullLabel}
                        </span>
                      </div>
                      {active && <span className="w-8 h-[1px] bg-[#C6AC7E]" />}
                    </motion.a>
                  );
                })}
              </div>
            </div>

            <div className="px-6 sm:px-10 py-5 border-t border-[#B69A68]/20 flex flex-wrap items-center justify-between gap-3 text-xs text-[#F5EFE5]/60">
              <span>{PERSONAL_INFO.fullName}</span>
              <div className="flex items-center gap-4">
                <a
                  href={PERSONAL_INFO.resumeFile}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#C6AC7E] uppercase tracking-[0.18em] text-[10.5px] hover:text-[#F5EFE5]"
                >
                  Open Resume ↗
                </a>
                <a
                  href={PERSONAL_INFO.resumeFile}
                  download={PERSONAL_INFO.resumeFileName}
                  className="text-[#F5EFE5] uppercase tracking-[0.18em] text-[10.5px] border-b border-[#B69A68]"
                >
                  Download PDF
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
