import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { authApi } from "../api/auth";
import { useAuthStore } from "../store/authStore";
import { useState } from "react";
import type { ILoginPayload } from "@moment-a-event/shared";

export default function LoginPage() {
  const { register, handleSubmit, formState: { isSubmitting, errors } } = useForm<ILoginPayload>();
  const { setAuth } = useAuthStore();
  const navigate = useNavigate();
  const [error, setError] = useState("");

  const onSubmit = async (data: ILoginPayload) => {
    setError("");
    try {
      const res = await authApi.login(data);
      const { token, user } = res.data.data!;
      setAuth(user, token);
      navigate("/");
    } catch (e: unknown) {
      const err = e as { response?: { data?: { message?: string } } };
      setError(err?.response?.data?.message ?? "Login failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-gray-50">
      <div className="card w-full max-w-md p-8">
        <h1 className="text-2xl font-bold mb-1">Welcome back</h1>
        <p className="text-gray-500 text-sm mb-6">Sign in to your account</p>

        {error && <p className="text-red-600 text-sm bg-red-50 border border-red-200 rounded-lg px-4 py-2 mb-4">{error}</p>}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="text-sm font-medium text-gray-700 block mb-1">Email</label>
            <input type="email" {...register("email", { required: "Email is required" })} className="input" placeholder="you@example.com" />
            {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700 block mb-1">Password</label>
            <input type="password" {...register("password", { required: "Password is required" })} className="input" placeholder="••••••••" />
            {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password.message}</p>}
          </div>
          <button type="submit" disabled={isSubmitting} className="btn-primary w-full">
            {isSubmitting ? "Signing in..." : "Sign in"}
          </button>
        </form>

        <p className="text-sm text-center text-gray-500 mt-6">
          Don't have an account?{" "}
          <Link to="/register" className="text-brand-700 font-semibold hover:underline">Sign up</Link>
        </p>
      </div>
    </div>
  );
}
