import { useEffect, useState } from "react";
import axios from "axios";

export default function Portfolio() {
  const [images, setImages] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(null);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/portfolio")
      .then((res) => setImages(res.data))
      .catch((err) => console.log(err));
  }, []);

  const openImage = (index) => {
    setCurrentIndex(index);
  };

  const closeImage = () => {
    setCurrentIndex(null);
  };

  const nextImage = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? images.length - 1 : prev - 1
    );
  };

  return (
    <section className="py-20 px-4 bg-[#0a0a0a]">

      <h2 className="text-3xl text-center text-yellow-400 mb-12">
        Our Work
      </h2>

      {/* MASONRY GRID */}
      <div className="columns-2 md:columns-3 gap-4 max-w-6xl mx-auto space-y-4">

        {images.map((img, index) => (
          <img
            key={img._id}
            src={`http://localhost:5000/uploads/${img.image}`}
            alt="makeup"
            onClick={() => openImage(index)}
            className="w-full rounded-xl cursor-pointer hover:opacity-90 transition"
          />
        ))}

      </div>

      {/* FULLSCREEN VIEW */}
      {currentIndex !== null && (
        <div className="fixed inset-0 bg-black/95 flex items-center justify-center z-50">

          {/* IMAGE */}
          <img
            src={`http://localhost:5000/uploads/${images[currentIndex].image}`}
            className="max-w-[90%] max-h-[90%] rounded-lg"
          />

          {/* CLOSE */}
          <button
            onClick={closeImage}
            className="absolute top-5 right-5 text-white text-3xl"
          >
            ✕
          </button>

          {/* PREVIOUS */}
          <button
            onClick={prevImage}
            className="absolute left-5 text-white text-4xl"
          >
            ‹
          </button>

          {/* NEXT */}
          <button
            onClick={nextImage}
            className="absolute right-5 text-white text-4xl"
          >
            ›
          </button>

        </div>
      )}

    </section>
  );
}