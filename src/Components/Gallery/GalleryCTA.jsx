import { motion } from "framer-motion";
import bgImage from "../../assets/offer-6.jpg"; // Use a strong gallery image

export default function GalleryCTA() {
  return (
    <section className="relative py-24 overflow-hidden">
      
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${bgImage})` }}
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />

      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-6 md:px-15 text-center text-white">
        
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="inline-block mb-4 bg-[#f77105] text-xs font-semibold px-5 py-2 rounded-full"
        >
          Ready to Book?
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold max-w-3xl mx-auto leading-tight"
        >
          Turn These Moments Into Your Next Unforgettable Stay
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="mt-6 text-gray-200 max-w-2xl mx-auto"
        >
          Discover luxury rooms, exclusive offers, and personalized experiences
          crafted to make your journey truly special.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1 }}
          viewport={{ once: true }}
          className="mt-10 flex flex-col sm:flex-row justify-center gap-5"
        >
          <button className="px-8 py-3 rounded-full bg-[#f77105] text-white font-semibold hover:bg-orange-600 transition cursor-pointer">
            Book Your Stay
          </button>

          <button className="px-8 py-3 rounded-full border border-white text-white hover:bg-white hover:text-gray-900 transition cursor-pointer">
            View Available Rooms
          </button>
        </motion.div>
      </div>
    </section>
  );
}
