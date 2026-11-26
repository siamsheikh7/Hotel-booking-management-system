import { motion } from "framer-motion";
import heroImg from "../../assets/hero.jpg"; 
import { NavLink } from "react-router-dom";

export default function Hero() {
  return (
    <section
      className="relative min-h-screen flex items-center justify-center text-white"
      style={{
        backgroundImage: `url(${heroImg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/55"></div>

      {/* Content */}
      <div className="relative w-full max-w-7xl px-6 pt-32 text-center">
        
        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-5xl font-bold"
        >
          Experience Luxury & Comfort
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          className="mt-5 text-base md:text-base text-white/90 max-w-3xl mx-auto"
        >
          Book premium rooms, enjoy world-class services, and make unforgettable<br/>
          memories with OceanTour Hotels.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="mt-8 flex justify-center gap-5 flex-wrap"
        >
          <NavLink
           to="/rooms"
           className="px-6 py-3 bg-[#f77105] text-white rounded-full hover:bg-orange-600 transition"
           >
            Explore Rooms
          </NavLink>
          <NavLink
            to="/contact"
            className="border border-white px-8 py-3 rounded-full font-medium hover:bg-white hover:text-black transition cursor-pointer"
          >
            Contact Us
          </NavLink>
        </motion.div>

        {/* Check Availability */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1 }}
          className="mt-14 bg-gray-50 text-black rounded-2xl shadow-xl p-6 max-w-5xl mx-auto"
        >
          <h3 className="text-xl font-semibold mb-4 text-center">
            Check Availability
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            <input
              type="date"
              className="border p-3 rounded-lg outline-none focus:ring-2 focus:ring-[#f77105]"
            />
            <input
              type="date"
              className="border p-3 rounded-lg outline-none focus:ring-2 focus:ring-[#f77105]"
            />
            <select className="border p-3 rounded-lg outline-none focus:ring-2 focus:ring-[#f77105]">
              <option>Adults</option>
              <option>1</option>
              <option>2</option>
              <option>3</option>
            </select>
            <select className="border p-3 rounded-lg outline-none focus:ring-2 focus:ring-[#f77105]">
              <option>Children</option>
              <option>0</option>
              <option>1</option>
              <option>2</option>
            </select>
            <button className="bg-[#f77105] text-white rounded-lg hover:bg-black transition cursor-pointer">
              Search
            </button>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
