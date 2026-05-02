import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import axios from "axios";
import BookingModal from "./BookingModal";

export default function Services() {
  const [services, setServices] = useState([]);
  const [selectedService, setSelectedService] = useState(null);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/services")
      .then((res) => setServices(res.data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <section className="py-20 px-4">

      <h2 className="text-3xl text-center text-yellow-400 mb-12">
        Our Services
      </h2>

      <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">

        {services.map((service) => (
          <motion.div
            key={service._id}
            whileHover={{ scale: 1.05 }}
            className="bg-[#111] p-6 rounded-2xl border border-white/10 text-center"
          >
            <h3 className="text-xl text-yellow-400">
              {service.name}
            </h3>

            <p className="text-gray-400 mt-2">
              {service.description}
            </p>

            <p className="mt-4 text-lg font-semibold">
              {service.price}
            </p>

            <button
              onClick={() => setSelectedService(service.name)}
              className="mt-4 px-4 py-2 bg-yellow-500 text-black rounded-full text-sm"
            >
              Book Now
            </button>
          </motion.div>
        ))}

      </div>

      {/* BOOKING MODAL */}
      {selectedService && (
        <BookingModal
          service={selectedService}
          onClose={() => setSelectedService(null)}
        />
      )}
    </section>
  );
}