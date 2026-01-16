import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaCheckCircle } from "react-icons/fa";

export default function BookingCTA() {
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSuccess(true);
    setTimeout(() => setSuccess(false), 3000);
  };

  return (
    <section className="relative py-4 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 md:px-15">

        {/* Header */}
        <div className="max-w-2xl mb-16">
          <span className="inline-block mb-3 bg-[#f77105]/10 text-[#f77105] text-xs font-semibold px-4 py-1 rounded-full">
            Booking
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight">
            Book Your Trip with Confidence
          </h2>
          <p className="text-gray-600 mt-4">
            Secure your destination with flexible dates, transparent pricing,
            and instant confirmation.
          </p>
        </div>

        {/* Booking Card */}
        <div className="bg-gray-50 rounded-3xl shadow-lg p-8 md:p-12">
          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {/* Destination */}
            <div>
              <label className="label">Destination</label>
              <input
                type="text"
                placeholder="Where are you going?"
                className="input"
                required
              />
            </div>

            {/* Check In */}
            <div>
              <label className="label">Check In</label>
              <input type="date" className="input" required />
            </div>

            {/* Check Out */}
            <div>
              <label className="label">Check Out</label>
              <input type="date" className="input" required />
            </div>

            {/* Guests */}
            <div>
              <label className="label">Guests</label>
              <select className="input">
                <option>1 Guest</option>
                <option>2 Guests</option>
                <option>3 Guests</option>
                <option>4 Guests</option>
                <option>5+ Guests</option>
              </select>
            </div>

            {/* Email */}
            <div>
              <label className="label">Email</label>
              <input
                type="email"
                placeholder="you@example.com"
                className="input"
                required
              />
            </div>

            {/* Phone */}
            <div>
              <label className="label">Phone (optional)</label>
              <input
                type="tel"
                placeholder="+880 ..."
                className="input"
              />
            </div>

            {/* Submit */}
            <div className="md:col-span-3 flex justify-end mt-4">
              <button
                type="submit"
                className="bg-[#f77105] hover:bg-orange-600 text-white px-10 py-4 rounded-full font-semibold transition cursor-pointer"
              >
                Confirm Booking
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Success Modal */}
      <AnimatePresence>
        {success && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
          >
            <motion.div
              initial={{ y: 40, scale: 0.95 }}
              animate={{ y: 0, scale: 1 }}
              exit={{ y: 40, scale: 0.95 }}
              className="bg-white rounded-2xl p-10 text-center max-w-sm shadow-xl"
            >
              <FaCheckCircle className="text-[#f77105] text-5xl mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-900">
                Booking Confirmed
              </h3>
              <p className="text-gray-600 mt-2">
                We’ve received your request and will contact you shortly.
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
