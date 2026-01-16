import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import bgImage from "../../assets/offer-2.jpg"; 

export default function LimitedTimeOffer() {
  const calculateTimeLeft = () => {
    const offerEndDate = new Date("2025-12-31").getTime();
    const now = new Date().getTime();
    const diff = offerEndDate - now;

    if (diff <= 0) return null;

    return {
      days: Math.floor(diff / (1000 * 60 * 60 * 24)),
      hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((diff / (1000 * 60)) % 60),
      seconds: Math.floor((diff / 1000) % 60),
    };
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  if (!timeLeft) return null;

  return (
    <section className="relative py-24 overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${bgImage})` }}
      />
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />

      <div className="relative max-w-7xl mx-auto px-6 md:px-15 text-center text-white">
        {/* Badge */}
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-block mb-5 bg-[#f77105] text-sm font-semibold px-6 py-2 rounded-full shadow"
        >
          Limited Time Offer
        </motion.span>

        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight"
        >
          Book Your Dream Stay <br /> Before Time Runs Out
        </motion.h2>

        {/* Subtitle */}
        <p className="text-white/80 mt-4 max-w-2xl mx-auto">
          Exclusive hotel and tour deals are ending soon. Secure your booking
          now and save big.
        </p>

        {/* Countdown */}
        <div className="flex justify-center gap-4 md:gap-6 mt-12">
          {Object.entries(timeLeft).map(([label, value]) => (
            <div
              key={label}
              className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-2xl px-5 py-6 min-w-[90px]"
            >
              <div className="text-3xl md:text-4xl font-bold">
                {value < 10 ? `0${value}` : value}
              </div>
              <div className="uppercase text-xs tracking-widest mt-1 text-white/70">
                {label}
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="flex justify-center gap-4 mt-14">
          <button className="px-8 py-3 rounded-full bg-[#f77105] hover:bg-orange-600 transition font-semibold">
            Book Now
          </button>
          <button className="px-8 py-3 rounded-full border border-white text-white hover:bg-white hover:text-black transition font-semibold">
            View Offers
          </button>
        </div>
      </div>
    </section>
  );
}
