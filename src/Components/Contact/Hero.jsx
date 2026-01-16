import { motion } from "framer-motion";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import bgImage from "../../assets/hero.jpg";

export default function ContactHero() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">

      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center scale-110"
        style={{ backgroundImage: `url(${bgImage})` }}
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />

      {/* Floating Icons */}
      <motion.div
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 6, repeat: Infinity }}
        className="absolute top-32 left-20 text-white/20 text-4xl hidden md:block"
      >
        <FaPhoneAlt />
      </motion.div>

      <motion.div
        animate={{ y: [0, 25, 0] }}
        transition={{ duration: 7, repeat: Infinity }}
        className="absolute bottom-32 right-24 text-white/20 text-5xl hidden md:block"
      >
        <FaEnvelope />
      </motion.div>

      <motion.div
        animate={{ y: [0, -15, 0] }}
        transition={{ duration: 5, repeat: Infinity }}
        className="absolute top-1/2 right-1/3 text-white/20 text-6xl hidden lg:block"
      >
        <FaMapMarkerAlt />
      </motion.div>

      {/* Content */}
      <div className="relative z-10 text-center max-w-4xl px-6">

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-6xl font-bold text-white leading-tight"
        >
          Let’s Plan Your <span className="text-[#f77105]">Perfect Stay</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-gray-200 mt-5 text-lg max-w-2xl mx-auto"
        >
          Have questions about rooms, offers, or bookings?  
          Our team is always ready to assist you.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="mt-8 flex flex-wrap gap-4 justify-center"
        >
          <button className="px-8 py-3 rounded-full bg-[#f77105] text-white font-semibold hover:bg-orange-600 transition shadow-lg cursor-pointer">
            Contact Now
          </button>

          <button className="px-8 py-3 rounded-full border border-white/40 text-white hover:bg-white/10 transition cursor-pointer">
            View Location
          </button>
        </motion.div>
      </div>
    </section>
  );
}
