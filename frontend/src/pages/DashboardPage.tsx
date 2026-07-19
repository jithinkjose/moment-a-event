import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { teamsApi } from "../api/teams";
import { quotesApi } from "../api/quotes";
import { postsApi } from "../api/posts";
import { useAuthStore } from "../store/authStore";
import Tabs from "../components/ui/Tabs";
import Badge from "../components/ui/Badge";
import Spinner from "../components/ui/Spinner";
import EmptyState from "../components/ui/EmptyState";
import { useForm } from "react-hook-form";
import { QuoteStatus, SubscriptionPlan, SUBSCRIPTION_PLANS } from "@moment-a-event/shared";
import type { ICreatePostPayload, IQuote } from "@moment-a-event/shared";

const QUOTE_STATUS_BADGE: Record<QuoteStatus, { label: string; variant: "gray" | "green" | "blue" | "yellow" | "red" | "brand" }> = {
  [QuoteStatus.PENDING]: { label: "Pending", variant: "yellow" },
  [QuoteStatus.RESPONDED]: { label: "Responded", variant: "blue" },
  [QuoteStatus.ACCEPTED]: { label: "Accepted", variant: "green" },
  [QuoteStatus.DECLINED]: { label: "Declined", variant: "red" },
};

function QuoteCard({ quote, onRespond }: { quote: IQuote; onRespond: (q: IQuote) => void }) {
  const { label, variant } = QUOTE_STATUS_BADGE[quote.status];
  return (
    <div className="card p-5">
      <div className="flex items-start justify-between mb-3">
        <div>
          <p className="font-semibold text-gray-900">{quote.userName}</p>
          <p className="text-xs text-gray-400">{new Date(quote.createdAt).toLocaleDateString()}</p>
        </div>
        <Badge variant={variant}>{label}</Badge>
      </div>
      <div className="text-sm text-gray-600 space-y-1 mb-3">
        <p>📅 Event: {new Date(quote.eventDate).toLocaleDateString()}</p>
        <p>📍 {quote.eventLocation}</p>
        {quote.guestCount && <p>👥 ~{quote.guestCount} guests</p>}
        <p>📞 <a href={`tel:${quote.userPhone}`} className="text-brand-600 hover:underline font-medium">{quote.userPhone}</a></p>
        <p>✉️ <a href={`mailto:${quote.userEmail}`} className="text-brand-600 hover:underline">{quote.userEmail}</a></p>
      </div>
      <p className="text-sm text-gray-700 italic bg-gray-50 rounded-lg p-3">"{quote.message}"</p>
      {quote.teamResponse && (
        <p className="text-sm text-green-700 bg-green-50 rounded-lg p-3 mt-2">Your reply: "{quote.teamResponse}"</p>
      )}
      {quote.status === QuoteStatus.PENDING && (
        <button onClick={() => onRespond(quote)} className="btn-primary mt-4 text-sm py-2">
          Respond to Quote
        </button>
      )}
    </div>
  );
}

