import { Swiper, SwiperSlide } from "swiper/react";
import {  Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { useNavigate } from "react-router-dom";
import { offers } from "../../Data/HotOfferData";
import { FaMapMarkerAlt, FaClock } from "react-icons/fa";





export default function HotOffers() {
  const navigate = useNavigate();
  return (
    <section className="py-2 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 md:px-15">
        
    {/* Section Header */}
<div className="relative mb-12  p-8 rounded-2xl overflow-hidden">
  
  {/* Rotated Offer Badge */}
  <span className="absolute top-3 -left-2 rotate-[-30deg] bg-[#f77105] text-white text-xs md:text-xs px-3 py-1 shadow-lg tracking-wider rounded-2xl">
    HOT OFFER
  </span>

  {/* Main Title */}
  <h2 className="text-1xl md:text-2xl font-bold text-gray-900 leading-tight">
    Limited Time Travel Deals
  </h2>

</div>



        {/* Swiper */}
        <Swiper
          modules={[ Autoplay]}
         
          autoplay={{ delay: 3500, disableOnInteraction: false }}
          spaceBetween={24}
          slidesPerView={5}
          breakpoints={{
            0: { slidesPerView: 1 },
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
            1280: { slidesPerView: 5 },
          }}
        >
          {offers.map((offer) => (
            <SwiperSlide key={offer.id}>
              <div className="bg-white rounded-2xl overflow-hidden shadow hover:shadow-xl transition group">
                
                {/* Image */}
                <div className="overflow-hidden">
                  <img
                    src={offer.image}
                    alt={offer.title}
                    className="h-52 w-full object-cover group-hover:scale-110 transition duration-500"
                  />
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3 className="font-semibold text-lg text-gray-900">
                    {offer.title}
                  </h3>

                  <div className="flex items-center text-sm text-gray-500 mt-2 gap-2">
                    <FaMapMarkerAlt className="text-[#f77105]" />
                    {offer.location}
                  </div>

                  <div className="flex items-center text-sm text-gray-500 mt-1 gap-2">
                    <FaClock className="text-[#f77105]" />
                    {offer.duration}
                  </div>

                  <div className="flex items-center justify-between mt-4">
                    <span className="text-xl font-bold text-[#f77105]">
                      {offer.price}
                      <span>
                        {offer.old_price && (
                          <span className="text-sm text-gray-400 line-through ml-2">
                            {offer.old_price}
                          </span>
                        )}
                      </span>
                    </span>
                    <button
                     onClick={() => navigate(`/offer/${offer.id}`)}
                      className="text-sm px-4 py-2 rounded-full border border-[#f77105] text-[#f77105] hover:bg-[#f77105] hover:text-white transition cursor-pointer"
                     >
                      View Details
                    </button>

                  </div>
                </div>

              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
