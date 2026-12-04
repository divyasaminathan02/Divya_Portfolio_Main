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
          className="fixed bottom-6 right-6 z-30 w-11 h-11 bg-[#101010]/95 text-[#F5EFE5] border-[0.75px] border-[#B69A68]/65 hover:border-[#C6AC7E] hover:shadow-[0_0_20px_rgba(182,154,104,0.22)] flex items-center justify-center transition-all cursor-pointer"
        >
          <ArrowUp className="w-4 h-4 text-[#C6AC7E]" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
