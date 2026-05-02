export default function Navbar() {
  return (
    <div className="fixed top-0 w-full bg-black/70 backdrop-blur border-b border-white/10">
      <div className="flex justify-between items-center px-4 py-3">
        <h1 className="text-yellow-400 font-semibold">
          Glam With Pratiksha
        </h1>

        <button className="bg-yellow-500 text-black px-4 py-2 rounded-full text-sm">
          Book Now
        </button>
      </div>
    </div>
  );
}