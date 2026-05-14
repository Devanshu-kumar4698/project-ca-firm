import { motion } from "framer-motion";

function CTABanner() {
  return (
    <section className="bg-primary py-12 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <motion.h2
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-2xl md:text-3xl font-bold text-white"
        >
          Start Your Journey To Better Business
        </motion.h2>
        <motion.button
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-accent hover:bg-orange-600 text-white font-bold px-8 py-3 rounded-full transition whitespace-nowrap"
        >
          GET OUR SERVICES NOW
        </motion.button>
      </div>
    </section>
  );
}

export default CTABanner;