import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { items } from "../../Data/FacilityData";
import {
  FaSwimmingPool,
  FaUtensils,
  FaSpa,
  FaUserFriends,
} from "react-icons/fa";
import { Link } from "react-router-dom";




const categories = [
  { key: "pool", label: "Pool", icon: <FaSwimmingPool /> },
  { key: "food", label: "Food & Dining", icon: <FaUtensils /> },
  { key: "spa", label: "Spa & Wellness", icon: <FaSpa /> },
];



/* ================= COMPONENT ================= */

export default function FacilityMenu() {
  const [active, setActive] = useState("pool");

  const filteredItems = items.filter(
    (item) => item.category === active
  );

  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 md:px-15">

        {/* ===== HEADER ===== */}
        <div className="text-center mb-14">
          <span className="inline-block mb-3 bg-[#f77105]/10 text-[#f77105] px-5 py-2 rounded-full text-sm font-semibold">
            Our Facilities
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Pool, Dining & Wellness Menu
          </h2>
          <p className="text-gray-500 mt-3 max-w-2xl mx-auto">
            Choose from our premium facilities designed to elevate your stay.
          </p>
        </div>

        {/* ===== CATEGORY TABS ===== */}
        <div className="flex justify-center gap-4 mb-16 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setActive(cat.key)}
              className={`flex items-center gap-2 px-6 py-3 rounded-full font-semibold transition cursor-pointer
                ${
                  active === cat.key
                    ? "bg-[#f77105] text-white shadow-lg"
                    : "bg-white text-gray-700 border hover:bg-orange-50"
                }
              `}
            >
              {cat.icon}
              {cat.label}
            </button>
          ))}
        </div>

        {/* ===== CARDS ===== */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredItems.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl overflow-hidden shadow hover:shadow-xl transition"
              >
                {/* IMAGE */}
                <div className="h-56 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover hover:scale-105 transition duration-500"
                  />
                </div>

                {/* CONTENT */}
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-gray-900">
                    {item.title}
                  </h3>
                  <p className="text-sm text-gray-500 mt-1">
                    {item.subtitle}
                  </p>

                  <div className="flex items-center gap-2 text-sm text-gray-500 mt-4">
                    <FaUserFriends className="text-[#f77105]" />
                    {item.people}
                  </div>

                  <div className="flex items-center justify-between mt-6">
                    <span className="text-xl font-bold text-[#f77105]">
                      {item.price}
                    </span>
                    <Link
                     to={`/facility/${item.id}`}
                     className="px-4 py-2 rounded-full border border-[#f77105] text-[#f77105] hover:bg-[#f77105] hover:text-white transition text-sm font-semibold"
                  >
                  {item.button}
                 </Link>

                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  );
}
