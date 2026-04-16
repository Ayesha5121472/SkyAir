import { useState, useEffect } from "react";
import Layout from "../../components/Layout";
import { 
  LuTrash2, 
  LuPlus, 
  LuArmchair, 
  LuCircleCheck, 
  LuTicket,
  LuPlane,
  LuCalendarCheck,
  LuClock,
  LuDollarSign, // Price ke liye icon
  LuUsers      // Passengers list ke liye icon
} from "react-icons/lu";

export default function AdminFlights() {
  const [flights, setFlights] = useState([]);
  const [isDark, setIsDark] = useState(localStorage.getItem("theme") === "dark");
  const [showBookings, setShowBookings] = useState(null); // Kis flight ki bookings dekhni hain
  
  const today = new Date().toISOString().split("T")[0];

  const [form, setForm] = useState({
    from: "",
    destination: "",
    date: "",
    time: "",
    seats: "",
    price: "" // ✅ Price field add kiya
  });

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("flights")) || [];
    setFlights(data);

    const checkTheme = () => setIsDark(localStorage.getItem("theme") === "dark");
    const interval = setInterval(checkTheme, 1000);
    return () => clearInterval(interval);
  }, []);

  const addFlight = () => {
    if (!form.from || !form.destination || !form.date || !form.time || !form.seats || !form.price) {
      alert("Please fill all fields including Price");
      return;
    }

    const total = parseInt(form.seats);
    const newFlight = {
      id: Date.now(),
      ...form,
      price: parseFloat(form.price), // Save as number
      totalSeats: total,
      bookedSeats: [], // Ismein Objects honge: {name, seatNo, payment}
      availableSeatsCount: total,
    };

    const updated = [newFlight, ...flights];
    setFlights(updated);
    localStorage.setItem("flights", JSON.stringify(updated));
    window.dispatchEvent(new Event("storage"));
    setForm({ from: "", destination: "", date: "", time: "", seats: "", price: "" });
  };

  const deleteFlight = (id) => {
    if (window.confirm("Delete this flight and all its bookings?")) {
      const updated = flights.filter(f => f.id !== id);
      setFlights(updated);
      localStorage.setItem("flights", JSON.stringify(updated));
      window.dispatchEvent(new Event("storage"));
    }
  };

  const inputStyle = `p-3 border rounded-xl outline-none transition-all w-full ${
    isDark ? "bg-slate-700 border-slate-600 text-white focus:ring-sky-500 [color-scheme:dark]" : "bg-slate-50 border-slate-200 text-slate-800 focus:ring-sky-500"
  }`;

  return (
    <Layout>
      <div className={`min-h-screen ${isDark ? "text-white" : "text-slate-900"} space-y-10 pb-20`}>
        
        <h1 className="text-4xl font-black">Flight <span className="text-sky-600">Control Center</span></h1>

        {/* --- ADD FLIGHT FORM --- */}
        <div className={`p-8 rounded-3xl shadow-xl border ${isDark ? "bg-slate-800 border-slate-700" : "bg-white border-slate-100"}`}>
          <h2 className="text-xl font-bold mb-6 flex items-center gap-2"><LuPlus className="text-sky-600" /> New Flight Schedule</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
            <div>
              <label className="text-[10px] font-bold uppercase opacity-50 ml-1">From</label>
              <input className={inputStyle} placeholder="City" value={form.from} onChange={e => setForm({ ...form, from: e.target.value })} />
            </div>
            <div>
              <label className="text-[10px] font-bold uppercase opacity-50 ml-1">To</label>
              <input className={inputStyle} placeholder="Destination" value={form.destination} onChange={e => setForm({ ...form, destination: e.target.value })} />
            </div>
            <div>
              <label className="text-[10px] font-bold uppercase opacity-50 ml-1">Date</label>
              <input type="date" min={today} className={inputStyle} value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} />
            </div>
            <div>
              <label className="text-[10px] font-bold uppercase opacity-50 ml-1">Time</label>
              <input type="time" className={inputStyle} value={form.time} onChange={e => setForm({ ...form, time: e.target.value })} />
            </div>
            <div>
              <label className="text-[10px] font-bold uppercase opacity-50 ml-1">Price ($)</label>
              <input type="number" className={inputStyle} placeholder="250" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} />
            </div>
            <div>
              <label className="text-[10px] font-bold uppercase opacity-50 ml-1">Capacity</label>
              <input type="number" className={inputStyle} placeholder="100" value={form.seats} onChange={e => setForm({ ...form, seats: e.target.value })} />
            </div>
          </div>

          <button onClick={addFlight} className="mt-8 bg-sky-600 hover:bg-sky-700 text-white font-bold py-3 px-10 rounded-xl transition-all shadow-lg active:scale-95">
            Publish Flight
          </button>
        </div>

        {/* --- FLIGHT LIST --- */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold">Live Inventory Status</h2>
          
          {flights.map(f => (
            <div key={f.id} className={`p-6 rounded-3xl border ${isDark ? "bg-slate-800 border-slate-700" : "bg-white border-slate-100 shadow-sm"}`}>
              <div className="flex flex-col lg:flex-row justify-between gap-6">
                <div className="flex-1">
                  <div className="flex items-center gap-3 text-2xl font-black">
                    {f.from} <LuPlane className="text-sky-500 rotate-90" /> {f.destination}
                    <span className="ml-4 text-sky-600 bg-sky-500/10 px-3 py-1 rounded-lg text-sm">${f.price}</span>
                  </div>
                  <div className="flex gap-4 mt-2 text-slate-500 text-sm font-bold">
                    <span className="flex items-center gap-1"><LuCalendarCheck/> {f.date}</span>
                    <span className="flex items-center gap-1"><LuClock/> {f.time}</span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-4">
                   <div className={`flex gap-4 p-3 rounded-2xl ${isDark ? "bg-slate-900" : "bg-slate-50"}`}>
                      <div className="text-center px-2">
                        <p className="text-[9px] uppercase font-bold text-slate-400">Available</p>
                        <p className="font-black text-green-500">{f.availableSeatsCount}</p>
                      </div>
                      <div className="text-center px-2 border-l border-slate-700">
                        <p className="text-[9px] uppercase font-bold text-slate-400">Booked</p>
                        <p className="font-black text-amber-500">{f.bookedSeats?.length || 0}</p>
                      </div>
                   </div>

                   <button 
                    onClick={() => setShowBookings(showBookings === f.id ? null : f.id)}
                    className="p-3 bg-sky-500/10 text-sky-500 rounded-xl hover:bg-sky-500 hover:text-white transition-all"
                   >
                     <LuUsers size={20} />
                   </button>

                   <button onClick={() => deleteFlight(f.id)} className="p-3 text-red-500 hover:bg-red-500/10 rounded-xl">
                     <LuTrash2 size={20} />
                   </button>
                </div>
              </div>

              {/* --- PASSENGER DETAILS TABLE (Toggle) --- */}
              {showBookings === f.id && (
                <div className={`mt-6 overflow-hidden rounded-2xl border ${isDark ? "border-slate-700 bg-slate-900/50" : "border-slate-200 bg-slate-50"}`}>
                  <table className="w-full text-left text-sm">
                    <thead className={isDark ? "bg-slate-700" : "bg-slate-200"}>
                      <tr>
                        <th className="p-3">Passenger</th>
                        <th className="p-3">Seat</th>
                        <th className="p-3">Payment</th>
                        <th className="p-3">Time</th>
                      </tr>
                    </thead>
                    <tbody>
                      {f.bookedSeats && f.bookedSeats.length > 0 ? (
                        f.bookedSeats.map((b, i) => (
                          <tr key={i} className="border-t border-slate-700">
                            <td className="p-3 font-bold">{b.passengerName}</td>
                            <td className="p-3"><span className="bg-sky-500 text-white px-2 py-0.5 rounded text-xs">Seat {b.seatNo}</span></td>
                            <td className="p-3 uppercase text-xs font-black text-emerald-500">{b.paymentMethod}</td>
                            <td className="p-3 text-xs opacity-60">{b.bookingTime}</td>
                          </tr>
                        ))
                      ) : (
                        <tr><td colSpan="4" className="p-10 text-center opacity-50 italic">No tickets booked yet for this flight.</td></tr>
                      )}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
}