import { useState, useEffect } from "react";
import Layout from "../../components/Layout";
import { 
  LuFilePenLine, LuCheck, LuX, LuTrash2, LuSearch, LuTicket 
} from "react-icons/lu";

export default function ManageBookings() {
  const user = JSON.parse(localStorage.getItem("user"));
  const [isDark, setIsDark] = useState(false);
  const [bookings, setBookings] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({});

  useEffect(() => {
    const theme = localStorage.getItem("theme") === "dark";
    setIsDark(theme);
    loadBookings();
    
    window.addEventListener('storage', loadBookings);
    return () => window.removeEventListener('storage', loadBookings);
  }, []);

  const loadBookings = () => {
    const data = JSON.parse(localStorage.getItem("all_bookings")) || [];
    setBookings(data);
  };

  // IS FUNCTION SE EDITING START HOGI CHAHE DATA VERIFIED HO YA NAHI
  const startEdit = (booking) => {
    setEditingId(booking.id);
    setEditForm({ ...booking });
  };

  const handleSave = () => {
    if (!editingId) return;

    const allBookings = JSON.parse(localStorage.getItem("all_bookings")) || [];
    const updated = allBookings.map(b => 
      b.id === editingId ? { ...editForm, lastEditedBy: user?.fullName, updatedAt: new Date().toLocaleString() } : b
    );
    
    localStorage.setItem("all_bookings", JSON.stringify(updated));
    
    // Passenger ki personal history bhi sync karein
    const userHistory = JSON.parse(localStorage.getItem("userBookings")) || [];
    const updatedHistory = userHistory.map(uh => 
      uh.id === editingId ? { ...editForm } : uh
    );
    localStorage.setItem("userBookings", JSON.stringify(updatedHistory));

    setEditingId(null);
    loadBookings();
    window.dispatchEvent(new Event("storage"));
    alert("✅ Booking Data Updated Successfully!");
  };

  const handleDelete = (id) => {
    if (!window.confirm("Delete this booking permanently?")) return;
    const allBookings = JSON.parse(localStorage.getItem("all_bookings")) || [];
    const filtered = allBookings.filter(b => b.id !== id);
    localStorage.setItem("all_bookings", JSON.stringify(filtered));
    loadBookings();
    window.dispatchEvent(new Event("storage"));
  };

  return (
    <Layout userData={user}>
      <div className={`min-h-screen p-4 md:p-8 transition-colors ${isDark ? "bg-slate-900 text-white" : "bg-slate-50 text-slate-900"}`}>
        
        {/* HEADER SECTION */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-10">
          <div>
            <h2 className="text-4xl font-black italic tracking-tighter text-indigo-600">Verification Hub</h2>
            <p className="text-[10px] font-bold uppercase tracking-widest opacity-50">Master Booking Management</p>
          </div>
          <div className={`flex items-center gap-3 px-5 py-3 rounded-2xl border-2 transition-all ${isDark ? "bg-slate-800 border-slate-700 focus-within:border-indigo-500" : "bg-white border-slate-100 focus-within:border-indigo-400 shadow-sm"}`}>
            <LuSearch className="text-indigo-500" size={20} />
            <input 
              placeholder="Search Passenger Name..." 
              className="bg-transparent outline-none text-sm w-full md:w-72 font-medium"
              onChange={(e) => setSearchTerm(e.target.value.toLowerCase())}
            />
          </div>
        </div>

        {/* DATA TABLE */}
        <div className={`rounded-[2.5rem] border overflow-hidden shadow-2xl transition-all ${isDark ? "bg-slate-800/50 border-slate-700" : "bg-white border-slate-100"}`}>
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className={`text-[11px] font-black uppercase tracking-[0.2em] ${isDark ? "bg-slate-900/50 text-slate-500" : "bg-slate-50 text-slate-400"}`}>
                <th className="p-6">Passenger Name</th>
                <th className="p-6">Flight / ID</th>
                <th className="p-6">Current Status</th>
                <th className="p-6 text-right">Verification Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-500/10">
              {bookings
                .filter(b => (b.passengerName || b.userName || "").toLowerCase().includes(searchTerm))
                .reverse()
                .map(b => (
                <tr key={b.id} className={`transition-all ${editingId === b.id ? (isDark ? "bg-indigo-500/10" : "bg-indigo-50") : "hover:bg-slate-500/5"}`}>
                  
                  {/* PASSENGER COLUMN */}
                  <td className="p-6">
                    {editingId === b.id ? (
                      <input 
                        className={`p-3 rounded-xl text-sm w-full font-bold border-2 outline-none ${isDark ? "bg-slate-900 border-indigo-500 text-white" : "bg-white border-indigo-300"}`}
                        value={editForm.passengerName}
                        onChange={(e) => setEditForm({...editForm, passengerName: e.target.value})}
                      />
                    ) : (
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold text-xs shadow-lg">
                          {(b.passengerName || "U").charAt(0)}
                        </div>
                        <span className="font-black text-sm">{b.passengerName || b.userName}</span>
                      </div>
                    )}
                  </td>

                  {/* FLIGHT COLUMN */}
                  <td className="p-6">
                    <div className="flex flex-col">
                      <span className="text-xs font-black text-indigo-500">{b.flightNumber}</span>
                      <span className="text-[10px] font-bold opacity-40">#{b.id}</span>
                    </div>
                  </td>

                  {/* STATUS COLUMN */}
                  <td className="p-6">
                    {editingId === b.id ? (
                      <select 
                        className={`p-3 rounded-xl text-xs font-black border-2 outline-none ${isDark ? "bg-slate-900 border-indigo-500" : "bg-white border-indigo-300"}`}
                        value={editForm.status}
                        onChange={(e) => setEditForm({...editForm, status: e.target.value})}
                      >
                        <option value="Pending">🕒 Pending</option>
                        <option value="Confirmed">✅ Confirmed</option>
                        <option value="Cancelled">❌ Cancelled</option>
                      </select>
                    ) : (
                      <span className={`text-[9px] px-4 py-1.5 rounded-full font-black uppercase tracking-tighter ${
                        b.status === "Confirmed" ? "bg-emerald-500 text-white shadow-lg shadow-emerald-500/30" : 
                        b.status === "Cancelled" ? "bg-rose-500 text-white" : "bg-amber-400 text-slate-900 shadow-lg shadow-amber-400/20"
                      }`}>
                        {b.status || "Pending"}
                      </span>
                    )}
                  </td>

                  {/* ACTIONS COLUMN */}
                  <td className="p-6 text-right">
                    {editingId === b.id ? (
                      <div className="flex justify-end gap-3">
                        <button onClick={handleSave} className="p-3 bg-emerald-500 text-white rounded-xl shadow-lg hover:scale-110 transition-all"><LuCheck size={18}/></button>
                        <button onClick={() => setEditingId(null)} className="p-3 bg-slate-500 text-white rounded-xl shadow-lg hover:scale-110 transition-all"><LuX size={18}/></button>
                      </div>
                    ) : (
                      <div className="flex justify-end gap-2">
                        <button 
                          onClick={() => startEdit(b)} 
                          className={`p-3 rounded-xl transition-all ${isDark ? "bg-slate-800 hover:text-indigo-400" : "bg-slate-100 hover:text-indigo-600 hover:bg-white hover:shadow-md"}`}
                          title="Click to edit verified data"
                        >
                          <LuFilePenLine size={18}/>
                        </button>
                        <button 
                          onClick={() => handleDelete(b.id)} 
                          className={`p-3 rounded-xl transition-all ${isDark ? "bg-slate-800 hover:text-rose-400" : "bg-slate-100 hover:text-rose-500 hover:bg-white hover:shadow-md"}`}
                        >
                          <LuTrash2 size={18}/>
                        </button>
                      </div>
                    )}
                  </td>

                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Layout>
  );
}