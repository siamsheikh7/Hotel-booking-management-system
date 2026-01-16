import { motion } from "framer-motion";
import {
  FaMapMarkerAlt,
  FaClock,
  FaStar,
  FaBed,
  FaCompass,
} from "react-icons/fa";

export default function MapAndHotelDetails() {
  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 md:px-15 grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">

        {/* ================= MAP ================= */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="relative rounded-3xl overflow-hidden shadow-xl h-[420px]"
        >
          {/* Google Map */}
          <iframe
            title="hotel-location"
            src="https://www.google.com/maps?q=Cox's%20Bazar%20Sea%20Beach&output=embed"
            className="w-full h-full border-0"
            loading="lazy"
          ></iframe>

          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-black/20 pointer-events-none" />
        </motion.div>

        {/* ================= HOTEL DETAILS ================= */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          viewport={{ once: true }}
        >
          <span className="inline-block mb-3 bg-[#f77105]/20 text-[#f77105] text-sm font-semibold px-5 py-2 rounded-full">
            Our Location
          </span>

          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            OceanTour Luxury Resort
          </h2>

          <p className="text-gray-600 mt-4 max-w-xl">
            Located just steps away from the world’s longest sea beach, OceanTour
            offers premium rooms, ocean views, spa facilities, and unforgettable
            hospitality experiences.
          </p>

          {/* Info Grid */}
          <div className="grid grid-cols-2 gap-5 mt-8">
            <div className="flex items-center gap-3">
              <FaMapMarkerAlt className="text-[#f77105]" />
              <span className="text-gray-700 text-sm">
                Cox’s Bazar, Bangladesh
              </span>
            </div>

            <div className="flex items-center gap-3">
              <FaClock className="text-[#f77105]" />
              <span className="text-gray-700 text-sm">
                Check-in: 2 PM / Check-out: 12 PM
              </span>
            </div>

            <div className="flex items-center gap-3">
              <FaBed className="text-[#f77105]" />
              <span className="text-gray-700 text-sm">
                120+ Luxury Rooms
              </span>
            </div>

            <div className="flex items-center gap-3">
              <FaStar className="text-[#f77105]" />
              <span className="text-gray-700 text-sm">
                4.8 Rating (2k+ Reviews)
              </span>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex gap-4 mt-10">
            <a
              href="https://www.google.com/maps"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 rounded-full border border-[#f77105] text-[#f77105] hover:bg-[#f77105] hover:text-white transition font-semibold"
            >
              <FaCompass />
              Get Directions
            </a>

            <button className="px-6 py-3 rounded-full bg-[#f77105] text-white font-semibold hover:bg-orange-600 transition cursor-pointer">
              Book Your Stay
            </button>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
