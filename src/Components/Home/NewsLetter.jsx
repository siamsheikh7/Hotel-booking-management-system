import { FaMapMarkedAlt, FaPaperPlane } from "react-icons/fa";
import { motion } from "framer-motion";
import bgImage from "../../assets/hero.jpg";

export default function Newsletter() {
  return (
    <div className="bg-gray-50">
      <section className="relative py-10 overflow-hidden">
        
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${bgImage})` }}
        />

        {/* Blur Overlay */}
        <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />

        <div className="relative max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          {/* LEFT VISUAL */}
          <div className="hidden lg:flex justify-center">
            <div className="relative w-72 h-72 border-2 border-dashed border-white/40 rounded-full flex items-center justify-center">

              {/* Start Point */}
              <div className="absolute top-20 left-1/2 -translate-x-1/2 bg-[#f77105] text-white p-3 rounded-full shadow-lg z-10">
                <FaMapMarkedAlt />
              </div>

              {/* Moving Plane */}
              <motion.div
                className="absolute inset-0"
                animate={{ rotate: 360 }}
                transition={{
                  repeat: Infinity,
                  duration: 14,
                  ease: "linear",
                }}
              >
                <div className="absolute bottom-4 right-8 bg-white text-[#f77105] p-3 rounded-full shadow-lg">
                  <FaPaperPlane />
                </div>
              </motion.div>

              {/* Center Text */}
              <span className="text-white font-semibold tracking-wide z-10">
                Explore More
              </span>

            </div>
          </div>

          {/* RIGHT CONTENT */}
          <div className="text-white">
            <span className="inline-block mb-4 bg-[#f77105] text-xs font-semibold px-4 py-1 rounded-full">
              Newsletter
            </span>

            <h2 className="text-3xl md:text-4xl font-bold leading-tight">
              Get Travel Deals & Inspiration
            </h2>

            <p className="text-white/80 mt-4 max-w-md">
              Subscribe to receive exclusive offers, travel tips, and
              handpicked destinations straight to your inbox.
            </p>

            {/* Form */}
            <form className="mt-8 flex flex-col sm:flex-row gap-4 max-w-md">
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex-1 px-5 py-3 rounded-full text-white outline-none border border-white/50 bg-white/20 placeholder-white/80 focus:bg-white/30 transition"
              />
              <button
                type="submit"
                className="px-8 py-3 rounded-full bg-[#f77105] hover:bg-orange-600 transition font-semibold text-white cursor-pointer"
              >
                Subscribe
              </button>
            </form>
          </div>

        </div>
      </section>
    </div>
  );
}
