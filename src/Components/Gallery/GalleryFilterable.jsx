import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

// Import gallery images
import gallery1 from "../../assets/offer-1.jpg";
import gallery2 from "../../assets/offer-2.jpg";
import gallery3 from "../../assets/offer-3.jpg";
import gallery4 from "../../assets/offer-4.jpg";
import gallery5 from "../../assets/offer-5.jpg";
import gallery6 from "../../assets/offer-6.jpg";
import gallery7 from "../../assets/offer-7.jpg";
import gallery8 from "../../assets/offer-8.jpg";
import gallery9 from "../../assets/offer-9.jpg";

// Gallery data
const galleryItems = [
  { id: 1, title: "Deluxe Room", category: "Rooms", image: gallery1 },
  { id: 2, title: "Ocean View Suite", category: "Ocean View", image: gallery2 },
  { id: 3, title: "Spa & Wellness", category: "Spa", image: gallery3 },
  { id: 4, title: "Fine Dining", category: "Dining", image: gallery4 },
  { id: 5, title: "Poolside Relax", category: "Pool", image: gallery5 },
  { id: 6, title: "Luxury Room", category: "Rooms", image: gallery6 },
  { id: 7, title: "Oceanfront Dinner", category: "Dining", image: gallery7 },
  { id: 8, title: "Exclusive Spa", category: "Spa", image: gallery8 },
  { id: 9, title: "Infinity Pool", category: "Pool", image: gallery9 },
];

// Filter categories
const categories = ["All", "Rooms", "Ocean View", "Dining", "Spa", "Pool"];

export default function GalleryFilterable() {
  const [activeFilter, setActiveFilter] = useState("All");

  // Filtered items
  const filteredItems =
    activeFilter === "All"
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeFilter);

  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 md:px-15">

        {/* Filter Bar */}
        <div className="flex justify-center gap-4 mb-12 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-6 py-2 rounded-full font-semibold transition ${
                activeFilter === cat
                  ? "bg-[#f77105] text-white shadow-lg"
                  : "bg-white text-gray-700 border border-gray-300 hover:bg-[#f77105] hover:text-white cursor-pointer"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          <AnimatePresence>
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ duration: 0.5 }}
                className="relative overflow-hidden rounded-2xl shadow-lg group cursor-pointer"
              >
                {/* Image */}
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-64 object-cover group-hover:scale-105 transition duration-500"
                />

                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex flex-col justify-center items-center text-center p-4">
                  <h3 className="text-white font-bold text-lg">{item.title}</h3>
                  <span className="text-[#f77105] font-semibold mt-2">{item.category}</span>
                  <button className="mt-4 px-5 py-2 rounded-full border border-[#f77105] text-[#f77105] hover:bg-[#f77105] hover:text-white transition cursor-pointer">
                    View Details
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
