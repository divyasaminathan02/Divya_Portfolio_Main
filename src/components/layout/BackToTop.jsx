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
          className="fixed bottom-6 right-5 sm:right-7 z-30 w-11 h-11 rounded-[4px] bg-[#201C19] text-[#D6B875] border-[1.5px] border-[#D6B875] shadow-[0_10px_28px_-10px_rgba(0,0,0,0.75)] hover:bg-[#D6B875] hover:text-[#121110] hover:-translate-y-0.5 flex items-center justify-center transition-all duration-300 cursor-pointer"
        >
          <ArrowUp className="w-4 h-4 stroke-[2.2]" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
