import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaQuestionCircle, FaHeadset, FaChevronDown } from "react-icons/fa";

const faqs = [
  {
    q: "What is the check-in and check-out time?",
    a: "Check-in starts from 2:00 PM and check-out is until 12:00 PM. Early check-in is subject to availability.",
  },
  {
    q: "Is breakfast included in the room price?",
    a: "Yes, complimentary breakfast is included with all room bookings unless stated otherwise.",
  },
  {
    q: "Do you offer airport pickup services?",
    a: "Yes, airport pickup and drop services are available upon request with additional charges.",
  },
  {
    q: "Can I cancel or modify my booking?",
    a: "Bookings can be modified or canceled according to the cancellation policy mentioned during booking.",
  },
];

export default function HelpFaqStrip() {
  const [active, setActive] = useState(null);

  return (
    <section className="bg-gradient-to-r from-gray-50 to-gray-100 py-16">
      <div className="max-w-7xl mx-auto px-6 md:px-15 grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

        {/* LEFT — HELP */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center gap-3 mb-4">
            <FaHeadset className="text-[#f77105] text-2xl" />
            <span className="text-sm font-semibold uppercase tracking-wide text-[#f77105]">
              Need Help?
            </span>
          </div>

          <h3 className="text-2xl md:text-3xl font-bold text-gray-900">
            We’re Here to Help You Anytime
          </h3>

          <p className="text-gray-600 mt-4 max-w-md">
            Have questions about bookings, facilities, or services?  
            Our support team is always ready to assist you.
          </p>

          <div className="flex gap-4 mt-6">
            <button className="px-6 py-3 rounded-full bg-[#f77105] text-white font-semibold hover:bg-orange-600 transition cursor-pointer">
              Contact Support
            </button>

            <button className="px-6 py-3 rounded-full border border-gray-300 text-gray-700 hover:border-[#f77105] hover:text-[#f77105] transition cursor-pointer">
              View All FAQs
            </button>
          </div>
        </motion.div>

        {/* RIGHT — FAQ */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          viewport={{ once: true }}
          className="bg-white rounded-3xl shadow-md divide-y"
        >
          {faqs.map((item, index) => (
            <div key={index} className="px-6 py-5">
              <button
                onClick={() => setActive(active === index ? null : index)}
                className="flex justify-between items-center w-full text-left"
              >
                <div className="flex items-center gap-3">
                  <FaQuestionCircle className="text-[#f77105]" />
                  <span className="font-medium text-gray-900">
                    {item.q}
                  </span>
                </div>

                <FaChevronDown
                  className={`transition ${
                    active === index ? "rotate-180 text-[#f77105]" : ""
                  }`}
                />
              </button>

              <AnimatePresence>
                {active === index && (
                  <motion.p
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="text-gray-600 mt-3 text-sm leading-relaxed"
                  >
                    {item.a}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
