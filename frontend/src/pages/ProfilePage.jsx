// import { useState, useEffect } from "react";
// import axios from "axios";
// import { supabase } from "../lib/supabaseClient";

// const API = import.meta.env.VITE_API_URL;

// async function getAuthHeader() {
//   const {
//     data: { session },
//   } = await supabase.auth.getSession();
//   return { Authorization: `Bearer ${session.access_token}` };
// }

// export default function ProfilePage() {
//   const [form, setForm] = useState({ name: "", skills: "", experience: "" });
//   const [loading, setLoading] = useState(true);
//   const [saving, setSaving] = useState(false);
//   const [message, setMessage] = useState("");

//   useEffect(() => {
//     async function fetchProfile() {
//       try {
//         const headers = await getAuthHeader();
//         const { data } = await axios.get(`${API}/api/profile`, { headers });
//         if (data) {
//           setForm({
//             name: data.name || "",
//             skills: data.skills || "",
//             experience: data.experience || "",
//           });
//         }
//       } catch (err) {
//         console.error("Failed to load profile", err);
//       } finally {
//         setLoading(false);
//       }
//     }

//     fetchProfile();
//   }, []);

//   async function handleSave(e) {
//     e.preventDefault();
//     setSaving(true);
//     setMessage("");
//     try {
//       const headers = await getAuthHeader();
//       await axios.put(`${API}/api/profile`, form, { headers });
//       setMessage("Profile saved successfully!");
//     } catch (err) {
//       setMessage("Failed to save. Please try again.");
//       console.error(err);
//     } finally {
//       setSaving(false);
//     }
//   }

//   if (loading)
//     return <div className="p-8 text-gray-500">Loading profile...</div>;

//   return (
//     <div className="max-w-xl mx-auto p-8">
//       <h1 className="text-2xl font-semibold mb-2">My Profile</h1>
//       <p className="text-gray-500 text-sm mb-6">
//         This info is used by AI to generate personalised cover letters.
//       </p>

//       {message && (
//         <div
//           className={`text-sm px-4 py-3 rounded-lg mb-4 ${
//             message.includes("success")
//               ? "bg-green-50 text-green-700"
//               : "bg-red-50 text-red-700"
//           }`}
//         >
//           {message}
//         </div>
//       )}

//       <form onSubmit={handleSave} className="space-y-5">
//         <div>
//           <label className="block text-sm font-medium text-gray-700 mb-1">
//             Full Name
//           </label>
//           <input
//             type="text"
//             placeholder="e.g. Rahul Sharma"
//             value={form.name}
//             onChange={(e) => setForm({ ...form, name: e.target.value })}
//             className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
//           />
//         </div>

//         <div>
//           <label className="block text-sm font-medium text-gray-700 mb-1">
//             Skills
//           </label>
//           <textarea
//             placeholder="e.g. React, Node.js, Python, SQL, REST APIs..."
//             value={form.skills}
//             onChange={(e) => setForm({ ...form, skills: e.target.value })}
//             rows={3}
//             className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
//           />
//           <p className="text-xs text-gray-400 mt-1">
//             Separate skills with commas
//           </p>
//         </div>

//         <div>
//           <label className="block text-sm font-medium text-gray-700 mb-1">
//             Experience Summary
//           </label>
//           <textarea
//             placeholder="e.g. Final year B.Tech CSE student at VIT. Built 3 full stack projects. Interned at XYZ as a React developer for 2 months..."
//             value={form.experience}
//             onChange={(e) => setForm({ ...form, experience: e.target.value })}
//             rows={5}
//             className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
//           />
//           <p className="text-xs text-gray-400 mt-1">
//             Write 3–5 sentences about yourself. The more detail, the better your
//             cover letters.
//           </p>
//         </div>

//         <button
//           type="submit"
//           disabled={saving}
//           className="w-full bg-indigo-600 text-white rounded-lg py-2 text-sm font-medium hover:bg-indigo-700 disabled:opacity-50"
//         >
//           {saving ? "Saving..." : "Save Profile"}
//         </button>
//       </form>
//     </div>
//   );
// }

import { useState, useEffect } from "react";
import axios from "axios";
import { supabase } from "../lib/supabaseClient";

const API = import.meta.env.VITE_API_URL;

async function getAuthHeader() {
  const {
    data: { session },
  } = await supabase.auth.getSession();
  return { Authorization: `Bearer ${session.access_token}` };
}

export default function ProfilePage() {
  const [form, setForm] = useState({ name: "", skills: "", experience: "" });
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    async function load() {
      const headers = await getAuthHeader();
      const { data } = await axios.get(`${API}/api/profile`, { headers });
      if (data)
        setForm({
          name: data.name || "",
          skills: data.skills || "",
          experience: data.experience || "",
        });
    }
    load();
  }, []);

  async function handleSave(e) {
    e.preventDefault();
    const headers = await getAuthHeader();
    await axios.put(`${API}/api/profile`, form, { headers });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h1 className="text-2xl font-semibold mb-2">Your Profile</h1>
      <p className="text-sm text-gray-500 mb-6">
        This info is used by the AI to write better, more personalised cover
        letters.
      </p>
      <form
        onSubmit={handleSave}
        className="bg-white border rounded-xl p-6 space-y-5"
      >
        <div>
          <label className="text-sm font-medium text-gray-700 block mb-1">
            Full name
          </label>
          <input
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full border rounded-lg px-3 py-2 text-sm"
            placeholder="Arjun Sharma"
          />
        </div>
        <div>
          <label className="text-sm font-medium text-gray-700 block mb-1">
            Skills
          </label>
          <input
            value={form.skills}
            onChange={(e) => setForm({ ...form, skills: e.target.value })}
            className="w-full border rounded-lg px-3 py-2 text-sm"
            placeholder="React, Node.js, JavaScript, Supabase, REST APIs"
          />
          <p className="text-xs text-gray-400 mt-1">
            Comma-separated list works best
          </p>
        </div>
        <div>
          <label className="text-sm font-medium text-gray-700 block mb-1">
            Background / Experience
          </label>
          <textarea
            value={form.experience}
            onChange={(e) => setForm({ ...form, experience: e.target.value })}
            className="w-full border rounded-lg px-3 py-2 text-sm h-32 resize-none"
            placeholder="Final year CS student at VTU. Built a full-stack job tracker app using React, Express and Supabase. Passionate about building user-friendly web applications."
          />
        </div>
        <button
          type="submit"
          className="w-full bg-indigo-600 text-white rounded-lg py-2 text-sm font-medium hover:bg-indigo-700"
        >
          {saved ? "Saved ✓" : "Save profile"}
        </button>
      </form>
    </div>
  );
}
