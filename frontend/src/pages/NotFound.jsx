import { useNavigate } from "react-router-dom";

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#111111] flex items-center justify-center p-4">
      <div className="bg-[#1a1a1a] rounded-2xl p-10 w-full max-w-sm text-center shadow-2xl border border-white/10">
        <div className="flex items-center gap-3 mb-8 justify-center">
          <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center">
            <span className="text-white text-xs font-bold">gH</span>
          </div>
          <div className="text-left border-l border-white/20 pl-3">
            <p className="text-white text-sm font-bold leading-tight">getHired</p>
            <p className="text-white/60 text-xs">Career Manager</p>
          </div>
        </div>

        <h1 className="text-7xl font-bold text-orange-500 mb-4">404</h1>
        <h2 className="text-white text-lg font-bold mb-2">Page Not Found</h2>
        <p className="text-white/50 text-sm mb-8">
          Oops! The page you are looking for does not exist or has been moved.
        </p>

        <div className="flex gap-3">
          <button
            onClick={() => navigate("/dashboard")}
            className="flex-1 bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-xl text-sm font-bold transition-colors"
          >
            Go to Home
          </button>
          <button
            onClick={() => navigate(-1)}
            className="flex-1 bg-white/10 hover:bg-white/20 text-white py-3 rounded-xl text-sm font-bold transition-colors"
          >
            Go Back
          </button>
        </div>
      </div>
    </div>
  );
}