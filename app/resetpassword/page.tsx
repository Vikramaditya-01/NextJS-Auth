"use client";

import axios from "axios";
import Link from "next/link";
import { Suspense, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { toast } from "react-hot-toast";

function ResetPasswordForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [token, setToken] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setToken(searchParams.get("token") || "");
  }, [searchParams]);

  const onSubmit = async () => {
    try {
      setLoading(true);
      await axios.post("/api/users/resetpassword", {
        token,
        password,
      });
      toast.success("Password reset successful");
      router.push("/login");
    } catch (error: unknown) {
      const message =
        axios.isAxiosError(error) && error.response?.data?.message
          ? error.response.data.message
          : "Failed to reset password";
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
            {loading ? "Updating..." : "Reset Password"}
          </h1>
          <p className="mt-1 text-sm text-slate-500">Choose a strong new password for your account.</p>
        </div>

        <label htmlFor="password" className="mb-2 block text-sm font-medium text-slate-700">
          New password
        </label>
      <input
        className="mb-5 w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2.5 text-slate-900 outline-none transition focus:border-slate-500 focus:bg-white focus:ring-2 focus:ring-slate-200"
        id="password"
        type="password"
        placeholder="new password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button
        onClick={onSubmit}
        disabled={!token || !password || loading}
        className="mb-5 w-full rounded-xl bg-slate-900 px-4 py-2.5 font-medium text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-300"
      >
        Update password
      </button>

        <p className="text-center text-sm text-slate-500">
          Return to{" "}
          <Link href="/login" className="font-medium text-slate-800 underline underline-offset-4">
            login
          </Link>
        </p>
      </div>
    </div>
  );
}

export default function ResetPasswordPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-gradient-to-b from-slate-100 via-white to-slate-50 px-4 py-10">
          <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-xl">
            <h1 className="text-2xl font-semibold text-slate-900">Loading...</h1>
            <p className="mt-2 text-slate-600">
              Preparing your password reset page.
            </p>
          </div>
        </div>
      }
    >
      <ResetPasswordForm />
    </Suspense>
  );
}
