import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../../components/Layout";
import { LuPlane, LuTicket, LuCircleCheck, LuArmchair, LuX, LuQrCode, LuCirclePlus, LuUser } from "react-icons/lu";

export default function Flights() {
  const navigate = useNavigate();
  const [bookedFlights, setBookedFlights] = useState([]);
  const [availableFlights, setAvailableFlights] = useState([]);
  const [showTicket, setShowTicket] = useState(false);
  const [activeTicket, setActiveTicket] = useState(null);
  const [isDark, setIsDark] = useState(localStorage.getItem("theme") === "dark");

  useEffect(() => {
    const fetchData = () => {
      // 1. Theme Check
      setIsDark(localStorage.getItem("theme") === "dark");

      // 2. User ki apni bookings (Same key as Booking page)
      const savedBookings = JSON.parse(localStorage.getItem("userBookings")) || [];
      setBookedFlights(savedBookings);

      // 3. Available Flights from Admin
      const adminFlights = JSON.parse(localStorage.getItem("flights")) || [];
      setAvailableFlights(adminFlights);
    };

    fetchData();

    // Live update jab storage change ho
    window.addEventListener("storage", fetchData);
    return () => window.removeEventListener("storage", fetchData);
  }, []);

  const openTicket = (flight) => {
    setActiveTicket(flight);
    setShowTicket(true);
  };

  const FlightCard = ({ flight, isBooked }) => (
    <div 
      onClick={() => isBooked && openTicket(flight)} 
      className={`p-6 rounded-[2.8rem] border transition-all duration-500 group shadow-sm 
        ${isDark ? "bg-slate-800 border-slate-700 hover:shadow-none" : "bg-white border-slate-100 hover:shadow-xl"} 
        ${isBooked ? "cursor-pointer hover:border-emerald-400" : ""}`}
    >
      <div className="flex justify-between items-start mb-4">
        <div className="flex gap-4">
          <div className={`p-4 rounded-2xl transition-transform group-hover:scale-110 ${
            isBooked ? (isDark ? "bg-emerald-900/30 text-emerald-400" : "bg-emerald-50 text-emerald-500") 
                     : (isDark ? "bg-sky-900/30 text-sky-400" : "bg-sky-50 text-sky-500")
          }`}>
            <LuPlane size={26} />
          </div>
          <div>
            <h3 className={`font-black text-xl tracking-tighter ${isDark ? "text-white" : "text-slate-800"}`}>
              {flight.from} to {flight.destination}
            </h3>
            <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">{flight.date} • {flight.time}</p>
          </div>
        </div>
        <span className={`text-[10px] font-black px-4 py-1.5 rounded-full uppercase flex items-center gap-1 border ${
          isBooked ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20" : "bg-sky-500/10 text-sky-500 border-sky-500/20"
        }`}>
          {isBooked ? <LuCircleCheck size={12} /> : <LuCirclePlus size={12} />} {isBooked ? "Booked" : "Available"}
        </span>
      </div>

      <div className={`flex items-center justify-between mt-8 pt-6 border-t ${isDark ? "border-slate-700/50" : "border-slate-50"}`}>
        <div className="flex items-center gap-2">
          <LuArmchair className={isBooked ? "text-emerald-500" : "text-sky-500"} size={18} />
          <span className="text-xs font-black text-slate-500 uppercase tracking-widest">
            {/* Logic: Booked seats count or available count */}
            {isBooked ? `${flight.tickets?.length || 0} Tickets` : `${flight.availableSeatsCount ?? flight.totalSeats} Seats Left`}
          </span>
        </div>
        
        {!isBooked && (
          <button 
            onClick={(e) => { 
              e.stopPropagation(); 
              // Booking flow trigger
              navigate("/booking"); 
            }} 
            className="bg-sky-600 hover:bg-sky-700 text-white text-[10px] font-black px-8 py-3.5 rounded-2xl transition-all shadow-lg active:scale-95 uppercase tracking-widest"
          >
            BOOK NOW
          </button>
        )}
      </div>
    </div>
  );

  return (
    <Layout userData={JSON.parse(localStorage.getItem("currentUser"))}>
      <div className={`space-y-16 pb-24 min-h-screen p-4 sm:p-8 transition-colors duration-500 ${isDark ? "bg-slate-900" : "bg-white"}`}>
        
        {/* Your Trips Section */}
        <section className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-10 px-2">
            <div className="flex items-center gap-4">
              <div className="h-10 w-2.5 bg-emerald-500 rounded-full shadow-lg"></div>
              <h2 className={`text-4xl font-black uppercase tracking-tighter italic ${isDark ? "text-white" : "text-slate-800"}`}>
                Your Trips ({bookedFlights.length})
              </h2>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {bookedFlights.length > 0 ? (
                bookedFlights.map((f, index) => (
                    <FlightCard key={index} flight={f} isBooked={true} />
                ))
            ) : (
                <div className={`p-10 rounded-[2.5rem] border-2 border-dashed text-center ${isDark ? "border-slate-800 text-slate-600" : "border-slate-100 text-slate-400"}`}>
                  <p className="font-bold italic uppercase tracking-widest">No booked flights found in your history.</p>
                </div>
            )}
          </div>
        </section>

        {/* Explore Section */}
        <section className="max-w-7xl mx-auto">
          <div className="flex items-center gap-4 mb-10 px-2">
            <div className="h-10 w-2.5 bg-sky-500 rounded-full shadow-lg"></div>
            <h2 className={`text-4xl font-black uppercase tracking-tighter italic ${isDark ? "text-white" : "text-slate-800"}`}>Explore Flights</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {availableFlights.length > 0 ? (
                availableFlights.map((f) => (
                    <FlightCard key={f.id} flight={f} isBooked={false} />
                ))
            ) : (
                <p className="text-slate-500 italic px-2">No flights available at the moment.</p>
            )}
          </div>
        </section>
      </div>

      {/* Ticket Modal */}
      {showTicket && activeTicket && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/60 backdrop-blur-md">
             <div className="relative w-full max-w-md">
                <button onClick={() => setShowTicket(false)} className="absolute -top-12 right-0 text-white hover:rotate-90 transition-all"><LuX size={32} /></button>
                <div className={`rounded-[3rem] overflow-hidden shadow-2xl ${isDark ? "bg-slate-800" : "bg-white"}`}>
                   <div className="bg-emerald-500 p-6 text-white text-center">
                        <LuQrCode className="mx-auto mb-2" size={40}/>
                        <h2 className="text-xl font-black italic tracking-widest">BOARDING PASS</h2>
                   </div>
                   <div className="p-8 space-y-6">
                        <div className="flex justify-between items-center">
                            <div>
                              <p className="text-[10px] font-black text-slate-400 uppercase">From</p>
                              <p className="text-2xl font-black">{activeTicket.from}</p>
                            </div>
                            <LuPlane className="text-slate-300" size={24}/>
                            <div className="text-right">
                              <p className="text-[10px] font-black text-slate-400 uppercase">To</p>
                              <p className="text-2xl font-black">{activeTicket.destination}</p>
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-100/10">
                            <div>
                                <p className="text-[10px] font-black text-slate-400 uppercase">Date</p>
                                <p className="font-bold">{activeTicket.date}</p>
                            </div>
                            <div>
                                <p className="text-[10px] font-black text-slate-400 uppercase">Time</p>
                                <p className="font-bold">{activeTicket.time}</p>
                            </div>
                        </div>
                        <div className="pt-4 border-t border-slate-100/10">
                            <p className="text-[10px] font-black text-slate-400 uppercase mb-2">Passengers</p>
                            {activeTicket.tickets?.map((t, i) => (
                              <div key={i} className="flex justify-between items-center py-1">
                                <span className="text-sm font-bold flex items-center gap-2"><LuUser size={14}/> {t.passengerName}</span>
                                <span className="text-sm font-black text-emerald-500">Seat {t.seatNo}</span>
                              </div>
                            ))}
                        </div>
                   </div>
                </div>
             </div>
          </div>
      )}
    </Layout>
  );
}