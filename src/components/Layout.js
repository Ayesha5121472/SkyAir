import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  LuLayoutDashboard, 
  LuPlane, 
  LuCalendarCheck, 
  LuLogOut, 
  LuMoon, 
  LuSun, 
  LuMessageSquare,
  LuClipboardList 
} from "react-icons/lu";

export default function Layout({ children, userData = {} }) {
  const location = useLocation();
  const nav = useNavigate();
  
  // Role and Theme detection
  const userRole = (userData?.role || localStorage.getItem("role") || "passenger").toLowerCase();
  const [isDarkMode, setIsDarkMode] = useState(localStorage.getItem("theme") === "dark");

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDarkMode);
    localStorage.setItem("theme", isDarkMode ? "dark" : "light");
  }, [isDarkMode]);

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    localStorage.removeItem("role"); 
    localStorage.removeItem("user");
    nav("/login");
  };

  // Sidebar Menu Configuration
  const menu = [
    { 
      name: "Dashboard", 
      path: userRole === "admin" ? "/admin" : userRole === "employee" ? "/employee" : "/passenger", 
      icon: <LuLayoutDashboard />, 
      roles: ["admin", "employee", "passenger"] 
    },
    { 
      name: "Admin Flights", 
      path: "/admin/flights", 
      icon: <LuPlane />, 
      roles: ["admin"] 
    },
    { 
      name: "Flights", 
      path: "/flights", 
      icon: <LuPlane />, 
      roles: ["passenger", "employee"] 
    },
    // Employee specific "Manage Bookings" link
    { 
      name: "Manage Bookings", 
      path: "/employee/manage-bookings", 
      icon: <LuClipboardList />, 
      roles: ["employee"] 
    },
    { 
      name: "Booking", 
      path: "/booking", 
      icon: <LuCalendarCheck />, 
      roles: ["passenger"] 
    },
    { 
      name: "Contact Us", 
      path: "/contact", 
      icon: <LuMessageSquare />, 
      roles: ["passenger", "admin", "employee"] 
    },
  ].filter(item => item.roles.includes(userRole));

  const displayName = userData?.fullName || userData?.name || "Traveler";

  return (
    <div className={`flex h-screen transition-colors duration-300 ${isDarkMode ? "bg-slate-900 text-white" : "bg-slate-50 text-slate-800"}`}>
      
      {/* SIDEBAR */}
      <aside className={`w-72 border-r p-6 flex flex-col shrink-0 ${isDarkMode ? "bg-slate-800 border-slate-700" : "bg-white border-slate-200"}`}>
        <div className="flex items-center gap-2 mb-10 text-sky-600">
          <LuPlane className="text-3xl transform -rotate-45" />
          <h1 className="text-2xl font-black italic tracking-tighter">skyair</h1>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto custom-scrollbar">
          {menu.map((m) => (
            <Link 
              key={m.name} 
              to={m.path} 
              className={`flex items-center gap-4 px-4 py-3 rounded-xl font-bold transition-all ${
                location.pathname === m.path 
                ? "bg-sky-600 text-white shadow-lg shadow-sky-500/20" 
                : "hover:bg-sky-500/10 text-slate-500 hover:text-sky-600"
              }`}
            >
              <span className="text-xl">{m.icon}</span>
              <span className="text-sm">{m.name}</span>
            </Link>
          ))}

          <button 
            onClick={() => setIsDarkMode(!isDarkMode)} 
            className="w-full flex items-center gap-4 px-4 py-3 rounded-xl font-bold mt-4 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700/50 transition-all"
          >
            {isDarkMode ? <LuSun className="text-amber-400" /> : <LuMoon className="text-indigo-500" />} 
            <span className="text-sm">{isDarkMode ? "Light Mode" : "Dark Mode"}</span>
          </button>
        </nav>

        <div className="mt-auto border-t pt-6 border-slate-200 dark:border-slate-700">
          <button 
            onClick={handleLogout} 
            className="flex items-center gap-4 px-4 py-3 text-red-500 font-bold w-full hover:bg-red-50 dark:hover:bg-red-900/10 rounded-xl transition-all"
          >
            <LuLogOut className="text-xl" /> 
            <span className="text-sm">Logout</span>
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 flex flex-col overflow-hidden">
        <header className={`h-20 border-b flex items-center justify-between px-10 shrink-0 ${isDarkMode ? "bg-slate-800/50 border-slate-700" : "bg-white border-slate-200"}`}>
          <div className="flex items-center gap-3">
            <div className="w-2 h-6 bg-sky-500 rounded-full"></div>
            <h2 className="font-black text-sm uppercase tracking-[0.2em] text-slate-400">
              {userRole} <span className="text-sky-600">Portal</span>
            </h2>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-black tracking-tight">{displayName}</p>
              <p className="text-[10px] opacity-50 uppercase font-bold">{userRole}</p>
            </div>
            <div className="relative">
              <img 
                className="w-11 h-11 rounded-full border-2 border-sky-500 p-0.5 object-cover" 
                src={`https://ui-avatars.com/api/?name=${encodeURIComponent(displayName)}&background=0ea5e9&color=fff&bold=true`} 
                alt="profile" 
              />
              <div className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-white dark:border-slate-800 rounded-full"></div>
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-8 lg:p-10">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
}