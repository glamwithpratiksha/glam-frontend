import Navbar from "../components/Navbar";
import TopBanner from "../components/TopBanner";
import Hero from "../components/Hero";
import Services from "../components/Services";
import Portfolio from "../components/Portfolio";
import LiveBookingAlert from "../components/LiveBookingAlert";

export default function Home() {
  return (
    <div className="bg-black text-white min-h-screen">

      {/* NAVBAR */}
      <Navbar />

      {/* BANNER */}
      <TopBanner />

      {/* HERO SECTION */}
      <Hero />

      {/* SERVICES */}
      <Services />

      {/* PORTFOLIO */}
      <Portfolio />

      {/* LIVE BOOKING ALERT */}
      <LiveBookingAlert />

    </div>
  );
}