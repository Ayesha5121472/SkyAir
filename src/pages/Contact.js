import React, { useState, useEffect } from "react";
import Layout from "../components/Layout";
import { 
  LuPhone, LuMail, LuMapPin, LuSend, 
  LuPlane, LuCircleCheck, LuX 
} from "react-icons/lu";

export default function Contact() {
  const user = JSON.parse(localStorage.getItem("currentUser")) || {};
  const [isDark, setIsDark] = useState(localStorage.getItem("theme") === "dark");
  
  // Modal State for Success Message
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    const handleThemeSync = () => setIsDark(localStorage.getItem("theme") === "dark");
    window.addEventListener("storage", handleThemeSync);
    const interval = setInterval(handleThemeSync, 500);
    return () => {
      window.removeEventListener("storage", handleThemeSync);
      clearInterval(interval);
    };
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Message sending logic trigger
    setShowSuccess(true);
    
    // Auto-hide modal after 5 seconds
    setTimeout(() => setShowSuccess(false), 5000);
  };

  const inputClasses = `w-full px-5 py-4 rounded-2xl border outline-none transition-all duration-300 font-medium ${
    isDark 
      ? "bg-slate-900/50 border-slate-700 text-white focus:border-sky-500 focus:ring-4 focus:ring-sky-500/10" 
      : "bg-slate-50 border-slate-200 text-slate-900 focus:border-sky-400 focus:ring-4 focus:ring-sky-400/10"
  }`;

  return (
    <Layout userData={user}>
      <div className="max-w-6xl mx-auto space-y-10 pb-10 relative">
        
        {/* SUCCESS DIALOGUE BOX (MODAL) */}
        {showSuccess && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-slate-900/40 backdrop-blur-md transition-all duration-500">
            <div className={`relative max-w-sm w-full p-8 rounded-[2.5rem] border shadow-2xl transform transition-all animate-in zoom-in-95 duration-300 ${
              isDark ? "bg-slate-800 border-slate-700 shadow-sky-500/5" : "bg-white border-slate-100 shadow-slate-200"
            }`}>
              <button 
                onClick={() => setShowSuccess(false)}
                className="absolute top-6 right-6 text-slate-400 hover:text-rose-500 transition-colors"
              >
                <LuX size={24} />
              </button>
              
              <div className="flex flex-col items-center text-center space-y-4">
                <div className="w-20 h-20 bg-emerald-500/10 text-emerald-500 rounded-full flex items-center justify-center shadow-inner">
                  <LuCircleCheck size={40} />
                </div>
                <div>
                  <h3 className={`text-2xl font-black italic tracking-tighter ${isDark ? "text-white" : "text-slate-900"}`}>
                    Message Sent!
                  </h3>
                  <p className="text-slate-400 font-medium mt-2 leading-relaxed">
                    Your message has been sent successfully. Our team will contact you shortly.
                  </p>
                </div>
                <button 
                  onClick={() => setShowSuccess(false)}
                  className="w-full py-4 bg-emerald-500 hover:bg-emerald-600 text-white rounded-2xl font-black uppercase tracking-widest transition-all active:scale-95 shadow-lg shadow-emerald-500/20"
                >
                  Got it
                </button>
              </div>
            </div>
          </div>
        )}

        {/* HERO SECTION */}
        <div className={`relative p-10 rounded-[3rem] overflow-hidden transition-all duration-500 ${
          isDark ? "bg-sky-900/20" : "bg-sky-600 text-white"
        }`}>
          <LuPlane className={`absolute -right-10 -bottom-10 opacity-10 rotate-12 ${isDark ? "text-sky-400" : "text-white"}`} size={280} />
          <div className="relative z-10 text-left">
            <span className={`px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${isDark ? "bg-sky-500/20 text-sky-400" : "bg-white/20 text-white"}`}>
              Support Center
            </span>
            <h1 className="text-4xl md:text-5xl font-black italic mt-4 tracking-tight">
              How can we help?
            </h1>
            <p className={`mt-2 max-w-md font-medium ${isDark ? "text-slate-400" : "text-sky-100"}`}>
              Have a question about your flight or need technical support? Our team is available 24/7.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          
          {/* LEFT COLUMN: CONTACT CARDS */}
          <div className="space-y-6">
            <div className="flex items-center gap-3 px-2">
              <div className="h-6 w-1 bg-sky-500 rounded-full"></div>
              <h3 className={`text-xs font-black uppercase tracking-widest ${isDark ? "text-slate-500" : "text-slate-400"}`}>
                Quick Connect
              </h3>
            </div>
            
            <ContactCard icon={<LuPhone />} title="Call Center" detail="+92 300 1234567" color="sky" isDark={isDark} />
            <ContactCard icon={<LuMail />} title="Email Support" detail="support@skyair.com" color="emerald" isDark={isDark} />
            <ContactCard icon={<LuMapPin />} title="Headquarters" detail="Lahore, Pakistan" color="amber" isDark={isDark} />
          </div>

          {/* RIGHT COLUMN: CONTACT FORM */}
          <div className={`lg:col-span-2 p-8 md:p-10 rounded-[3rem] border transition-all duration-300 ${
            isDark ? "bg-slate-800 border-slate-700" : "bg-white border-slate-100 shadow-xl shadow-slate-200/50"
          }`}>
            <div className="mb-8 text-left">
              <h2 className={`text-2xl font-black ${isDark ? "text-white" : "text-slate-800"}`}>Send a Message</h2>
              <p className="text-slate-400 text-sm mt-1 font-medium">We usually respond within 2 hours.</p>
            </div>

            <form className="space-y-6 text-left" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2">Full Name</label>
                  <input required type="text" placeholder="John Doe" className={inputClasses} />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2">Email Address</label>
                  <input required type="email" placeholder="john@example.com" className={inputClasses} />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2">Subject</label>
                <select className={inputClasses}>
                  <option>General Inquiry</option>
                  <option>Booking Issues</option>
                  <option>Refund Request</option>
                  <option>Feedback</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2">Message</label>
                <textarea required rows="4" placeholder="How can we help you today?" className={`${inputClasses} resize-none`}></textarea>
              </div>

              <button type="submit" className="w-full md:w-auto px-10 py-5 bg-sky-600 hover:bg-sky-700 text-white rounded-[2rem] font-black uppercase tracking-[0.2em] flex items-center justify-center gap-3 transition-all active:scale-95 shadow-lg shadow-sky-600/20">
                <LuSend size={20} />
                Send Message
              </button>
            </form>
          </div>

        </div>
      </div>
    </Layout>
  );
}

function ContactCard({ icon, title, detail, color, isDark }) {
  const colorSchemes = {
    sky: isDark ? "bg-sky-500/10 text-sky-400" : "bg-sky-50 text-sky-600",
    emerald: isDark ? "bg-emerald-500/10 text-emerald-400" : "bg-emerald-50 text-emerald-600",
    amber: isDark ? "bg-amber-500/10 text-amber-400" : "bg-amber-50 text-amber-600"
  };

  return (
    <div className={`flex items-center gap-5 p-6 rounded-[2rem] border transition-all duration-300 group hover:translate-x-2 ${
      isDark ? "bg-slate-800 border-slate-700" : "bg-white border-slate-100 hover:shadow-lg"
    }`}>
      <div className={`w-14 h-14 shrink-0 rounded-2xl flex items-center justify-center text-xl transition-all duration-300 ${colorSchemes[color]}`}>
        {icon}
      </div>
      <div className="text-left">
        <h3 className={`font-black text-sm uppercase tracking-wider ${isDark ? "text-white" : "text-slate-800"}`}>
          {title}
        </h3>
        <p className={`text-sm font-bold mt-0.5 ${isDark ? "text-slate-400" : "text-slate-500"}`}>
          {detail}
        </p>
      </div>
    </div>
  );
}