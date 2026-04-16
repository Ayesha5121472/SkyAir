import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { getUsers, saveUsers } from "../../utils/localStorageHelper"; 
import bg from "../../assets/bg.jpg";

export default function Signup() {
  const navigate = useNavigate();
  
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phoneNumber, setPhoneNumber] = useState(""); // 1. New State for Phone
  const [role, setRole] = useState("passenger");

  const handleSignup = (e) => {
    e.preventDefault();
    
    const users = getUsers(); 

    const isDuplicate = users.find((u) => u.email.toLowerCase() === email.toLowerCase().trim());
    if (isDuplicate) {
      alert("❌ This email is already registered in our terminal!");
      return;
    }

    // 2. Data structure mein phone number add kiya
    const newUser = { 
      id: Date.now(),
      fullName: fullName.trim(), 
      email: email.toLowerCase().trim(), 
      password: password, 
      phoneNumber: phoneNumber.trim(), // Phone number saved here
      role: role.toLowerCase().trim(), 
      joinedAt: new Date().toLocaleDateString()
    };

    try {
      const updatedUsers = [...users, newUser];
      saveUsers(updatedUsers); 
      window.dispatchEvent(new Event("storage"));
      alert("🎉 Account created successfully!");
      navigate("/login"); 
    } catch (err) {
      alert("Storage error: Could not save account.");
    }
  };

  return (
    <div className="h-screen flex items-center justify-between px-24 bg-cover bg-center relative font-sans overflow-hidden" style={{ backgroundImage: `url(${bg})` }}>
      <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/40 to-black/90"></div>
      
      <div className="relative z-10 max-w-lg animate-fade-in">
        <div className="flex items-center gap-3 mb-2">
          <div className="h-[2px] w-10 bg-blue-500"></div>
          <span className="text-blue-400 uppercase tracking-[0.4em] text-[10px] font-black">SkyAir Portal</span>
        </div>
        <h1 className="text-white text-6xl font-black italic leading-none uppercase tracking-tighter">
          Join the <br /> <span className="text-blue-500 not-italic text-7xl">Future.</span>
        </h1>
        <p className="text-white/40 mt-4 text-xs max-w-sm leading-relaxed tracking-wide">
          Deploy your credentials to access the SkyAir neural network and manage aviation operations globally.
        </p>
      </div>

      <div className="relative z-10 bg-white/5 backdrop-blur-3xl w-[400px] shadow-2xl border border-white/10 rounded-2xl overflow-hidden">
        <div className="bg-blue-600/20 p-4 text-white text-center border-b border-white/10">
          <p className="uppercase tracking-[0.2em] text-[8px] font-black opacity-50">Personnel Registration</p>
          <h2 className="text-lg font-black uppercase tracking-tight">Create Account</h2>
        </div>

        {/* Scrollable form if fields increase */}
        <form onSubmit={handleSignup} className="p-6 space-y-3">
          
          <div className="space-y-1">
            <label className="text-[9px] text-blue-400 uppercase font-black ml-1">Full Name</label>
            <input 
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Full Name" 
              className="w-full p-2.5 bg-white/5 border border-white/10 rounded-lg text-white outline-none focus:border-blue-500 transition-all placeholder:text-white/10 text-xs" 
              required 
            />
          </div>

          <div className="space-y-1">
            <label className="text-[9px] text-blue-400 uppercase font-black ml-1">Enter Email</label>
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@skyair.com" 
              className="w-full p-2.5 bg-white/5 border border-white/10 rounded-lg text-white outline-none focus:border-blue-500 transition-all placeholder:text-white/10 text-xs" 
              required 
            />
          </div>

          {/* 3. Phone Number Input Field */}
          <div className="space-y-1">
            <label className="text-[9px] text-blue-400 uppercase font-black ml-1">Phone Number</label>
            <input 
              type="tel" 
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              placeholder="+92 300 0000000" 
              className="w-full p-2.5 bg-white/5 border border-white/10 rounded-lg text-white outline-none focus:border-blue-500 transition-all placeholder:text-white/10 text-xs" 
              required 
            />
          </div>

          <div className="space-y-1">
            <label className="text-[9px] text-blue-400 uppercase font-black ml-1">Password</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••" 
              className="w-full p-2.5 bg-white/5 border border-white/10 rounded-lg text-white outline-none focus:border-blue-500 transition-all placeholder:text-white/10 text-xs" 
              required 
            />
          </div>

          <div className="space-y-1">
            <label className="text-[9px] text-blue-400 uppercase font-black ml-1">Role Allocation</label>
            <select 
              value={role} 
              onChange={(e) => setRole(e.target.value)}
              className="w-full p-2.5 bg-slate-900 text-white border border-white/10 rounded-lg outline-none cursor-pointer focus:border-blue-500 text-xs font-bold"
            >
              <option value="passenger">Passenger</option>
              <option value="employee">Employee</option>
            </select>
          </div>

          <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-black shadow-lg hover:bg-blue-500 transition-all mt-2 uppercase tracking-widest text-[10px]">
            Create Account
          </button>
        </form>

        <div className="p-4 text-center border-t border-white/5 bg-black/20">
          <button onClick={() => navigate("/login")} className="text-white/40 text-[9px] uppercase font-black hover:text-blue-400 transition-colors tracking-widest">
            Registered? <span className="text-blue-500 underline">Login</span>
          </button>
        </div>
      </div>
    </div>
  );
}