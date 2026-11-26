import { useParams } from "react-router-dom";
import { offers } from "../../Data/HotOfferData";
import {
  FaMapMarkerAlt,
  FaClock,
  FaUsers,
  FaCheckCircle,
} from "react-icons/fa";

export default function OfferDetails() {
  const { id } = useParams();
  const offer = offers.find((item) => item.id === Number(id));

  if (!offer) {
    return (
      <div className="text-center py-32 text-xl font-semibold">
        Offer Not Found
      </div>
    );
  }

  return (
    <section className="bg-gray-50">
      {/* ===== HERO IMAGE ===== */}
      <div className="relative h-[70vh] w-full">
        <img
          src={offer.image}
          alt={offer.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40" />

        {/* Title & Price */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-full max-w-6xl px-6 text-white">
          <span className="inline-block bg-[#f77105] px-5 py-2 rounded-full text-sm font-semibold mb-4">
            Limited Offer
          </span>

          <h1 className="text-3xl md:text-5xl font-bold leading-tight">
            {offer.title}
          </h1>

          <div className="flex items-center gap-4 mt-4 text-lg">
            <span className="text-3xl font-bold">
              {offer.price}
            </span>
            {offer.old_price && (
              <span className="line-through text-gray-300">
                {offer.old_price}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* ===== CONTENT ===== */}
      <div className="max-w-6xl mx-auto px-6 py-16 grid lg:grid-cols-3 gap-12">

        {/* LEFT CONTENT */}
        <div className="lg:col-span-2">

          {/* Info Cards */}
          <div className="grid sm:grid-cols-3 gap-6 mb-10">
            <InfoCard icon={<FaMapMarkerAlt />} label="Location" value={offer.location} />
            <InfoCard icon={<FaClock />} label="Duration" value={offer.duration} />
            <InfoCard icon={<FaUsers />} label="People" value={offer.people} />
          </div>

          {/* Description */}
          <div className="bg-white rounded-2xl p-8 shadow">
            <h2 className="text-2xl font-bold mb-4">
              Tour Overview
            </h2>
            <p className="text-gray-600 leading-relaxed">
              {offer.description}
            </p>
          </div>

          {/* Highlights */}
          <div className="bg-white rounded-2xl p-8 shadow mt-10">
            <h2 className="text-2xl font-bold mb-6">
              What’s Included
            </h2>
            <ul className="grid sm:grid-cols-2 gap-4 text-gray-600">
              {offer.highlights.map((item, index) => (
                <li key={index} className="flex items-center gap-3">
                  <FaCheckCircle className="text-[#f77105]" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* RIGHT SIDEBAR */}
        <div className="bg-white rounded-2xl shadow p-8 h-fit sticky top-28">
          <h3 className="text-xl font-bold mb-4">
            Book This Tour
          </h3>

          <p className="text-gray-600 mb-6">
            Secure your spot now and enjoy a premium travel experience.
          </p>

          <button className="w-full bg-[#f77105] text-white py-4 rounded-full font-semibold hover:bg-black transition">
            Book Now
          </button>

          <p className="text-sm text-gray-400 text-center mt-4">
            No hidden charges • Best price guarantee
          </p>
        </div>

      </div>
    </section>
  );
}

/* ===== Reusable Card ===== */
function InfoCard({ icon, label, value }) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow flex items-center gap-4">
      <div className="text-[#f77105] text-xl">{icon}</div>
      <div>
        <p className="text-sm text-gray-400">{label}</p>
        <p className="font-semibold text-gray-800">{value}</p>
      </div>
    </div>
  );
}
