import { motion } from "framer-motion";

import g1 from "../../assets/offer-2.jpg";
import g2 from "../../assets/offer-3.jpg";
import g3 from "../../assets/offer-4.jpg";
import g4 from "../../assets/offer-5.jpg";
import g5 from "../../assets/offer-1.jpg";
import g6 from "../../assets/offer-6.jpg";
import g7 from "../../assets/offer-7.jpg";
import g8 from "../../assets/offer-8.jpg";

const gallery = [
  {
    id: 1,
    image: g1,
    title: "Maldives Escape",
    location: "Maldives",
    price: "$499",
    span: "row-span-2",
  },
  {
    id: 2,
    image: g2,
    title: "Dubai Luxury",
    location: "Dubai",
    price: "$699",
    span: "col-span-2",
  },
  {
    id: 3,
    image: g3,
    title: "Swiss Alps",
    location: "Switzerland",
    price: "$899",
    span: "",
  },
  {
    id: 4,
    image: g4,
    title: "Bali Retreat",
    location: "Bali",
    price: "$549",
    span: "row-span-2",
  },
  {
    id: 5,
    image: g5,
    title: "Paris City",
    location: "France",
    price: "$649",
    span: "",
  },
  {
    id: 6,
    image: g6,
    title: "Thailand Beach",
    location: "Thailand",
    price: "$599",
    span: "col-span-2",
  },
  
];

export default function Gallery() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 md:px-15">

        {/* Header */}
        <div className="mb-12">
          <span className="inline-block mb-3 bg-[#f77105]/10 text-[#f77105] text-xs font-semibold px-4 py-1 rounded-full">
            Gallery
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Explore Our Travel Moments
          </h2>
        </div>

        {/* Masonry Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 auto-rows-[220px] gap-4">
          {gallery.map((item) => (
            <motion.div
              key={item.id}
              whileHover={{ scale: 1.02 }}
              className={`relative overflow-hidden rounded-2xl group cursor-pointer ${item.span}`}
            >
              {/* Image */}
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition flex items-end">
                <div className="p-5 w-full">
                  <h3 className="text-white font-semibold text-lg">
                    {item.title}
                  </h3>
                  <p className="text-white/80 text-sm">
                    {item.location}
                  </p>
                  <span className="inline-block mt-2 bg-[#f77105] text-white text-sm px-3 py-1 rounded-full">
                    {item.price}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
