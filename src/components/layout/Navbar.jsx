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
            ? 'bg-[#171412]/96 backdrop-blur-md border-b border-[#D8BD83]/45 shadow-[0_12px_30px_-14px_rgba(0,0,0,0.9)]'
            : 'bg-[#171412]/88 backdrop-blur-sm border-b border-[#B08A4D]/35'
        }`}
      >
        {/* Metallic champagne-gold reading progress rule */}
        <motion.div
          style={{ scaleX: smoothProgress, transformOrigin: '0% 50%' }}
          className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#9E7942] via-[#F0DDA7] to-[#D8BD83]"
        />

        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 h-16 sm:h-[74px] flex items-center justify-between gap-4">
          {/* Gold-Outlined Brand Monogram with Burgundy-to-Espresso Gradient */}
          <a
            href="#hero"
            onClick={(e) => handleNavClick(e, 'hero')}
            className="flex items-center gap-3 group shrink-0"
          >
            <span className="w-9 h-9 rounded-[4px] flex items-center justify-center border-[1.25px] border-[#E4C77E] text-[#F4EBD9] surface-burgundy-bronze font-editorial text-base font-semibold tracking-widest group-hover:border-[#F0DDA7] group-hover:text-[#F0DDA7] group-hover:shadow-[0_0_16px_rgba(240,221,167,0.28)] transition-all duration-300">
              {PERSONAL_INFO.monogram}
            </span>
            <div className="hidden sm:block leading-none">
              <span className="block text-[12.5px] font-semibold uppercase tracking-[0.18em] text-[#F4EBD9] group-hover:text-[#F0DDA7] transition-colors">
                {PERSONAL_INFO.shortName}
              </span>
              <span className="block text-[10.5px] font-semibold tracking-[0.18em] uppercase mt-1 text-[#E4C77E]">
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
                      ? 'text-[#F0DDA7]'
                      : 'text-[#F4EBD9] hover:text-[#E4C77E]'
                  }`}
                >
                  {item.label}
                  {active ? (
                    <motion.span
                      layoutId="activeNavGoldLine"
                      transition={{ type: 'spring', stiffness: 320, damping: 30 }}
                      className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-gradient-to-r from-[#B08A4D] via-[#F0DDA7] to-[#D8BD83]"
                    />
                  ) : (
                    <span className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-gradient-to-r from-[#B08A4D] via-[#E4C77E] to-[#D8BD83] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right Controls — Premium Gold Resume CTA & Gold-Outlined External PDF Link */}
          <div className="flex items-center gap-2 shrink-0">
            <a
              href={PERSONAL_INFO.resumeFile}
              download={PERSONAL_INFO.resumeFileName}
              className="hidden md:inline-flex items-center gap-1.5 px-4 py-2 text-[11px] uppercase tracking-[0.18em] btn-gold-primary"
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
              className="hidden md:inline-flex items-center justify-center p-2 btn-outline-dark"
            >
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="xl:hidden inline-flex items-center gap-2 px-3.5 py-2 btn-outline-dark cursor-pointer"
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

      {/* Luxury Royal Black Full-Screen Mobile / Tablet Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            className="fixed inset-0 z-50 surface-obsidian-luxury text-[#F4EBD9] flex flex-col"
          >
            <div className="px-6 sm:px-10 h-16 sm:h-[74px] flex items-center justify-between border-b border-[#D8BD83]/45">
              <div className="flex items-center gap-3">
                <DiamondSparkle className="w-3.5 h-3.5 text-[#F0DDA7]" />
                <span className="label-micro text-[#E4C77E]">Portfolio Index</span>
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
              <div className="max-w-xl mx-auto divide-y divide-[#B08A4D]/30">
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
                        <span className="label-micro text-[#D8BD83]">{item.number}</span>
                        <span
                          className={`font-editorial text-2xl sm:text-3xl font-medium transition-colors ${
                            active ? 'text-[#F0DDA7]' : 'text-[#F4EBD9] group-hover:text-[#E4C77E]'
                          }`}
                        >
                          {item.fullLabel}
                        </span>
                      </div>
                      {active && <span className="w-8 h-[1.5px] bg-gradient-to-r from-[#B08A4D] to-[#F0DDA7]" />}
                    </motion.a>
                  );
                })}
              </div>
            </div>

            <div className="px-6 sm:px-10 py-5 border-t border-[#B08A4D]/35 flex flex-wrap items-center justify-between gap-3 text-xs text-[#CDBFA9]">
              <span>{PERSONAL_INFO.fullName}</span>
              <div className="flex items-center gap-4">
                <a
                  href={PERSONAL_INFO.resumeFile}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#E4C77E] uppercase tracking-[0.18em] text-[11px] hover:text-[#F0DDA7]"
                >
                  Open Resume ↗
                </a>
                <a
                  href={PERSONAL_INFO.resumeFile}
                  download={PERSONAL_INFO.resumeFileName}
                  className="text-[#F4EBD9] uppercase tracking-[0.18em] text-[11px] border-b border-[#E4C77E]"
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
