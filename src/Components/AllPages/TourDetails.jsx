import { useParams } from "react-router-dom";
import { tourOffers } from "../../Data/TourData";

import {
  FaMapMarkerAlt,
  FaUserFriends,
  FaCheckCircle,
} from "react-icons/fa";

export default function TourDetails() {
  const { id } = useParams();
  const tour = tourOffers.find((t) => t.id === Number(id));

  if (!tour) {
    return <div className="py-32 text-center">Tour Not Found</div>;
  }

  return (
    <section className="bg-gray-50">
      {/* Hero */}
      <div className="relative h-[65vh]">
        <img
          src={tour.image}
          className="w-full h-full object-cover"
          alt={tour.title}
        />
        <div className="absolute inset-0 bg-black/40" />

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-full max-w-6xl px-6 text-white">
          <h1 className="text-4xl md:text-5xl font-bold">
            {tour.title}
          </h1>
          <p className="mt-3 text-xl font-semibold text-[#f77105]">
            {tour.price}
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-6 py-16 grid lg:grid-cols-3 gap-10">
        {/* Left */}
        <div className="lg:col-span-2">
          <div className="bg-white p-8 rounded-2xl shadow">
            <h2 className="text-2xl font-bold mb-4">
              Tour Overview
            </h2>
            <p className="text-gray-600 leading-relaxed">
              {tour.description}
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow mt-8">
            <h2 className="text-2xl font-bold mb-4">
              What’s Included
            </h2>
            <ul className="grid sm:grid-cols-2 gap-3 text-gray-600">
              {tour.highlights.map((item, i) => (
                <li key={i} className="flex items-center gap-3">
                  <FaCheckCircle className="text-[#f77105]" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right */}
        <div className="bg-white p-8 rounded-2xl shadow h-fit sticky top-28">
          <div className="flex items-center gap-3 text-gray-600">
            <FaMapMarkerAlt className="text-[#f77105]" />
            {tour.location}
          </div>

          <div className="flex items-center gap-3 text-gray-600 mt-2">
            <FaUserFriends className="text-[#f77105]" />
            {tour.people}
          </div>

          <button className="mt-6 w-full bg-[#f77105] text-white py-4 rounded-full hover:bg-black transition">
            Book This Tour
          </button>
        </div>
      </div>
    </section>
  );
}
