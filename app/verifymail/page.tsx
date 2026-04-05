"use client";

import axios from "axios";
import Link from "next/link";
import React, { useEffect, useState } from "react";

export default function VerifyemailPage() {
  const [token, setToken] = useState("");
  const [verified, setVerified] = useState(false);
  const [error, setError] = useState(false);

  const verifyUserEmail = async () => {
    try {
      await axios.post("/api/users/verifymail", { token });
      setVerified(true);
    } catch (error: any) {
      setError(true);
      console.log(error.response.data);
    }
  };

  useEffect(() => {
    const urlToken = window.location.search.split("=")[1];
    setToken(urlToken || "");
  }, []);

  useEffect(() => {
    if (token.length > 0) {
      verifyUserEmail();
    }
  }, [token]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-b from-slate-100 via-white to-slate-50 px-4 py-10">
      {verified ? (
        <div className="w-full max-w-md rounded-2xl border border-emerald-200 bg-white p-8 text-center shadow-xl">
          <h1 className="text-2xl font-semibold text-emerald-700">Email Verified</h1>
          <p className="mt-2 text-slate-600">Your email has been verified successfully.</p>
          <Link href="/login" className="mt-5 inline-block font-medium text-slate-800 underline underline-offset-4">
            Go to login
          </Link>
        </div>
      ) : error ? (
        <div className="w-full max-w-md rounded-2xl border border-red-200 bg-white p-8 text-center shadow-xl">
          <h1 className="text-2xl font-semibold text-red-700">Verification Failed</h1>
          <p className="mt-2 text-slate-600">
            The verification link is invalid or has expired.
          </p>
        </div>
      ) : (
        <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-xl">
          <h1 className="text-2xl font-semibold text-slate-900">Verifying Email...</h1>
          <p className="mt-2 text-slate-600">Please wait while we verify your email.</p>
        </div>
      )}
    </div>
  );
}
