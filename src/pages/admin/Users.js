import { useState, useEffect } from "react";
import Layout from "../../components/Layout";
import { LuUsers, LuMail, LuShieldCheck, LuSearch, LuArrowLeft } from "react-icons/lu";
import { Link } from "react-router-dom";

export default function Users() {
  const [users, setUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [dark, setDark] = useState(localStorage.getItem("theme") === "dark");

  useEffect(() => {
    const load = () => {
      const data = JSON.parse(localStorage.getItem("users")) || [];
      setUsers(data);
      setDark(localStorage.getItem("theme") === "dark");
    };
    load();
    const interval = setInterval(load, 1500); 
    return () => clearInterval(interval);
  }, []);

  const filteredUsers = users.filter(u => 
    u.name?.toLowerCase().includes(searchTerm.toLowerCase()) || 
    u.email?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Layout userData={JSON.parse(localStorage.getItem("user"))}>
      <div className={`min-h-screen p-6 md:p-12 transition-all ${dark ? "bg-slate-950 text-white" : "bg-slate-50 text-slate-900"}`}>
        <div className="max-w-4xl mx-auto">
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
            <div className="flex items-center gap-5">
              <Link to="/admin" className={`p-3 rounded-2xl transition-all ${dark ? "hover:bg-slate-900" : "hover:bg-white shadow-sm"}`}>
                <LuArrowLeft size={24} />
              </Link>
              <div>
                <h1 className="text-3xl font-black tracking-tighter uppercase italic">User <span className="text-sky-600">Directory</span></h1>
                <p className="text-[10px] font-black opacity-50 uppercase tracking-[0.2em]">{users.length} Active Profiles</p>
              </div>
            </div>

            {/* SEARCH */}
            <div className="relative group">
              <LuSearch className="absolute left-4 top-1/2 -translate-y-1/2 opacity-30 group-focus-within:text-sky-500 group-focus-within:opacity-100 transition-all" />
              <input 
                type="text" 
                placeholder="Find by name or email..."
                className={`pl-12 pr-6 py-4 rounded-[1.5rem] border outline-none w-full md:w-80 transition-all focus:ring-4 focus:ring-sky-500/10 focus:border-sky-500 ${dark ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200 shadow-sm"}`}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          {/* LIST BOX */}
          <div className={`rounded-[2.5rem] overflow-hidden border transition-all ${dark ? "bg-slate-900 border-slate-800" : "bg-white border-slate-100 shadow-2xl"}`}>
            {filteredUsers.length === 0 ? (
              <div className="p-24 text-center">
                <p className="opacity-30 font-black italic tracking-widest uppercase text-sm font-mono">No matching records found</p>
              </div>
            ) : (
              <div className="divide-y divide-slate-500/5">
                {filteredUsers.map((u, i) => (
                  <div key={i} className="flex flex-col sm:flex-row sm:items-center justify-between p-7 hover:bg-sky-500/5 transition-all group">
                    <div className="flex items-center gap-6">
                      <div className={`h-14 w-14 rounded-2xl flex items-center justify-center font-black text-xl shadow-inner uppercase transition-transform group-hover:scale-110 ${dark ? "bg-slate-800 text-sky-400" : "bg-slate-100 text-sky-600"}`}>
                        {u.name?.charAt(0)}
                      </div>
                      <div>
                        <h3 className="font-black text-xl tracking-tight leading-none mb-1">{u.name}</h3>
                        <p className="text-xs font-bold opacity-40 flex items-center gap-1.5"><LuMail size={12}/> {u.email}</p>
                      </div>
                    </div>
                    
                    <div className="mt-5 sm:mt-0">
                      <span className={`px-5 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest border flex items-center gap-2 ${
                        u.role?.toLowerCase() === 'admin' 
                        ? "bg-rose-500/10 text-rose-500 border-rose-500/20 shadow-[0_0_15px_rgba(244,63,94,0.1)]" 
                        : "bg-emerald-500/10 text-emerald-500 border-emerald-500/20"
                      }`}>
                        <LuShieldCheck size={14} />
                        {u.role || "Passenger"}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>
      </div>
    </Layout>
  );
}