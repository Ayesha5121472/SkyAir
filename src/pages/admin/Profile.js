import { useState, useEffect } from "react";
import Layout from "../../components/Layout";
import { getCurrentUser, updateUser } from "../../utils/localDB";

export default function Profile() {
  const [user, setUser] = useState(null);

  const [form, setForm] = useState({
    name: "",
    email: ""
  });

  // 🌙 theme
  const [dark, setDark] = useState(
    localStorage.getItem("theme") === "dark"
  );

  useEffect(() => {
    const load = () => {
      const u = getCurrentUser();
      setUser(u);

      if (u) {
        setForm({
          name: u.name || "",
          email: u.email || ""
        });
      }

      setDark(localStorage.getItem("theme") === "dark");
    };

    load();
    window.addEventListener("storage", load);

    return () => window.removeEventListener("storage", load);
  }, []);

  const handleUpdate = () => {
    const updated = {
      ...user,
      name: form.name,
      email: form.email
    };

    updateUser(updated);
    setUser(updated);

    window.dispatchEvent(new Event("storage"));

    alert("Profile updated!");
  };

  return (
    <Layout userData={user}>
      <div className="flex justify-center items-center min-h-[70vh]">

        {/* CARD BOX */}
        <div
          className={`w-[400px] p-8 rounded-xl shadow transition-all duration-300
          ${dark ? "bg-slate-900 text-white border border-slate-700" : "bg-white text-black border"}`}
        >

          {/* TITLE */}
          <h1 className="text-2xl font-bold mb-6 text-center">
            {user?.name}
          </h1>

          {/* NAME */}
          <div className="mb-4">
            <label className="text-sm opacity-70">Name</label>
            <input
              name="name"
              value={form.name}
              onChange={(e) =>
                setForm({ ...form, name: e.target.value })
              }
              className={`w-full border p-2 rounded mt-1 outline-none
                ${dark ? "bg-slate-800 border-slate-700 text-white" : "bg-white"}`}
            />
          </div>

          {/* EMAIL */}
          <div className="mb-4">
            <label className="text-sm opacity-70">Email</label>
            <input
              name="email"
              value={form.email}
              onChange={(e) =>
                setForm({ ...form, email: e.target.value })
              }
              className={`w-full border p-2 rounded mt-1 outline-none
                ${dark ? "bg-slate-800 border-slate-700 text-white" : "bg-white"}`}
            />
          </div>

          {/* ROLE */}
          <p className="mb-6 font-bold opacity-80">
            Role: {user?.role}
          </p>

          {/* BUTTON */}
          <button
            onClick={handleUpdate}
            className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
          >
            Save
          </button>

        </div>

      </div>
    </Layout>
  );
}