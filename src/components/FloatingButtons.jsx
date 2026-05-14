import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

function FloatingButtons() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShowTop(window.scrollY > 400);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* WhatsApp button */}
      <motion.a
        href="https://wa.me/919660066844"
        target="_blank"
        rel="noopener noreferrer"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1, type: "spring" }}
        whileHover={{ scale: 1.1 }}
        className="fixed bottom-6 right-6 z-50 bg-green-500 hover:bg-green-600 text-white w-14 h-14 rounded-full flex items-center justify-center shadow-lg text-2xl"
      >
        💬
      </motion.a>

      {/* Scroll to top button */}
      <AnimatePresence>
        {showTop && (
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            whileHover={{ scale: 1.1 }}
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="fixed bottom-24 right-6 z-50 bg-primary hover:bg-blue-800 text-white w-12 h-12 rounded-full flex items-center justify-center shadow-lg text-xl"
          >
            ↑
          </motion.button>
        )}
      </AnimatePresence>

      {/* Sticky bottom CTA bar (mobile only) */}
      <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-primary py-3 px-6 flex items-center justify-between shadow-lg">
        <p className="text-white text-sm font-medium">Get A Free Consultation</p>
        <button className="bg-accent text-white px-4 py-2 rounded-full text-xs font-bold">
          Grab Now →
        </button>
      </div>
    </>
  );
}

export default FloatingButtons;
