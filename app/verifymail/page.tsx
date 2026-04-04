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
    <div className="flex flex-col items-center justify-center min-h-screen py-2">
      {verified ? (
        <div className="text-center">
          <h1 className="text-2xl font-bold">Email Verified</h1>
          <p className="text-lg">Your email has been verified successfully.</p>
          <Link href="/login" className="mt-4 text-blue-500 hover:underline">
            Login
          </Link>
        </div>
      ) : error ? (
        <div className="text-center">
          <h1 className="text-2xl font-bold">Verification Failed</h1>
          <p className="text-lg">
            The verification link is invalid or has expired.
          </p>
        </div>
      ) : (
        <div className="text-center">
          <h1 className="text-2xl font-bold">Verifying Email...</h1>
          <p className="text-lg">Please wait while we verify your email.</p>
        </div>
      )}
    </div>
  );
}
