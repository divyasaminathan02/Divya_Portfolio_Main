import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion';
import { Menu, X, Download, ArrowUpRight } from 'lucide-react';
import { NAV_SECTIONS } from '../../data/navigation';
import { PERSONAL_INFO } from '../../data/personal';
import { DiamondSparkle } from '../ui/EditorialPrimitives';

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
    const onScroll = () => setScrolled(window.scrollY > 28);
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
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-[#E3D6C4]/96 backdrop-blur-md border-b-[1.5px] border-[#C6AC7E] shadow-[0_10px_28px_-16px_rgba(84,38,56,0.26)]'
            : 'bg-[#E3D6C4]/95 backdrop-blur-sm border-b-[1.5px] border-[#C6AC7E] shadow-[0_6px_20px_-14px_rgba(84,38,56,0.18)]'
        }`}
      >
        {/* Subtle champagne-gold reading progress line */}
        <motion.div
          style={{ scaleX: smoothProgress, transformOrigin: '0% 50%' }}
          className="absolute top-0 left-0 right-0 h-[2px] bg-[#C6AC7E]"
        />

        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 h-16 sm:h-[74px] flex items-center justify-between gap-4">
          {/* Brand Monogram */}
          <a
            href="#hero"
            onClick={(e) => handleNavClick(e, 'hero')}
            className="flex items-center gap-3 group shrink-0"
          >
            <span className="w-9 h-9 rounded-[4px] flex items-center justify-center border-[1.5px] border-[#C6AC7E] text-[#542638] bg-[#E9DFD0]/80 font-editorial text-base font-semibold tracking-widest group-hover:border-[#713448] group-hover:text-[#713448] transition-all duration-300">
              {PERSONAL_INFO.monogram}
            </span>
            <div className="hidden sm:block leading-none">
              <span className="block text-[12.5px] font-semibold uppercase tracking-[0.18em] text-[#542638] group-hover:text-[#713448] transition-colors">
                {PERSONAL_INFO.shortName}
              </span>
              <span className="block text-[10.5px] font-semibold tracking-[0.18em] uppercase mt-1 text-[#542638]/85 group-hover:text-[#713448] transition-colors">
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
                  className={`relative py-2 text-[12px] font-semibold uppercase tracking-[0.14em] whitespace-nowrap transition-colors duration-250 group ${
                    active
                      ? 'text-[#542638]'
                      : 'text-[#542638] hover:text-[#713448]'
                  }`}
                >
                  {item.label}
                  {active ? (
                    <motion.span
                      layoutId="activeNavGoldLine"
                      transition={{ type: 'spring', stiffness: 320, damping: 30 }}
                      className="absolute left-0 right-0 -bottom-0.5 h-[2.5px] bg-[#C6AC7E]"
                    />
                  ) : (
                    <span className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#C6AC7E] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-2 shrink-0">
            <a
              href={PERSONAL_INFO.resumeFile}
              download={PERSONAL_INFO.resumeFileName}
              className="hidden md:inline-flex items-center gap-1.5 px-4 py-2 rounded-[4px] bg-[#542638] text-[#F5EFE5] border-[1.5px] border-[#542638] text-[11px] font-semibold uppercase tracking-[0.18em] shadow-[0_6px_16px_-10px_rgba(84,38,56,0.45)] hover:bg-[#713448] hover:border-[#C6AC7E] hover:-translate-y-0.5 transition-all duration-300"
            >
              <Download className="w-3.5 h-3.5 text-[#F5EFE5]" />
              <span>Resume</span>
            </a>

            <a
              href={PERSONAL_INFO.resumeFile}
              target="_blank"
              rel="noreferrer"
              aria-label="Open Resume PDF in new tab"
              title="Open Resume PDF in new tab"
              className="hidden md:inline-flex items-center justify-center p-2 rounded-[4px] bg-transparent text-[#542638] border-[1.5px] border-[#542638] hover:border-[#C6AC7E] hover:bg-[#C6AC7E]/20 hover:-translate-y-0.5 transition-all duration-300"
            >
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="xl:hidden inline-flex items-center gap-2 px-3.5 py-2 rounded-[4px] bg-transparent text-[#542638] border-[1.5px] border-[#542638] hover:border-[#C6AC7E] hover:bg-[#C6AC7E]/20 transition-all duration-300 cursor-pointer"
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
            transition={{ duration: 0.28 }}
            className="fixed inset-0 z-50 bg-[#40202E] text-[#F5EFE5] flex flex-col"
          >
            <div className="px-6 sm:px-10 h-16 sm:h-[74px] flex items-center justify-between border-b border-[#C6AC7E]/50">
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
              <div className="max-w-xl mx-auto divide-y divide-[#C6AC7E]/30">
                {NAV_SECTIONS.map((item, idx) => {
                  const active = activeSection === item.id;
                  return (
                    <motion.a
                      key={item.id}
                      href={`#${item.id}`}
                      onClick={(e) => handleNavClick(e, item.id)}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.03, duration: 0.3 }}
                      className="flex items-baseline justify-between py-4 group"
                    >
                      <div className="flex items-baseline gap-4">
                        <span className="label-micro text-[#C6AC7E]">{item.number}</span>
                        <span
                          className={`font-editorial text-2xl sm:text-3xl font-normal transition-colors ${
                            active ? 'text-[#D2B77F]' : 'text-[#F5EFE5] group-hover:text-[#D2B77F]'
                          }`}
                        >
                          {item.fullLabel}
                        </span>
                      </div>
                      {active && <span className="w-8 h-[1.5px] bg-[#D2B77F]" />}
                    </motion.a>
                  );
                })}
              </div>
            </div>

            <div className="px-6 sm:px-10 py-5 border-t border-[#C6AC7E]/30 flex flex-wrap items-center justify-between gap-3 text-xs text-[#E9DFD0]">
              <span>{PERSONAL_INFO.fullName}</span>
              <div className="flex items-center gap-4">
                <a
                  href={PERSONAL_INFO.resumeFile}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#D2B77F] uppercase tracking-[0.18em] text-[11px] hover:text-[#F5EFE5]"
                >
                  Open Resume ↗
                </a>
                <a
                  href={PERSONAL_INFO.resumeFile}
                  download={PERSONAL_INFO.resumeFileName}
                  className="text-[#F5EFE5] uppercase tracking-[0.18em] text-[11px] border-b border-[#C6AC7E]"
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
