import { motion } from "framer-motion";
import roomBg from '../../assets/hero.jpg';
import { useNavigate } from "react-router-dom";

export default function RoomsHero() {
  const navigate = useNavigate();
  return (
    <section className="relative h-[90vh] w-full overflow-hidden flex items-center">
      
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${roomBg})` }}
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/55" />

      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-6 text-white">
        <motion.h1
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7 }}
          className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight"
        >
          Rooms & Luxury Suites
        </motion.h1>

        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-5 max-w-xl text-white/80 text-sm md:text-lg"
        >
          Experience comfort, elegance, and world-class amenities designed
          for unforgettable stays.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-8 flex flex-wrap gap-4"
        >
          <button className="px-8 py-3 rounded-full bg-[#f77105] text-white font-semibold hover:bg-orange-600 transition cursor-pointer">
            Check Availability
          </button>

          <button
           onClick={() => navigate("/room")}
           className="px-8 py-3 rounded-full border border-white/70 text-white font-semibold hover:bg-white hover:text-black transition cursor-pointer">
            View All Rooms
          </button>
        </motion.div>
      </div>
    </section>
  );
}
