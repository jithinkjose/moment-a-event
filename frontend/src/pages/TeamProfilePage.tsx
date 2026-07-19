import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { teamsApi } from "../api/teams";
import { useState } from "react";
import { SubscriptionPlan } from "@moment-a-event/shared";
import QuoteModal from "../components/team/QuoteModal";

export default function TeamProfilePage() {
  const { slug } = useParams<{ slug: string }>();
  const [showQuote, setShowQuote] = useState(false);
  const [activeTab, setActiveTab] = useState<"posts" | "photos" | "reviews">("posts");

  const { data, isLoading } = useQuery({
    queryKey: ["team", slug],
    queryFn: () => teamsApi.getBySlug(slug!),
    enabled: !!slug,
  });

  const team = data?.data?.data;

  if (isLoading) return (
    <div className="max-w-4xl mx-auto px-4 py-10 animate-pulse">
      <div className="h-64 bg-gray-200 rounded-2xl mb-4" />
      <div className="h-8 w-1/3 bg-gray-200 rounded mb-2" />
      <div className="h-4 w-1/2 bg-gray-100 rounded" />
    </div>
  );

  if (!team) return (
    <div className="text-center py-32 text-gray-400">Team not found</div>
  );

  const isPremium = team.subscription.plan === SubscriptionPlan.PREMIUM;
  const isAdvanced = team.subscription.plan === SubscriptionPlan.ADVANCED || isPremium;

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      {/* Cover + Logo */}
      <div className="relative rounded-2xl overflow-hidden h-60 bg-gradient-to-br from-brand-200 to-brand-400 mb-6">
        {team.coverImage && <img src={team.coverImage} className="w-full h-full object-cover" alt="Cover" />}
        <div className="absolute -bottom-10 left-8">
          <div className="w-20 h-20 rounded-2xl border-4 border-white shadow-lg bg-white overflow-hidden">
            {team.logo
              ? <img src={team.logo} className="w-full h-full object-cover" alt="Logo" />
              : <div className="w-full h-full bg-brand-100 flex items-center justify-center text-2xl font-bold text-brand-700">{team.name[0]}</div>}
          </div>
        </div>
      </div>

      <div className="mt-12 flex flex-col md:flex-row md:items-start gap-6">
        {/* Info */}
        <div className="flex-1">
          <div className="flex items-center gap-3 flex-wrap mb-1">
            <h1 className="text-2xl font-extrabold">{team.name}</h1>
            {team.isVerified && <span className="bg-blue-100 text-blue-700 text-xs font-bold px-2 py-0.5 rounded-full">✓ Verified</span>}
            {isPremium && <span className="bg-yellow-100 text-yellow-700 text-xs font-bold px-2 py-0.5 rounded-full">⭐ Premium</span>}
          </div>
          {team.tagline && <p className="text-gray-500 mb-3">{team.tagline}</p>}
          <div className="flex items-center gap-4 text-sm text-gray-600 mb-4 flex-wrap">
            <span className="flex items-center gap-1">⭐ <strong>{team.rating.toFixed(1)}</strong> ({team.reviewCount} reviews)</span>
            <span>📍 {team.location.city}, {team.location.state}</span>
            {team.website && <a href={team.website} target="_blank" rel="noreferrer" className="text-brand-600 hover:underline">🌐 Website</a>}
          </div>
          <p className="text-gray-700 leading-relaxed">{team.description}</p>
          {team.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-4">
              {team.tags.map((tag) => (
                <span key={tag} className="bg-gray-100 text-gray-600 text-xs px-3 py-1 rounded-full">{tag}</span>
              ))}
            </div>
          )}
        </div>

        {/* Quote CTA */}
        <div className="card p-6 w-full md:w-72 shrink-0">
          <h3 className="font-bold text-lg mb-1">Request a Quote</h3>
          <p className="text-gray-500 text-sm mb-4">Share your event details and get a response quickly</p>
          {isAdvanced && team.phone && (
            <p className="text-sm text-gray-600 mb-3">📞 <a href={`tel:${team.phone}`} className="text-brand-600 font-medium hover:underline">{team.phone}</a></p>
          )}
          <button onClick={() => setShowQuote(true)} className="btn-primary w-full">
            Get a Quote
          </button>
          <p className="text-xs text-gray-400 text-center mt-3">Free for users · No account required</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-10 border-b border-gray-200 flex gap-6">
        {(["posts", "photos", "reviews"] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`pb-3 text-sm font-semibold capitalize border-b-2 transition-colors ${activeTab === tab ? "border-brand-600 text-brand-700" : "border-transparent text-gray-500 hover:text-gray-700"}`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="mt-8">
        {activeTab === "photos" && (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {team.media.length > 0
              ? team.media.map((m, i) => (
                  <div key={i} className="aspect-square rounded-xl overflow-hidden bg-gray-100">
                    {m.type === "image"
                      ? <img src={m.url} alt={m.caption ?? ""} className="w-full h-full object-cover" />
                      : <video src={m.url} className="w-full h-full object-cover" />}
                  </div>
                ))
              : <p className="text-gray-400 col-span-3 text-center py-16">No photos yet</p>}
          </div>
        )}
        {activeTab === "posts" && (
          <p className="text-gray-400 text-center py-16">Posts coming soon</p>
        )}
        {activeTab === "reviews" && (
          <p className="text-gray-400 text-center py-16">Reviews coming soon</p>
        )}
      </div>

      {showQuote && <QuoteModal team={team} onClose={() => setShowQuote(false)} />}
    </div>
  );
}
