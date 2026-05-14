import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
    FaSearch,
    FaBars,
    FaTimes,
    FaChevronDown,
    FaBuilding,
    FaFileAlt,
    FaShieldAlt,
    FaCalculator,
    FaBook,
    FaPhone,
    FaInfoCircle,
    FaNewspaper,
    FaFacebook,
    FaTwitter,
    FaInstagram,
    FaLinkedin,
    FaYoutube,
  } from "react-icons/fa";

import { navLinks } from "../data/services";

function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

const categoryIcons = {
  "Company Registration": <FaBuilding size={14} />,
  "License & Certification": <FaShieldAlt size={14} />,
  "Trademark & IPR": <FaFileAlt size={14} />,
  "Tax & GST": <FaCalculator size={14} />,
  "ROC Compliances & Filings": <FaBook size={14} />,
};

const socialLinks = [
    { href: "https://facebook.com", icon: <FaFacebook size={14} /> },
    { href: "https://twitter.com", icon: <FaTwitter size={14} /> },
    { href: "https://instagram.com", icon: <FaInstagram size={14} /> },
    { href: "https://linkedin.com", icon: <FaLinkedin size={14} /> },
    { href: "https://youtube.com", icon: <FaYoutube size={14} /> },
  ];

  function SearchBar() {
    const [open, setOpen] = useState(false);
    const [query, setQuery] = useState("");
    const [results, setResults] = useState([]);
  
    const allServices = navLinks.flatMap((nav) =>
      nav.items.map((item) => ({ label: item, category: nav.title }))
    );
  
    const handleSearch = (e) => {
      const val = e.target.value;
      setQuery(val);
      if (val.trim() === "") { setResults([]); return; }
      setResults(
        allServices.filter((s) =>
          s.label.toLowerCase().includes(val.toLowerCase())
        ).slice(0, 6)
      );
    };
  
    return (
      <div className="relative">
        {/* Direct input — no button */}
        <div className="flex items-center gap-2 bg-blue-50 hover:bg-blue-100 text-primary px-4 py-2 rounded-full transition cursor-text"
          onClick={() => setOpen(true)}
        >
          <FaSearch size={15} className="text-primary flex-shrink-0" />
          <input
            value={query}
            onChange={handleSearch}
            onFocus={() => setOpen(true)}
            placeholder="Search services..."
            className="bg-transparent text-sm outline-none text-gray-700 placeholder-primary font-medium w-40 cursor-text"
          />
          {query && (
            <button onClick={(e) => { e.stopPropagation(); setQuery(""); setResults([]); setOpen(false); }}>
              <FaTimes size={14} className="text-gray-400 hover:text-gray-600" />
            </button>
          )}
        </div>
  
        <AnimatePresence>
          {open && (
            <>
              <div className="fixed inset-0 z-40" onClick={() => { setOpen(false); setQuery(""); setResults([]); }} />
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.97 }}
                transition={{ duration: 0.2 }}
                className="absolute left-0 top-12 w-96 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden z-50"
              >
                {results.length > 0 && (
                  <div className="max-h-72 overflow-y-auto divide-y divide-gray-50">
                    {results.map((r) => (
                      <Link
                        key={r.label}
                        to={`/service/${slugify(r.label)}`}
                        onClick={() => { setOpen(false); setQuery(""); setResults([]); }}
                        className="flex items-center gap-3 px-4 py-3 hover:bg-blue-50 transition"
                      >
                        <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center text-primary flex-shrink-0">
                          {categoryIcons[r.category]}
                        </div>
                        <div>
                          <p className="text-sm font-medium text-gray-800">{r.label}</p>
                          <p className="text-xs text-gray-400">{r.category}</p>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
  
                {query && results.length === 0 && (
                  <div className="px-4 py-8 text-center">
                    <FaSearch size={28} className="text-gray-200 mx-auto mb-2" />
                    <p className="text-sm text-gray-400">No services found for "{query}"</p>
                  </div>
                )}
  
                {!query && (
                  <div className="p-4">
                    <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider mb-3">Popular Services</p>
                    <div className="space-y-1">
                      {["GST Registration", "Private Limited Company", "Trademark Registration", "FSSAI Registration"].map((s) => (
                        <Link
                          key={s}
                          to={`/service/${slugify(s)}`}
                          onClick={() => { setOpen(false); setQuery(""); }}
                          className="flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-blue-50 transition"
                        >
                          <div className="w-7 h-7 bg-blue-50 rounded-lg flex items-center justify-center text-primary">
                            <FaSearch size={13} />
                          </div>
                          <span className="text-sm text-gray-600">{s}</span>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    );
  }
function Navbar() {
  const [openDropdown, setOpenDropdown] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    return () =>
      window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`sticky top-0 z-50 bg-white transition-all duration-300 ${
        scrolled ? "shadow-lg" : "shadow-sm"
      }`}
    >
      {/* Announcement bar */}
      <AnimatePresence>
        {!scrolled && (
       <motion.div
       initial={{ height: "auto", opacity: 1 }}
       exit={{ height: 0, opacity: 0 }}
       transition={{ duration: 0.3 }}
       className="bg-primary text-white text-sm py-2 px-6 overflow-hidden flex items-center justify-between"
     >
       {/* Left empty space for balance */}
       <div className="hidden lg:block w-32"></div>
     
       {/* Centered Text */}
       <p className="text-center flex-1 px-4">
         Professional tax is mandatory in your state! Avoid penalties.{" "}
         <span className="text-accent font-semibold cursor-pointer hover:underline">
           Apply Now
         </span>
       </p>
     
       {/* Social Icons - Pushed to Right */}
       <div className="hidden md:flex items-center gap-2">
         {socialLinks.map((s, i) => (
           <a
             key={i}
             href={s.href}
             target="_blank"
             rel="noopener noreferrer"
             className="w-7 h-7 rounded-full bg-white bg-opacity-20 hover:bg-opacity-40 flex items-center justify-center text-white transition"
           >
             {s.icon}
           </a>
         ))}
       </div>
     </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link
          to="/"
          className="text-2xl font-bold text-primary flex-shrink-0"
        >
          CA <span className="text-accent">India</span>
        </Link>

        {/* Search */}
        <div className="hidden md:block flex-1 max-w-sm">
          <SearchBar />
        </div>

        {/* Hamburger */}
        <button
          className="md:hidden text-primary"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
        </button>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-1">
          {/* Services mega dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown("services")}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button
              className={`flex items-center gap-1.5 text-sm font-medium px-3 py-2 rounded-lg transition-all ${
                openDropdown === "services"
                  ? "bg-blue-50 text-primary"
                  : "text-gray-700 hover:text-primary hover:bg-blue-50"
              }`}
            >
              <FaBuilding size={15} />

              Services

              <FaChevronDown
                size={13}
                className={`transition-transform ${
                  openDropdown === "services"
                    ? "rotate-180"
                    : ""
                }`}
              />
            </button>

            <AnimatePresence>
              {openDropdown === "services" && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.2 }}
                  className="absolute top-full right-0 bg-white shadow-2xl rounded-2xl w-[680px] p-6 z-50 border-t-4 border-primary grid grid-cols-3 gap-6"
                >
                  {navLinks.map((nav) => (
                    <div key={nav.title}>
                      <div className="flex items-center gap-2 mb-3">
                        <span className="text-primary">
                          {categoryIcons[nav.title]}
                        </span>

                        <p className="text-primary font-bold text-xs uppercase tracking-wider">
                          {nav.title}
                        </p>
                      </div>

                      {nav.items.slice(0, 5).map((item) => (
                        <Link
                          key={item}
                          to={`/service/${slugify(item)}`}
                          className="block py-1 text-xs text-gray-500 hover:text-primary hover:translate-x-1 transition-all"
                          onClick={() =>
                            setOpenDropdown(null)
                          }
                        >
                          → {item}
                        </Link>
                      ))}
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {[
            {
              label: "About",
              path: "/about",
              icon: <FaInfoCircle size={15} />,
            },
            {
              label: "Blogs",
              path: "/blogs",
              icon: <FaNewspaper size={15} />,
            },
          ].map((link) => (
            <Link
              key={link.label}
              to={link.path}
              className={`flex items-center gap-1.5 text-sm font-medium px-3 py-2 rounded-lg transition-all ${
                location.pathname === link.path
                  ? "text-primary bg-blue-50"
                  : "text-gray-700 hover:text-primary hover:bg-blue-50"
              }`}
            >
              {link.icon}
              {link.label}
            </Link>
          ))}

          <Link to="/contact" className="ml-1">
            <motion.button
              whileHover={{
                scale: 1.05,
                boxShadow:
                  "0 4px 20px rgba(244,121,32,0.4)",
              }}
              whileTap={{ scale: 0.95 }}
              className="bg-accent text-white px-5 py-2 rounded-full text-sm font-semibold flex items-center gap-2"
            >
              <FaPhone size={14} />
              Get Free Consultation
            </motion.button>
          </Link>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t overflow-hidden"
          >
            <div className="px-4 pb-4 pt-2">
              <div className="mb-3">
                <SearchBar />
              </div>

              {navLinks.map((nav) => (
                <div key={nav.title} className="mb-2">
                  <button
                    className="w-full text-left font-semibold text-primary py-2 border-b text-sm flex items-center justify-between"
                    onClick={() =>
                      setOpenDropdown(
                        openDropdown === nav.title
                          ? null
                          : nav.title
                      )
                    }
                  >
                    <span className="flex items-center gap-2">
                      {categoryIcons[nav.title]}
                      {nav.title}
                    </span>

                    <FaChevronDown
                      size={14}
                      className={`transition-transform ${
                        openDropdown === nav.title
                          ? "rotate-180"
                          : ""
                      }`}
                    />
                  </button>

                  <AnimatePresence>
                    {openDropdown === nav.title && (
                      <motion.div
                        initial={{
                          opacity: 0,
                          height: 0,
                        }}
                        animate={{
                          opacity: 1,
                          height: "auto",
                        }}
                        exit={{
                          opacity: 0,
                          height: 0,
                        }}
                        className="pl-3 mt-1 space-y-1 overflow-hidden"
                      >
                        {nav.items.map((item) => (
                          <Link
                            key={item}
                            to={`/service/${slugify(item)}`}
                            className="block text-sm text-gray-600 hover:text-primary py-1"
                            onClick={() =>
                              setMenuOpen(false)
                            }
                          >
                            → {item}
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}

              <div className="flex flex-col gap-2 mt-3">
                {[
                  {
                    label: "About",
                    path: "/about",
                    icon: <FaInfoCircle size={15} />,
                  },
                  {
                    label: "Blogs",
                    path: "/blogs",
                    icon: <FaNewspaper size={15} />,
                  },
                ].map((link) => (
                  <Link
                    key={link.label}
                    to={link.path}
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center gap-2 text-sm font-medium text-gray-700 py-2"
                  >
                    {link.icon}
                    {link.label}
                  </Link>
                ))}

                {/* Social icons mobile */}
                <div className="flex gap-3 py-2">
                  {socialLinks.map((s, i) => (
                    <a
                      key={i}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white transition hover:bg-blue-800"
                    >
                      {s.icon}
                    </a>
                  ))}
                </div>

                <Link
                  to="/contact"
                  onClick={() => setMenuOpen(false)}
                >
                  <button className="w-full bg-accent text-white py-2 rounded-full text-sm font-semibold mt-2 flex items-center justify-center gap-2">
                    <FaPhone size={14} />
                    Get Free Consultation
                  </button>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

export default Navbar;