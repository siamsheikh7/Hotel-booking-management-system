import { useState } from "react";
import { motion } from "framer-motion";

const categories = [
  "All Offers",
  "Room Deals",
  "Spa & Wellness",
  "Dining Offers",
  "Honeymoon",
  "Family Packages",
];

export default function OfferCategories() {
  const [active, setActive] = useState("All Offers");

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-15">

        <div className="text-center max-w-2xl mx-auto mb-14">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-3xl md:text-4xl font-bold text-gray-900"
          >
            Discover Our Special Offers
          </motion.h2>
          <p className="mt-3 text-gray-500">
            Explore exclusive packages designed to make your stay unforgettable.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-4"
        >
          {categories.map((item, index) => (
            <button
              key={index}
              onClick={() => setActive(item)}
              className={`px-6 py-2 rounded-full border text-sm font-semibold transition-all
                ${
                  active === item
                    ? "bg-[#f77105] text-white border-[#f77105] shadow-lg"
                    : "border-gray-300 text-gray-600 hover:border-[#f77105] hover:text-[#f77105]"
                }`}
            >
              {item}
            </button>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
