import { useState } from "react";
import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const allBlogs = [
  { id: 1, title: "How NRIs Can Invest In Indian Stock Market (Complete 2026 Guide)", date: "May 11, 2026", category: "Investment", readTime: "8 min read" },
  { id: 2, title: "LTCG & STCG For NRIs – Latest Tax Rules Explained (2026 Guide)", date: "May 8, 2026", category: "Tax", readTime: "6 min read" },
  { id: 3, title: "Tax On Share Market Income For NRIs In India (Complete 2026 Guide)", date: "May 5, 2026", category: "Tax", readTime: "7 min read" },
  { id: 4, title: "Complete Guide to GST Registration in India 2026", date: "Apr 28, 2026", category: "GST", readTime: "5 min read" },
  { id: 5, title: "Private Limited Company vs LLP: Which is Better for Your Startup?", date: "Apr 20, 2026", category: "Registration", readTime: "6 min read" },
  { id: 6, title: "FSSAI Registration: Who Needs It and How to Apply", date: "Apr 15, 2026", category: "License", readTime: "4 min read" },
  { id: 7, title: "Understanding TDS: A Complete Guide for Business Owners", date: "Apr 10, 2026", category: "Tax", readTime: "7 min read" },
  { id: 8, title: "Trademark Registration in India: Step by Step Process", date: "Apr 5, 2026", category: "IPR", readTime: "5 min read" },
  { id: 9, title: "ROC Compliance Checklist for Private Limited Companies 2026", date: "Mar 28, 2026", category: "Compliance", readTime: "6 min read" },
];

const categories = ["All", "Tax", "GST", "Registration", "License", "IPR", "Compliance", "Investment"];

function Blogs() {
  const [active, setActive] = useState("All");
  const [search, setSearch] = useState("");

  const filtered = allBlogs.filter((b) => {
    const matchCat = active === "All" || b.category === active;
    const matchSearch = b.title.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div>
      <Navbar />

      {/* Hero */}
      <section className="bg-primary py-20 px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl md:text-5xl font-black text-white mb-4">Blogs & Articles</h1>
          <p className="text-blue-200 text-lg max-w-xl mx-auto">
            Stay updated with the latest in tax, compliance, and business law
          </p>
        </motion.div>
      </section>

      <section className="py-16 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">

          {/* Search */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-8"
          >
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="🔍  Search articles..."
              className="w-full md:w-96 border border-gray-200 rounded-full px-6 py-3 text-sm outline-none focus:ring-2 focus:ring-primary transition bg-white"
            />
          </motion.div>

          {/* Category filters */}
          <div className="flex flex-wrap gap-3 mb-10">
            {categories.map((cat) => (
              <motion.button
                key={cat}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActive(cat)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition ${active === cat ? "bg-primary text-white" : "bg-white text-gray-600 border border-gray-200 hover:border-primary hover:text-primary"}`}
              >
                {cat}
              </motion.button>
            ))}
          </div>

          {/* Blog grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {filtered.map((blog, i) => (
              <motion.div
                key={blog.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                viewport={{ once: true }}
                whileHover={{ y: -6 }}
                className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden cursor-pointer"
              >
                <div className="bg-primary h-40 flex items-center justify-center text-4xl">
                  📰
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="bg-blue-50 text-primary text-xs font-semibold px-3 py-1 rounded-full">{blog.category}</span>
                    <span className="text-gray-400 text-xs">{blog.readTime}</span>
                  </div>
                  <h3 className="font-semibold text-gray-800 text-sm mb-3 leading-relaxed">{blog.title}</h3>
                  <div className="flex items-center justify-between">
                    <p className="text-gray-400 text-xs">{blog.date}</p>
                    <span className="text-accent text-xs font-semibold hover:underline">READ MORE »</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-16 text-gray-400">
              <p className="text-4xl mb-4">🔍</p>
              <p className="font-medium">No articles found. Try a different search!</p>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default Blogs;