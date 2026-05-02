import { useEffect, useState } from "react";

export default function LiveBookingAlert() {
  const [text, setText] = useState("");

  useEffect(() => {
    const names = ["Priya", "Sneha", "Pooja", "Anjali"];
    const services = ["Bridal Makeup", "Party Makeup", "HD Makeup"];

    const interval = setInterval(() => {
      const name = names[Math.floor(Math.random() * names.length)];
      const service = services[Math.floor(Math.random() * services.length)];

      setText(`${name} just booked ${service}`);

      setTimeout(() => setText(""), 4000);
    }, 7000);

    return () => clearInterval(interval);
  }, []);

  if (!text) return null;

  return (
    <div className="fixed bottom-5 left-5 bg-[#111] px-4 py-3 rounded-xl text-white z-50">
      {text}
    </div>
  );
}