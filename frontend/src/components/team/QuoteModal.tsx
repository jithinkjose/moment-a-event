import { useState } from "react";
import { useForm } from "react-hook-form";
import { quotesApi } from "../../api/quotes";
import type { ITeam, ICreateQuotePayload } from "@moment-a-event/shared";

interface Props {
  team: ITeam;
  onClose: () => void;
}

export default function QuoteModal({ team, onClose }: Props) {
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const { register, handleSubmit, formState: { isSubmitting, errors } } = useForm<ICreateQuotePayload & { teamId: string }>();

  const onSubmit = async (data: ICreateQuotePayload) => {
    setError("");
    try {
      await quotesApi.create({ ...data, teamId: team._id });
      setSubmitted(true);
    } catch (e: unknown) {
      const err = e as { response?: { data?: { message?: string } } };
      setError(err?.response?.data?.message ?? "Something went wrong. Please try again.");
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
      <div className="card w-full max-w-lg p-8 relative animate-in fade-in zoom-in-95 duration-200">
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 text-xl">✕</button>

        {submitted ? (
          <div className="text-center py-6">
            <div className="text-5xl mb-4">🎉</div>
            <h3 className="text-xl font-bold mb-2">Quote Sent!</h3>
            <p className="text-gray-500">
              <strong>{team.name}</strong> will review your request and get back to you shortly.
            </p>
            <button onClick={onClose} className="btn-primary mt-6">Done</button>
          </div>
        ) : (
          <>
            <h2 className="text-xl font-bold mb-1">Request a Quote</h2>
            <p className="text-gray-500 text-sm mb-6">from <strong>{team.name}</strong></p>

            {error && <p className="text-red-600 text-sm bg-red-50 border border-red-200 rounded-lg px-4 py-2 mb-4">{error}</p>}

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-700 block mb-1">Event Date *</label>
                <input type="date" {...register("eventDate", { required: "Event date is required" })} className="input" />
                {errors.eventDate && <p className="text-red-500 text-xs mt-1">{errors.eventDate.message}</p>}
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 block mb-1">Event Location *</label>
                <input type="text" placeholder="e.g. Mumbai, Maharashtra" {...register("eventLocation", { required: "Location is required" })} className="input" />
                {errors.eventLocation && <p className="text-red-500 text-xs mt-1">{errors.eventLocation.message}</p>}
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 block mb-1">Expected Guest Count</label>
                <input type="number" placeholder="e.g. 150" {...register("guestCount", { valueAsNumber: true })} className="input" />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 block mb-1">Message *</label>
                <textarea
                  rows={4}
                  placeholder="Describe your event, requirements, budget range..."
                  {...register("message", { required: "Please describe your requirements" })}
                  className="input resize-none"
                />
                {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message.message}</p>}
              </div>
              <p className="text-xs text-gray-400">Your phone number from your profile will be shared with the team.</p>
              <button type="submit" disabled={isSubmitting} className="btn-primary w-full">
                {isSubmitting ? "Sending..." : "Send Quote Request"}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
