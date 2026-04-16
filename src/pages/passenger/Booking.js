import { useState, useEffect } from "react";
import Layout from "../../components/Layout";
import { 
  LuPlane, LuCalendar, LuClock, LuArmchair, 
  LuX, LuUser, LuCreditCard, LuUsers, LuTicket, LuWallet, LuTrash2
} from "react-icons/lu";

export default function Booking() {
  const [flights, setFlights] = useState([]);
  const [myTrips, setMyTrips] = useState([]); 
  const [isDark, setIsDark] = useState(false);
  
  const [selectedFlight, setSelectedFlight] = useState(null);
  const [bookingStep, setBookingStep] = useState(1); 
  const [chosenSeats, setChosenSeats] = useState([]); 
  const [passengers, setPassengers] = useState({}); 
  const [paymentMethod, setPaymentMethod] = useState("Credit Card");

  const loadData = () => {
    try {
      const savedFlights = JSON.parse(localStorage.getItem("flights")) || [];
      const savedTrips = JSON.parse(localStorage.getItem("userBookings")) || [];
      const theme = localStorage.getItem("theme") === "dark";
      setFlights(savedFlights);
      setMyTrips(savedTrips);
      setIsDark(theme);
    } catch (err) {
      console.error("Data load fail:", err);
    }
  };

  useEffect(() => {
    loadData();
    window.addEventListener("storage", loadData);
    return () => window.removeEventListener("storage", loadData);
  }, []);

  const handleCancelBooking = (bookingId, flightNumber, seatsToRelease) => {
    if (!window.confirm("Are you sure you want to cancel this booking?")) return;

    const updatedTrips = myTrips.filter(trip => trip.id !== bookingId);
    localStorage.setItem("userBookings", JSON.stringify(updatedTrips));

    const globalBookings = JSON.parse(localStorage.getItem("all_bookings")) || [];
    const updatedGlobal = globalBookings.filter(b => b.id !== bookingId);
    localStorage.setItem("all_bookings", JSON.stringify(updatedGlobal));

    const allFlights = [...flights];
    const fIndex = allFlights.findIndex(f => 
      (f.flightNumber || "FL-" + String(f.id).slice(-4)) === flightNumber
    );

    if (fIndex > -1) {
      const flight = allFlights[fIndex];
      const updatedBookedSeats = (flight.bookedSeats || []).filter(
        seatObj => !seatsToRelease.includes(seatObj.seatNo)
      );

      allFlights[fIndex] = {
        ...flight,
        availableSeatsCount: (flight.availableSeatsCount || 0) + seatsToRelease.length,
        bookedSeats: updatedBookedSeats
      };
      localStorage.setItem("flights", JSON.stringify(allFlights));
    }

    window.dispatchEvent(new Event("storage"));
    loadData();
  };

  const toggleSeat = (seatNo) => {
    if (chosenSeats.includes(seatNo)) {
      setChosenSeats(chosenSeats.filter(s => s !== seatNo));
      const newPassengers = { ...passengers };
      delete newPassengers[seatNo];
      setPassengers(newPassengers);
    } else {
      if (chosenSeats.length >= 5) return alert("Maximum 5 seats allowed!");
      setChosenSeats([...chosenSeats, seatNo]);
    }
  };

  const handlePassengerNameChange = (seatNo, name) => {
    setPassengers({ ...passengers, [seatNo]: name });
  };

  const handleFinalSubmit = () => {
    const allNamesEntered = chosenSeats.every(s => passengers[s] && passengers[s].trim() !== "");
    if (!allNamesEntered) return alert("Please enter names for all selected seats!");

    const allFlights = [...flights];
    const fIndex = allFlights.findIndex(f => f.id === selectedFlight.id);
    
    if (fIndex > -1) {
      const flight = allFlights[fIndex];
      const currentUser = JSON.parse(localStorage.getItem("user"));
      const flightNum = flight.flightNumber || "FL-" + String(flight.id).slice(-4);

      const ticketDetails = chosenSeats.map(seatNo => ({
        seatNo,
        passengerName: passengers[seatNo],
        bookingId: Math.random().toString(36).substr(2, 7).toUpperCase()
      }));

      const newGlobalBooking = {
        id: "BK-" + Date.now(),
        userName: currentUser?.fullName || "Guest User",
        passengerName: Object.values(passengers).join(", "), 
        flightNumber: flightNum,
        from: flight.from,
        to: flight.destination,
        status: "Pending",
        paymentMethod: paymentMethod,
        totalPaid: (flight.price || 0) * chosenSeats.length,
        bookingDate: new Date().toLocaleString(),
        seats: chosenSeats
      };

      const globalBookings = JSON.parse(localStorage.getItem("all_bookings")) || [];
      globalBookings.unshift(newGlobalBooking);
      localStorage.setItem("all_bookings", JSON.stringify(globalBookings));

      allFlights[fIndex] = {
        ...flight,
        availableSeatsCount: (flight.availableSeatsCount || flight.totalSeats) - chosenSeats.length,
        bookedSeats: [...(flight.bookedSeats || []), ...ticketDetails]
      };
      localStorage.setItem("flights", JSON.stringify(allFlights));

      const myHistory = JSON.parse(localStorage.getItem("userBookings")) || [];
      myHistory.unshift({ ...newGlobalBooking, tickets: ticketDetails });
      localStorage.setItem("userBookings", JSON.stringify(myHistory));
      
      window.dispatchEvent(new Event("storage"));
      setSelectedFlight(null); setChosenSeats([]); setPassengers({}); setBookingStep(1);
      loadData();
    }
  };

  return (
    <Layout>
      <div className={`min-h-screen space-y-12 pb-20 px-4 md:px-8 transition-colors duration-300 ${isDark ? "bg-slate-900 text-white" : "bg-slate-50 text-slate-900"}`}>
        
        {/* --- FLIGHTS LISTING --- */}
        <section className="space-y-6 pt-10">
          <header className="flex items-center gap-3">
            <div className={`p-3 rounded-2xl ${isDark ? "bg-indigo-500/20 text-indigo-400" : "bg-indigo-500/10 text-indigo-600"}`}><LuPlane size={30}/></div>
            <h1 className="text-4xl font-black italic tracking-tighter">Sky<span className="text-indigo-600">Travel</span></h1>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {flights.map(f => (
              <div key={f.id} className={`p-6 rounded-[2.5rem] border shadow-xl transition-all ${isDark ? "bg-slate-800 border-slate-700 text-white" : "bg-white border-slate-100 text-slate-900"}`}>
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h3 className="text-xl font-black uppercase tracking-tighter">{f.from} ➔ {f.destination}</h3>
                    <p className={`text-[10px] font-bold italic mt-1 opacity-60 ${isDark ? "text-slate-300" : "text-slate-500"}`}>{f.date} | {f.time}</p>
                  </div>
                  <span className="text-2xl font-black text-indigo-600">${f.price}</span>
                </div>
                <button onClick={() => { setSelectedFlight(f); setBookingStep(1); }} className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-black shadow-lg hover:bg-indigo-700 active:scale-95 transition-all">
                  Book Now
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* --- BOOKING MODAL --- */}
        {selectedFlight && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
            <div className={`w-full max-w-xl rounded-[3rem] p-8 relative shadow-2xl transition-all ${isDark ? "bg-slate-800 border border-slate-700 text-white" : "bg-white text-slate-900"}`}>
              <button onClick={() => { setSelectedFlight(null); setChosenSeats([]); }} className="absolute top-8 right-8 text-slate-400 hover:text-rose-500">
                <LuX size={28}/>
              </button>

              {bookingStep === 1 ? (
                <div className="space-y-6">
                  <h2 className="text-2xl font-black italic flex items-center gap-2">
                    <LuArmchair className="text-indigo-600"/> Select Seats
                  </h2>
                  <div className={`grid grid-cols-5 gap-3 p-6 rounded-[2rem] border ${isDark ? "bg-slate-900/50 border-slate-700" : "bg-slate-50 border-slate-200"}`}>
                    {[...Array(parseInt(selectedFlight?.totalSeats || 0))].map((_, i) => {
                      const seatNo = i + 1;
                      const isOccupied = (selectedFlight?.bookedSeats || []).some(s => s.seatNo === seatNo);
                      const isSelected = chosenSeats.includes(seatNo);
                      return (
                        <button 
                          key={seatNo} 
                          disabled={isOccupied} 
                          onClick={() => toggleSeat(seatNo)} 
                          className={`h-11 rounded-xl font-black text-sm transition-all ${
                            isOccupied ? "bg-slate-700 text-slate-500 opacity-30 cursor-not-allowed" : 
                            isSelected ? "bg-indigo-600 text-white scale-110" : 
                            isDark ? "bg-slate-700 text-slate-300 hover:bg-indigo-900" : "bg-slate-200 text-slate-600 hover:bg-indigo-100"
                          }`}
                        >
                          {seatNo}
                        </button>
                      );
                    })}
                  </div>
                  <button disabled={chosenSeats.length === 0} onClick={() => setBookingStep(2)} className="w-full py-5 bg-indigo-600 text-white rounded-[1.5rem] font-black active:scale-95 transition-all disabled:opacity-50">
                    Continue to Details
                  </button>
                </div>
              ) : (
                <div className="space-y-6">
                  <h2 className="text-2xl font-black italic flex items-center gap-2"><LuUsers className="text-emerald-500"/> Passenger Details</h2>
                  <div className="space-y-4 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                    {chosenSeats.map((seatNo) => (
                      <div key={seatNo} className={`p-4 rounded-2xl border-2 ${isDark ? "border-slate-700 bg-slate-900/50" : "border-slate-100 bg-white"}`}>
                        <label className={`text-[10px] font-black uppercase block mb-1 ${isDark ? "text-slate-400" : "text-slate-500"}`}>Seat {seatNo} Name</label>
                        <input 
                          className={`w-full p-2 outline-none font-bold text-sm rounded-lg ${isDark ? "bg-slate-800 text-white border border-slate-600" : "bg-slate-50 text-slate-900"}`} 
                          placeholder="Full Name" 
                          value={passengers[seatNo] || ""} 
                          onChange={(e) => handlePassengerNameChange(seatNo, e.target.value)} 
                        />
                      </div>
                    ))}
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase text-indigo-500 flex items-center gap-2"><LuWallet size={14}/> Payment Method</label>
                    <select 
                      value={paymentMethod} 
                      onChange={(e) => setPaymentMethod(e.target.value)} 
                      className={`w-full p-4 rounded-2xl font-bold text-sm outline-none border-2 ${isDark ? "bg-slate-800 border-slate-700 text-white" : "bg-slate-50 border-slate-100 text-slate-900"}`}
                    >
                      <option value="Credit Card">💳 Credit Card</option>
                      <option value="PayPal">🅿️ PayPal</option>
                      <option value="Bank Transfer">🏦 Bank Transfer</option>
                      <option value="Cash at Counter">💵 Cash at Counter</option>
                    </select>
                  </div>
                  <button onClick={handleFinalSubmit} className="w-full py-5 bg-emerald-600 text-white rounded-[1.5rem] font-black shadow-xl active:scale-95 transition-all">
                    Confirm & Pay ${(chosenSeats.length * selectedFlight.price)}
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* --- MY TRIPS SECTION --- */}
        {myTrips.length > 0 && (
          <section className={`space-y-6 pt-10 border-t ${isDark ? "border-slate-700" : "border-slate-200"}`}>
            <header className="flex items-center gap-3">
              <div className={`p-3 rounded-2xl ${isDark ? "bg-emerald-500/20 text-emerald-400" : "bg-emerald-500/10 text-emerald-600"}`}><LuTicket size={30}/></div>
              <h1 className="text-3xl font-black italic">My <span className="text-emerald-600">Bookings</span></h1>
            </header>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {myTrips.map((trip) => (
                <div key={trip.id} className={`p-5 rounded-[2rem] border-2 border-dashed relative transition-all ${isDark ? "bg-slate-800/50 border-slate-700 text-white" : "bg-white border-indigo-100 text-slate-900"}`}>
                   <button 
                    onClick={() => handleCancelBooking(trip.id, trip.flightNumber, trip.seats)}
                    className="absolute -top-2 -right-2 p-2 bg-rose-500 text-white rounded-full hover:bg-rose-600 transition-all shadow-md"
                   >
                     <LuTrash2 size={16}/>
                   </button>

                   <div className="flex justify-between items-center mb-2">
                      <h3 className="text-sm font-black">{trip.from} ➔ {trip.to}</h3>
                      <span className="text-[10px] font-bold text-indigo-500 uppercase">{trip.paymentMethod}</span>
                   </div>
                   
                   <div className={`text-[8px] font-black px-2 py-1 rounded-full uppercase inline-block mb-3 ${trip.status === "Confirmed" ? "bg-emerald-500 text-white" : "bg-amber-400 text-slate-900"}`}>
                        {trip.status || "Pending"}
                   </div>

                   <div className="space-y-1">
                    {trip.tickets?.map((t, idx) => (
                      <div key={idx} className={`flex justify-between text-[10px] font-black border-t pt-1 ${isDark ? "border-slate-700 opacity-90" : "border-slate-100 opacity-80"}`}>
                        <span>{t.passengerName}</span>
                        <span className="text-indigo-500">Seat {t.seatNo}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </Layout>
  );
}