import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaCalendarAlt,
  FaUser,
  FaBed,
  FaCheckCircle,
  FaShieldAlt,
  FaStar,
  FaWallet,
} from "react-icons/fa";

export default function BookingSection() {
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSuccess(true);
    setTimeout(() => setSuccess(false), 3000);
  };

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 md:px-15 grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

        {/* LEFT — BOOKING FORM */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="bg-white rounded-3xl shadow-xl p-10"
        >
          <span className="inline-block mb-4 bg-[#f77105]/10 text-[#f77105] px-5 py-2 rounded-full text-sm font-semibold">
            Secure Booking
          </span>

          <h2 className="text-3xl font-bold text-gray-900 mb-8">
            Book Your Stay
          </h2>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Room */}
            <div>
              <label className="text-sm font-medium text-gray-600">
                Room Type
              </label>
              <div className="relative mt-2">
                <FaBed className="absolute left-4 top-1/2 -translate-y-1/2 text-[#f77105]" />
                <select className="w-full pl-12 pr-4 py-3 border rounded-full outline-none focus:border-[#f77105]">
                  <option>Deluxe Ocean View</option>
                  <option>Family Suite</option>
                  <option>Luxury King Suite</option>
                </select>
              </div>
            </div>

            {/* Dates */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-gray-600">
                  Check In
                </label>
                <div className="relative mt-2">
                  <FaCalendarAlt className="absolute left-4 top-1/2 -translate-y-1/2 text-[#f77105]" />
                  <input type="date" className="w-full pl-12 pr-4 py-3 border rounded-full outline-none focus:border-[#f77105]" />
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-600">
                  Check Out
                </label>
                <div className="relative mt-2">
                  <FaCalendarAlt className="absolute left-4 top-1/2 -translate-y-1/2 text-[#f77105]" />
                  <input type="date" className="w-full pl-12 pr-4 py-3 border rounded-full outline-none focus:border-[#f77105]" />
                </div>
              </div>
            </div>

            {/* Guests */}
            <div>
              <label className="text-sm font-medium text-gray-600">
                Guests
              </label>
              <div className="relative mt-2">
                <FaUser className="absolute left-4 top-1/2 -translate-y-1/2 text-[#f77105]" />
                <select className="w-full pl-12 pr-4 py-3 border rounded-full outline-none focus:border-[#f77105]">
                  <option>1 Guest</option>
                  <option>2 Guests</option>
                  <option>3 Guests</option>
                  <option>4+ Guests</option>
                </select>
              </div>
            </div>

            <textarea
              placeholder="Special requests (optional)"
              className="w-full p-4 border rounded-2xl outline-none focus:border-[#f77105]"
            />

            <button className="w-full py-4 rounded-full bg-[#f77105] text-white font-semibold hover:bg-orange-600 transition cursor-pointer">
              Confirm Booking
            </button>
          </form>
        </motion.div>

        {/* RIGHT — RICH CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="space-y-8"
        >
          {/* PRICE SUMMARY */}
          <div className="bg-white rounded-3xl shadow p-8">
            <h3 className="font-semibold text-lg text-gray-900 mb-4">
              Booking Summary
            </h3>

            <div className="flex justify-between text-gray-600 mb-2">
              <span>Room (2 Nights)</span>
              <span>$360</span>
            </div>
            <div className="flex justify-between text-gray-600 mb-2">
              <span>Taxes & Fees</span>
              <span>$40</span>
            </div>

            <div className="border-t pt-4 flex justify-between text-lg font-bold text-gray-900">
              <span>Total</span>
              <span className="text-[#f77105]">$400</span>
            </div>
          </div>

          {/* HIGHLIGHTS */}
          <div className="bg-white rounded-3xl shadow p-8">
            <h4 className="font-semibold text-gray-900 mb-4">
              What You’ll Enjoy
            </h4>
            <ul className="space-y-3 text-gray-600">
              <li className="flex gap-3">
                <FaStar className="text-[#f77105]" />
                Ocean-view luxury rooms
              </li>
              <li className="flex gap-3">
                <FaCheckCircle className="text-[#f77105]" />
                Free breakfast & Wi-Fi
              </li>
              <li className="flex gap-3">
                <FaCheckCircle className="text-[#f77105]" />
                Access to pool, spa & gym
              </li>
            </ul>
          </div>

          {/* TRUST & POLICY */}
          <div className="bg-[#f77105]/10 rounded-3xl p-8">
            <div className="flex items-start gap-4">
              <FaShieldAlt className="text-[#f77105] text-2xl mt-1" />
              <div>
                <h4 className="font-semibold text-gray-900">
                  Safe & Flexible Booking
                </h4>
                <p className="text-gray-600 mt-2 text-sm">
                  Free cancellation within 24 hours. Secure payment and no
                  hidden charges.
                </p>
              </div>
            </div>
          </div>

          {/* PAYMENT NOTE */}
          <div className="flex items-center gap-3 text-gray-500 text-sm">
            <FaWallet className="text-[#f77105]" />
            Pay at hotel or online – your choice
          </div>
        </motion.div>
      </div>

      {/* SUCCESS POPUP */}
      <AnimatePresence>
        {success && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
          >
            <div className="bg-white p-10 rounded-3xl text-center shadow-xl">
              <FaCheckCircle className="text-green-500 text-5xl mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-900">
                Booking Successful!
              </h3>
              <p className="text-gray-500 mt-2">
                Your booking request has been received.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
