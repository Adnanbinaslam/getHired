import { useNavigate, useLocation } from "react-router-dom";

export default function Layout({ children }) {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const navItems = [
    { icon: "dashboard", label: "Dashboard", path: "/dashboard" },
    { icon: "work", label: "Applications", path: "/applications" },
    { icon: "description", label: "Resume", path: "/resume" },
    { icon: "folder", label: "Documents", path: "/documents" },
  ];

  return (
    <div className="flex min-h-screen bg-[#f7f9fb] font-inter text-[#191c1e]">
      {/* Sidebar */}
      <nav className="fixed left-0 top-0 h-screen w-64 bg-[#f2f4f6] border-r border-[#c5c6cd] flex flex-col py-8 z-30">
        {/* Logo */}
        <div className="px-6 mb-6">
          <h1
            className="text-2xl font-bold text-[#091426]"
            style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}
          >
            getHired
          </h1>
          <p className="text-xs font-semibold text-[#45474c] mt-1 tracking-wide uppercase">
            Career Manager
          </p>
        </div>

        {/* Create Application Button */}
        <div className="px-4 mb-4">
          <button
            onClick={() => navigate("/dashboard")}
            className="w-full bg-[#4b41e1] text-white rounded-xl py-3 px-4 text-xs font-bold flex justify-center items-center gap-2 hover:bg-[#645efb] transition-colors shadow-sm tracking-wider uppercase"
          >
            <span className="material-symbols-outlined text-[18px]">add</span>
            Create Application
          </button>
        </div>

        {/* Nav Items */}
        <div className="flex-1 overflow-y-auto">
          <ul className="space-y-1 text-xs font-bold tracking-wider uppercase">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path ||
                (item.path === "/dashboard" && item.label === "Applications" && location.pathname === "/dashboard") ;
              
              const active = location.pathname === item.path && 
                !(item.label === "Dashboard" && location.pathname === "/dashboard" && false);

              return (
                <li key={item.label}>
                  <a
                    onClick={() => navigate(item.path)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl mx-2 cursor-pointer transition-all ${
                      location.pathname === item.path
                        ? "bg-[#645efb] text-white"
                        : "text-[#45474c] hover:bg-[#e6e8ea]"
                    }`}
                  >
                    <span className="material-symbols-outlined text-[20px]">
                      {item.icon}
                    </span>
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Bottom Nav */}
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

      {/* Main Content */}
      <div className="flex-1 ml-64 flex flex-col min-h-screen">
        {/* Topbar */}
        <header className="sticky top-0 z-40 bg-[#f7f9fb] border-b border-[#c5c6cd] flex justify-between items-center px-10 h-16">
          <div className="flex items-center gap-8">
            <div className="relative">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[#45474c] text-[20px]">
                search
              </span>
              <input
                className="bg-[#f2f4f6] border-none rounded-full pl-10 pr-4 py-2 text-sm outline-none w-64 placeholder:text-[#45474c]/70 focus:ring-1 focus:ring-[#4b41e1]"
                placeholder="Search..."
              />
            </div>
            <nav className="flex items-center gap-6 h-full">
              <a
                onClick={() => navigate("/resume")}
                className={`text-sm cursor-pointer flex items-center h-16 transition-colors ${
                  location.pathname === "/resume"
                    ? "text-[#4b41e1] border-b-2 border-[#4b41e1] font-bold"
                    : "text-[#45474c] hover:text-[#4b41e1]"
                }`}
              >
                Resume Optimizer
              </a>
              <a
                onClick={() => navigate("/dashboard")}
                className={`text-sm cursor-pointer flex items-center h-16 transition-colors ${
                  location.pathname === "/dashboard"
                    ? "text-[#4b41e1] border-b-2 border-[#4b41e1] font-bold"
                    : "text-[#45474c] hover:text-[#4b41e1]"
                }`}
              >
                Applications Tracker
              </a>
            </nav>
          </div>
          <div className="flex items-center gap-4">
            <button className="text-[#4b41e1] text-xs font-bold hover:bg-[#4b41e1]/10 px-4 py-2 rounded-full transition-colors tracking-wider uppercase">
              Start
            </button>
            <div className="flex items-center gap-2 text-[#45474c]">
              <button className="p-2 hover:bg-[#e0e3e5] rounded-full transition-colors">
                <span className="material-symbols-outlined text-[20px]">notifications</span>
              </button>
              <button className="p-2 hover:bg-[#e0e3e5] rounded-full transition-colors">
                <span className="material-symbols-outlined text-[20px]">settings</span>
              </button>
            </div>
            <div className="w-8 h-8 rounded-full bg-[#d8e3fb] flex items-center justify-center border border-[#c5c6cd]">
              <span className="material-symbols-outlined text-[#111c2d] text-[18px]">person</span>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-10 bg-[#f7f9fb]">
          {children}
        </main>
      </div>
    </div>
  );
}