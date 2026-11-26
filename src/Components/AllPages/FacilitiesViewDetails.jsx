import { useParams, Link } from "react-router-dom";
import { items } from "../../Data/FacilityData";
import {
  FaArrowLeft,
  FaUserFriends,
  FaCheckCircle,
} from "react-icons/fa";

export default function FacilitiesViewDetails() {
  const { id } = useParams();
  const facility = items.find((item) => item.id === Number(id));

  if (!facility) {
    return <div className="py-20 text-center">Facility not found</div>;
  }

  return (
    <section className="bg-gray-50">

      {/* ===== HERO IMAGE ===== */}
      <div className="relative h-[65vh]">
        <img
          src={facility.image}
          alt={facility.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />

        <Link
          to="/"
          className="absolute top-6 left-6 bg-white/90 px-4 py-2 rounded-full flex items-center gap-2 text-sm font-semibold hover:bg-white transition"
        >
          <FaArrowLeft /> Back
        </Link>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-center text-white">
          <h1 className="text-4xl md:text-5xl font-bold">
            {facility.title}
          </h1>
          <p className="mt-2 text-lg opacity-90">
            {facility.subtitle}
          </p>
        </div>
      </div>

      {/* ===== CONTENT ===== */}
      <div className="max-w-7xl mx-auto px-6 md:px-15 py-20 grid lg:grid-cols-3 gap-10">

        {/* ===== LEFT DETAILS ===== */}
        <div className="lg:col-span-2 space-y-8">

          {/* Description */}
          <div className="bg-white rounded-2xl shadow p-6">
            <h3 className="text-xl font-semibold mb-4">
              About This Facility
            </h3>
            <p className="text-gray-600 leading-relaxed">
              {facility.description ||
                "Enjoy a premium experience designed to relax, refresh, and elevate your stay with world-class service and ambiance."}
            </p>
          </div>

          {/* Capacity */}
          <div className="bg-white rounded-2xl shadow p-6">
            <h3 className="text-xl font-semibold mb-4">
              Capacity & Access
            </h3>

            <div className="flex items-center gap-3 text-gray-600">
              <FaUserFriends className="text-[#f77105]" />
              {facility.people}
            </div>
          </div>

          {/* Included Features */}
          <div className="bg-white rounded-2xl shadow p-6">
            <h3 className="text-xl font-semibold mb-4">
              Facility Includes
            </h3>

            <ul className="grid md:grid-cols-2 gap-4 text-gray-600">
              {[
                "Professional Staff",
                "Premium Equipment",
                "Luxury Environment",
                "Safety & Hygiene",
                "Flexible Timing",
                "Complimentary Services",
              ].map((item, index) => (
                <li key={index} className="flex items-center gap-2">
                  <FaCheckCircle className="text-[#f77105]" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* ===== RIGHT SUMMARY ===== */}
        <aside className="sticky top-28 h-fit">
          <div className="bg-white rounded-2xl shadow-xl p-6 border">
            <h3 className="text-lg font-semibold">
              Facility Summary
            </h3>

            <div className="mt-4">
              <span className="text-3xl font-bold text-[#f77105]">
                {facility.price}
              </span>
            </div>

            <div className="mt-6 space-y-3 text-sm text-gray-600">
              <p>✔ Available Daily</p>
              <p>✔ Reservation Supported</p>
              <p>✔ Premium Experience</p>
            </div>

            <button className="mt-6 w-full bg-[#f77105] text-white py-3 rounded-full font-semibold hover:bg-black transition">
              Book Facility
            </button>
          </div>
        </aside>

      </div>
    </section>
  );
}
