import { motion } from "framer-motion";

const reasons = [
  { icon: "🏆", title: "Recognized by Startup India" },
  { icon: "📋", title: "ISO Certified (9001:2015)" },
  { icon: "🗺️", title: "25+ Branches Pan India" },
  { icon: "⚡", title: "Hassle Free Process" },
  { icon: "👨‍💼", title: "Trained & Professional Experts" },
  { icon: "💻", title: "Technology Integration" },
  { icon: "🤝", title: "Transparent Communication" },
  { icon: "✅", title: "Accuracy and Compliance" },
];

function WhyChooseUs() {
  return (
    <section className="py-16 px-6 bg-orange-50">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="flex-1 flex justify-center"
        >
          <div className="w-64 h-64 bg-primary rounded-full flex items-center justify-center text-8xl shadow-2xl">
            📊
          </div>
        </motion.div>

        <div className="flex-1">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-3xl font-bold text-gray-800 mb-8"
          >
            Why Choose Us?
          </motion.h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {reasons.map((r, i) => (
              <motion.div
                key={r.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.1 }}
                className="flex flex-col items-center text-center gap-2 cursor-pointer"
              >
                <span className="text-4xl">{r.icon}</span>
                <p className="text-sm text-gray-600 font-medium">{r.title}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;
