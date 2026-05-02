import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="h-screen flex flex-col items-center justify-center text-center px-4 pt-10">

      {/* MAIN TITLE */}
      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-4xl md:text-6xl font-bold text-yellow-400 leading-tight"
      >
        Glam With Pratiksha
      </motion.h1>

      {/* SUBTITLE */}
      <p className="mt-4 text-gray-400 max-w-md">
        Luxury Bridal • HD • Airbrush Makeup Studio in Pune
      </p>

      {/* TAGLINE */}
      <p className="mt-2 text-sm text-gray-500 italic">
        Where Beauty Meets Perfection
      </p>

      {/* BUTTON */}
      <motion.a
        href="#booking"
        whileHover={{ scale: 1.1 }}
        className="mt-6 px-8 py-3 bg-yellow-500 text-black rounded-full font-semibold"
      >
        Book Appointment
      </motion.a>

      {/* TRUST TEXT */}
      <p className="mt-6 text-sm text-gray-500">
        ⭐ Trusted by 500+ Happy Clients
      </p>

    </section>
  );
}