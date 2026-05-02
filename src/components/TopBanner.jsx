export default function TopBanner() {
  return (
    <section className="w-full bg-black pt-16"> 
      {/* pt-16 = space for fixed navbar */}

      <div className="flex justify-center">
        <img
          src="/banner.jpg"
          alt="Glam With Pratiksha Banner"
          className="
            w-full 
            max-w-6xl 
            object-contain 
            rounded-lg
          "
        />
      </div>

    </section>
  );
}