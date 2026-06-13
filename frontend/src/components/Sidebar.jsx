import { useNavigate, useLocation } from "react-router-dom";

export default function Sidebar({ onCreateClick }) {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    // { icon: "dashboard", label: "Dashboard", path: "/dashboard" },
    { icon: "work", label: "Applications", path: "/dashboard" },
    { icon: "description", label: "Resume", path: "/resume" },
    { icon: "folder", label: "Documents", path: "/documents" },
  ];

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <nav className="fixed left-0 top-0 h-screen w-64 bg-[#f2f4f6] border-r border-[#c5c6cd] flex flex-col py-8 z-30">
      <div className="px-6 mb-6">
        <h1 className="text-2xl font-bold text-[#091426]" style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}>
          getHired
        </h1>
        <p className="text-xs font-semibold text-[#45474c] mt-1 tracking-wide uppercase">Career Manager</p>
      </div>

      <div className="px-4 mb-4">
        <button
          onClick={onCreateClick}
          className="w-full bg-[#4b41e1] text-white rounded-xl py-3 px-4 text-xs font-bold flex justify-center items-center gap-2 hover:bg-[#645efb] transition-colors shadow-sm tracking-wider uppercase"
        >
          <span className="material-symbols-outlined text-[18px]">add</span>
          Create Application
        </button>
      </div>

      <div className="flex-1 overflow-y-auto">
        <ul className="space-y-1 text-xs font-bold tracking-wider uppercase">
          {navItems.map((item) => (
            <li key={item.label}>
              <a
                onClick={() => navigate(item.path)}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl mx-2 cursor-pointer transition-all ${
                  location.pathname === item.path
                    ? "bg-[#645efb] text-white"
                    : "text-[#45474c] hover:bg-[#e6e8ea]"
                }`}
              >
                <span className="material-symbols-outlined text-[20px]">{item.icon}</span>
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-auto">
        <ul className="space-y-1 text-xs font-bold tracking-wider uppercase">
          <li>
            <a className="flex items-center gap-3 px-4 py-3 text-[#45474c] hover:bg-[#e6e8ea] rounded-xl mx-2 cursor-pointer transition-all">
              <span className="material-symbols-outlined text-[20px]">help</span>
              Help
            </a>
          </li>
          <li>
            <button
              onClick={handleLogout}
              className="flex items-center gap-3 px-4 py-3 text-[#45474c] hover:bg-[#e6e8ea] rounded-xl mx-2 cursor-pointer transition-all w-full text-left"
            >
              <span className="material-symbols-outlined text-[20px]">logout</span>
              Logout
            </button>
          </li>
        </ul>
      </div>
    </nav>
  );
}