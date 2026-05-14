import { motion } from "framer-motion";

const blogs = [
  {
    title: "How NRIs Can Invest In Indian Stock Market (Complete 2026 Guide)",
    date: "May 11, 2026",
    tag: "#BINANCETAXINDIA",
  },
  {
    title: "LTCG & STCG For NRIs – Latest Tax Rules Explained (2026 Guide)",
    date: "May 8, 2026",
    tag: "#BINANCETAXINDIA",
  },
  {
    title: "Tax On Share Market Income For NRIs In India (Complete 2026 Guide)",
    date: "May 5, 2026",
    tag: "#BINANCETAXINDIA",
  },
];

function BlogSection() {
  return (
    <section className="py-16 px-6 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row justify-between items-start mb-10 gap-4"
        >
          <div>
            <h2 className="text-3xl font-bold text-gray-800">Blog & Articles</h2>
            <p className="text-primary font-medium mt-1">Stay Updated By Exploring Further Our Blogs</p>
          </div>
          <p className="text-gray-500 text-sm max-w-md leading-relaxed">
            Dive into insightful articles and expert advice on tax strategies, compliance updates, and financial planning tips.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {blogs.map((blog, i) => (
            <motion.div
              key={blog.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -6, boxShadow: "0 16px 32px rgba(0,0,0,0.1)" }}
              className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden cursor-pointer"
            >
              <div className="bg-primary h-40 flex items-center justify-center text-white text-4xl">
                📰
              </div>
              <div className="p-5">
                <h3 className="font-semibold text-gray-800 text-sm mb-3 leading-relaxed">{blog.title}</h3>
                <p className="text-accent text-xs font-semibold mb-3 hover:underline cursor-pointer">READ MORE »</p>
                <p className="text-gray-400 text-xs">{blog.date} · No Comments</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default BlogSection;