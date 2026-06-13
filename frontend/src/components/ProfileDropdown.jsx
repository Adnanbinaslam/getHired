import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

export default function ProfileDropdown({ user }) {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const getInitials = (name) => {
    if (!name) return "U";
    return name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2);
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setOpen(!open)}
        className="w-8 h-8 rounded-full bg-[#4b41e1] flex items-center justify-center hover:opacity-90 transition-opacity"
      >
        <span className="text-xs font-bold text-white">{getInitials(user?.name)}</span>
      </button>

      {open && (
        <div className="absolute right-0 top-10 w-54 bg-white border border-[#c5c6cd] rounded-2xl shadow-xl z-50 overflow-hidden">
          <div className="p-4 border-b border-[#c5c6cd]">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-[#4b41e1] flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-white text-[18px]">person</span>
              </div>
              <div className="overflow-hidden">
                <p className="text-sm font-bold text-[#091426] truncate">{user?.name || "User"}</p>
                <p className="text-xs text-[#45474c] truncate">{user?.email || ""}</p>
              </div>
            </div>
          </div>


          <div className="p-2">
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-3 py-2.5 text-sm text-red-500 hover:bg-red-50 rounded-xl transition-colors text-left"
            >
              <span className="material-symbols-outlined text-[18px]">logout</span>
              Logout
            </button>
          </div>
        </div>
      )}
    </div>
  );
}