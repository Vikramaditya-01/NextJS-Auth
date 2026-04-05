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
    <div className="flex min-h-screen flex-col items-center justify-center py-2">
      <h1>{loading ? "Sending..." : "Forgot Password"}</h1>
      <hr />

      <label htmlFor="email">email</label>
      <input
        className="mb-4 rounded-lg border border-gray-300 bg-amber-100 p-2 text-black focus:border-gray-600 focus:outline-none"
        id="email"
        placeholder="email"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <button
        onClick={onSubmit}
        disabled={!email || loading}
        className="mb-4 rounded-lg border border-gray-300 bg-amber-100 p-2 text-black disabled:cursor-not-allowed disabled:bg-gray-300"
      >
        Send reset link
      </button>

      <Link href="/login">Back to login</Link>
    </div>
  );
}