function PostsTab({ teamId }: { teamId: string }) {
  const qc = useQueryClient();
  const { register, handleSubmit, reset, formState: { isSubmitting } } = useForm<ICreatePostPayload>();
  const { data } = useQuery({
    queryKey: ["posts", teamId],
    queryFn: () => postsApi.getByTeam(teamId),
  });
  const deleteMutation = useMutation({
    mutationFn: postsApi.delete,
    onSuccess: () => qc.invalidateQueries({ queryKey: ["posts", teamId] }),
  });
  const createMutation = useMutation({
    mutationFn: postsApi.create,
    onSuccess: () => { qc.invalidateQueries({ queryKey: ["posts", teamId] }); reset(); },
  });

  const posts = data?.data?.data?.items ?? [];

  return (
    <div className="space-y-6">
      <div className="card p-5">
        <h3 className="font-semibold mb-3">New Post</h3>
        <form onSubmit={handleSubmit((d) => createMutation.mutate(d))} className="space-y-3">
          <textarea
            {...register("content", { required: true })}
            rows={3}
            className="input resize-none"
            placeholder="Share an update, showcase a recent event..."
          />
          <button type="submit" disabled={isSubmitting || createMutation.isPending} className="btn-primary text-sm py-2">
            {createMutation.isPending ? "Posting..." : "Post"}
          </button>
        </form>
      </div>

      {posts.length === 0 ? (
        <EmptyState icon="✍️" title="No posts yet" description="Share updates and showcase your work to attract more clients." />
      ) : (
        posts.map((post) => (
          <div key={post._id} className="card p-5">
            <div className="flex justify-between items-start mb-2">
              <p className="text-xs text-gray-400">{new Date(post.createdAt).toLocaleDateString()}</p>
              <button
                onClick={() => deleteMutation.mutate(post._id)}
                className="text-xs text-red-400 hover:text-red-600"
              >
                Delete
              </button>
            </div>
            <p className="text-gray-800 whitespace-pre-wrap">{post.content}</p>
          </div>
        ))
      )}
    </div>
  );
}

