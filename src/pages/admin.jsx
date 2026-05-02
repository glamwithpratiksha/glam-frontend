import { useEffect, useState } from "react";
import axios from "axios";

export default function Admin() {
  const [file, setFile] = useState(null);
  const [services, setServices] = useState([]);
  const [bookings, setBookings] = useState([]);

  const [form, setForm] = useState({
    name: "",
    price: "",
    description: "",
  });

  const [editingId, setEditingId] = useState(null);
  const [activeTab, setActiveTab] = useState("dashboard");

  // ================= FETCH =================
  const fetchServices = () => {
    axios.get("http://localhost:5000/api/services")
      .then((res) => setServices(res.data));
  };

  const fetchBookings = () => {
    axios.get("http://localhost:5000/api/bookings")
      .then((res) => setBookings(res.data));
  };

  useEffect(() => {
    fetchServices();
    fetchBookings();
  }, []);

  // ================= IMAGE =================
  const uploadImage = async () => {
    if (!file) return alert("Select image first");

    const formData = new FormData();
    formData.append("image", file);

    try {
      await axios.post("http://localhost:5000/api/upload", formData);
      alert("Image Uploaded ✅");
      setFile(null);
    } catch {
      alert("Upload failed ❌");
    }
  };

  // ================= SERVICE =================
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const saveService = async () => {
    if (!form.name || !form.price) return alert("Fill all fields");

    try {
      if (editingId) {
        await axios.put(`http://localhost:5000/api/services/${editingId}`, form);
      } else {
        await axios.post("http://localhost:5000/api/services", form);
      }

      alert("Saved ✅");
      setForm({ name: "", price: "", description: "" });
      setEditingId(null);
      fetchServices();
    } catch {
      alert("Error ❌");
    }
  };

  const editService = (s) => {
    setForm(s);
    setEditingId(s._id);
    setActiveTab("services");
  };

  const deleteService = async (id) => {
    if (!window.confirm("Delete?")) return;
    await axios.delete(`http://localhost:5000/api/services/${id}`);
    fetchServices();
  };

  // ================= DEFAULT PACKAGES =================
  const addDefaultServices = async () => {
    const data = [
      { name: "👰 Bridal Makeup (HD)", price: "₹25,000", description: "Full bridal HD makeup, hair styling & draping" },
      { name: "✨ Engagement Makeup", price: "₹12,000", description: "Elegant glowing HD look with hairstyle" },
      { name: "💃 Party Glam Makeup", price: "₹4,000", description: "Soft glam or bold party makeup" },
      { name: "📸 Pre-Wedding Shoot", price: "₹18,000", description: "2–3 looks with HD camera finish" },
      { name: "💍 Reception Makeup", price: "₹10,000", description: "Luxury evening glam look" },
      { name: "🌸 Haldi Makeup", price: "₹3,500", description: "Natural glowing haldi look" },
      { name: "🌿 Mehendi Makeup", price: "₹4,500", description: "Fresh radiant mehendi styling" },
      { name: "👗 Guest Makeup", price: "₹2,500", description: "Quick party-ready look" },
      { name: "🎓 Makeup Classes", price: "₹15,000", description: "Self-makeup training course" },
      { name: "💎 Airbrush Makeup", price: "₹30,000", description: "Premium flawless airbrush finish" }
    ];

    for (let s of data) {
      await axios.post("http://localhost:5000/api/services", s);
    }

    alert("Packages Added 🚀");
    fetchServices();
  };

  return (
    <div className="flex min-h-screen bg-black text-white">

      {/* SIDEBAR */}
      <div className="w-64 bg-[#0f0f0f] p-6 border-r border-gray-800">

        <h1 className="text-yellow-400 text-xl mb-10">
          Admin Panel
        </h1>

        <div className="space-y-4">
          <button onClick={() => setActiveTab("dashboard")} className="block w-full text-left hover:text-yellow-400">📊 Dashboard</button>
          <button onClick={() => setActiveTab("upload")} className="block w-full text-left hover:text-yellow-400">🖼 Upload</button>
          <button onClick={() => setActiveTab("services")} className="block w-full text-left hover:text-yellow-400">💄 Services</button>
          <button onClick={() => setActiveTab("bookings")} className="block w-full text-left hover:text-yellow-400">📅 Bookings</button>
        </div>

      </div>

      {/* MAIN */}
      <div className="flex-1 p-8">

        {/* DASHBOARD */}
        {activeTab === "dashboard" && (
          <>
            <h2 className="text-2xl text-yellow-400 mb-6">Dashboard</h2>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-[#111] p-6 rounded-xl">
                <p>Total Services</p>
                <h3 className="text-2xl text-yellow-400">{services.length}</h3>
              </div>

              <div className="bg-[#111] p-6 rounded-xl">
                <p>Total Bookings</p>
                <h3 className="text-2xl text-yellow-400">{bookings.length}</h3>
              </div>

              <div className="bg-[#111] p-6 rounded-xl">
                <p>Status</p>
                <h3 className="text-green-400">Active</h3>
              </div>
            </div>
          </>
        )}

        {/* UPLOAD */}
        {activeTab === "upload" && (
          <>
            <h2 className="text-xl text-yellow-400 mb-4">Upload Image</h2>

            <input type="file" onChange={(e) => setFile(e.target.files[0])} />

            <button
              onClick={uploadImage}
              className="mt-4 bg-yellow-500 text-black px-4 py-2 rounded-full"
            >
              Upload
            </button>
          </>
        )}

        {/* SERVICES */}
        {activeTab === "services" && (
          <>
            <h2 className="text-xl text-yellow-400 mb-4">Services</h2>

            <button
              onClick={addDefaultServices}
              className="mb-4 bg-green-500 text-black px-4 py-2 rounded-full"
            >
              Add 10 Premium Packages 🚀
            </button>

            <input name="name" value={form.name} onChange={handleChange} placeholder="Name"
              className="w-full mb-2 p-2 bg-black border border-gray-700 rounded" />

            <input name="price" value={form.price} onChange={handleChange} placeholder="Price"
              className="w-full mb-2 p-2 bg-black border border-gray-700 rounded" />

            <textarea name="description" value={form.description} onChange={handleChange} placeholder="Description"
              className="w-full mb-2 p-2 bg-black border border-gray-700 rounded" />

            <button
              onClick={saveService}
              className="bg-yellow-500 text-black px-4 py-2 rounded-full"
            >
              {editingId ? "Update" : "Add Service"}
            </button>

            <div className="mt-6 grid md:grid-cols-2 gap-4">
              {services.map((s) => (
                <div key={s._id} className="bg-[#111] p-4 rounded-xl">
                  <h3 className="text-yellow-400">{s.name}</h3>
                  <p>{s.description}</p>
                  <p>{s.price}</p>

                  <div className="flex gap-2 mt-3">
                    <button onClick={() => editService(s)} className="bg-blue-500 px-2 py-1 rounded">Edit</button>
                    <button onClick={() => deleteService(s._id)} className="bg-red-500 px-2 py-1 rounded">Delete</button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* BOOKINGS */}
        {activeTab === "bookings" && (
          <>
            <h2 className="text-xl text-yellow-400 mb-4">Bookings</h2>

            {bookings.map((b) => (
              <div key={b._id} className="bg-[#111] p-4 mb-3 rounded">
                <p><b>{b.name}</b> - {b.phone}</p>
                <p>{b.service}</p>
                <p>{b.date} | {b.time}</p>
                <p>{b.city}</p>
              </div>
            ))}
          </>
        )}

      </div>
    </div>
  );
}