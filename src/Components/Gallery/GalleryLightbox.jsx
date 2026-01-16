import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaTimes, FaChevronLeft, FaChevronRight } from "react-icons/fa";

// Images
import img1 from "../../assets/offer-1.jpg";
import img2 from "../../assets/offer-2.jpg";
import img3 from "../../assets/offer-3.jpg";
import img4 from "../../assets/offer-4.jpg";
import img5 from "../../assets/offer-5.jpg";
import img6 from "../../assets/offer-6.jpg";

const images = [
  { id: 1, title: "Deluxe Ocean Room", category: "Room", image: img1 },
  { id: 2, title: "Luxury Suite", category: "Room", image: img2 },
  { id: 3, title: "Spa & Wellness", category: "Spa", image: img3 },
  { id: 4, title: "Fine Dining", category: "Restaurant", image: img4 },
  { id: 5, title: "Infinity Pool", category: "Pool", image: img5 },
  { id: 6, title: "Resort View", category: "Resort", image: img6 },
];

export default function GalleryLightbox() {
  const [selectedIndex, setSelectedIndex] = useState(null);

  const closeLightbox = () => setSelectedIndex(null);
  const prevImage = () =>
    setSelectedIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  const nextImage = () =>
    setSelectedIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));

  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 md:px-15">

        {/* Section Header */}
        <div className="text-center mb-14">
          <span className="inline-block mb-3 bg-[#f77105] text-white text-xs font-semibold px-5 py-2 rounded-full">
            Gallery
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Explore Our Luxury Spaces
          </h2>
          <p className="text-gray-500 mt-3 max-w-2xl mx-auto">
            Click on any image to experience our rooms, spa, dining, and resort views in detail.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {images.map((item, index) => (
            <motion.div
              key={item.id}
              whileHover={{ scale: 1.04 }}
              className="relative cursor-pointer overflow-hidden rounded-2xl shadow-lg group"
              onClick={() => setSelectedIndex(index)}
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-64 object-cover"
              />

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex flex-col justify-end p-4">
                <h3 className="text-white font-semibold">{item.title}</h3>
                <span className="text-[#f77105] text-sm">{item.category}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* ===== LIGHTBOX ===== */}
      <AnimatePresence>
        {selectedIndex !== null && (
          <motion.div
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Close */}
            <button
              onClick={closeLightbox}
              className="absolute top-6 right-6 text-white text-2xl hover:text-[#f77105]"
            >
              <FaTimes />
            </button>

            {/* Prev */}
            <button
              onClick={prevImage}
              className="absolute left-6 text-white text-2xl hover:text-[#f77105]"
            >
              <FaChevronLeft />
            </button>

            {/* Image */}
            <motion.div
              key={images[selectedIndex].id}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="max-w-4xl w-full px-6"
            >
              <img
                src={images[selectedIndex].image}
                alt=""
                className="w-full max-h-[80vh] object-cover rounded-2xl"
              />
              <div className="text-center mt-4">
                <h3 className="text-white text-xl font-semibold">
                  {images[selectedIndex].title}
                </h3>
                <p className="text-[#f77105] text-sm">
                  {images[selectedIndex].category}
                </p>
              </div>
            </motion.div>

            {/* Next */}
            <button
              onClick={nextImage}
              className="absolute right-6 text-white text-2xl hover:text-[#f77105]"
            >
              <FaChevronRight />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
