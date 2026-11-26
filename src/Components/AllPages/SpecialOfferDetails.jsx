import { useParams, Link } from "react-router-dom";
import { offers } from "../../Data/LimitedRoomData";
import {
  FaBed,
  FaBath,
  FaUser,
  FaCheckCircle,
  FaArrowLeft,
} from "react-icons/fa";

export default function SpecialOfferDetails() {
  const { id } = useParams();
  const offer = offers.find((item) => item.id === Number(id));

  if (!offer) {
    return <div className="py-20 text-center">Offer not found</div>;
  }

  return (
    <section className="bg-gray-50">
      {/* ===== HERO IMAGE ===== */}
      <div className="relative h-[70vh]">
        <img
          src={offer.image}
          alt={offer.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40" />

        {/* Back Button */}
        <Link
          to="/offers"
          className="absolute top-6 left-6 flex items-center gap-2 bg-white/90 px-4 py-2 rounded-full text-sm font-medium hover:bg-white transition"
        >
          <FaArrowLeft /> Back
        </Link>

        {/* Title */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-center text-white">
          <h1 className="text-3xl md:text-5xl font-bold">
            {offer.title}
          </h1>
          <p className="mt-2 text-lg opacity-90">
            {offer.nights}
          </p>
        </div>
      </div>

      {/* ===== CONTENT ===== */}
      <div className="max-w-7xl mx-auto px-6 md:px-15 grid lg:grid-cols-3 gap-10 py-20">

        {/* ===== LEFT CONTENT ===== */}
        <div className="lg:col-span-2">

          {/* Amenities */}
          <div className="bg-white rounded-2xl shadow p-6 mb-8">
            <h3 className="text-xl font-semibold text-gray-900 mb-5">
              Room Highlights
            </h3>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-6 text-gray-600">
              <span className="flex items-center gap-2">
                <FaBed className="text-[#f77105]" /> {offer.beds} Beds
              </span>
              <span className="flex items-center gap-2">
                <FaBath className="text-[#f77105]" /> {offer.baths} Bathrooms
              </span>
              <span className="flex items-center gap-2">
                <FaUser className="text-[#f77105]" /> {offer.people} Guests
              </span>
            </div>
          </div>

          {/* Description */}
          <div className="bg-white rounded-2xl shadow p-6 mb-8">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              About This Room
            </h3>
            <p className="text-gray-600 leading-relaxed">
              {offer.description}
            </p>
          </div>

          {/* Included Features */}
          <div className="bg-white rounded-2xl shadow p-6">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">
              What’s Included
            </h3>

            <ul className="grid md:grid-cols-2 gap-4 text-gray-600">
              {[
                "Free Wi-Fi",
                "Air Conditioning",
                "Ocean / City View",
                "Daily Breakfast",
                "Room Service",
                "Smart TV",
              ].map((item, index) => (
                <li key={index} className="flex items-center gap-2">
                  <FaCheckCircle className="text-[#f77105]" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* ===== RIGHT BOOKING CARD ===== */}
        <aside className="sticky top-28 h-fit">
          <div className="bg-white rounded-2xl shadow-xl p-6 border">
            <h3 className="text-lg font-semibold text-gray-900">
              Booking Summary
            </h3>

            <div className="mt-4">
              <span className="text-gray-400 line-through mr-2">
                ${offer.oldPrice}
              </span>
              <span className="text-3xl font-bold text-[#f77105]">
                ${offer.newPrice}
              </span>
              <span className="text-sm text-gray-500"> / stay</span>
            </div>

            <div className="mt-6 space-y-3 text-sm text-gray-600">
              <p>✔ {offer.nights}</p>
              <p>✔ Up to {offer.people} guests</p>
              <p>✔ Free cancellation</p>
            </div>

            <Link
              to="/booking"
              state={{ room: offer }}
              className="block text-center mt-6 bg-[#f77105] text-white py-3 rounded-full font-semibold hover:bg-black transition"
            >
              Book Now
            </Link>
          </div>
        </aside>

      </div>
    </section>
  );
}
