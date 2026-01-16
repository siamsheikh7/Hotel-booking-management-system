
import {
  FaWifi,
  FaSwimmingPool,
  FaUtensils,
  FaCar,
  FaDumbbell,
  FaHeadset,
} from "react-icons/fa";

const amenities = [
  {
    id: 1,
    icon: <FaWifi />,
    title: "Free High-Speed Wi-Fi",
    desc: "Stay connected with complimentary high-speed internet.",
  },
  {
    id: 2,
    icon: <FaSwimmingPool />,
    title: "Swimming Pool",
    desc: "Relax and unwind in our luxury outdoor pool.",
  },
  {
    id: 3,
    icon: <FaUtensils />,
    title: "Breakfast Included",
    desc: "Enjoy a delicious complimentary breakfast every morning.",
  },
  {
    id: 4,
    icon: <FaCar />,
    title: "Airport Pickup",
    desc: "Convenient airport transfers available on request.",
  },
  {
    id: 5,
    icon: <FaDumbbell />,
    title: "Fitness & Spa",
    desc: "Modern gym and relaxing spa facilities available.",
  },
  {
    id: 6,
    icon: <FaHeadset />,
    title: "24/7 Support",
    desc: "Our staff is always available to assist your needs.",
  },
];

export default function AmenitiesSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-15">

        {/* ===== Section Title ===== */}
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Hotel Amenities
          </h2>
          <p className="text-gray-500 mt-3 max-w-xl mx-auto">
            Experience comfort, luxury, and world-class services during your stay.
          </p>
        </div>

        {/* ===== Amenities Grid ===== */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {amenities.map((item) => (
            <div
              key={item.id}
              className="group bg-gray-50 p-8 rounded-2xl hover:bg-[#f77105] transition shadow hover:shadow-xl"
            >
              <div className="text-4xl text-[#f77105] group-hover:text-white transition">
                {item.icon}
              </div>

              <h3 className="mt-4 text-xl font-semibold text-gray-900 group-hover:text-white">
                {item.title}
              </h3>

              <p className="mt-2 text-gray-600 group-hover:text-white/90">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
