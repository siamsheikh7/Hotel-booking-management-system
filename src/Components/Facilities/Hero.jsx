import { motion } from "framer-motion";
import {
  FaWifi,
  FaSwimmingPool,
  FaSpa,
  FaUtensils,
} from "react-icons/fa";
import heroBg from "../../assets/hero.jpg";

export default function FacilitiesHero() {
  return (
    <section className="relative h-[100vh] w-full overflow-hidden">

      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroBg})` }}
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/55 to-black/70" />

      {/* Content */}
      <div className="relative z-10 h-full flex items-center">
        <div className="max-w-7xl mx-auto px-6 w-full text-center">

          {/* Breadcrumb */}
          <motion.p
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-white/70 text-sm mb-10"
          >
            Home / Facilities
          </motion.p>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-3xl md:text-4xl lg:text-6xl font-bold text-white leading-tight"
          >
            World-Class Facilities <br className="hidden md:block" />
            
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mt-6 max-w-2xl mx-auto text-white/80 text-lg"
          >
            Experience luxury, comfort, and premium services designed to
            elevate every moment of your stay.
          </motion.p>

          {/* Facilities Icons */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
            className="mt-10 flex flex-wrap justify-center gap-6"
          >
            <FacilityBadge icon={<FaWifi />} label="Free Wi-Fi" />
            <FacilityBadge icon={<FaSwimmingPool />} label="Infinity Pool" />
            <FacilityBadge icon={<FaSpa />} label="Luxury Spa" />
            <FacilityBadge icon={<FaUtensils />} label="Fine Dining" />
          </motion.div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            className="mt-12"
          >
            <button className="px-8 py-3 rounded-full bg-[#f77105] hover:bg-orange-600 transition font-semibold text-white shadow-lg cursor-pointer">
              Explore Facilities
            </button>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

/* ===== Small Reusable Badge ===== */
function FacilityBadge({ icon, label }) {
  return (
    <div className="flex items-center gap-2 px-5 py-2 rounded-full bg-white/10 backdrop-blur-md text-white text-sm shadow">
      <span className="text-[#f77105]">{icon}</span>
      <span className="font-medium">{label}</span>
    </div>
  );
}
