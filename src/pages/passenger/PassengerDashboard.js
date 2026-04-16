import { useState, useEffect } from "react";
import Layout from "../../components/Layout";
import { 
  LuPlane, LuCalendar, LuTicket, LuX, LuQrCode, LuUser, LuArmchair, LuClock 
} from "react-icons/lu";

export default function PassengerDashboard() {
  // 1. Current User fetch karein
  const user = JSON.parse(localStorage.getItem("currentUser")) || {};
  const [myBookings, setMyBookings] = useState([]);
  const [isDark, setIsDark] = useState(localStorage.getItem("theme") === "dark");
  const [showTicket, setShowTicket] = useState(false);
  const [activeTicket, setActiveTicket] = useState(null);

  useEffect(() => {
    const loadData = () => {
      // Theme Check
      setIsDark(localStorage.getItem("theme") === "dark");

      // Bookings Fetching Logic
      // Note: Make sure Booking.js saves to "userBookings"
      const savedBookings = JSON.parse(localStorage.getItem("userBookings")) || [];
      
      // Agar user login hai, toh sirf uski bookings filter karein
      // Agar 'userBookings' mein email nahi save ho raha, toh saari show hongi
      setMyBookings(savedBookings);
    };

    loadData();
    window.addEventListener("storage", loadData);
    const interval = setInterval(loadData, 1000); // Poll for theme/data changes

    return () => {
      window.removeEventListener("storage", loadData);
      clearInterval(interval);
    };
  }, []);

  const openTicket = (booking) => {
    setActiveTicket(booking);
    setShowTicket(true);
  };

  return (
    <Layout userData={user}>
      <div className={`space-y-8 p-4 min-h-screen transition-colors duration-500 ${isDark ? "bg-slate-900 text-white" : "bg-slate-50 text-slate-900"}`}>
        
        {/* WELCOME BANNER */}
        <div className={`p-8 text-white rounded-[2.5rem] shadow-lg relative overflow-hidden transition-all duration-500 ${isDark ? "bg-indigo-700" : "bg-sky-600"}`}>
          <LuPlane className="absolute -right-10 -bottom-10 text-white/10 rotate-12" size={200} />
          <h2 className="text-3xl font-black italic uppercase tracking-tight">Passenger <span className="opacity-50">Portal</span></h2>
          <p className="opacity-90 font-medium">Welcome back, {user.name || "Traveler"}</p>
        </div>

        {/* BOOKINGS LIST */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {myBookings.length > 0 ? (
            myBookings.map((booking, idx) => (
              <div key={idx} className={`p-6 rounded-[2rem] border-2 transition-all transform hover:scale-[1.02] ${isDark ? "bg-slate-800 border-slate-700 shadow-none" : "bg-white border-slate-100 shadow-xl shadow-slate-200/50"}`}>
                <div className="flex justify-between mb-4">
                  <div className="p-2 bg-sky-500/10 rounded-lg">
                    <LuPlane className="text-sky-500" size={20} />
                  </div>
                  <span className={`text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-tighter ${isDark ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30" : "bg-emerald-500/10 text-emerald-500"}`}>
                    Confirmed
                  </span>
                </div>
                
                <h3 className="text-xl font-black mb-1">{booking.from} → {booking.destination}</h3>
                <div className="flex gap-3 mb-6 opacity-60 text-xs font-bold">
                  <span className="flex items-center gap-1"><LuCalendar size={14}/> {booking.date}</span>
                  <span className="flex items-center gap-1"><LuClock size={14}/> {booking.time}</span>
                </div>

                <div className="flex items-center justify-between">
                   <div className="text-xs font-bold">
                      <span className="opacity-50">Seats:</span> {booking.tickets?.length || 1}
                   </div>
                   <button 
                    onClick={() => openTicket(booking)}
                    className={`px-6 py-2.5 rounded-xl font-black uppercase text-[10px] tracking-widest transition-all ${isDark ? "bg-sky-600 hover:bg-sky-700 text-white" : "bg-slate-900 hover:bg-sky-600 text-white"}`}
                  >
                    View Ticket
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full py-20 text-center opacity-40 italic">
               <LuTicket className="mx-auto mb-4" size={48} />
               <p>No active bookings found.</p>
            </div>
          )}
        </div>
      </div>

      {/* TICKET MODAL */}
      {showTicket && activeTicket && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-md p-4">
          <div className="relative w-full max-w-md">
            <button onClick={() => setShowTicket(false)} className="absolute -top-14 right-0 text-white/50 hover:text-white transition-colors">
              <LuX size={32}/>
            </button>

            <div className={`rounded-[3rem] overflow-hidden shadow-2xl ${isDark ? "bg-slate-800" : "bg-white"}`}>
              {/* Header */}
              <div className={`p-8 text-white text-center ${isDark ? "bg-indigo-600" : "bg-sky-600"}`}>
                <p className="text-[10px] font-black uppercase tracking-[0.3em] mb-4 opacity-60">Boarding Pass</p>
                <div className="flex justify-between items-center px-4">
                  <div className="text-left">
                    <h1 className="text-4xl font-black">{activeTicket.from?.substring(0,3).toUpperCase()}</h1>
                    <p className="text-[10px] opacity-70">{activeTicket.from}</p>
                  </div>
                  <LuPlane size={24} className="rotate-90 opacity-40" />
                  <div className="text-right">
                    <h1 className="text-4xl font-black">{activeTicket.destination?.substring(0,3).toUpperCase()}</h1>
                    <p className="text-[10px] opacity-70">{activeTicket.destination}</p>
                  </div>
                </div>
              </div>

              {/* Body */}
              <div className="p-8 space-y-6">
                <div>
                  <p className="text-[10px] font-black uppercase opacity-40 mb-3 tracking-widest">Passenger Details</p>
                  <div className="space-y-2">
                    {/* Yahan hum 'tickets' array se map kar rahe hain jo Booking.js se aa raha hai */}
                    {(activeTicket.tickets || [activeTicket]).map((t, i) => (
                      <div key={i} className={`flex items-center justify-between p-4 rounded-2xl border ${isDark ? "bg-slate-900/50 border-slate-700" : "bg-slate-50 border-slate-100"}`}>
                        <div className="flex items-center gap-3">
                          <LuUser className="text-sky-500" size={18} />
                          <span className="font-black text-sm uppercase">{t.passengerName || "Traveler"}</span>
                        </div>
                        <div className="text-xs font-black bg-sky-500 text-white px-3 py-1 rounded-lg">
                          Seat {t.seatNo}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className={`grid grid-cols-2 gap-6 pt-6 border-t border-dashed ${isDark ? "border-slate-700" : "border-slate-200"}`}>
                  <div>
                    <p className="text-[9px] font-bold uppercase opacity-40">Date</p>
                    <p className="font-black text-sm">{activeTicket.date}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[9px] font-bold uppercase opacity-40">Departure</p>
                    <p className="font-black text-sm">{activeTicket.time}</p>
                  </div>
                </div>

                <div className="flex flex-col items-center pt-6">
                  <div className="p-3 bg-white rounded-2xl shadow-inner">
                    <LuQrCode size={100} className="text-slate-900" />
                  </div>
                  <p className="text-[9px] font-mono mt-4 opacity-30">BOOKING_REF_{activeTicket.flightId || "000"}</p>
                </div>
              </div>

              {/* Footer */}
              <div className="bg-slate-900 p-4 text-center">
                <p className="text-[9px] text-white/20 font-black uppercase tracking-widest italic">Official SkyAir Digital Ticket</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </Layout>
  );
}