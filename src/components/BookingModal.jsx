import { useState } from "react";
import axios from "axios";

export default function BookingModal({ service, onClose }) {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    date: "",
    time: "",
    city: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submitBooking = async () => {
    if (!form.name || !form.phone || !form.date || !form.time || !form.city) {
      return alert("Please fill all fields");
    }

    try {
      await axios.post("http://localhost:5000/api/bookings", {
        ...form,
        service,
      });

      alert("Booking Confirmed ✅");
      onClose();
    } catch (err) {
      console.log(err);
      alert("Booking failed ❌");
    }
  };

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50">

      <div className="bg-[#111] p-6 rounded-xl w-[90%] max-w-md">

        <h2 className="text-yellow-400 text-xl mb-4">
          Book: {service}
        </h2>

        {/* NAME */}
        <input
          name="name"
          placeholder="Your Name"
          onChange={handleChange}
          className="w-full mb-3 p-2 bg-black border border-gray-700 rounded"
        />

        {/* PHONE */}
        <input
          name="phone"
          placeholder="Phone Number"
          onChange={handleChange}
          className="w-full mb-3 p-2 bg-black border border-gray-700 rounded"
        />

        {/* DATE */}
        <input
          type="date"
          name="date"
          onChange={handleChange}
          className="w-full mb-3 p-2 bg-black border border-gray-700 rounded"
        />

        {/* TIME ✅ */}
        <input
          type="time"
          name="time"
          onChange={handleChange}
          className="w-full mb-3 p-2 bg-black border border-gray-700 rounded"
        />

        {/* CITY ✅ */}
        <input
          name="city"
          placeholder="City"
          onChange={handleChange}
          className="w-full mb-3 p-2 bg-black border border-gray-700 rounded"
        />

        {/* SUBMIT */}
        <button
          onClick={submitBooking}
          className="w-full bg-yellow-500 text-black py-2 rounded-full mb-2"
        >
          Confirm Booking
        </button>

        {/* CANCEL */}
        <button
          onClick={onClose}
          className="w-full text-gray-400"
        >
          Cancel
        </button>

      </div>
    </div>
  );
}