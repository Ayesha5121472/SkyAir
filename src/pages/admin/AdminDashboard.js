import React, { useState, useEffect } from "react";
import Layout from "../../components/Layout";
import { 
  LuUsers, LuTicket, LuUserCheck, LuShieldCheck, 
  LuSearch, LuUserMinus, LuPlaneTakeoff, LuChartBar 
} from "react-icons/lu";
import { useNavigate } from "react-router-dom";
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, 
  ResponsiveContainer, PieChart, Pie, Cell, Legend 
} from "recharts";
import { getUsers } from "../../utils/localStorageHelper"; 

export default function AdminDashboard() {
  const [users, setUsers] = useState([]);
  const [flights, setFlights] = useState([]);
  const [tab, setTab] = useState("all-users"); // Dashboard open hote hi users dikhenge
  const [searchTerm, setSearchTerm] = useState("");
  const [isDark, setIsDark] = useState(localStorage.getItem("theme") === "dark");

  const nav = useNavigate();
  const currentAdmin = JSON.parse(localStorage.getItem("currentUser")) || {};

  const loadData = () => {
    setUsers(getUsers());
    setFlights(JSON.parse(localStorage.getItem("flights")) || []);
    setIsDark(localStorage.getItem("theme") === "dark");
  };

  useEffect(() => {
    loadData();
    const interval = setInterval(loadData, 1500); 
    return () => clearInterval(interval);
  }, []);

  // --- DATA FOR GRAPHS ---
  const userStatsData = [
    { name: 'Passengers', value: users.filter(u => (u.role || "passenger") === "passenger").length },
    { name: 'Staff', value: users.filter(u => u.role === "employee").length },
    { name: 'Admins', value: users.filter(u => u.role === "admin").length },
  ];

  const bookingData = flights.map(f => ({
    name: `${f.from?.substring(0,3)}-${f.destination?.substring(0,3)}`.toUpperCase(),
    bookings: f.bookedSeats?.length || 0
  })).filter(item => item.bookings > 0);

  const COLORS = ['#3b82f6', '#a855f7', '#f59e0b'];

  // --- FILTER LOGIC ---
  const filteredUsers = users.filter(u => {
    const userRole = (u.role || "passenger").toLowerCase().trim();
    const currentTab = tab.toLowerCase().trim();
    // Agar hum flights tab par hain, to users list khali rakho
    if (currentTab === "admin-flights") return false; 
    const matchesTab = currentTab === "all-users" || userRole === currentTab;
    const matchesSearch = (u.fullName || u.name || "").toLowerCase().includes(searchTerm.toLowerCase());
    return matchesTab && matchesSearch;
  });

  const filteredFlights = flights.filter(f => 
    f.from?.toLowerCase().includes(searchTerm.toLowerCase()) || 
    f.destination?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    f.flightNumber?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Layout userData={currentAdmin}>
      <div className={`min-h-screen transition-colors duration-500 ${isDark ? "bg-slate-900 text-white" : "bg-slate-50 text-slate-900"} p-8 font-sans`}>
        <div className="max-w-6xl mx-auto space-y-8">
          
          {/* HEADER */}
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div>
              <h1 className="text-5xl font-black italic uppercase tracking-tighter text-blue-500">
                SKYAIR <span className={`${isDark ? "text-white" : "text-slate-900"}`}>OPS</span>
              </h1>
              <p className="opacity-50 text-[10px] font-black uppercase tracking-[0.3em]">
                {tab === "admin-flights" ? "Flight Control Center" : "Admin Dashboard Overview"}
              </p>
            </div>
            <div className="relative">
              <LuSearch className="absolute left-4 top-1/2 -translate-y-1/2 opacity-40" />
              <input 
                onChange={(e) => setSearchTerm(e.target.value)} 
                placeholder={tab === "admin-flights" ? "Search flights..." : "Search database..."} 
                className={`w-full md:w-80 pl-12 pr-4 py-3 rounded-2xl border outline-none transition-all ${
                  isDark ? "bg-slate-800 border-slate-700 focus:border-blue-500" : "bg-white border-slate-200 shadow-sm focus:border-blue-500"
                }`}
              />
            </div>
          </div>

          {/* STATS GRID (Ab Users sidebar mein nahi hain, isliye yahan se navigate hoga) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4">
            <StatBox icon={LuUsers} label="Total Users" count={users.length} active={tab === "all-users"} onClick={() => setTab("all-users")} isDark={isDark} />
            <StatBox icon={LuUserCheck} label="Passengers" count={userStatsData[0].value} active={tab === "passenger"} onClick={() => setTab("passenger")} isDark={isDark} />
            <StatBox icon={LuShieldCheck} label="Staff" count={userStatsData[1].value} active={tab === "employee"} onClick={() => setTab("employee")} isDark={isDark} />
            <StatBox icon={LuPlaneTakeoff} label="System Flights" count={flights.length} active={tab === "admin-flights"} onClick={() => setTab("admin-flights")} isDark={isDark} color="text-indigo-500" />
            
            <div onClick={() => nav("/admin/flights")} className="bg-gradient-to-br from-blue-600 to-blue-700 p-6 rounded-[2rem] text-white shadow-xl cursor-pointer hover:scale-[1.03] active:scale-95 transition-all relative overflow-hidden group">
              <LuTicket className="absolute -right-2 -bottom-2 opacity-20 group-hover:rotate-12 transition-transform" size={60} />
              <p className="text-[10px] font-black opacity-80 uppercase tracking-widest">Action</p>
              <h3 className="text-xl font-black">Add Flight</h3>
            </div>
          </div>

          {/* --- CONTENT AREA --- */}
          {tab !== "admin-flights" ? (
            /* USER VIEW: Charts + Users List */
            <div className="space-y-8 animate-in fade-in slide-in-from-top-4 duration-500">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <ChartCard title="User Distribution" isDark={isDark}>
                  <ResponsiveContainer width="100%" height={250}>
                    <PieChart>
                      <Pie data={userStatsData} innerRadius={60} outerRadius={80} paddingAngle={8} dataKey="value" animationDuration={1000}>
                        {userStatsData.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} stroke="none" />)}
                      </Pie>
                      <Tooltip />
                      <Legend iconType="circle" />
                    </PieChart>
                  </ResponsiveContainer>
                </ChartCard>

                <ChartCard title="Booking Volume" isDark={isDark}>
                  <ResponsiveContainer width="100%" height={250}>
                    <BarChart data={bookingData}>
                      <defs>
                        <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#3b82f6" stopOpacity={1} />
                          <stop offset="100%" stopColor="#3b82f6" stopOpacity={0.2} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={isDark ? "#334155" : "#f1f5f9"} />
                      <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 'bold' }} />
                      <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 10 }} />
                      <Tooltip cursor={{ fill: isDark ? '#1e293b' : '#f8fafc', radius: 8 }} />
                      <Bar dataKey="bookings" fill="url(#barGradient)" radius={[8, 8, 0, 0]} barSize={35} />
                    </BarChart>
                  </ResponsiveContainer>
                </ChartCard>
              </div>

              {/* USER TABLE */}
              <div className={`rounded-[2.5rem] border overflow-hidden shadow-2xl ${isDark ? "bg-slate-800/50 border-slate-700" : "bg-white border-slate-100"}`}>
                <div className="p-6 border-b border-slate-700/10 bg-blue-500/5">
                  <h3 className="font-black text-blue-500 uppercase tracking-widest text-sm">User Directory</h3>
                </div>
                <div className="divide-y divide-slate-700/10 max-h-[400px] overflow-y-auto custom-scrollbar">
                  {filteredUsers.length > 0 ? (
                    filteredUsers.map((u, idx) => <UserRow key={idx} user={u} isDark={isDark} />)
                  ) : <EmptyState isDark={isDark} message="No users matching your filter" />}
                </div>
              </div>
            </div>
          ) : (
            /* FLIGHTS VIEW: Only Flights List (Full Width) */
            <div className={`rounded-[2.5rem] border overflow-hidden shadow-2xl animate-in slide-in-from-bottom-4 duration-500 ${isDark ? "bg-slate-800/50 border-slate-700" : "bg-white border-slate-100"}`}>
              <div className="p-6 border-b border-slate-700/10 bg-indigo-500/5">
                <h3 className="font-black text-indigo-500 uppercase tracking-widest text-sm">Active Flight Schedule</h3>
              </div>
              <div className="divide-y divide-slate-700/10 max-h-[600px] overflow-y-auto custom-scrollbar">
                {filteredFlights.length > 0 ? (
                  filteredFlights.map((flight, idx) => (
                    <div key={idx} className="p-6 flex justify-between items-center hover:bg-indigo-500/5 transition-all group">
                      <div className="flex items-center gap-4">
                        <div className="h-12 w-12 rounded-2xl bg-indigo-500 text-white flex items-center justify-center font-black shadow-lg">
                          <LuPlaneTakeoff size={24} />
                        </div>
                        <div>
                          <h4 className="font-black text-lg tracking-tight">{flight.flightNumber}</h4>
                          <p className="text-xs font-bold opacity-50 uppercase tracking-widest">{flight.from} → {flight.destination}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-black text-indigo-500">{flight.date}</p>
                        <p className="text-[10px] opacity-40 font-bold uppercase">{flight.time}</p>
                      </div>
                    </div>
                  ))
                ) : <EmptyState isDark={isDark} message="No flights found in system" />}
              </div>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}

