import { motion } from "framer-motion";
import img1 from "../../assets/offer-1.jpg";
import img2 from "../../assets/offer-2.jpg";
import img3 from "../../assets/offer-3.jpg";

export default function MomentsExperiences() {
  return (
    <section className="py-28 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-15 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">

        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <span className="inline-block mb-4 bg-[#f77105]/10 text-[#f77105] text-xs font-semibold px-5 py-2 rounded-full">
            Moments & Experiences
          </span>

          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight">
            Create Memories That Stay With You Forever
          </h2>

          <p className="text-gray-600 mt-6 max-w-lg leading-relaxed">
            From breathtaking sunsets and serene spa sessions to unforgettable
            dining experiences, every moment at our resort is carefully crafted
            to leave a lasting impression.
          </p>

          {/* Experience Points */}
          <div className="mt-10 space-y-5">
            {[
              "Sunrise ocean walks & private beach moments",
              "Luxury spa & wellness rituals",
              "Fine dining under the stars",
              "Curated local tours & adventures",
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-4">
                <span className="w-2 h-2 bg-[#f77105] rounded-full" />
                <p className="text-gray-700">{item}</p>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-10 flex gap-5">
            <button className="px-7 py-3 rounded-full bg-[#f77105] text-white font-semibold hover:bg-orange-600 transition cursor-pointer">
              Explore Experiences
            </button>
            <button className="px-7 py-3 rounded-full border border-gray-300 text-gray-700 hover:border-[#f77105] hover:text-[#f77105] transition cursor-pointer">
              View Gallery
            </button>
          </div>
        </motion.div>

        {/* RIGHT IMAGES */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="relative"
        >
          {/* Big Image */}
          <motion.img
            whileHover={{ scale: 1.03 }}
            src={img1}
            alt=""
            className="rounded-3xl shadow-xl w-full h-[420px] object-cover"
          />

          {/* Floating Images */}
          <motion.img
            whileHover={{ scale: 1.05 }}
            src={img2}
            alt=""
            className="absolute -bottom-12 -left-12 w-56 h-40 object-cover rounded-2xl shadow-lg hidden md:block"
          />

          <motion.img
            whileHover={{ scale: 1.05 }}
            src={img3}
            alt=""
            className="absolute -top-12 -right-12 w-52 h-36 object-cover rounded-2xl shadow-lg hidden md:block"
          />
        </motion.div>
      </div>
    </section>
  );
}
