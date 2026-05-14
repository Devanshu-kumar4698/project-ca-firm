import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const testimonials = [
  {
    name: "Kartavya Harwani",
    review: "CA India Consultancy is unparalleled in Jaipur. Their professionalism shines through in every interaction. From seamless tax filings to comprehensive financial planning, they deliver excellence.",
    stars: 5,
  },
  {
    name: "Laksh",
    review: "Experience the difference with CA India Consultancy. Whether you're starting a new venture or seeking ROC advisory, their expertise and personalized approach make them the ideal partner for success.",
    stars: 5,
  },
  {
    name: "Lakshay Motwani",
    review: "When it comes to company incorporation, CA India Consultancy stands out. Their streamlined process and attention to detail make them the top choice for entrepreneurs.",
    stars: 5,
  },
];

function Testimonials() {
  return (
    <section className="py-16 px-6 bg-white">
      <div className="max-w-7xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl font-bold text-gray-800 mb-2">Testimonial</h2>
          <p className="text-gray-500 mb-10">Real Reviews from Our Clients About Tangible Results</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              viewport={{ once: true }}
              whileHover={{ y: -6 }}
              className={`rounded-2xl p-6 text-left transition ${i === 1 ? "bg-primary text-white" : "bg-white border border-gray-200 shadow-sm"}`}
            >
              <div className="text-4xl font-bold mb-4 text-accent">"</div>
              <p className={`text-sm leading-relaxed mb-6 ${i === 1 ? "text-blue-100" : "text-gray-600"}`}>{t.review}</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center text-white font-bold">
                  {t.name[0]}
                </div>
                <div>
                  <p className={`font-semibold text-sm ${i === 1 ? "text-white" : "text-primary"}`}>{t.name}</p>
                  <div className="flex gap-1 text-yellow-400 text-xs">{"★".repeat(t.stars)}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;