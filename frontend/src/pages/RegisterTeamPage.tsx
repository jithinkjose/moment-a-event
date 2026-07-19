import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { teamsApi } from "../api/teams";
import { ServiceCategory } from "@moment-a-event/shared";
import type { IRegisterTeamPayload } from "@moment-a-event/shared";
import { useState } from "react";

const CATEGORY_OPTIONS = [
  { value: ServiceCategory.EVENT_MANAGEMENT, label: "Event Management" },
  { value: ServiceCategory.STAGE_DECORATION, label: "Stage Decoration" },
  { value: ServiceCategory.FOOD_CATERING, label: "Food Catering" },
  { value: ServiceCategory.PHOTOGRAPHY, label: "Photography" },
  { value: ServiceCategory.AUDITORIUM, label: "Auditorium / Venue" },
  { value: ServiceCategory.ENTERTAINMENT, label: "Entertainment (Dance, Band, etc.)" },
];

type FormData = IRegisterTeamPayload & { tagsInput: string };

export default function RegisterTeamPage() {
  const { register, handleSubmit, formState: { isSubmitting, errors } } = useForm<FormData>();
  const navigate = useNavigate();
  const [error, setError] = useState("");

  const onSubmit = async (data: FormData) => {
    setError("");
    const tags = data.tagsInput
      ? data.tagsInput.split(",").map((t) => t.trim()).filter(Boolean)
      : [];
    try {
      const res = await teamsApi.register({ ...data, tags });
      navigate(`/teams/${res.data.data!.slug}`);
    } catch (e: unknown) {
      const err = e as { response?: { data?: { message?: string } } };
      setError(err?.response?.data?.message ?? "Failed to register team");
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold mb-2">Register Your Team</h1>
        <p className="text-gray-500">Create your profile and start receiving quote requests. First 30 days free.</p>
      </div>

      {error && (
        <p className="text-red-600 text-sm bg-red-50 border border-red-200 rounded-lg px-4 py-3 mb-6">{error}</p>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="card p-8 space-y-6">
        {/* Basic info */}
        <section>
          <h2 className="font-bold text-lg mb-4 pb-2 border-b">Basic Information</h2>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1">Team / Business Name *</label>
              <input
                {...register("name", { required: "Team name is required" })}
                className="input"
                placeholder="e.g. Royal Events Co."
              />
              {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
            </div>

            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1">Service Category *</label>
              <select {...register("category", { required: "Category is required" })} className="input bg-white">
                <option value="">Select a category</option>
                {CATEGORY_OPTIONS.map((c) => (
                  <option key={c.value} value={c.value}>{c.label}</option>
                ))}
              </select>
              {errors.category && <p className="text-red-500 text-xs mt-1">{errors.category.message}</p>}
            </div>

            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1">Tagline</label>
              <input
                {...register("tagline")}
                className="input"
                placeholder="A short catchy line about your service (max 120 chars)"
                maxLength={120}
              />
            </div>

            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1">Description *</label>
              <textarea
                {...register("description", { required: "Description is required" })}
                rows={5}
                className="input resize-none"
                placeholder="Describe your team, experience, services offered, past events..."
              />
              {errors.description && <p className="text-red-500 text-xs mt-1">{errors.description.message}</p>}
            </div>

            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1">Tags</label>
              <input
                {...register("tagsInput")}
                className="input"
                placeholder="wedding, birthday, corporate (comma-separated)"
              />
              <p className="text-xs text-gray-400 mt-1">Helps users find you in search</p>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section>
          <h2 className="font-bold text-lg mb-4 pb-2 border-b">Contact Details</h2>
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-gray-700 block mb-1">Phone *</label>
                <input
                  type="tel"
                  {...register("phone", { required: "Phone is required" })}
                  className="input"
                  placeholder="+91 98765 43210"
                />
                {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>}
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 block mb-1">Business Email *</label>
                <input
                  type="email"
                  {...register("email", { required: "Email is required" })}
                  className="input"
                  placeholder="team@example.com"
                />
                {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
              </div>
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1">Website</label>
              <input
                type="url"
                {...register("website")}
                className="input"
                placeholder="https://yourteam.com"
              />
            </div>
          </div>
        </section>

        {/* Location */}
        <section>
          <h2 className="font-bold text-lg mb-4 pb-2 border-b">Location</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1">City *</label>
              <input
                {...register("location.city", { required: "City is required" })}
                className="input"
                placeholder="Mumbai"
              />
              {errors.location?.city && <p className="text-red-500 text-xs mt-1">{errors.location.city.message}</p>}
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1">State *</label>
              <input
                {...register("location.state", { required: "State is required" })}
                className="input"
                placeholder="Maharashtra"
              />
              {errors.location?.state && <p className="text-red-500 text-xs mt-1">{errors.location.state.message}</p>}
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1">Country *</label>
              <input
                {...register("location.country", { required: "Country is required" })}
                className="input"
                defaultValue="India"
              />
              {errors.location?.country && <p className="text-red-500 text-xs mt-1">{errors.location.country.message}</p>}
            </div>
          </div>
        </section>

        <div className="pt-2">
          <button type="submit" disabled={isSubmitting} className="btn-primary w-full text-base py-3">
            {isSubmitting ? "Creating profile..." : "Create Team Profile"}
          </button>
          <p className="text-xs text-gray-400 text-center mt-3">
            By registering, you agree to our Terms of Service. Your 30-day free trial begins immediately.
          </p>
        </div>
      </form>
    </div>
  );
}
