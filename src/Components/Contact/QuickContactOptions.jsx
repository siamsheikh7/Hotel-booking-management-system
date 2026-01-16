import { motion } from "framer-motion";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaWhatsapp,
  FaMapMarkedAlt,
} from "react-icons/fa";

const contacts = [
  {
    id: 1,
    icon: <FaPhoneAlt />,
    title: "Call Us",
    value: "+880 1234 567 890",
    action: "Call Now",
  },
  {
    id: 2,
    icon: <FaEnvelope />,
    title: "Email Us",
    value: "support@luxstay.com",
    action: "Send Email",
  },
  {
    id: 3,
    icon: <FaWhatsapp />,
    title: "WhatsApp",
    value: "+880 9876 543 210",
    action: "Chat Now",
  },
  {
    id: 4,
    icon: <FaMapMarkedAlt />,
    title: "Visit Us",
    value: "Beach Road, Cox’s Bazar",
    action: "View Map",
  },
];

export default function QuickContactOptions() {
  return (
    <section className="py-20 bg-gradient-to-b from-gray-900 to-black">
      <div className="max-w-7xl mx-auto px-6 md:px-15">

        {/* Section Header */}
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            Quick Contact Options
          </h2>
          <p className="text-gray-400 mt-3 max-w-xl mx-auto">
            Choose the most convenient way to reach us — we’re always happy to help.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {contacts.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              viewport={{ once: true }}
              className="group relative rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-6 text-center hover:border-[#f77105]/60 transition"
            >
              {/* Icon */}
              <div className="mx-auto w-16 h-16 flex items-center justify-center rounded-full bg-[#f77105]/10 text-[#f77105] text-2xl group-hover:scale-110 transition">
                {item.icon}
              </div>

              {/* Text */}
              <h3 className="mt-5 text-lg font-semibold text-white">
                {item.title}
              </h3>
              <p className="text-gray-400 text-sm mt-2">
                {item.value}
              </p>

              {/* Button */}
              <button className="mt-5 text-sm font-semibold text-[#f77105] hover:underline cursor-pointer">
                {item.action}
              </button>

              {/* Hover Glow */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition pointer-events-none bg-gradient-to-t from-[#f77105]/10 to-transparent" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
