import { Link, useNavigate } from "react-router-dom";
import { supabase } from "../lib/supabaseClient";

export default function Navbar() {
  const navigate = useNavigate();

  async function handleLogout() {
    await supabase.auth.signOut();
    navigate("/login");
  }

  return (
    <nav className="bg-white border-b px-6 py-3 flex justify-between items-center">
      <Link to="/" className="font-semibold text-indigo-600">
        JobTracker
      </Link>
      <div className="flex gap-6 text-sm text-gray-600">
        <Link to="/jobs" className="hover:text-gray-900">
          Jobs
        </Link>
        <Link to="/profile" className="hover:text-gray-900">
          Profile
        </Link>
        <button onClick={handleLogout} className="hover:text-red-500">
          Logout
        </button>
      </div>
    </nav>
  );
}
