import { Link } from "react-router-dom";
import { ServiceCategory } from "@moment-a-event/shared";

const CATEGORIES = [
  { value: ServiceCategory.EVENT_MANAGEMENT, label: "Event Management" },
  { value: ServiceCategory.STAGE_DECORATION, label: "Stage Decoration" },
  { value: ServiceCategory.FOOD_CATERING, label: "Food Catering" },
  { value: ServiceCategory.PHOTOGRAPHY, label: "Photography" },
  { value: ServiceCategory.AUDITORIUM, label: "Auditorium" },
  { value: ServiceCategory.ENTERTAINMENT, label: "Entertainment" },
];

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 py-14 mt-20">
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-10">
        <div>
          <h3 className="text-white font-extrabold text-lg mb-3">🎪 MomentEvent</h3>
          <p className="text-sm leading-relaxed">
            The easiest way to plan your event — discover, compare, and connect with verified service providers.
          </p>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-3">Browse</h4>
          <ul className="space-y-2 text-sm">
            {CATEGORIES.map((c) => (
              <li key={c.value}>
                <Link to={`/search?category=${c.value}`} className="hover:text-white transition-colors">{c.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-3">For Teams</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/register-team" className="hover:text-white transition-colors">List Your Team</Link></li>
            <li><Link to="/pricing" className="hover:text-white transition-colors">Pricing</Link></li>
            <li><Link to="/dashboard" className="hover:text-white transition-colors">Dashboard</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-3">Account</h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/login" className="hover:text-white transition-colors">Sign In</Link></li>
            <li><Link to="/register" className="hover:text-white transition-colors">Sign Up</Link></li>
          </ul>
        </div>
      </div>
      <div className="max-w-6xl mx-auto px-4 mt-10 pt-6 border-t border-gray-800 text-xs text-center">
        © {new Date().getFullYear()} MomentEvent. All rights reserved.
      </div>
    </footer>
  );
}
