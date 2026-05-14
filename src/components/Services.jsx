import { motion } from "framer-motion";

const services = [
  {
    title: "Tax & GST",
    color: "bg-primary",
    items: ["Company Audit", "GST Registration", "TDS Return Filling", "E-WAY BILL", "Certificate of Lower TDS"],
  },
  {
    title: "Business Registration",
    color: "bg-accent",
    items: ["Proprietorship Registration", "LLP Registration", "Public Limited Company", "One Person Company", "Private Limited Company"],
  },
  {
    title: "ROC Compliances & Filings",
    color: "bg-primary",
    items: ["Conversion Firm to LLP", "Secretarial Audit (MGT-8)", "Other Conversions", "Change in LLP Partner & Capital", "Director Appointment"],
  },
  {
    title: "License & Certification",
    color: "bg-accent",
    items: ["ESIC Registration", "Start Up Registration", "Bar Code Registration", "PSARA License", "FSSAI Renewal"],
  },
];

function Services() {
  return (
    <section className="py-16 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row justify-between items-start mb-12 gap-6"
        >
          <div>
            <h2 className="text-3xl font-bold text-gray-800">Our Services</h2>
            <p className="text-primary font-semibold mt-1">Your Financial Goals Are Our Top Priority</p>
          </div>
          <p className="text-gray-500 max-w-md text-sm leading-relaxed">
            We specialize in providing comprehensive solutions for all your tax, compliance, accounting, and financial needs.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -8, boxShadow: "0 20px 40px rgba(26,95,168,0.15)" }}
              className="border border-gray-200 rounded-2xl overflow-hidden shadow-sm cursor-pointer"
            >
              <div className={`${service.color} text-white p-5`}>
                <h3 className="text-lg font-bold">{service.title}</h3>
              </div>
              <div className="p-5">
                <ul className="space-y-2">
                  {service.items.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm text-gray-600">
                      <span className="text-success">✓</span> {item}
                    </li>
                  ))}
                </ul>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="mt-5 w-full bg-accent hover:bg-orange-600 text-white py-2 rounded-full text-sm font-semibold transition"
                >
                  Get Started
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;