// ... Shared components (StatBox, ChartCard, UserRow, EmptyState) same as before ...
function ChartCard({ title, children, isDark }) {
  return (
    <div className={`p-8 rounded-[2.5rem] border shadow-sm ${isDark ? "bg-slate-800/40 border-slate-700" : "bg-white border-slate-100"}`}>
      <h4 className="font-black uppercase text-xs tracking-[0.2em] opacity-60 mb-6">{title}</h4>
      {children}
    </div>
  );
}

function UserRow({ user, isDark }) {
  return (
    <div className="p-5 flex justify-between items-center hover:bg-blue-500/5 transition-all">
      <div className="flex items-center gap-4">
        <div className={`h-12 w-12 rounded-2xl flex items-center justify-center font-black shadow-md ${user.role === 'admin' ? 'bg-amber-500 text-white' : 'bg-blue-500 text-white'}`}>
          {(user.fullName || user.name || "U")[0].toUpperCase()}
        </div>
        <div>
          <h4 className="font-bold tracking-tight">{user.fullName || user.name}</h4>
          <p className="text-[10px] font-bold opacity-40 uppercase">{user.email}</p>
        </div>
      </div>
      <span className={`px-3 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest ${isDark ? 'bg-white/5 text-white/70' : 'bg-slate-100 text-slate-600'}`}>
        {user.role || 'passenger'}
      </span>
    </div>
  );
}

function StatBox({ icon: Icon, label, count, active, onClick, isDark, color = "text-blue-500" }) {
  return (
    <div 
      onClick={onClick} 
      className={`p-6 rounded-[2rem] border cursor-pointer transition-all duration-300 ${
        active 
          ? `ring-2 ring-blue-500 scale-[1.02] ${isDark ? "bg-slate-800 shadow-none border-blue-500/50" : "bg-white shadow-xl border-blue-200"}` 
          : 'opacity-60 border-transparent hover:opacity-100'
      } ${isDark ? "bg-slate-800/40" : "bg-white shadow-sm"}`}
    >
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 ${isDark ? "bg-slate-700" : "bg-slate-50"} ${color}`}>
        <Icon size={22} />
      </div>
      <p className="text-[10px] font-black uppercase opacity-50 tracking-widest mb-1">{label}</p>
      <h3 className="text-3xl font-black">{count}</h3>
    </div>
  );
}

function EmptyState({ message }) {
  return <div className="p-20 text-center opacity-20 font-black uppercase text-xs tracking-widest">{message}</div>;
}