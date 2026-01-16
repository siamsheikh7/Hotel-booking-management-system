import { motion } from "framer-motion";

// Import images
import img1 from "../../assets/offer-1.jpg";
import img2 from "../../assets/offer-2.jpg";
import img3 from "../../assets/offer-3.jpg";
import img4 from "../../assets/offer-4.jpg";
import img5 from "../../assets/offer-5.jpg";
import img6 from "../../assets/offer-6.jpg";

// Gallery items with details
const galleryItems = [
  { id: 1, title: "Deluxe Room", category: "Room", price: "$180", image: img1 },
  { id: 2, title: "Ocean View Suite", category: "Ocean", price: "$250", image: img2 },
  { id: 3, title: "Spa & Wellness", category: "Spa", price: "$150", image: img3 },
  { id: 4, title: "Fine Dining", category: "Dining", price: "$90", image: img4 },
  { id: 5, title: "Infinity Pool", category: "Pool", price: "$120", image: img5 },
  { id: 6, title: "Luxury Suite", category: "Room", price: "$300", image: img6 },
];

export default function GalleryHover() {
  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 md:px-15">

        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="inline-block mb-2 bg-[#f77105] text-white text-xs md:text-sm font-semibold px-4 py-2 rounded-full">
            Gallery
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Explore Our Stunning Experiences
          </h2>
          <p className="text-gray-500 mt-2 max-w-2xl mx-auto">
            Hover over each image to discover more details about our rooms, dining, spa, and pool experiences.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {galleryItems.map((item) => (
            <motion.div
              key={item.id}
              whileHover={{ scale: 1.05 }}
              className="relative overflow-hidden rounded-2xl shadow-lg cursor-pointer group"
            >
              {/* Image */}
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-64 object-cover transition-transform duration-500"
              />

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition flex flex-col justify-center items-center text-center p-4">
                <h3 className="text-white font-bold text-lg">{item.title}</h3>
                <span className="text-[#f77105] font-semibold mt-2">{item.category}</span>
                <span className="text-white mt-1">{item.price}</span>
                <button className="mt-4 px-5 py-2 rounded-full border border-[#f77105] text-[#f77105] hover:bg-[#f77105] hover:text-white transition">
                  View Details
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
