import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUp } from 'lucide-react';

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 520);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 14 }}
          transition={{ duration: 0.3 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
          className="fixed bottom-6 right-5 sm:right-7 z-30 w-11 h-11 rounded-[4px] surface-espresso text-[#F0DDA7] border-[1.25px] border-[#E4C77E] shadow-[0_10px_28px_-10px_rgba(0,0,0,0.8)] hover:shadow-[0_0_18px_rgba(240,221,167,0.34)] hover:border-[#F0DDA7] hover:-translate-y-0.5 flex items-center justify-center transition-all duration-300 cursor-pointer"
        >
          <ArrowUp className="w-4 h-4 stroke-[2.2]" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
