import { useNavigate, useLocation } from "react-router-dom";
import { useState, useEffect } from 'react'
import ProfileDropdown from "./ProfileDropdown";
import axios from 'axios'


export default function Topbar({ searchQuery, setSearchQuery }) {
  const navigate = useNavigate();
  const location = useLocation();

  const [user, setUser] = useState(null);
  const [inputValue, setInputValue] = useState("")
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/auth/me", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setUser(res.data);
      } catch (err) {
        console.log("error:", err);
      }
    };
    fetchUser();
  }, []);

  return (
    <header className="sticky top-0 z-40 bg-[#f7f9fb] border-b border-[#c5c6cd] flex justify-between items-center px-10 h-16">
      <div className="flex items-center gap-8">
     
        <div className="relative">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[#45474c] text-[20px]">search</span>
          <input
            className="bg-[#f2f4f6] border-none rounded-full pl-10 pr-4 py-2 text-sm outline-none w-64 placeholder:text-[#45474c]/70 focus:ring-1 focus:ring-[#4b41e1]"
            placeholder="Search..." value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") setSearchQuery(inputValue);
              if (e.key === "Escape") { setInputValue(""); setSearchQuery(""); }
            }}
          />
        </div>
        <nav className="flex items-center gap-6 h-full">
          <a
            onClick={() => navigate("/resume")}
            className={`text-sm font-bold cursor-pointer flex items-center h-16 transition-colors ${location.pathname === "/resume"
              ? "text-[#4b41e1] border-b-2 border-[#4b41e1] "
              : "text-[#45474c] hover:text-[#4b41e1]"
              }`}
          >
            Resume Optimizer
          </a>
          <a
            onClick={() => navigate("/dashboard")}
            className={`text-sm cursor-pointer flex items-center font-bold h-16 transition-colors ${location.pathname === "/dashboard"
              ? "text-[#4b41e1] border-b-2 border-[#4b41e1] "
              : "text-[#45474c] hover:text-[#4b41e1]"
              }`}
          >
            Applications Tracker
          </a>
        </nav>
      </div>
      <div className="flex items-center gap-4">

        <div className="flex items-center gap-2 text-[#45474c]">
          <button className="p-2 hover:bg-[#e0e3e5] rounded-full transition-colors">
            <span className="material-symbols-outlined text-[20px]">notifications</span>
          </button>
          <button className="p-2 hover:bg-[#e0e3e5] rounded-full transition-colors">
            <span className="material-symbols-outlined text-[20px]">settings</span>
          </button>
        </div>
        <ProfileDropdown user={user} />
      </div>
    </header>
  );
}