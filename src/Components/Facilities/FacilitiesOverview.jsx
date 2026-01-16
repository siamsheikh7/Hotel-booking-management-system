import {
  FaSpa,
  FaSwimmingPool,
  FaDumbbell,
  FaUtensils,
  FaBriefcase,
  FaChild,
} from "react-icons/fa";

const facilities = [
  {
    icon: <FaSpa />,
    title: "Luxury Spa & Wellness",
    desc: "Relax with professional spa treatments and wellness therapies.",
  },
  {
    icon: <FaSwimmingPool />,
    title: "Infinity Swimming Pool",
    desc: "Enjoy breathtaking views while swimming in our infinity pool.",
  },
  {
    icon: <FaDumbbell />,
    title: "Fitness Center",
    desc: "Modern gym with advanced equipment and personal trainers.",
  },
  {
    icon: <FaUtensils />,
    title: "Fine Dining",
    desc: "World-class chefs serving international and local cuisine.",
  },
  {
    icon: <FaBriefcase />,
    title: "Business Lounge",
    desc: "Conference rooms and business services for professionals.",
  },
  {
    icon: <FaChild />,
    title: "Family & Kids Zone",
    desc: "Safe and fun spaces designed especially for children.",
  },
];

export default function FacilitiesOverview() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 md:px-15">

        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block mb-3 bg-[#f77105] text-white text-sm font-semibold px-5 py-2 rounded-full shadow">
            Our Facilities
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Everything You Need for a Perfect Stay
          </h2>
          <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
            From relaxation and dining to business and family services,
            we provide world-class facilities tailored to your comfort.
          </p>
        </div>

        {/* Facilities Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {facilities.map((item, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl p-8 shadow-md hover:shadow-xl transition"
            >
              {/* Icon */}
              <div className="w-14 h-14 flex items-center justify-center rounded-full bg-[#f77105]/10 text-[#f77105] text-2xl mb-6 group-hover:bg-[#f77105] group-hover:text-white transition">
                {item.icon}
              </div>

              {/* Text */}
              <h3 className="text-xl font-semibold text-gray-900">
                {item.title}
              </h3>
              <p className="text-gray-500 mt-3 text-sm leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <button className="px-8 py-3 rounded-full border-2 border-[#f77105] text-[#f77105] font-semibold hover:bg-[#f77105] hover:text-white transition cursor-pointer">
            View All Facilities
          </button>
        </div>

      </div>
    </section>
  );
}
