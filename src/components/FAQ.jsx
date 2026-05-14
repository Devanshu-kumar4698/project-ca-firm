import { useState } from "react";

const faqs = [
  {
    q: "How do I apply for a service with CA India Consultancy?",
    a: "Visit our website, choose the service, fill out the form, and we will connect with you shortly.",
  },
  {
    q: "Why Choose Us?",
    a: "We are ISO certified, recognized by Startup India, have 25+ branches Pan India, and offer hassle-free processes with transparent communication.",
  },
  {
    q: "What kind of services does CA India Consultancy offer?",
    a: "We offer Tax & GST, Business Registration, ROC Compliances & Filings, License & Certification, and Trademark & IPR services.",
  },
  {
    q: "Who We Are?",
    a: "CA India Consultancy is India's fastest growing destination for online legal services. We simplify legal, tax, and compliance through automation and technology.",
  },
  {
    q: "Can CA India Consultancy provide Pan India level services?",
    a: "Yes! We have 25+ branches across India and provide services in all states and union territories.",
  },
];

function FAQ() {
  const [open, setOpen] = useState(0);

  return (
    <section className="py-16 px-6 bg-white">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-12">
        {/* FAQ list */}
        <div className="flex-1">
          {faqs.map((faq, i) => (
            <div key={i} className="mb-3">
              <button
                onClick={() => setOpen(open === i ? -1 : i)}
                className={`w-full flex items-center justify-between px-5 py-4 rounded-xl text-left font-medium text-sm transition ${open === i ? "bg-primary text-white" : "bg-gray-100 text-gray-700"}`}
              >
                <div className="flex items-center gap-3">
                  <span className={`w-7 h-7 rounded-lg flex items-center justify-center text-white text-sm font-bold ${open === i ? "bg-accent" : "bg-gray-400"}`}>
                    {open === i ? "−" : "+"}
                  </span>
                  {faq.q}
                </div>
              </button>
              {open === i && (
                <div className="bg-blue-50 px-5 py-4 rounded-b-xl text-sm text-gray-600 border border-primary border-t-0">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Help panel */}
        <div className="w-full md:w-72">
          <p className="text-accent font-semibold text-sm mb-1">Help Center</p>
          <h3 className="text-2xl font-bold text-gray-800 mb-4">Navigate the Unknown FAQs as Your Guide</h3>
          <p className="text-gray-500 text-sm mb-2 font-semibold">Need More Questions?</p>
          <p className="text-gray-400 text-sm mb-6">
            Our team is ready to answer any questions you may have about our services and processes.
          </p>
          <button className="bg-accent hover:bg-orange-600 text-white px-6 py-3 rounded-full font-semibold text-sm transition">
            Know More
          </button>
        </div>
      </div>
    </section>
  );
}

export default FAQ;