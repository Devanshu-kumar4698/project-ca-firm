import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function NotFound() {
  return (
    <div>
      <Navbar />
      <div className="min-h-screen flex flex-col items-center justify-center px-6 bg-blue-50">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <p className="text-9xl font-black text-primary mb-4">404</p>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Page Not Found</h2>
          <p className="text-gray-500 mb-8">The page you're looking for doesn't exist or has been moved.</p>
          <Link to="/">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-primary hover:bg-blue-800 text-white px-8 py-3 rounded-full font-semibold transition"
            >
              Go Back Home
            </motion.button>
          </Link>
        </motion.div>
      </div>
      <Footer />
    </div>
  );
}

export default NotFound;