import { useState } from "react";
import { FaMapMarkerAlt, FaUserFriends } from "react-icons/fa";

import t1 from "../../assets/offer-1.jpg";
import t2 from "../../assets/offer-2.jpg";
import t3 from "../../assets/offer-3.jpg";
import t4 from "../../assets/offer-4.jpg";
import t5 from "../../assets/offer-5.jpg";
import t6 from "../../assets/offer-6.jpg";
import t7 from "../../assets/offer-7.jpg";
import t8 from "../../assets/offer-8.jpg";
import t9 from "../../assets/offer-9.jpg";

const categories = [
  "All",
  "Beach",
  "Mountain",
  "City",
  "Adventure",
  "Luxury",
];

const tours = [
  {
    id: 1,
    title: "Maldives Beach Escape",
    location: "Maldives",
    price: "$499",
    people: "2–4 People",
    category: "Beach",
    image: t1,
  },
  {
    id: 2,
    title: "Swiss Alps Adventure",
    location: "Switzerland",
    price: "$899",
    people: "4–6 People",
    category: "Mountain",
    image: t2,
  },
  {
    id: 3,
    title: "Paris City Tour",
    location: "France",
    price: "$649",
    people: "2–5 People",
    category: "City",
    image: t3,
  },
  {
    id: 4,
    title: "Amazon Adventure Trip",
    location: "Brazil",
    price: "$799",
    people: "4–8 People",
    category: "Adventure",
    image: t4,
  },
  {
    id: 5,
    title: "Dubai Luxury Experience",
    location: "Dubai",
    price: "$999",
    people: "2–3 People",
    category: "Luxury",
    image: t5,
  },
  {
    id: 6,
    title: "Bali Beach Holiday",
    location: "Bali",
    price: "$549",
    people: "2–4 People",
    category: "Beach",
    image: t6,
  },
  {
    id: 7,
    title: "Rome History Tour",
    location: "Italy",
    price: "$699",
    people: "3–6 People",
    category: "City",
    image: t7,
  },
  {
    id: 8,
    title: "Himalayan Trekking",
    location: "Nepal",
    price: "$899",
    people: "4–10 People",
    category: "Adventure",
    image: t8,
  },
  {
    id: 9,
    title: "Santorini Luxury Stay",
    location: "Greece",
    price: "$1099",
    people: "2–3 People",
    category: "Luxury",
    image: t9,
  },
];

export default function TourChoice() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredTours = (
    activeCategory === "All"
      ? tours
      : tours.filter((tour) => tour.category === activeCategory)
  ).slice(0, 8); // ✅ LIMIT TO 8 CARDS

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
                  <button className="text-sm px-4 py-2 rounded-full border border-[#f77105] text-[#f77105] hover:bg-[#f77105] hover:text-white transition cursor-pointer">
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
