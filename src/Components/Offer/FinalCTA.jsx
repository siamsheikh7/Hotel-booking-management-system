import { motion } from "framer-motion";
import bg from "../../assets/offer-5.jpg";

export default function FinalBookingCTA() {
  return (
    <section className="relative py-28 overflow-hidden">

      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${bg})` }}
      />
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />

      <div className="relative max-w-7xl mx-auto px-6 md:px-15 grid lg:grid-cols-2 gap-16 items-center text-white">

        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span className="inline-block mb-4 bg-[#f77105] text-sm font-semibold px-5 py-2 rounded-full">
            Secure Your Stay
          </span>

          <h2 className="text-4xl md:text-5xl font-bold leading-tight">
            Ready to Experience <br /> Luxury & Comfort?
          </h2>

          <p className="mt-6 text-gray-200 max-w-lg">
            Fill out the booking form and our team will confirm your reservation
            with exclusive offers, premium rooms, and world-class facilities.
          </p>

          <ul className="mt-8 space-y-3 text-gray-300">
            <li>✔ Best price guarantee</li>
            <li>✔ Flexible check-in & check-out</li>
            <li>✔ Premium rooms & facilities</li>
            <li>✔ 24/7 customer support</li>
          </ul>
        </motion.div>

        {/* RIGHT FORM */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/20"
        >
          <h3 className="text-2xl font-semibold mb-6">
            Book Your Stay
          </h3>

          <form className="space-y-4">

            <div className="grid grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Full Name"
                className="w-full px-4 py-3 rounded-xl bg-white/20 text-white placeholder-gray-300 outline-none focus:ring-2 focus:ring-[#f77105]"
              />
              <input
                type="email"
                placeholder="Email Address"
                className="w-full px-4 py-3 rounded-xl bg-white/20 text-white placeholder-gray-300 outline-none focus:ring-2 focus:ring-[#f77105]"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <input
                type="date"
                className="w-full px-4 py-3 rounded-xl bg-white/20 text-white outline-none focus:ring-2 focus:ring-[#f77105]"
              />
              <input
                type="date"
                className="w-full px-4 py-3 rounded-xl bg-white/20 text-white outline-none focus:ring-2 focus:ring-[#f77105]"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <select className="w-full px-4 py-3 rounded-xl bg-white/20 text-white outline-none">
                <option className="text-black">Room Type</option>
                <option className="text-black">Deluxe Room</option>
                <option className="text-black">Luxury Suite</option>
                <option className="text-black">Family Suite</option>
              </select>

              <select className="w-full px-4 py-3 rounded-xl bg-white/20 text-white outline-none">
                <option className="text-black">Guests</option>
                <option className="text-black">1</option>
                <option className="text-black">2</option>
                <option className="text-black">3+</option>
              </select>
            </div>

            <textarea
              placeholder="Special Requests (Optional)"
              rows="3"
              className="w-full px-4 py-3 rounded-xl bg-white/20 text-white placeholder-gray-300 outline-none focus:ring-2 focus:ring-[#f77105]"
            />

            <button
              type="submit"
              className="w-full mt-4 px-6 py-3 rounded-full bg-[#f77105] hover:bg-orange-600 transition font-semibold shadow-xl cursor-pointer"
            >
              Confirm Booking
            </button>

          </form>
        </motion.div>
      </div>
    </section>
  );
}
