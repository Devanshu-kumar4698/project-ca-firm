import { Link } from "react-router-dom";
import { navLinks } from "../data/services";

function slugify(text) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

function Footer() {
  return (
    <footer className="bg-primary text-white pt-14 pb-6">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* About */}
        <div>
          <h3 className="text-xl font-bold mb-3">
            CA <span className="text-accent">India</span>
          </h3>
          <p className="text-blue-200 text-sm leading-relaxed">
            CA India Consultancy is India's fastest growing destination for
            online legal services. We simplify legal, tax, and compliance
            through automation and technology.
          </p>
        </div>

        {/* Services */}
        <div>
          <h4 className="font-semibold text-lg mb-3 border-b border-blue-400 pb-1">Services</h4>
          <ul className="space-y-2 text-blue-200 text-sm">
            {navLinks.map((nav) => (
              <li key={nav.title}>
                <Link
                  to={`/service/${slugify(nav.items[0])}`}
                  className="hover:text-white transition"
                >
                  {nav.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-semibold text-lg mb-3 border-b border-blue-400 pb-1">Quick Links</h4>
          <ul className="space-y-2 text-blue-200 text-sm">
            {["Privacy Policy", "Terms & Conditions", "Help & FAQ's", "Blogs & Articles"].map((link) => (
              <li key={link}>
                <a href="#" className="hover:text-white transition">{link}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-semibold text-lg mb-3 border-b border-blue-400 pb-1">Contact Us</h4>
          <ul className="space-y-2 text-blue-200 text-sm">
            <li>📍 G-2, Ground Floor, Business Centre, Dhoodh Mandi Nagar, Jaipur - 302016</li>
            <li>📞 9660066844</li>
            <li>🌐 www.caindia.com</li>
          </ul>
        </div>
      </div>

      <div className="text-center text-blue-300 text-xs mt-10 border-t border-blue-500 pt-4">
        © {new Date().getFullYear()} CA India Consultancy. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
