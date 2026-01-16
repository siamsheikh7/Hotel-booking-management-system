import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaSwimmingPool,
  FaUtensils,
  FaSpa,
  FaUserFriends,
} from "react-icons/fa";

import pool1 from "../../assets/faca/pool-1.jpg";
import pool2 from "../../assets/faca/pool-2.jpg";
import pool3 from "../../assets/faca/pool-4.jpg";
import food1 from "../../assets/faca/food-1.jpg";
import food2 from "../../assets/faca/food-2.jpg";
import food3 from "../../assets/faca/food-3.jpg";
import food4 from "../../assets/faca/food-4.jpg";
import spa1 from "../../assets/faca/spa-1.jpg";
import spa2 from "../../assets/faca/spa-2.jpg";
import spa3 from "../../assets/faca/spa-3.jpg";
import spa4 from "../../assets/faca/spa-4.jpg";

/* ================= DATA ================= */

const categories = [
  { key: "pool", label: "Pool", icon: <FaSwimmingPool /> },
  { key: "food", label: "Food & Dining", icon: <FaUtensils /> },
  { key: "spa", label: "Spa & Wellness", icon: <FaSpa /> },
];

const items = [
  {
    id: 1,
    category: "pool",
    title: "Infinity Ocean Pool",
    subtitle: "Open Sky Luxury Pool",
    people: "Up to 20 Guests",
    image: pool1,
    price: "$40 / Day",
    button: "View Pool",
  },
  {
    id: 2,
    category: "food",
    title: "Seafood Dinner Set",
    subtitle: "Includes Dinner & Drinks",
    people: "For 2–4 People",
    image: food1,
    price: "$65",
    button: "View Menu",
  },
  {
    id: 3,
    category: "spa",
    title: "Relaxing Body Massage",
    subtitle: "60 Min Full Therapy",
    people: "1 Person",
    image: spa1,
    price: "$90",
    button: "Book Spa",
  },
  {
    id: 4,
    category: "pool",
    title: "Infinity Ocean Pool",
    subtitle: "Open Sky Luxury Pool",
    people: "Up to 20 Guests",
    image: pool2,
    price: "$40 / Day",
    button: "View Pool",
  },
  {
    id: 5,
    category: "pool",
    title: "Infinity Ocean Pool",
    subtitle: "Open Sky Luxury Pool",
    people: "Up to 20 Guests",
    image: pool3,
    price: "$40 / Day",
    button: "View Pool",
  },
  {
    id: 6,
    category: "food",
    title: "Seafood Dinner Set",
    subtitle: "Includes Dinner & Drinks",
    people: "For 2–4 People",
    image: food2,
    price: "$65",
    button: "View Menu",
  },
  {
    id: 7,
    category: "food",
    title: "Seafood Dinner Set",
    subtitle: "Includes Dinner & Drinks",
    people: "For 2–4 People",
    image: food3,
    price: "$65",
    button: "View Menu",
  },
  {
    id: 8,
    category: "food",
    title: "Seafood Dinner Set",
    subtitle: "Includes Dinner & Drinks",
    people: "For 2–4 People",
    image: food4,
    price: "$65",
    button: "View Menu",
  },
  {
    id: 9,
    category: "spa",
    title: "Relaxing Body Massage",
    subtitle: "60 Min Full Therapy",
    people: "1 Person",
    image: spa2,
    price: "$90",
    button: "Book Spa",
  },
  {
    id: 10,
    category: "spa",
    title: "Relaxing Body Massage",
    subtitle: "60 Min Full Therapy",
    people: "1 Person",
    image: spa3,
    price: "$90",
    button: "Book Spa",
  },
  {
    id: 11,
    category: "spa",
    title: "Relaxing Body Massage",
    subtitle: "60 Min Full Therapy",
    people: "1 Person",
    image: spa4,
    price: "$90",
    button: "Book Spa",
  },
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
                    <button className="px-4 py-2 rounded-full border border-[#f77105] text-[#f77105] hover:bg-[#f77105] hover:text-white transition text-sm font-semibold cursor-pointer">
                      {item.button}
                    </button>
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
