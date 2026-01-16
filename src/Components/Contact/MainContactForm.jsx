import { motion } from "framer-motion";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

export default function MainContactForm() {
  return (
    <section className="relative py-24 bg-gradient-to-b from-black via-gray-900 to-black overflow-hidden">
      
      {/* Background Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(247,113,5,0.15),transparent_60%)]" />

      <div className="relative max-w-7xl mx-auto px-6 md:px-15 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

        {/* ================= LEFT CONTENT ================= */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <span className="inline-block mb-4 bg-[#f77105]/20 text-[#f77105] text-sm font-semibold px-5 py-2 rounded-full">
            Get in Touch
          </span>

          <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight">
            We’re Here to Make <br />
            Your Stay Perfect
          </h2>

          <p className="text-gray-400 mt-6 max-w-xl">
            Whether you have questions about rooms, bookings, or special requests,
            our team is always ready to assist you with premium hospitality support.
          </p>

          {/* Contact Info */}
          <div className="mt-10 space-y-5">
            <div className="flex items-center gap-4">
              <FaPhoneAlt className="text-[#f77105]" />
              <span className="text-gray-300">+880 1234 567 890</span>
            </div>
            <div className="flex items-center gap-4">
              <FaEnvelope className="text-[#f77105]" />
              <span className="text-gray-300">support@luxstay.com</span>
            </div>
            <div className="flex items-center gap-4">
              <FaMapMarkerAlt className="text-[#f77105]" />
              <span className="text-gray-300">
                Beach Road, Cox’s Bazar, Bangladesh
              </span>
            </div>
          </div>
        </motion.div>

        {/* ================= RIGHT FORM ================= */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 md:p-10 shadow-2xl"
        >
          <h3 className="text-2xl font-semibold text-white mb-6">
            Send Us a Message
          </h3>

          <form className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <input
                type="text"
                placeholder="Full Name"
                className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-[#f77105]"
              />
              <input
                type="email"
                placeholder="Email Address"
                className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-[#f77105]"
              />
            </div>

            <input
              type="text"
              placeholder="Subject"
              className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-[#f77105]"
            />

            <textarea
              rows="5"
              placeholder="Write your message..."
              className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-[#f77105]"
            ></textarea>

            <button
              type="submit"
              className="w-full mt-3 bg-[#f77105] text-white font-semibold py-3 rounded-xl hover:bg-[#ff8c2b] transition cursor-pointer"
            >
              Send Message
            </button>
          </form>
        </motion.div>

      </div>
    </section>
  );
}
