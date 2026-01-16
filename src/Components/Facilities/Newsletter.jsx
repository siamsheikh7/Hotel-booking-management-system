import { motion } from "framer-motion";
import bgImage from "../../assets/faca/food-3.jpg"; 

export default function Newsletter() {
  return (
    <section className="relative py-12 overflow-hidden">
      
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center scale-110"
        style={{ backgroundImage: `url(${bgImage})` }}
      />

      {/* Blur & Overlay */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-md" />

      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-6 md:px-15">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto text-center text-white"
        >
          {/* Badge */}
          <span className="inline-block mb-4 bg-[#f77105]/90 text-white text-sm font-semibold px-6 py-2 rounded-full shadow-lg">
            Newsletter
          </span>

          {/* Title */}
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold leading-tight">
            Get Exclusive Hotel Deals & Travels
          </h2>

          {/* Subtitle */}
          <p className="mt-4 text-white/80 max-w-2xl mx-auto">
            Subscribe to receive special offers, seasonal discounts, and
            handpicked destinations directly in your inbox.
          </p>

          {/* Form */}
          <motion.form
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            viewport={{ once: true }}
            className="mt-10 flex flex-col sm:flex-row gap-4 justify-center"
          >
            <input
              type="email"
              required
              placeholder="Enter your email address"
              className="w-full sm:w-[360px] px-4 py-2 rounded-full outline-none text-gray-900 placeholder-gray-500 bg-white/90 focus:bg-white transition shadow"
            />

            <button
              type="submit"
              className="px-8 py-4 rounded-full bg-[#f77105] hover:bg-orange-600 transition font-semibold shadow-lg cursor-pointer"
            >
              Subscribe Now
            </button>
          </motion.form>
        </motion.div>
      </div>
    </section>
  );
}
