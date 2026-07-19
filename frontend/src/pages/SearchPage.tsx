import { useSearchParams, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { teamsApi } from "../api/teams";
import { ServiceCategory, SubscriptionPlan } from "@moment-a-event/shared";
import type { ITeam } from "@moment-a-event/shared";

const CATEGORY_LABELS: Record<string, string> = {
  [ServiceCategory.EVENT_MANAGEMENT]: "Event Management",
  [ServiceCategory.STAGE_DECORATION]: "Stage Decoration",
  [ServiceCategory.FOOD_CATERING]: "Food Catering",
  [ServiceCategory.PHOTOGRAPHY]: "Photography",
  [ServiceCategory.AUDITORIUM]: "Auditorium",
  [ServiceCategory.ENTERTAINMENT]: "Entertainment",
};

function TeamCard({ team }: { team: ITeam }) {
  const navigate = useNavigate();
  return (
    <div
      className="card overflow-hidden cursor-pointer hover:shadow-md transition-all group"
      onClick={() => navigate(`/teams/${team.slug}`)}
    >
      <div className="h-44 bg-gradient-to-br from-gray-200 to-gray-300 relative overflow-hidden">
        {team.coverImage && (
          <img src={team.coverImage} alt={team.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
        )}
        {team.subscription.plan === SubscriptionPlan.PREMIUM && (
          <span className="absolute top-3 left-3 bg-yellow-400 text-yellow-900 text-xs font-bold px-2 py-1 rounded-full">
            ⭐ Premium
          </span>
        )}
        {team.isVerified && (
          <span className="absolute top-3 right-3 bg-blue-500 text-white text-xs font-bold px-2 py-1 rounded-full">✓ Verified</span>
        )}
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between mb-1">
          <h3 className="font-bold text-gray-900 group-hover:text-brand-700 transition-colors">{team.name}</h3>
          <div className="flex items-center gap-1 text-sm text-amber-500 font-semibold ml-2 shrink-0">
            ★ {team.rating.toFixed(1)}
            <span className="text-gray-400 font-normal">({team.reviewCount})</span>
          </div>
        </div>
        <p className="text-xs text-brand-600 font-medium mb-2">{CATEGORY_LABELS[team.category]}</p>
        {team.tagline && <p className="text-sm text-gray-500 line-clamp-2">{team.tagline}</p>}
        <p className="text-xs text-gray-400 mt-2">📍 {team.location.city}, {team.location.state}</p>
      </div>
    </div>
  );
}

export default function SearchPage() {
  const [params, setParams] = useSearchParams();
  const category = params.get("category") ?? "";
  const query = params.get("query") ?? "";
  const city = params.get("city") ?? "";
  const page = Number(params.get("page") ?? 1);

  const { data, isLoading } = useQuery({
    queryKey: ["teams", "search", { category, query, city, page }],
    queryFn: () => teamsApi.search({ category: category || undefined, query: query || undefined, city: city || undefined, page, limit: 12 }),
  });

  const results = data?.data?.data;

  const updateParam = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value); else next.delete(key);
    next.delete("page");
    setParams(next);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <div className="flex flex-col md:flex-row gap-8">
        {/* Filters sidebar */}
        <aside className="w-full md:w-64 shrink-0 space-y-6">
          <div className="card p-5">
            <h3 className="font-semibold mb-3 text-gray-700">Category</h3>
            <div className="space-y-2">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="radio" name="cat" checked={!category} onChange={() => updateParam("category", "")} />
                <span className="text-sm">All Categories</span>
              </label>
              {Object.entries(CATEGORY_LABELS).map(([val, label]) => (
                <label key={val} className="flex items-center gap-2 cursor-pointer">
                  <input type="radio" name="cat" checked={category === val} onChange={() => updateParam("category", val)} />
                  <span className="text-sm">{label}</span>
                </label>
              ))}
            </div>
          </div>
          <div className="card p-5">
            <h3 className="font-semibold mb-3 text-gray-700">City</h3>
            <input
              className="input text-sm"
              placeholder="e.g. Mumbai"
              defaultValue={city}
              onKeyDown={(e) => { if (e.key === "Enter") updateParam("city", (e.target as HTMLInputElement).value); }}
            />
          </div>
        </aside>

        {/* Results */}
        <main className="flex-1">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-800">
              {results ? `${results.total} teams found` : "Searching..."}
              {query && <span className="text-gray-500 font-normal ml-2">for "{query}"</span>}
            </h2>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="card h-72 animate-pulse bg-gray-100" />
              ))}
            </div>
          ) : results && results.items.length > 0 ? (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {results.items.map((team) => <TeamCard key={team._id} team={team} />)}
              </div>
              {results.totalPages > 1 && (
                <div className="flex justify-center gap-2 mt-10">
                  {Array.from({ length: results.totalPages }, (_, i) => i + 1).map((p) => (
                    <button
                      key={p}
                      onClick={() => { const next = new URLSearchParams(params); next.set("page", String(p)); setParams(next); }}
                      className={`w-9 h-9 rounded-lg font-medium text-sm transition ${p === page ? "bg-brand-600 text-white" : "bg-white border hover:bg-gray-50"}`}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              )}
            </>
          ) : (
            <div className="text-center py-20 text-gray-400">
              <div className="text-5xl mb-4">🔍</div>
              <p className="text-lg font-medium">No teams found</p>
              <p className="text-sm mt-1">Try adjusting your filters</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
