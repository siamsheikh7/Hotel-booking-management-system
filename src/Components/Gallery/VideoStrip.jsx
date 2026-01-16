import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaPlay, FaTimes } from "react-icons/fa";
import videoBg from "../../assets/offer-7.jpg";

export default function VideoStrip() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* ===== VIDEO STRIP ===== */}
      <section className="relative h-[420px] w-full overflow-hidden">

        {/* Background Video */}
        <video
          src={videoBg}
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/50 backdrop-blur-[2px]" />

        {/* Content */}
        <div className="relative h-full flex flex-col justify-center items-center text-center text-white px-6 md:px-15">

          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-[#f77105] text-xs font-semibold px-5 py-2 rounded-full mb-4"
          >
            Experience Our Resort
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold max-w-3xl"
          >
            Feel the Atmosphere Before You Arrive
          </motion.h2>

          {/* Play Button */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setOpen(true)}
            className="mt-10 w-16 h-16 rounded-full bg-white text-[#f77105] flex items-center justify-center shadow-xl cursor-pointer"
          >
            <FaPlay className="ml-1" />
          </motion.button>
        </div>
      </section>

      {/* ===== VIDEO MODAL ===== */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center px-6"
          >
            {/* Close */}
            <button
              onClick={() => setOpen(false)}
              className="absolute top-6 right-6 text-white text-2xl hover:text-[#f77105]"
            >
              <FaTimes />
            </button>

            {/* Video */}
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              transition={{ duration: 0.3 }}
              className="max-w-4xl w-full"
            >
              <video
                src={videoBg}
                controls
                autoPlay
                className="w-full rounded-2xl shadow-2xl"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
