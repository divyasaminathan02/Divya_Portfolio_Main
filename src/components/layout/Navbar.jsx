import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion';
import { Menu, X, Download, ArrowUpRight } from 'lucide-react';
import { NAV_SECTIONS } from '../../data/navigation';
import { PERSONAL_INFO } from '../../data/personal';
import { DiamondSparkle } from '../ui/EditorialPrimitives';

const DARK_SECTION_IDS = new Set([
  'projects',
  'hackathons',
  'expertise',
  'coding-profiles',
  'contact',
]);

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
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-350 ${
          scrolled
            ? isDarkZone
              ? 'bg-[#3F1828]/96 backdrop-blur-md border-b-[1.5px] border-[#C6AC7E]/80 shadow-[0_8px_28px_-12px_rgba(36,21,26,0.65)]'
              : 'bg-[#E9DFD0]/96 backdrop-blur-md border-b-[1.5px] border-[#B69A68] shadow-[0_8px_24px_-14px_rgba(84,31,50,0.2)]'
            : 'bg-[#E9DFD0]/90 backdrop-blur-sm border-b border-[#B69A68]/65'
        }`}
      >
        {/* Crisp luminous champagne-gold scroll progress line */}
        <motion.div
          style={{ scaleX: smoothProgress, transformOrigin: '0% 50%' }}
          className="absolute top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-[#B69A68] via-[#D2B77F] to-[#B69A68] shadow-[0_0_10px_rgba(210,183,127,0.6)]"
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
                  ? 'border-[#D2B77F] text-[#F5EFE5] bg-[#541F32] shadow-[0_0_10px_rgba(198,172,126,0.24)]'
                  : 'border-[#B69A68] text-[#541F32] bg-[#F5EFE5] group-hover:border-[#541F32]'
              }`}
            >
              {PERSONAL_INFO.monogram}
            </span>
            <div className="hidden sm:block leading-none">
              <span
                className={`block text-[12.5px] font-semibold uppercase tracking-[0.18em] transition-colors ${
                  scrolled && isDarkZone ? 'text-[#F5EFE5]' : 'text-[#541F32]'
                }`}
              >
                {PERSONAL_INFO.shortName}
              </span>
              <span
                className={`block text-[10.5px] font-semibold tracking-[0.18em] uppercase mt-1 ${
                  scrolled && isDarkZone ? 'text-[#D2B77F]' : 'text-[#713448]'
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
                  className={`relative py-2 text-[12px] font-semibold uppercase tracking-[0.14em] whitespace-nowrap transition-all duration-300 group ${
                    active
                      ? scrolled && isDarkZone
                        ? 'text-[#D2B77F]'
                        : 'text-[#541F32]'
                      : scrolled && isDarkZone
                        ? 'text-[#E9DFD0] hover:text-[#F5EFE5]'
                        : 'text-[#393036] hover:text-[#541F32]'
                  }`}
                >
                  {item.label}
                  {active ? (
                    <motion.span
                      layoutId="activeNavGoldLine"
                      transition={{ type: 'spring', stiffness: 320, damping: 30 }}
                      className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#C6AC7E] shadow-[0_0_10px_rgba(198,172,126,0.55)]"
                    />
                  ) : (
                    <span
                      className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300 ${
                        scrolled && isDarkZone ? 'bg-[#D2B77F]' : 'bg-[#713448]'
                      }`}
                    />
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
            className="fixed inset-0 z-50 bg-[#3F1828] text-[#F5EFE5] flex flex-col"
          >
            <div className="px-6 sm:px-10 h-16 sm:h-[74px] flex items-center justify-between border-b-[1.5px] border-[#D2B77F]/55">
              <div className="flex items-center gap-3">
                <DiamondSparkle className="w-3.5 h-3.5 text-[#D2B77F]" />
                <span className="label-micro text-[#D2B77F]">Portfolio Index</span>
              </div>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="p-2 btn-outline-dark cursor-pointer"
                aria-label="Close navigation menu"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 sm:px-12 py-8">
              <div className="max-w-xl mx-auto divide-y divide-[#D2B77F]/35">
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
