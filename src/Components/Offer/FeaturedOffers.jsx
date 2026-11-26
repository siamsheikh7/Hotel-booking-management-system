import { motion } from "framer-motion";
import { FaBed, FaSpa, FaUtensils } from "react-icons/fa";
import offer1 from "../../assets/faca/food-1.jpg";
import offer2 from "../../assets/faca/spa-1.jpg";
import offer3 from "../../assets/faca/pool-2.jpg";

const offers = [
  {
    id: 1,
    title: "Luxury Ocean View Package",
    subtitle: "Perfect for couples & honeymoon",
    oldPrice: 420,
    newPrice: 299,
    image: offer1,
    perks: [
      { icon: <FaBed />, text: "2 Nights Luxury Stay" },
      { icon: <FaSpa />, text: "Free Spa Session" },
      { icon: <FaUtensils />, text: "Daily Breakfast Included" },
    ],
    badge: "Best Seller",
  },
  {
    id: 2,
    title: "Family Comfort Deal",
    subtitle: "Spacious rooms for families",
    oldPrice: 380,
    newPrice: 260,
    image: offer2,
    perks: [
      { icon: <FaBed />, text: "Family Suite" },
      { icon: <FaUtensils />, text: "Kids Meal Free" },
      { icon: <FaSpa />, text: "Pool Access" },
    ],
    badge: "Family Favorite",
  },
  {
    id: 3,
    title: "Wellness & Relax Package",
    subtitle: "Rejuvenate your body & mind",
    oldPrice: 450,
    newPrice: 320,
    image: offer3,
    perks: [
      { icon: <FaSpa />, text: "Full Spa Therapy" },
      { icon: <FaBed />, text: "Premium King Room" },
      { icon: <FaUtensils />, text: "Healthy Breakfast" },
    ],
    badge: "Limited Offer",
  },
  {
    id: 4,
    title: "Family Comfort Deal",
    subtitle: "Spacious rooms for families",
    oldPrice: 380,
    newPrice: 260,
    image: offer2,
    perks: [
      { icon: <FaBed />, text: "Family Suite" },
      { icon: <FaUtensils />, text: "Kids Meal Free" },
      { icon: <FaSpa />, text: "Pool Access" },
    ],
    badge: "Family Favorite",
  },
  {
    id: 5,
    title: "Luxury Ocean View Package",
    subtitle: "Perfect for couples & honeymoon",
    oldPrice: 420,
    newPrice: 299,
    image: offer1,
    perks: [
      { icon: <FaBed />, text: "2 Nights Luxury Stay" },
      { icon: <FaSpa />, text: "Free Spa Session" },
      { icon: <FaUtensils />, text: "Daily Breakfast Included" },
    ],
    badge: "Best Seller",
  },
  {
    id: 6,
    title: "Wellness & Relax Package",
    subtitle: "Rejuvenate your body & mind",
    oldPrice: 450,
    newPrice: 320,
    image: offer3,
    perks: [
      { icon: <FaSpa />, text: "Full Spa Therapy" },
      { icon: <FaBed />, text: "Premium King Room" },
      { icon: <FaUtensils />, text: "Healthy Breakfast" },
    ],
    badge: "Limited Offer",
  },
];





export default function FeaturedOffers() {
  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 md:px-15">

        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block bg-[#f77105] text-white text-xs font-semibold px-4 py-1 rounded-full mb-3">
            Featured Deals
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Handpicked Offers for You
          </h2>
          <p className="text-gray-500 mt-3 max-w-2xl mx-auto">
            Carefully curated deals with maximum comfort and exclusive benefits.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {offers.map((offer, index) => (
            <motion.div
              key={offer.id}
              whileHover={{ y: -8 }}
              transition={{ duration: 0.4 }}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl relative"
            >
              {/* Image */}
              <div className="relative h-56 overflow-hidden">
                <img
                  src={offer.image}
                  alt={offer.title}
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-4 left-4 bg-[#f77105] text-white text-xs font-semibold px-3 py-1 rounded-full">
                  {offer.badge}
                </span>
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col h-full">
                <h3 className="text-lg font-semibold text-gray-900">
                  {offer.title}
                </h3>
                <p className="text-sm text-gray-500 mb-4">
                  {offer.subtitle}
                </p>

                {/* Perks */}
                <ul className="space-y-2 text-sm text-gray-600 mb-6">
                  {offer.perks.map((perk, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <span className="text-[#f77105]">{perk.icon}</span>
                      {perk.text}
                    </li>
                  ))}
                </ul>

                {/* Price + CTA */}
                <div className="mt-auto flex items-center justify-between">
                  <div>
                    <span className="text-sm text-gray-400 line-through">
                      ${offer.oldPrice}
                    </span>
                    <div className="text-2xl font-bold text-[#f77105]">
                      ${offer.newPrice}
                    </div>
                  </div>
                  <button className="px-5 py-2 rounded-full bg-[#f77105] text-white font-semibold hover:bg-orange-600 transition">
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
