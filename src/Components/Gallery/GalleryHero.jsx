import { motion } from "framer-motion";
import bgImage from "../../assets/hero.jpg"; // Replace with your gallery hero image

export default function GalleryHero() {
  return (
    <section className="relative h-[500px] md:h-[520px] w-full overflow-hidden">
      
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${bgImage})` }}
      />

      {/* Blur / Dark Overlay */}
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />

      {/* Hero Content */}
      <div className="relative max-w-7xl mx-auto px-6 md:px-15 h-full flex flex-col justify-center items-center text-center text-white">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="bg-[#f77105] text-xs md:text-sm font-semibold px-5 py-2 rounded-full mb-4 inline-block"
        >
          Gallery
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          className="text-3xl md:text-5xl font-bold leading-tight max-w-3xl"
        >
          Explore Our World of Luxury Stays & Stunning Views
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="mt-6 text-gray-200 max-w-2xl text-sm md:text-base"
        >
          Dive into our gallery to experience breathtaking rooms, ocean views, fine dining, and memorable moments from our premium resorts.
        </motion.p>
      </div>
    </section>
  );
}
