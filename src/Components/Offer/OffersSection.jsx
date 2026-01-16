import { useState } from "react";
import { motion } from "framer-motion";
import { FaMapMarkerAlt, FaClock } from "react-icons/fa";

import offer1 from "../../assets/offer-1.jpg";
import offer2 from "../../assets/offer-2.jpg";
import offer3 from "../../assets/offer-3.jpg";
import offer4 from "../../assets/offer-4.jpg";
import offer5 from "../../assets/offer-5.jpg";
import offer6 from "../../assets/offer-6.jpg";

const offers = [
  {
    id: 1,
    title: "Deluxe Ocean View Room",
    category: "Rooms",
    location: "Maldives",
    duration: "2 Nights",
    oldPrice: 260,
    newPrice: 180,
    image: offer1,
  },
  {
    id: 2,
    title: "Luxury Family Suite",
    category: "Family",
    location: "Dubai",
    duration: "3 Nights",
    oldPrice: 420,
    newPrice: 320,
    image: offer2,
  },
  {
    id: 3,
    title: "Romantic Honeymoon Package",
    category: "Honeymoon",
    location: "Bali",
    duration: "4 Nights",
    oldPrice: 520,
    newPrice: 410,
    image: offer3,
  },
  {
    id: 4,
    title: "Weekend City Escape",
    category: "Weekend",
    location: "Paris",
    duration: "2 Nights",
    oldPrice: 300,
    newPrice: 230,
    image: offer4,
  },
  {
    id: 5,
    title: "Island Tour Experience",
    category: "Tours",
    location: "Thailand",
    duration: "5 Days",
    oldPrice: 600,
    newPrice: 490,
    image: offer5,
  },
  {
    id: 6,
    title: "Premium Mountain Resort",
    category: "Rooms",
    location: "Switzerland",
    duration: "3 Nights",
    oldPrice: 480,
    newPrice: 360,
    image: offer6,
  },
];

/* ===== FILTER OPTIONS ===== */
const filters = ["All", "Rooms", "Tours", "Weekend", "Family", "Honeymoon"];

export default function OffersSection() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredOffers =
    activeFilter === "All"
      ? offers
      : offers.filter((offer) => offer.category === activeFilter);

  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 md:px-15">

        {/* ===== SECTION HEADER ===== */}
        <div className="text-center mb-14">
          <span className="inline-block bg-[#f77105] text-white text-sm font-semibold px-5 py-2 rounded-full shadow">
            Special Deals
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-4">
            Exclusive Offers For You
          </h2>
          <p className="text-gray-500 mt-3 max-w-2xl mx-auto">
            Choose from our handpicked hotel rooms and tour packages with
            limited-time discounts.
          </p>
        </div>

        {/* ===== FILTER BAR ===== */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-6 py-2 rounded-full text-sm font-semibold transition
                ${
                  activeFilter === filter
                    ? "bg-[#f77105] text-white shadow cursor-pointer"
                    : "bg-white text-gray-600 border hover:border-[#f77105] hover:text-[#f77105] cursor-pointer"
                }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* ===== OFFER GRID ===== */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredOffers.map((offer) => (
            <motion.div
              key={offer.id}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.3 }}
              className="bg-white rounded-2xl shadow-lg overflow-hidden"
            >
              {/* Image */}
              <div className="relative h-56 overflow-hidden">
                <img
                  src={offer.image}
                  alt={offer.title}
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-4 left-4 bg-black/80 text-white text-xs px-3 py-1 rounded-full">
                  {offer.category}
                </span>
              </div>

              {/* Content */}
              <div className="p-5">
                <h3 className="text-lg font-semibold text-gray-900">
                  {offer.title}
                </h3>

                <div className="flex items-center gap-4 text-sm text-gray-500 mt-2">
                  <span className="flex items-center gap-1">
                    <FaMapMarkerAlt className="text-[#f77105]" />
                    {offer.location}
                  </span>
                  <span className="flex items-center gap-1">
                    <FaClock className="text-[#f77105]" />
                    {offer.duration}
                  </span>
                </div>

                {/* Price + Button */}
                <div className="flex items-center justify-between mt-5">
                  <div>
                    <span className="text-sm text-gray-400 line-through">
                      ${offer.oldPrice}
                    </span>
                    <div className="text-xl font-bold text-[#f77105]">
                      ${offer.newPrice}
                    </div>
                  </div>

                  <button className="px-4 py-2 text-sm font-semibold rounded-full border border-[#f77105] text-[#f77105] hover:bg-[#f77105] hover:text-white transition cursor-pointer">
                    View Details
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
