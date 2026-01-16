import { motion } from "framer-motion";
import {
  FaMoneyBillWave,
  FaPercent,
  FaHotel,
  FaSmile,
} from "react-icons/fa";

const savingsData = [
  {
    id: 1,
    icon: <FaMoneyBillWave />,
    value: "$1.2M+",
    label: "Total Savings",
    desc: "Saved by our customers through exclusive offers",
  },
  {
    id: 2,
    icon: <FaPercent />,
    value: "35%",
    label: "Average Discount",
    desc: "Compared to standard market prices",
  },
  {
    id: 3,
    icon: <FaHotel />,
    value: "5,000+",
    label: "Bookings",
    desc: "Successful hotel & resort reservations",
  },
  {
    id: 4,
    icon: <FaSmile />,
    value: "98%",
    label: "Happy Guests",
    desc: "Customer satisfaction rate",
  },
];

export default function CustomerSavings() {
  return (
    <section className="py-24 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-6 md:px-15">

        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block mb-3 bg-[#f77105] text-white text-sm font-semibold px-6 py-2 rounded-full shadow">
            Customer Savings
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Real Savings, Real Experiences
          </h2>
          <p className="text-gray-500 mt-3 max-w-2xl mx-auto">
            Thousands of travelers save more every day by booking directly
            through our exclusive hotel and resort deals.
          </p>
        </div>

        {/* Savings Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {savingsData.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition group"
            >
              <div className="w-14 h-14 flex items-center justify-center rounded-full bg-[#f77105]/10 text-[#f77105] text-2xl mb-5 group-hover:scale-110 transition">
                {item.icon}
              </div>

              <h3 className="text-3xl font-bold text-gray-900">
                {item.value}
              </h3>

              <p className="text-lg font-semibold text-gray-800 mt-1">
                {item.label}
              </p>

              <p className="text-sm text-gray-500 mt-2 leading-relaxed">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <button className="px-8 py-3 rounded-full bg-[#f77105] text-white font-semibold hover:bg-orange-600 transition shadow-lg cursor-pointer">
            Start Saving Today
          </button>
        </div>

      </div>
    </section>
  );
}
