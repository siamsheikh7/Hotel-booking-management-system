import { motion } from "framer-motion";
import {
  FaSpa,
  FaSwimmingPool,
  FaUtensils,
  FaCheckCircle,
} from "react-icons/fa";

export default function ImmersiveFacility() {
  return (
    <section className="relative py-20 bg-gradient-to-b from-white to-orange-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

        {/* LEFT – ANIMATED EXPERIENCE PATH */}
        <div className="relative h-[420px] flex items-center justify-center">

          {/* Curved Road */}
          <svg
            viewBox="0 0 400 400"
            className="absolute w-full h-full"
          >
            <path
              d="M80 360 C120 220, 280 220, 320 60"
              fill="none"
              stroke="#f77105"
              strokeWidth="3"
              strokeDasharray="6 8"
              opacity="0.4"
            />
          </svg>

          {/* Moving Dot */}
          <motion.div
            className="absolute w-3 h-3 bg-[#f77105] rounded-full"
            animate={{
              offsetDistance: ["0%", "100%"],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "linear",
            }}
            style={{
              offsetPath:
                "path('M80 360 C120 220, 280 220, 320 60')",
            }}
          />

          {/* Floating Icons */}
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="absolute top-12 left-24 bg-white p-4 rounded-full shadow-xl text-[#f77105]"
          >
            <FaSpa size={20} />
          </motion.div>

          <motion.div
            animate={{ y: [0, 14, 0] }}
            transition={{ duration: 5, repeat: Infinity }}
            className="absolute center right-12 bg-white p-4 rounded-full shadow-xl text-[#f77105]"
          >
            <FaSwimmingPool size={20} />
          </motion.div>

          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4.5, repeat: Infinity }}
            className="absolute bottom-10 left-20 bg-white p-4 rounded-full shadow-xl text-[#f77105]"
          >
            <FaUtensils size={20} />
          </motion.div>
        </div>

        {/* RIGHT – CONTENT */}
        <div>
          <span className="inline-block mb-4 bg-[#f77105]/10 text-[#f77105] px-4 py-2 rounded-full text-sm font-semibold">
            Experience Journey
          </span>

          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight">
            Designed for Comfort, Crafted for Experience
          </h2>

          <p className="text-gray-500 mt-5 max-w-lg">
            From world-class spa treatments to gourmet dining and relaxing pools,
            every facility is connected through an unforgettable guest journey.
          </p>

          {/* Feature List */}
          <ul className="mt-8 space-y-4">
            {[
              "Luxury spa & wellness therapy",
              "Infinity pool with ocean view",
              "Fine dining & private lounges",
              "24/7 room & concierge service",
              "Calm, secure & premium environment",
            ].map((item, index) => (
              <li
                key={index}
                className="flex items-center gap-3 text-gray-700"
              >
                <FaCheckCircle className="text-[#f77105]" />
                {item}
              </li>
            ))}
          </ul>

          {/* CTA */}
          <div className="flex gap-4 mt-10">
            <button className="px-8 py-3 rounded-full bg-[#f77105] text-white font-semibold hover:bg-orange-600 transition cursor-pointer">
              Explore Facilities
            </button>
            <button className="px-8 py-3 rounded-full border-2 border-[#f77105] text-[#f77105] font-semibold hover:bg-[#f77105] hover:text-white transition cursor-pointer">
              Book Your Stay
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
