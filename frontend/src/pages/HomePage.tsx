import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ServiceCategory } from "@moment-a-event/shared";

const CATEGORIES = [
  { value: ServiceCategory.EVENT_MANAGEMENT, label: "Event Management", icon: "🎪", desc: "Full event planning & coordination" },
  { value: ServiceCategory.STAGE_DECORATION, label: "Stage Decoration", icon: "🌸", desc: "Beautiful themes & floral setups" },
  { value: ServiceCategory.FOOD_CATERING, label: "Food Catering", icon: "🍽️", desc: "Delicious menus for every taste" },
  { value: ServiceCategory.PHOTOGRAPHY, label: "Photography", icon: "📸", desc: "Capture your precious moments" },
  { value: ServiceCategory.AUDITORIUM, label: "Auditorium", icon: "🏛️", desc: "Elegant venues for every occasion" },
  { value: ServiceCategory.ENTERTAINMENT, label: "Entertainment", icon: "🎭", desc: "Dance, bands & live performances" },
];

export default function HomePage() {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(`/search?query=${encodeURIComponent(query)}`);
  };

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-brand-700 via-brand-600 to-purple-500 text-white py-28 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-extrabold mb-4 leading-tight">
            Plan Your Perfect Event
          </h1>
          <p className="text-xl text-purple-100 mb-10">
            Discover top-rated event teams, decorators, caterers, photographers and more — all in one place.
          </p>
          <form onSubmit={handleSearch} className="flex gap-3 max-w-xl mx-auto">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search for photographers, caterers..."
              className="flex-1 px-5 py-3 rounded-xl text-gray-900 text-base outline-none shadow-lg"
            />
            <button type="submit" className="bg-white text-brand-700 font-bold px-7 py-3 rounded-xl hover:bg-purple-50 transition shadow-lg">
              Search
            </button>
          </form>
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-6xl mx-auto px-4 py-20">
        <h2 className="text-3xl font-bold text-center mb-3">Browse by Category</h2>
        <p className="text-gray-500 text-center mb-12">Find exactly what you need for your event</p>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.value}
              onClick={() => navigate(`/search?category=${cat.value}`)}
              className="card p-6 text-left hover:shadow-md hover:border-brand-200 transition-all group cursor-pointer"
            >
              <div className="text-4xl mb-3">{cat.icon}</div>
              <h3 className="font-bold text-lg group-hover:text-brand-700 transition-colors">{cat.label}</h3>
              <p className="text-gray-500 text-sm mt-1">{cat.desc}</p>
            </button>
          ))}
        </div>
      </section>

      {/* CTA for teams */}
      <section className="bg-brand-50 border-t border-brand-100 py-20 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Are you a service provider?</h2>
          <p className="text-gray-600 mb-8 text-lg">
            Register your team, showcase your work, and get quote requests from event planners across the country.
          </p>
          <button
            onClick={() => navigate("/register-team")}
            className="btn-primary text-lg px-10 py-3"
          >
            List Your Team
          </button>
        </div>
      </section>
    </div>
  );
}
