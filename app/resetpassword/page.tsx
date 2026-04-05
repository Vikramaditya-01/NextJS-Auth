"use client";

import axios from "axios";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { toast } from "react-hot-toast";

export default function ResetPasswordPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get("token") || "";
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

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
    <div className="flex min-h-screen flex-col items-center justify-center py-2">
      <h1>{loading ? "Updating..." : "Reset Password"}</h1>
      <hr />

      <label htmlFor="password">new password</label>
      <input
        className="mb-4 rounded-lg border border-gray-300 bg-amber-100 p-2 text-black focus:border-gray-600 focus:outline-none"
        id="password"
        type="password"
        placeholder="new password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button
        onClick={onSubmit}
        disabled={!token || !password || loading}
        className="mb-4 rounded-lg border border-gray-300 bg-amber-100 p-2 text-black disabled:cursor-not-allowed disabled:bg-gray-300"
      >
        Update password
      </button>

      <Link href="/login">Back to login</Link>
    </div>
  );
}
