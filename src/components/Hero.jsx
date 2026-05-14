import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const slides = [
  {
    tag: "CA INDIA CONSULTANCY",
    heading: "Let's Create",
    highlight: "Your Own Brand",
    sub: "Expert CA services for startups, businesses & individuals across India.",
  },
  {
    tag: "TAX SAVINGS",
    heading: "Save Your Tax",
    highlight: "Maximize Savings",
    sub: "Strategic tax planning that puts more money back in your pocket.",
  },
  {
    tag: "FAST REGISTRATION",
    heading: "Incorporate Your Company",
    highlight: "In Just 3 Days",
    sub: "Hassle-free company registration with end-to-end expert support.",
  },
];

const partners = ["IndiaMART", "Azim Premji", "Ujjivan", "OLA", "CEAT", "JustDial", "Zoomcar", "IIFL", "Marriott", "Tata AIG"];

function Hero() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setCurrent((prev) => (prev + 1) % slides.length), 4000);
    return () => clearInterval(timer);
  }, []);

  const slide = slides[current];

  return (
    <section className="bg-gradient-to-br from-blue-50 via-white to-orange-50 pt-16 pb-0 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-10 pb-16">

        {/* Left text */}
        <div className="flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -25 }}
              transition={{ duration: 0.45 }}
            >
              <span className="bg-primary text-white text-xs font-bold px-4 py-1 rounded-full mb-5 inline-block tracking-wider">
                {slide.tag}
              </span>

              <h1 className="text-5xl md:text-6xl font-black text-gray-800 leading-tight mb-2">
                {slide.heading}
              </h1>
              <h2 className="text-5xl md:text-6xl font-black text-primary mb-4 leading-tight">
                {slide.highlight}
              </h2>
              <p className="text-gray-500 text-base mb-8 max-w-md leading-relaxed">
                {slide.sub}
              </p>
            </motion.div>
          </AnimatePresence>

          <div className="flex items-center gap-4">
  <motion.button
    whileHover={{ scale: 1.05, boxShadow: "0 8px 30px rgba(26,95,168,0.3)" }}
    whileTap={{ scale: 0.95 }}
    className="bg-primary text-white px-8 py-3 rounded-full font-semibold text-base transition-all whitespace-nowrap"
  >
    Get A Free Consultation →
  </motion.button>
  <motion.button
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.95 }}
    className="hidden md:block border-2 border-primary text-primary px-6 py-3 rounded-full font-semibold text-base transition-all hover:bg-primary hover:text-white whitespace-nowrap"
  >
    Our Services
  </motion.button>
</div>

          {/* Dots */}
          <div className="flex gap-2 mt-8">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`transition-all duration-300 rounded-full ${i === current ? "bg-primary w-8 h-3" : "bg-gray-300 w-3 h-3"}`}
              />
            ))}
          </div>
        </div>

        {/* Right illustration */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
          className="flex-1 flex justify-center"
        >
          <div className="relative w-80 h-80 md:w-96 md:h-96">
            {/* Main card */}
            <div className="w-full h-full bg-primary rounded-3xl flex items-center justify-center shadow-2xl overflow-hidden">
              <div className="text-center text-white p-8">
                <div className="text-7xl mb-4">🏛️</div>
                <p className="text-2xl font-black mb-1">CA India</p>
                <p className="text-blue-200 text-sm">Your Dream, Our Moto</p>
              </div>
            </div>
            {/* Floating badge 1 */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ repeat: Infinity, duration: 3 }}
              className="absolute -top-4 -right-4 bg-white rounded-2xl shadow-lg px-4 py-3 flex items-center gap-2"
            >
              <span className="text-green-500 text-lg">✅</span>
              <div>
                <p className="text-xs font-bold text-gray-800">ISO Certified</p>
                <p className="text-xs text-gray-400">9001:2015</p>
              </div>
            </motion.div>
            {/* Floating badge 2 */}
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 3, delay: 1 }}
              className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-lg px-4 py-3 flex items-center gap-2"
            >
              <span className="text-accent text-lg">⭐</span>
              <div>
                <p className="text-xs font-bold text-gray-800">10,000+ Clients</p>
                <p className="text-xs text-gray-400">Pan India</p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Partner logos carousel */}
      <div className="border-t border-gray-100 py-8 bg-white">
        <p className="text-center text-gray-400 text-sm mb-6 font-medium">
          Trusted by <span className="font-bold text-gray-600">200+</span> companies across India
        </p>
        <div className="overflow-hidden relative">
          <motion.div
            animate={{ x: ["0%", "-50%"] }}
            transition={{ repeat: Infinity, duration: 8, ease: "linear" }}
            className="flex gap-12 items-center whitespace-nowrap"
          >
            {[...partners, ...partners].map((p, i) => (
              <span
                key={i}
                className="text-gray-300 font-bold text-lg hover:text-gray-400 transition cursor-pointer flex-shrink-0"
              >
                {p}
              </span>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
