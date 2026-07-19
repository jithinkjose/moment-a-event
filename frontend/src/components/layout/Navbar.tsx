import { Link, useNavigate } from "react-router-dom";
import { useAuthStore } from "../../store/authStore";
import { UserRole } from "@moment-a-event/shared";

export default function Navbar() {
  const { user, logout, isAuthenticated } = useAuthStore();
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 font-extrabold text-xl text-brand-700">
          <span className="text-2xl">🎪</span> MomentEvent
        </Link>

        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-600">
          <Link to="/search" className="hover:text-brand-700 transition-colors">Find Teams</Link>
          {user?.role === UserRole.TEAM_OWNER && (
            <Link to="/dashboard" className="hover:text-brand-700 transition-colors">Dashboard</Link>
          )}
          <Link to="/pricing" className="hover:text-brand-700 transition-colors">Pricing</Link>
        </nav>

        <div className="flex items-center gap-3">
          {isAuthenticated() ? (
            <div className="flex items-center gap-3">
              <span className="text-sm text-gray-600 hidden md:block">Hi, {user?.name?.split(" ")[0]}</span>
              <button onClick={() => { logout(); navigate("/"); }} className="btn-secondary text-sm py-2 px-4">
                Logout
              </button>
            </div>
          ) : (
            <>
              <Link to="/login" className="btn-secondary text-sm py-2 px-4">Log in</Link>
              <Link to="/register" className="btn-primary text-sm py-2 px-4">Sign up</Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
