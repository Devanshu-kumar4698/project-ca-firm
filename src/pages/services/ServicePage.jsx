import { useParams } from "react-router-dom";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

function ServicePage() {
  const { slug } = useParams();
  const title = slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

  return (
    <div>
      <Navbar />
      <div className="min-h-screen px-6 py-16 max-w-5xl mx-auto">
        <h1 className="text-4xl font-bold text-primary mb-4">{title}</h1>
        <p className="text-gray-600 text-lg mb-8">
          Get expert assistance with {title}. Our team of professionals will
          guide you through every step of the process.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          <div className="bg-blue-50 border border-primary rounded-xl p-6">
            <h2 className="text-xl font-semibold text-primary mb-3">What We Offer</h2>
            <ul className="space-y-2 text-gray-700">
              <li className="flex items-center gap-2"><span className="text-green-500">✓</span> Expert consultation</li>
              <li className="flex items-center gap-2"><span className="text-green-500">✓</span> End-to-end documentation</li>
              <li className="flex items-center gap-2"><span className="text-green-500">✓</span> Fast processing</li>
              <li className="flex items-center gap-2"><span className="text-green-500">✓</span> 100% compliance guaranteed</li>
            </ul>
          </div>

          <div className="bg-blue-50 border border-primary rounded-xl p-6">
            <h2 className="text-xl font-semibold text-primary mb-3">Why Choose Us</h2>
            <ul className="space-y-2 text-gray-700">
              <li className="flex items-center gap-2"><span className="text-green-500">✓</span> 12+ years of experience</li>
              <li className="flex items-center gap-2"><span className="text-green-500">✓</span> ISO 9001:2015 Certified</li>
              <li className="flex items-center gap-2"><span className="text-green-500">✓</span> 25+ branches Pan India</li>
              <li className="flex items-center gap-2"><span className="text-green-500">✓</span> Transparent pricing</li>
            </ul>
          </div>
        </div>

        <div className="bg-primary text-white rounded-xl p-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="text-2xl font-bold mb-1">Ready to Get Started?</h3>
            <p className="text-blue-200">Talk to our experts today — free consultation!</p>
          </div>
          <button className="bg-accent hover:bg-orange-600 text-white font-semibold px-8 py-3 rounded-full transition">
            Get Free Consultation
          </button>
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default ServicePage;