function SubscriptionTab({ plan }: { plan: SubscriptionPlan }) {
  const navigate = useNavigate();
  const planDetails = SUBSCRIPTION_PLANS[plan];
  const PLAN_ORDER = [SubscriptionPlan.BASIC, SubscriptionPlan.ADVANCED, SubscriptionPlan.PREMIUM];
  const PLAN_LABELS: Record<SubscriptionPlan, string> = {
    [SubscriptionPlan.BASIC]: "Basic",
    [SubscriptionPlan.ADVANCED]: "Advanced",
    [SubscriptionPlan.PREMIUM]: "Premium",
  };

  return (
    <div>
      <div className="card p-6 mb-6 border-2 border-brand-200 bg-brand-50">
        <p className="text-sm text-brand-700 font-semibold mb-1">Current Plan</p>
        <h2 className="text-2xl font-extrabold text-brand-800">{PLAN_LABELS[plan]}</h2>
        <ul className="mt-3 space-y-1">
          {planDetails.features.map((f) => (
            <li key={f} className="text-sm text-brand-700 flex gap-2"><span>✓</span>{f}</li>
          ))}
        </ul>
      </div>
      <h3 className="font-bold text-lg mb-4">Upgrade your plan</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {PLAN_ORDER.map((p) => {
          const d = SUBSCRIPTION_PLANS[p];
          const isCurrent = p === plan;
          return (
            <div key={p} className={`card p-5 ${isCurrent ? "opacity-60" : ""}`}>
              <h4 className="font-bold">{PLAN_LABELS[p]}</h4>
              <p className="text-2xl font-extrabold mt-1">${d.monthlyPrice}<span className="text-sm text-gray-400 font-normal">/mo</span></p>
              <button
                disabled={isCurrent}
                onClick={() => navigate("/pricing")}
                className={`mt-4 w-full text-sm py-2 rounded-lg font-semibold transition ${isCurrent ? "bg-gray-100 text-gray-400 cursor-not-allowed" : "btn-primary"}`}
              >
                {isCurrent ? "Current" : "Upgrade"}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function DashboardPage() {
  const { user } = useAuthStore();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("quotes");
  const [respondingTo, setRespondingTo] = useState<IQuote | null>(null);
  const [responseText, setResponseText] = useState("");
  const qc = useQueryClient();

  const { data: teamData, isLoading: teamLoading } = useQuery({
    queryKey: ["myTeam"],
    queryFn: () => teamsApi.getMyTeam(),
  });

  const { data: quotesData, isLoading: quotesLoading } = useQuery({
    queryKey: ["teamQuotes"],
    queryFn: () => quotesApi.getTeamQuotes(),
    enabled: activeTab === "quotes",
  });

  const respondMutation = useMutation({
    mutationFn: ({ id, response }: { id: string; response: string }) =>
      quotesApi.respond(id, response),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["teamQuotes"] });
      setRespondingTo(null);
      setResponseText("");
    },
  });

  const team = teamData?.data?.data;
  const quotes = quotesData?.data?.data ?? [];

  if (teamLoading) return (
    <div className="flex justify-center py-32"><Spinner size="lg" /></div>
  );

  if (!team) return (
    <div className="max-w-xl mx-auto px-4 py-32 text-center">
      <EmptyState
        icon="🏢"
        title="You haven't registered a team yet"
        description="Create your team profile to start receiving quote requests."
        action={{ label: "Register Your Team", onClick: () => navigate("/register-team") }}
      />
    </div>
  );

  const TABS = [
    { key: "quotes", label: "Quote Requests", icon: "📩" },
    { key: "posts", label: "Posts", icon: "✍️" },
    { key: "subscription", label: "Subscription", icon: "⭐" },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-extrabold">{team.name}</h1>
          <p className="text-gray-500 text-sm">Welcome back, {user?.name?.split(" ")[0]}</p>
        </div>
        <div className="flex gap-3">
          <button onClick={() => navigate(`/teams/${team.slug}`)} className="btn-secondary text-sm py-2">
            View Profile
          </button>
        </div>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        <div className="card p-5 text-center">
          <p className="text-3xl font-extrabold text-brand-700">{team.reviewCount}</p>
          <p className="text-sm text-gray-500 mt-1">Reviews</p>
        </div>
        <div className="card p-5 text-center">
          <p className="text-3xl font-extrabold text-amber-500">{team.rating.toFixed(1)}</p>
          <p className="text-sm text-gray-500 mt-1">Avg Rating</p>
        </div>
        <div className="card p-5 text-center">
          <p className="text-3xl font-extrabold text-green-600">
            {Array.isArray(quotes) ? (quotes as IQuote[]).filter((q) => q.status === QuoteStatus.PENDING).length : 0}
          </p>
          <p className="text-sm text-gray-500 mt-1">New Quotes</p>
        </div>
      </div>

      <Tabs tabs={TABS} active={activeTab} onChange={setActiveTab}>
        {activeTab === "quotes" && (
          <div>
            {quotesLoading ? (
              <div className="flex justify-center py-16"><Spinner /></div>
            ) : (quotes as IQuote[]).length === 0 ? (
              <EmptyState icon="📩" title="No quote requests yet" description="When users request quotes, they'll appear here." />
            ) : (
              <div className="space-y-4">
                {(quotes as IQuote[]).map((q) => (
                  <QuoteCard key={q._id} quote={q} onRespond={setRespondingTo} />
                ))}
              </div>
            )}
          </div>
        )}
        {activeTab === "posts" && <PostsTab teamId={team._id} />}
        {activeTab === "subscription" && <SubscriptionTab plan={team.subscription.plan} />}
      </Tabs>

      {/* Respond modal */}
      {respondingTo && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
          <div className="card w-full max-w-md p-8">
            <h2 className="font-bold text-lg mb-1">Respond to Quote</h2>
            <p className="text-sm text-gray-500 mb-4">from <strong>{respondingTo.userName}</strong></p>
            <textarea
              value={responseText}
              onChange={(e) => setResponseText(e.target.value)}
              rows={4}
              className="input resize-none mb-4"
              placeholder="Write your response, pricing info, availability..."
            />
            <div className="flex gap-3">
              <button
                onClick={() => respondMutation.mutate({ id: respondingTo._id, response: responseText })}
                disabled={!responseText.trim() || respondMutation.isPending}
                className="btn-primary flex-1"
              >
                {respondMutation.isPending ? "Sending..." : "Send Response"}
              </button>
              <button onClick={() => setRespondingTo(null)} className="btn-secondary flex-1">Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
