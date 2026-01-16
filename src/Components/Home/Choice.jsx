import { motion } from "framer-motion";
import {
  FaHotel,
  FaMapMarkedAlt,
  FaHeadset,
  FaMoneyBillWave,
  FaLock,
  FaCalendarCheck,
} from "react-icons/fa";

const choices = [
  {
    icon: <FaHotel />,
    title: "Luxury Hotels",
    desc: "Stay in carefully selected hotels with premium comfort and service.",
  },
  {
    icon: <FaMapMarkedAlt />,
    title: "Handpicked Tours",
    desc: "Explore top destinations with curated tour experiences.",
  },
  {
    icon: <FaMoneyBillWave />,
    title: "Best Price Guarantee",
    desc: "Enjoy competitive pricing with no hidden charges.",
  },
  {
    icon: <FaCalendarCheck />,
    title: "Easy Booking",
    desc: "Book rooms and tours quickly with our simple booking system.",
  },
  {
    icon: <FaHeadset />,
    title: "24/7 Support",
    desc: "Our support team is always ready to help you anytime.",
  },
  {
    icon: <FaLock />,
    title: "Secure Payments",
    desc: "All payments are encrypted and 100% secure.",
  },
];

export default function TourChoice() {
  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 md:px-15 text-center">
        
        {/* Section Header */}
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-block mb-4 text-[#f77105] font-semibold uppercase tracking-wider"
        >
          Why Choose Us
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl font-bold text-gray-900"
        >
          We Make Your Tour Comfortable & Easy
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-5 text-gray-600 max-w-3xl mx-auto"
        >
          From luxury hotels to curated tours, we provide everything you need
          for a smooth and memorable travel experience.
        </motion.p>

        {/* Cards */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {choices.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-8 rounded-2xl border hover:shadow-xl transition group"
            >
              <div className="w-14 h-14 mx-auto flex items-center justify-center rounded-full bg-[#f77105]/10 text-[#f77105] text-2xl group-hover:bg-[#f77105] group-hover:text-white transition">
                {item.icon}
              </div>
              <h3 className="mt-6 text-xl font-semibold text-gray-900">
                {item.title}
              </h3>
              <p className="mt-3 text-gray-600 text-sm">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
