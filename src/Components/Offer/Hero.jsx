import { motion } from "framer-motion";
import heroImg from "../../assets/hero.jpg";

export default function OfferHero() {
  return (
    <section className="relative h-[100vh] w-full overflow-hidden">
      <img
        src={heroImg}
        alt="Luxury Offer"
        className="absolute inset-0 w-full h-full object-cover"
      />

      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/30" />
      <div className="relative z-10 max-w-7xl mx-auto h-full px-6 md:px-15 flex items-center">
        <div className="max-w-2xl text-white">


          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 bg-[#f77105]/90 px-5 py-2 rounded-full text-sm font-semibold shadow-lg mb-6"
          >
            🔥 Save Up To 35% Today
          </motion.div>


          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-4xl md:text-6xl font-bold leading-tight"
          >
            Exclusive Luxury <br />
            Hotel Offers
          </motion.h1>


          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25 }}
            className="mt-5 text-lg text-gray-200 max-w-xl"
          >
            Discover limited-time deals on premium rooms, spa packages,
            fine dining, and unforgettable experiences.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-10 flex flex-wrap gap-4"
          >
            <button className="px-8 py-3 rounded-full bg-[#f77105] text-white font-semibold shadow-lg hover:bg-[#e55f00] transition cursor-pointer">
              View All Deals
            </button>

            <button className="px-8 py-3 rounded-full border border-white/40 text-white font-semibold backdrop-blur hover:bg-white/10 transition cursor-pointer">
              Limited Time Offers
            </button>
          </motion.div>
        </div>
      </div>     
      <motion.div
        initial={{ opacity: 0, x: 60 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1, delay: 0.6 }}
        className="hidden lg:block absolute right-10 bottom-16 bg-white/95 backdrop-blur rounded-2xl shadow-2xl p-6 w-72"
      >
        <h4 className="text-lg font-bold text-gray-900">
          Weekend Escape
        </h4>
        <p className="text-sm text-gray-500 mt-1">
          2 Nights · Breakfast Included
        </p>

        <div className="mt-4 flex items-center gap-3">
          <span className="line-through text-gray-400">$320</span>
          <span className="text-2xl font-bold text-[#f77105]">$210</span>
        </div>

        <button className="mt-5 w-full py-2 rounded-full bg-[#f77105] text-white font-semibold hover:bg-[#e55f00] transition cursor-pointer">
          Book Now
        </button>
      </motion.div>

    </section>
  );
}
