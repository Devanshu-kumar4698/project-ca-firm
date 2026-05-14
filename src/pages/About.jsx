import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import CTABanner from "../components/CTABanner";

const team = [
  { name: "Deepak Aswani", role: "Founder & CEO", icon: "👨‍💼" },
  { name: "Priya Sharma", role: "Senior CA", icon: "👩‍💼" },
  { name: "Rohit Verma", role: "GST Specialist", icon: "👨‍💼" },
  { name: "Neha Gupta", role: "Legal Advisor", icon: "👩‍⚖️" },
];

const values = [
  { icon: "🎯", title: "Our Mission", desc: "To simplify legal, tax, and compliance processes for every Indian business through technology and expertise." },
  { icon: "👁️", title: "Our Vision", desc: "To become India's most trusted online legal services platform, serving every corner of the country." },
  { icon: "💎", title: "Our Values", desc: "Transparency, accuracy, professionalism, and client-first approach in everything we do." },
];

function About() {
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
          <h1 className="text-4xl md:text-5xl font-black text-white mb-4">About Us</h1>
          <p className="text-blue-200 text-lg max-w-2xl mx-auto">
            India's fastest growing destination for online legal services
          </p>
        </motion.div>
      </section>

      {/* Story */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="flex-1"
          >
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Who We Are</h2>
            <div className="w-16 h-1 bg-accent rounded-full mb-6" />
            <p className="text-gray-600 leading-relaxed mb-4">
              CA India Consultancy is India's fastest growing destination for online legal services. We have the vision to build legal things simplified through automation and technology.
            </p>
            <p className="text-gray-600 leading-relaxed mb-4">
              Our mission is to provide comprehensive solutions for all your tax, compliance, accounting, and financial needs. With a team of seasoned professionals, we are dedicated to helping individuals and businesses navigate the complexities of finance with ease and confidence.
            </p>
            <p className="text-gray-600 leading-relaxed">
              We are ISO 9001:2015 certified, recognized by Startup India, and have 25+ branches across Pan India, serving 10,000+ happy clients.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="flex-1 grid grid-cols-2 gap-4"
          >
            {[
              { number: "12+", label: "Years Experience" },
              { number: "200+", label: "Companies" },
              { number: "25+", label: "Branches" },
              { number: "10K+", label: "Happy Clients" },
            ].map((stat) => (
              <div key={stat.label} className="bg-blue-50 rounded-2xl p-6 text-center">
                <p className="text-3xl font-black text-primary mb-1">{stat.number}</p>
                <p className="text-gray-500 text-sm">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Mission Vision Values */}
      <section className="py-16 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-3xl font-bold text-gray-800 text-center mb-10"
          >
            What Drives Us
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -6 }}
                className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 text-center"
              >
                <span className="text-5xl mb-4 block">{v.icon}</span>
                <h3 className="text-xl font-bold text-primary mb-3">{v.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center mb-10"
          >
            <h2 className="text-3xl font-bold text-gray-800">Meet Our Team</h2>
            <p className="text-gray-500 mt-2">Seasoned professionals dedicated to your success</p>
          </motion.div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {team.map((member, i) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -6 }}
                className="bg-blue-50 rounded-2xl p-6 text-center"
              >
                <span className="text-5xl block mb-3">{member.icon}</span>
                <h4 className="font-bold text-gray-800 text-sm">{member.name}</h4>
                <p className="text-accent text-xs mt-1">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CTABanner />
      <Footer />
    </div>
  );
}

export default About;