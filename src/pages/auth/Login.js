import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getUsers, saveUsers } from "../../utils/localStorageHelper"; 
import bg from "../../assets/bg.jpg";

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "", role: "passenger" });

  useEffect(() => {
    const users = getUsers();
    const adminEmail = "jamilayesha42@gmail.com";
    const adminExists = users.find(u => u.role === "admin");

    if (!adminExists) {
      const defaultAdmin = {
        id: "admin-101",
        fullName: "System Admin",
        email: adminEmail,
        password: "admin786",
        role: "admin"
      };
      users.push(defaultAdmin);
      saveUsers(users);
    }

    const currentRole = localStorage.getItem("role");
    if (currentRole) navigate(`/${currentRole}`);
  }, [navigate]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const users = getUsers();

    const foundUser = users.find(u => 
      u.email?.toLowerCase().trim() === form.email.toLowerCase().trim() &&
      u.password === form.password &&
      u.role === form.role
    );

    if (!foundUser) {
      alert("Invalid credentials or role mismatch!");
      return;
    }

    localStorage.setItem("currentUser", JSON.stringify(foundUser));
    localStorage.setItem("role", foundUser.role);
    window.dispatchEvent(new Event("storage"));
    navigate(`/${foundUser.role}`);
  };

  return (
    <div className="h-screen flex items-center justify-between bg-cover bg-center px-24 relative font-sans overflow-hidden" style={{ backgroundImage: `url(${bg})` }}>
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-black/80"></div>
      
      {/* Left Side: Side Text */}
      <div className="relative z-10 max-w-xl animate-fade-in">
        <div className="flex items-center gap-3 mb-4">
          <div className="h-[2px] w-12 bg-blue-500"></div>
          <span className="text-blue-400 uppercase tracking-[0.5em] text-[10px] font-black">SkyAir Global</span>
        </div>
        <h1 className="text-white text-7xl font-black italic leading-[0.9] uppercase tracking-tighter">
          Fly Beyond <br />
          <span className="text-blue-500 not-italic">Limits.</span>
        </h1>
        <p className="text-white/50 mt-6 text-sm max-w-md leading-relaxed font-light tracking-wide">
          Experience the next generation of airport management. Seamlessly manage flights, 
          personnel, and passenger services with our advanced neural interface.
        </p>
        <div className="flex gap-10 mt-10">
          <div>
            <h4 className="text-white font-black text-2xl">24/7</h4>
            <p className="text-white/30 text-[10px] uppercase font-bold">Support</p>
          </div>
          <div>
            <h4 className="text-white font-black text-2xl">100%</h4>
            <p className="text-white/30 text-[10px] uppercase font-bold">Secure</p>
          </div>
        </div>
      </div>

      {/* Right Side: Login Card */}
      <div className="relative z-10 bg-white/5 backdrop-blur-2xl w-[420px] shadow-[0_0_50px_rgba(0,0,0,0.5)] border border-white/10 rounded-3xl overflow-hidden">
        <div className="bg-blue-600/20 p-6 text-white text-center border-b border-white/10">
          <p className="uppercase tracking-[0.3em] text-[9px] font-black opacity-60">Identity Verification</p>
          <h2 className="text-xl font-black uppercase mt-1">Portal Login</h2>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-5">
          <div className="space-y-1">
            <label className="text-[10px] text-blue-400 uppercase font-black ml-1">Enter Email</label>
            <input 
              name="email"
              type="email"
              placeholder="user@skyair.com" 
              className="w-full p-3 bg-white/5 border border-white/10 rounded-xl text-white outline-none focus:border-blue-500 focus:bg-white/10 transition-all placeholder:text-white/20 text-sm" 
              onChange={handleChange} 
              required 
            />
          </div>

          <div className="space-y-1">
            <label className="text-[10px] text-blue-400 uppercase font-black ml-1">Password</label>
            <input 
              name="password"
              type="password"
              placeholder="••••••••" 
              className="w-full p-3 bg-white/5 border border-white/10 rounded-xl text-white outline-none focus:border-blue-500 focus:bg-white/10 transition-all placeholder:text-white/20 text-sm" 
              onChange={handleChange} 
              required 
            />
          </div>

          <div className="space-y-1">
            <label className="text-[10px] text-blue-400 uppercase font-black ml-1">Personnel Role</label>
            <select 
              name="role"
              value={form.role}
              onChange={handleChange}
              className="w-full p-3 bg-slate-900/80 text-white border border-white/10 rounded-xl outline-none cursor-pointer focus:border-blue-500 text-sm font-bold"
            >
              <option value="passenger">Passenger</option>
              <option value="employee">Employee</option>
              <option value="admin">System Admin</option>
            </select>
          </div>

          <button className="w-full bg-blue-600 text-white py-4 rounded-xl font-black shadow-[0_10px_20px_rgba(0,123,255,0.3)] hover:bg-blue-500 hover:scale-[1.02] active:scale-95 transition-all mt-4 uppercase tracking-[0.2em] text-xs">
            Login
          </button>
        </form>

        <div className="p-6 text-center border-t border-white/5 bg-black/20">
          <button onClick={() => navigate("/signup")} className="text-white/60 text-[10px] uppercase font-black hover:text-blue-400 transition-colors tracking-widest">
            Don't have an account? <span className="text-blue-500 underline">Create Account</span>
          </button>
        </div>
      </div>
    </div>
  );
}