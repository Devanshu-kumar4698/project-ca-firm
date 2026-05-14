import { motion } from "framer-motion";

const states = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh",
  "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka",
  "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram",
  "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu",
  "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal",
  "Andaman & Nicobar (UT)", "Chandigarh (UT)", "Dadra & Nagar Haveli (UT)",
  "Daman & Diu (UT)", "Delhi (NCT)", "Jammu & Kashmir (UT)", "Ladakh (UT)",
  "Lakshadweep (UT)", "Puducherry (UT)",
];

function Locations() {
  return (
    <section className="py-16 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-10"
        >
          <h2 className="text-3xl font-bold text-gray-800">We Are Located At</h2>
          <div className="w-16 h-1 bg-accent mt-2 rounded-full" />
        </motion.div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {states.map((state, i) => (
            <motion.div
              key={state}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: i * 0.02 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05, backgroundColor: "#1a5fa8", color: "#fff" }}
              className="bg-blue-50 text-gray-600 text-xs font-medium px-3 py-2 rounded-lg text-center cursor-pointer transition-colors duration-200"
            >
              {state}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Locations;