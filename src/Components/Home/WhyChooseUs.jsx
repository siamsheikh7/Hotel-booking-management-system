import { FaDollarSign, FaHeadset, FaCheckCircle, FaMapMarkedAlt } from "react-icons/fa";

const features = [
  {
    id: 1,
    title: "Best Price Guarantee",
    desc: "We offer transparent pricing with no hidden charges.",
    icon: <FaDollarSign />,
  },
  {
    id: 2,
    title: "Handpicked Tours",
    desc: "Every tour is carefully selected for quality and comfort.",
    icon: <FaMapMarkedAlt />,
  },
  {
    id: 3,
    title: "24/7 Customer Support",
    desc: "Our support team is available anytime you need help.",
    icon: <FaHeadset />,
  },
  {
    id: 4,
    title: "Easy Cancellation",
    desc: "Flexible booking with hassle-free cancellation options.",
    icon: <FaCheckCircle />,
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        {/* Section Header */}
        <div className="mb-14">
          <span className="inline-block mb-3 bg-[#f77105] text-white text-xs font-semibold px-4 py-1 rounded-full">
            Why Choose Us
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Travel With Confidence
          </h2>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((item) => (
            <div
              key={item.id}
              className="group bg-gray-50 rounded-2xl p-8 hover:shadow-lg transition"
            >
              {/* Icon */}
              <div className="w-14 h-14 flex items-center justify-center rounded-xl bg-orange-100 text-[#f77105] text-2xl mb-6 group-hover:bg-[#f77105] group-hover:text-white transition">
                {item.icon}
              </div>

              {/* Content */}
              <h4 className="text-lg font-semibold text-gray-900 mb-2">
                {item.title}
              </h4>
              <p className="text-sm text-gray-600 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
