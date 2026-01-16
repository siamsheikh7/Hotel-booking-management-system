import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

import { FaStar } from "react-icons/fa";

import user1 from "../../assets/user-1.jpg";
import user2 from "../../assets/user-2.jpg";
import user3 from "../../assets/user-3.jpg";
import user4 from "../../assets/user-4.jpg";
import user5 from "../../assets/user-5.jpg";
import user6 from "../../assets/user-6.jpg";
import user7 from "../../assets/user-1.jpg";
import user8 from "../../assets/user-2.jpg";
import user9 from "../../assets/user-3.jpg";
import user10 from "../../assets/user-4.jpg";

const testimonials = [
  {
    id: 1,
    name: "Alex Morgan",
    location: "USA",
    rating: 5,
    review:
      "An unforgettable travel experience. Everything was perfectly planned.",
    image: user1,
  },
  {
    id: 2,
    name: "Sophia Lee",
    location: "Singapore",
    rating: 5,
    review:
      "Excellent service and great support throughout the journey.",
    image: user2,
  },
  {
    id: 3,
    name: "Daniel Smith",
    location: "UK",
    rating: 4,
    review:
      "Very professional team. Hotels and tours were top quality.",
    image: user3,
  },
  {
    id: 4,
    name: "Emily Johnson",
    location: "Canada",
    rating: 5,
    review:
      "Loved every moment! Will definitely book again.",
    image: user4,
  },
  {
    id: 5,
    name: "Mohammed Ali",
    location: "Dubai",
    rating: 5,
    review:
      "Smooth booking process and amazing destinations.",
    image: user5,
  },
  {
    id: 6,
    name: "Lina Chen",
    location: "China",
    rating: 4,
    review:
      "Well organized tours with friendly guides.",
    image: user6,
  },
  {
    id: 7,
    name: "Carlos Mendes",
    location: "Brazil",
    rating: 5,
    review:
      "Best travel experience I’ve had in years!",
    image: user7,
  },
  {
    id: 8,
    name: "Anna Müller",
    location: "Germany",
    rating: 4,
    review:
      "Very comfortable hotels and great locations.",
    image: user8,
  },
  {
    id: 9,
    name: "Yuki Tanaka",
    location: "Japan",
    rating: 5,
    review:
      "Everything exceeded my expectations. Highly recommended.",
    image: user9,
  },
  {
    id: 10,
    name: "James Wilson",
    location: "Australia",
    rating: 5,
    review:
      "Professional service with great attention to detail.",
    image: user10,
  },
];

export default function Testimonials() {
  return (
    <section className="py-15 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 md:px-15">

        {/* Section Header */}
        <div className="mb-12">
          <span className="inline-block mb-3 bg-[#f77105]/10 text-[#f77105] text-xs font-semibold px-4 py-1 rounded-full">
            Testimonials
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            What Our Travelers Say
          </h2>
        </div>

        {/* Swiper */}
        <Swiper
          modules={[Autoplay]}
          autoplay={{ delay: 4000, disableOnInteraction: false }}
          loop={true}
          spaceBetween={24}
          slidesPerView={4}
          breakpoints={{
            0: { slidesPerView: 1 },
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
            1280: { slidesPerView: 4 },
          }}
        >
          {testimonials.map((item) => (
            <SwiperSlide key={item.id}>
              <div className="bg-white rounded-2xl p-6 shadow hover:shadow-lg transition h-full flex flex-col">

                {/* User Info */}
                <div className="flex items-center gap-4 mb-4">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-14 h-14 rounded-full object-cover"
                  />
                  <div>
                    <h4 className="font-semibold text-gray-900">
                      {item.name}
                    </h4>
                    <span className="text-sm text-gray-500">
                      {item.location}
                    </span>
                  </div>
                </div>

                {/* Review */}
                <p className="text-gray-600 text-sm leading-relaxed flex-1">
                  “{item.review}”
                </p>

                {/* Rating */}
                <div className="flex gap-1 mt-4">
                  {Array.from({ length: item.rating }).map((_, i) => (
                    <FaStar key={i} className="text-[#f77105]" />
                  ))}
                </div>

              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
