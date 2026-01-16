import { motion } from "framer-motion";
import { FaMapMarkerAlt, FaClock, FaTag } from "react-icons/fa";

import offer1 from "../../assets/offer-1.jpg";
import offer2 from "../../assets/offer-2.jpg";
import offer3 from "../../assets/offer-3.jpg";
import offer4 from "../../assets/offer-4.jpg";
import offer5 from "../../assets/offer-5.jpg";
import offer6 from "../../assets/offer-6.jpg";

/* ===== ALL OFFERS DATA ===== */
const allOffers = [
  {
    id: 1,
    title: "Deluxe Ocean View Room",
    category: "Room",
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
    title: "Romantic Honeymoon Escape",
    category: "Honeymoon",
    location: "Bali",
    duration: "4 Nights",
    oldPrice: 520,
    newPrice: 410,
    image: offer3,
  },
  {
    id: 4,
    title: "Weekend City Break",
    category: "Weekend",
    location: "Paris",
    duration: "2 Nights",
    oldPrice: 300,
    newPrice: 230,
    image: offer4,
  },
  {
    id: 5,
    title: "Island Adventure Tour",
    category: "Tour",
    location: "Thailand",
    duration: "5 Days",
    oldPrice: 600,
    newPrice: 490,
    image: offer5,
  },
  {
    id: 6,
    title: "Premium Mountain Resort",
    category: "Room",
    location: "Switzerland",
    duration: "3 Nights",
    oldPrice: 480,
    newPrice: 360,
    image: offer6,
  },
];

export default function AllAvailableOffers() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-15">

        {/* ===== SECTION HEADER ===== */}
        <div className="mb-16 text-center">
          <span className="inline-flex items-center gap-2 bg-orange-100 text-[#f77105] text-sm font-semibold px-5 py-2 rounded-full">
            <FaTag />
            All Offers
          </span>

          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-4">
            Browse All Available Deals
          </h2>

          <p className="text-gray-500 mt-3 max-w-2xl mx-auto">
            Discover exclusive hotel rooms and tour packages tailored for every
            traveler.
          </p>
        </div>

        {/* ===== OFFER GRID ===== */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {allOffers.map((offer) => (
            <motion.div
              key={offer.id}
              whileHover={{ y: -8 }}
              transition={{ duration: 0.3 }}
              className="group bg-gray-50 rounded-2xl shadow hover:shadow-xl overflow-hidden"
            >
              {/* Image */}
              <div className="relative h-60 overflow-hidden">
                <img
                  src={offer.image}
                  alt={offer.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />

                {/* Category */}
                <span className="absolute top-4 left-4 bg-black/80 text-white text-xs px-3 py-1 rounded-full">
                  {offer.category}
                </span>
              </div>

              {/* Content */}
              <div className="p-6">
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

                {/* Price */}
                <div className="flex items-center justify-between mt-5">
                  <div>
                    <span className="text-sm text-gray-400 line-through">
                      ${offer.oldPrice}
                    </span>
                    <div className="text-2xl font-bold text-[#f77105]">
                      ${offer.newPrice}
                    </div>
                  </div>

                  <button className="px-5 py-2 text-sm font-semibold rounded-full border border-[#f77105] text-[#f77105] hover:bg-[#f77105] hover:text-white transition cursor-pointer">
                    Book Now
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
