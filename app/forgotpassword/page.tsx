"use client";

import axios from "axios";
import Link from "next/link";
import { useState } from "react";
import { toast } from "react-hot-toast";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const onSubmit = async () => {
    try {
      setLoading(true);
      await axios.post("/api/users/forgotPasswordMail", { email });
      toast.success("Reset email sent. Please check your inbox.");
    } catch (error: any) {
      const message =
        axios.isAxiosError(error) && error.response?.data?.message
          ? error.response.data.message
          : "Failed to send reset email";
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-b from-slate-100 via-white to-slate-50 px-4 py-10">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-xl">
        <div className="mb-6 text-center">
          <h1 className="text-2xl font-semibold text-slate-900">
            {loading ? "Sending..." : "Forgot Password"}
          </h1>
          <p className="mt-1 text-sm text-slate-500">Enter your email to receive a reset link.</p>
        </div>

        <label htmlFor="email" className="mb-2 block text-sm font-medium text-slate-700">
          Email
        </label>
      <input
        className="mb-5 w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2.5 text-slate-900 outline-none transition focus:border-slate-500 focus:bg-white focus:ring-2 focus:ring-slate-200"
        id="email"
        placeholder="email"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <button
        onClick={onSubmit}
        disabled={!email || loading}
        className="mb-5 w-full rounded-xl bg-slate-900 px-4 py-2.5 font-medium text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-300"
      >
        Send reset link
      </button>

        <p className="text-center text-sm text-slate-500">
          Remembered your password?{" "}
          <Link href="/login" className="font-medium text-slate-800 underline underline-offset-4">
            Back to login
          </Link>
        </p>
      </div>
    </div>
  );
}
