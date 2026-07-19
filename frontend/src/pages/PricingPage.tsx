import { useNavigate } from "react-router-dom";
import { SUBSCRIPTION_PLANS, SubscriptionPlan } from "@moment-a-event/shared";

const PLAN_ORDER = [SubscriptionPlan.BASIC, SubscriptionPlan.ADVANCED, SubscriptionPlan.PREMIUM];
const PLAN_LABELS: Record<SubscriptionPlan, string> = {
  [SubscriptionPlan.BASIC]: "Basic",
  [SubscriptionPlan.ADVANCED]: "Advanced",
  [SubscriptionPlan.PREMIUM]: "Premium",
};

export default function PricingPage() {
  const navigate = useNavigate();

  return (
    <div className="max-w-5xl mx-auto px-4 py-20">
      <div className="text-center mb-14">
        <h1 className="text-4xl font-extrabold mb-4">Simple, Transparent Pricing</h1>
        <p className="text-gray-500 text-lg max-w-xl mx-auto">
          List your team and start receiving quote requests. Upgrade anytime to unlock more visibility and features.
        </p>
        <p className="text-sm text-brand-700 font-semibold mt-4 bg-brand-50 inline-block px-4 py-2 rounded-full">
          🎉 First 30 days free — no credit card required
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {PLAN_ORDER.map((plan) => {
          const details = SUBSCRIPTION_PLANS[plan];
          const isPopular = plan === SubscriptionPlan.ADVANCED;
          return (
            <div
              key={plan}
              className={`card p-8 flex flex-col relative ${isPopular ? "border-2 border-brand-500 shadow-lg" : ""}`}
            >
              {isPopular && (
                <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-brand-600 text-white text-xs font-bold px-4 py-1.5 rounded-full">
                  Most Popular
                </span>
              )}
              <h2 className="text-xl font-bold mb-1">{PLAN_LABELS[plan]}</h2>
              <div className="mb-6">
                <span className="text-4xl font-extrabold">${details.monthlyPrice}</span>
                <span className="text-gray-400 text-sm">/month</span>
                <p className="text-sm text-gray-500 mt-1">or ${details.yearlyPrice}/year <span className="text-green-600 font-medium">(save ~17%)</span></p>
              </div>
              <ul className="space-y-3 flex-1 mb-8">
                {details.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-gray-700">
                    <span className="text-green-500 font-bold mt-0.5">✓</span> {f}
                  </li>
                ))}
              </ul>
              <button
                onClick={() => navigate("/register-team")}
                className={isPopular ? "btn-primary w-full" : "btn-secondary w-full"}
              >
                Get Started
              </button>
            </div>
          );
        })}
      </div>

      <div className="mt-16 text-center text-gray-500 text-sm">
        <p>All plans include a 30-day free trial. Cancel anytime. Prices exclude applicable taxes.</p>
        <p className="mt-2">Searching and requesting quotes is <strong>always free</strong> for event planners.</p>
      </div>
    </div>
  );
}
