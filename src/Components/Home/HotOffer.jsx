import { Swiper, SwiperSlide } from "swiper/react";
import {  Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

import { FaMapMarkerAlt, FaClock } from "react-icons/fa";

import offer1 from "../../assets/offer-2.jpg";
import offer2 from "../../assets/offer-3.jpg";
import offer3 from "../../assets/offer-4.jpg";
import offer4 from "../../assets/offer-5.jpg";
import offer5 from "../../assets/offer-6.jpg";
import offer6 from "../../assets/offer-1.jpg";
import offer7 from "../../assets/offer-7.jpg";
import offer8 from "../../assets/offer-8.jpg";
import offer9 from "../../assets/offer-9.jpg";
import offer10 from "../../assets/offer-10.jpg";

const offers = [
  { id: 1, title: "Maldives Paradise Tour", location: "Maldives", duration: "3 Days / 2 Nights", price: "$499",old_price: "$799", image: offer1 },
  { id: 2, title: "Dubai Luxury Escape", location: "Dubai", duration: "4 Days / 3 Nights", price: "$699",old_price: "$1099", image: offer2 },
  { id: 3, title: "Thailand Beach Holiday", location: "Thailand", duration: "5 Days / 4 Nights", price: "$599",old_price: "$899", image: offer3 },
  { id: 4, title: "Swiss Mountain Trip", location: "Switzerland", duration: "6 Days / 5 Nights", price: "$899",old_price: "$1199", image: offer4 },
  { id: 5, title: "Bali Romantic Tour", location: "Bali", duration: "4 Days / 3 Nights", price: "$549",old_price: "$999", image: offer5 },
  { id: 6, title: "Paris City Break", location: "France", duration: "3 Days / 2 Nights", price: "$649",old_price: "$1090", image: offer6 },
  { id: 7, title: "Singapore Explorer", location: "Singapore", duration: "4 Days / 3 Nights", price: "$579",old_price: "$1399", image: offer7 },
  { id: 8, title: "Italy Culture Tour", location: "Italy", duration: "6 Days / 5 Nights", price: "$799",old_price: "$1199", image: offer8 },
  { id: 9, title: "Japan Cherry Blossom", location: "Japan", duration: "5 Days / 4 Nights", price: "$899",old_price: "1199", image: offer9 },
  { id: 10, title: "Turkey Heritage Tour", location: "Turkey", duration: "4 Days / 3 Nights", price: "$529",old_price: "$1599", image: offer10 },
];

export default function HotOffers() {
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
                    <button className="text-sm px-4 py-2 rounded-full border border-[#f77105] text-[#f77105] hover:bg-[#f77105] hover:text-white transition cursor-pointer">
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
