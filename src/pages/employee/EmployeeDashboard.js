import { useState, useEffect } from "react";
import Layout from "../../components/Layout";
import { 
  LuCircleCheck, 
  LuShieldCheck,
  LuHistory,
  LuZap
} from "react-icons/lu";

export default function EmployeeDashboard() {
  const user = JSON.parse(localStorage.getItem("user"));
  const [isDark, setIsDark] = useState(localStorage.getItem("theme") === "dark");
  const [verifiedHistory, setVerifiedHistory] = useState([]);

  const syncData = () => {
    // 1. Sirf Confirmed Bookings uthayen
    const allBookings = JSON.parse(localStorage.getItem("all_bookings")) || [];
    const cBookings = allBookings.filter(b => b.status === "Confirmed");

    // 2. Sirf Approved Flights uthayen
    const allFlights = JSON.parse(localStorage.getItem("flights")) || [];
    const cFlights = allFlights.filter(f => f.status === "Approved");

    // 3. Ali Haider ya Current User ka verified data filter karein
    const history = [
        ...cBookings.map(b => ({ ...b, type: "Booking", displayTitle: b.passengerName || b.userName })),
        ...cFlights.map(f => ({ ...f, type: "Flight", displayTitle: f.flightNumber }))
    ]
    // Filter: Sirf woh dikhayen jo is user ne verify kiya ho
    .filter(item => (item.approvedBy === user?.fullName || item.verifiedBy === user?.fullName))
    .sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));

    setVerifiedHistory(history);
  };

  useEffect(() => {
    syncData();
    const interval = setInterval(syncData, 2000); 
    return () => clearInterval(interval);
  }, []);

  return (
    <Layout userData={user}>
      <div className={`space-y-8 pb-10 ${isDark ? "text-white" : "text-slate-900"}`}>
        
        {/* BANNER */}
        <div className={`p-8 rounded-[3rem] shadow-xl relative overflow-hidden ${isDark ? "bg-slate-800" : "bg-indigo-600"} text-white`}>
          <LuShieldCheck className="absolute -right-12 -bottom-12 text-white/10" size={250} />
          <h2 className="text-4xl font-black italic tracking-tighter">Officer Terminal</h2>
          <p className="opacity-80 font-medium tracking-wide">Verified by: {user?.fullName || "Ali Haider"}</p>
        </div>

        {/* STATUS CARD */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className={`p-6 rounded-[2rem] border ${isDark ? "bg-slate-800 border-slate-700" : "bg-white border-slate-100 shadow-sm"}`}>
                <LuCircleCheck className="text-emerald-500 mb-2" size={24} />
                <h4 className="text-3xl font-black">{verifiedHistory.length}</h4>
                <p className="text-[10px] uppercase font-black text-slate-400 tracking-widest">Successful Verifications</p>
            </div>
            <div className={`p-6 rounded-[2rem] border ${isDark ? "bg-slate-800 border-slate-700" : "bg-white border-slate-100 shadow-sm"}`}>
                <LuZap className="text-indigo-500 mb-2" size={24} />
                <h4 className="text-3xl font-black">Active</h4>
                <p className="text-[10px] uppercase font-black text-slate-400 tracking-widest">Officer Session Status</p>
            </div>
        </div>

        {/* VERIFIED HISTORY ONLY */}
        <section className="space-y-4">
          <div className="flex items-center gap-2 px-4">
            <LuHistory className="text-indigo-500" />
            <h3 className="text-sm font-black uppercase tracking-widest text-slate-500">My Verification Log</h3>
          </div>

          <div className={`rounded-[2.5rem] border overflow-hidden ${isDark ? "bg-slate-800 border-slate-700" : "bg-white border-slate-100 shadow-xl"}`}>
            <div className="max-h-[500px] overflow-y-auto">
                <table className="w-full text-left">
                <thead className={`text-[10px] uppercase font-black text-slate-400 sticky top-0 z-10 ${isDark ? "bg-slate-900" : "bg-slate-50"}`}>
                    <tr>
                    <th className="p-6">Entity Details</th>
                    <th className="p-6">Category</th>
                    <th className="p-6 text-right">Auth Status</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-100/10">
                    {verifiedHistory.map((item, idx) => (
                    <tr key={idx} className="hover:bg-indigo-500/5 transition-all">
                        <td className="p-6">
                            <div className="font-black text-sm text-indigo-500">{item.displayTitle}</div>
                            <div className="text-[9px] uppercase font-bold opacity-50">UID: {item.id}</div>
                            <div className="text-[10px] font-medium mt-1 italic">Confirmed by {user?.fullName}</div>
                        </td>
                        <td className="p-6 text-[10px] font-black uppercase tracking-widest">
                          <span className={item.type === "Booking" ? "text-amber-500" : "text-purple-500"}>
                            {item.type}
                          </span>
                        </td>
                        <td className="p-6 text-right">
                            <div className="inline-flex items-center gap-2 bg-emerald-500/10 text-emerald-500 px-3 py-1 rounded-full border border-emerald-500/20">
                              <span className="text-[9px] font-black uppercase">Verified</span>
                              <LuCircleCheck size={14} />
                            </div>
                        </td>
                    </tr>
                    ))}
                    {verifiedHistory.length === 0 && (
                    <tr>
                      <td colSpan="3" className="p-20 text-center">
                        <div className="opacity-30 flex flex-col items-center gap-2">
                          <LuHistory size={40} />
                          <p className="text-xs font-black uppercase">No verification history found for this officer.</p>
                        </div>
                      </td>
                    </tr>
                    )}
                </tbody>
                </table>
            </div>
          </div>
        </section>

      </div>
    </Layout>
  );
}