import { useState } from "react";
import { FaMapMarkerAlt, FaUserFriends } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { tourOffers } from "../../Data/TourData";



const categories = [
  "All",
  "Beach",
  "Mountain",
  "City",
  "Adventure",
  "Luxury",
];

export default function TourChoice() {
  const [activeCategory, setActiveCategory] = useState("All");
  const navigate = useNavigate();

  const filteredTours = (
    activeCategory === "All"
      ? tourOffers
      : tourOffers.filter((tour) => tour.category === activeCategory)
  ).slice(0, 8); // 

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 md:px-15 grid grid-cols-1 lg:grid-cols-4 gap-10">

        {/* LEFT CATEGORY NAV */}
        <aside className="lg:col-span-1">
          <div className="bg-white rounded-2xl shadow p-6 sticky top-28">
            <h3 className="font-semibold text-lg mb-5 text-gray-900">
              Tour Styles
            </h3>

            <ul className="space-y-3">
              {categories.map((cat) => (
                <li
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`cursor-pointer px-4 py-2 rounded-lg transition font-medium
                    ${
                      activeCategory === cat
                        ? "bg-[#f77105] text-white"
                        : "text-gray-600 hover:bg-orange-100"
                    }`}
                >
                  {cat}
                </li>
              ))}
            </ul>
          </div>
        </aside>

        {/* RIGHT TOUR CARDS */}
        <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredTours.map((tour) => (
            <div
              key={tour.id}
              className="bg-white rounded-2xl overflow-hidden shadow hover:shadow-xl transition group"
            >
              {/* Image */}
              <div className="overflow-hidden">
                <img
                  src={tour.image}
                  alt={tour.title}
                  className="h-52 w-full object-cover group-hover:scale-110 transition duration-500"
                />
              </div>

              {/* Content */}
              <div className="p-5">
                <h4 className="font-semibold text-lg text-gray-900">
                  {tour.title}
                </h4>

                <div className="flex items-center gap-2 text-sm text-gray-500 mt-2">
                  <FaMapMarkerAlt className="text-[#f77105]" />
                  {tour.location}
                </div>

                <div className="flex items-center gap-2 text-sm text-gray-500 mt-1">
                  <FaUserFriends className="text-[#f77105]" />
                  {tour.people}
                </div>

                <div className="flex items-center justify-between mt-4">
                  <span className="text-xl font-bold text-[#f77105]">
                    {tour.price}
                  </span>
                 <button
                  onClick={() => navigate(`/tour/${tour.id}`)}
                  className="text-sm px-4 py-2 rounded-full border border-[#f77105]
                 text-[#f77105] hover:bg-[#f77105] hover:text-white transition cursor-pointer"
             >
                 Details
                </button>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
