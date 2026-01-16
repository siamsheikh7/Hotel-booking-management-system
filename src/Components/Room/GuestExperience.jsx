import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import { FaStar } from "react-icons/fa";
import "swiper/css";
import user1 from "../../assets/user-1.jpg";
import user2 from "../../assets/user-2.jpg";
import user3 from "../../assets/user-3.jpg";
import user4 from "../../assets/user-4.jpg";

const reviews = [
  {
    id: 1,
    name: "Emma Watson",
    country: "United Kingdom",
    room: "Deluxe Ocean View",
    rating: 5,
    text: "The room was extremely comfortable with a stunning ocean view.",
    image: user1,
  },
  {
    id: 2,
    name: "Michael Brown",
    country: "USA",
    room: "Luxury King Suite",
    rating: 5,
    text: "Everything from check-in to room service was smooth and professional.",
    image: user2,
  },
  {
    id: 3,
    name: "Sophia Lee",
    country: "Singapore",
    room: "Premium Deluxe Room",
    rating: 4,
    text: "Clean rooms, excellent food, and friendly staff.",
    image: user3,
  },
  {
    id: 4,
    name: "Daniel Müller",
    country: "Germany",
    room: "Family Suite",
    rating: 5,
    text: "Perfect for family stays. Spacious rooms and amazing hospitality.",
    image: user4,
  },
  {
    id: 5,
    name: "Daniel Müller",
    country: "Germany",
    room: "Family Suite",
    rating: 5,
    text: "Perfect for family stays. Spacious rooms and amazing hospitality.",
    image: user1,
  },
  {
    id: 6,
    name: "Daniel Müller",
    country: "Germany",
    room: "Family Suite",
    rating: 5,
    text: "Perfect for family stays. Spacious rooms and amazing hospitality.",
    image: user2,
  },
  {
    id: 7,
    name: "Daniel Müller",
    country: "Germany",
    room: "Family Suite",
    rating: 4,
    text: "Perfect for family stays. Spacious rooms and amazing hospitality.",
    image: user3,
  },
  {
    id: 8,
    name: "Daniel Müller",
    country: "Germany",
    room: "Family Suite",
    rating: 3,
    text: "Perfect for family stays. Spacious rooms and amazing hospitality.",
    image: user4,
  },
];

export default function GuestExperience() {
  return (
    <section className="py-12 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">

        {/* Section Header */}
        <div className="text-center mb-14">
          <span className="inline-block mb-3 bg-[#f77105] text-white text-xs font-semibold px-4 py-1 rounded-full">
            Guest Experience
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            What Our Guests Say About Their Stay
          </h2>
          <p className="mt-3 text-gray-500 max-w-2xl mx-auto">
            Real experiences from verified guests who enjoyed comfort and luxury.
          </p>
        </div>

        {/* Swiper */}
        <Swiper
          modules={[Autoplay]}
          spaceBetween={24}
          grabCursor={true}
          centeredSlides={true}
          autoplay={{ delay: 4500, disableOnInteraction: false }}         
          breakpoints={{
            0: { slidesPerView: 1 },
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 4 },
          }}
          className="pb-12"
        >
          {reviews.map((review) => (
            <SwiperSlide key={review.id}>
              {({ isActive }) => (
                <div
                  className={`bg-white rounded-2xl p-6 shadow transition-all duration-300 h-full flex flex-col
                  ${isActive ? "scale-105 shadow-xl" : "scale-95 opacity-90"}`}
                >
                  {/* User */}
                  <div className="flex items-center gap-4 mb-4">
                    <img
                      src={review.image}
                      alt={review.name}
                      className="w-14 h-14 rounded-full object-cover"
                    />
                    <div>
                      <h4 className="font-semibold text-gray-900">
                        {review.name}
                      </h4>
                      <span className="text-sm text-gray-500">
                        {review.country}
                      </span>
                    </div>
                  </div>

                  {/* Review */}
                  <p className="text-gray-600 text-sm flex-grow">
                    “{review.text}”
                  </p>

                  {/* Footer */}
                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-sm text-gray-500">
                      Stayed in: <span className="font-medium">{review.room}</span>
                    </span>

                    <div className="flex gap-1 text-[#f77105]">
                      {Array(review.rating)
                        .fill()
                        .map((_, i) => (
                          <FaStar key={i} />
                        ))}
                    </div>
                  </div>
                </div>
              )}
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
