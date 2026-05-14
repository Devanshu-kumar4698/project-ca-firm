import { useState } from "react";

function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  return (
    <section className="py-16 px-6 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="rounded-2xl overflow-hidden flex flex-col md:flex-row shadow-lg">
          {/* Left image/quote side */}
          <div className="bg-primary flex-1 p-10 flex flex-col justify-end">
            <p className="text-white text-lg font-medium leading-relaxed mb-6 italic">
              "Good business leaders create a vision, articulate the vision, passionately own the vision, and relentlessly drive it to completion."
            </p>
            <div className="border-t border-blue-400 pt-4">
              <p className="text-white font-bold">Deepak Aswani</p>
              <p className="text-accent text-sm">Founder, CA India Consultancy</p>
            </div>
          </div>

          {/* Right form side */}
          <div className="bg-primary bg-opacity-90 flex-1 p-10">
            <p className="text-accent font-semibold mb-1">Let's Connect</p>
            <h3 className="text-white text-2xl font-bold mb-6">Ready To Help Your Business</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Name"
                className="bg-blue-900 bg-opacity-50 text-white placeholder-blue-300 px-4 py-3 rounded-lg text-sm outline-none focus:ring-2 focus:ring-accent"
              />
              <input
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Email"
                className="bg-blue-900 bg-opacity-50 text-white placeholder-blue-300 px-4 py-3 rounded-lg text-sm outline-none focus:ring-2 focus:ring-accent"
              />
              <input
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="Contact Number"
                className="bg-blue-900 bg-opacity-50 text-white placeholder-blue-300 px-4 py-3 rounded-lg text-sm outline-none focus:ring-2 focus:ring-accent"
              />
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="Message"
                rows={3}
                className="bg-blue-900 bg-opacity-50 text-white placeholder-blue-300 px-4 py-3 rounded-lg text-sm outline-none focus:ring-2 focus:ring-accent resize-none"
              />
            </div>
            <button className="bg-accent hover:bg-orange-600 text-white px-8 py-3 rounded-full font-semibold transition">
              Send
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactForm;