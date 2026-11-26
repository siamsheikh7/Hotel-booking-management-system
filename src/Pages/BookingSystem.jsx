import { useState } from "react";
import { FaBed, FaCalendarAlt, FaUser } from "react-icons/fa";

export default function Booking() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    checkIn: "",
    checkOut: "",
    guests: 1,
  });

  return (
    <section className="min-h-screen bg-gray-100 py-20 px-4 md:px-15">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">

        {/* LEFT – BOOKING FORM */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow p-8">
          <h2 className="text-2xl font-semibold text-gray-800">
            Complete Your Booking
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Fill in your details to confirm your reservation
          </p>

          <form className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5">

            <input
              type="text"
              placeholder="Full Name"
              className="input"
            />

            <input
              type="email"
              placeholder="Email Address"
              className="input"
            />

            <input
              type="tel"
              placeholder="Phone Number"
              className="input"
            />

            <select className="input">
              <option>Select Room / Tour</option>
              <option>Deluxe Ocean View</option>
              <option>Family Suite</option>
              <option>Luxury King Suite</option>
            </select>

            <div className="relative">
              <FaCalendarAlt className="icon" />
              <input type="date" className="input pl-10" />
            </div>

            <div className="relative">
              <FaCalendarAlt className="icon" />
              <input type="date" className="input pl-10" />
            </div>

            <div className="relative">
              <FaUser className="icon" />
              <input type="number" min="1" className="input pl-10" />
            </div>

            <textarea
              placeholder="Special Requests (Optional)"
              className="input md:col-span-2 h-28 resize-none"
            ></textarea>

            <button
              type="submit"
              className="md:col-span-2 bg-[#f77105] text-white py-3 rounded-lg font-medium hover:bg-orange-600 transition cursor-pointer"
            >
              Confirm Booking
            </button>
          </form>
        </div>

        {/* RIGHT – BOOKING DETAILS */}
        <div className="bg-white rounded-xl shadow p-6 h-fit sticky top-28">

          <h3 className="text-lg font-semibold text-gray-800">
            Booking Summary
          </h3>

          <div className="mt-4 space-y-4">

            <div className="flex items-center justify-between">
              <span className="text-gray-500">Room</span>
              <span className="font-medium">Deluxe Ocean View</span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-gray-500">Guests</span>
              <span>2 Adults</span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-gray-500">Nights</span>
              <span>2 Nights</span>
            </div>

            <hr />

            <div className="flex items-center justify-between">
              <span className="text-gray-500">Price / Night</span>
              <span>$180</span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-gray-500">Taxes & Fees</span>
              <span>$20</span>
            </div>

            <hr />

            <div className="flex items-center justify-between text-lg font-semibold">
              <span>Total</span>
              <span className="text-[#f77105]">$380</span>
            </div>

          </div>

          <p className="text-xs text-gray-400 mt-4">
            * Free cancellation up to 24 hours before check-in
          </p>
        </div>

      </div>
    </section>
  );
}
