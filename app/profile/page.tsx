"use client";
import axios from "axios";
import Link from "next/link";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function ProfilePage() {
  const router = useRouter();
  const [data, setData] = useState("nothing");
  const logout = async () => {
    try {
      const res = await axios.get("/api/users/logout");

      if (res.data.success) {
        toast.success(res.data.message);
        router.replace("/login");
        router.refresh();
        return;
      }

      toast.error("Logout failed");
    } catch (error: any) {
      console.log(error.message);
      toast.error(error.message);
    }
  };

  const getUserDetails = async () => {
    const res = await axios.get("/api/users/me");
    console.log(res.data);
    setData(res.data.data._id);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-b from-slate-100 via-white to-slate-50 px-4 py-10">
      <div className="w-full max-w-xl rounded-2xl border border-slate-200 bg-white p-8 shadow-xl">
        <h1 className="text-3xl font-semibold tracking-tight text-slate-900">Profile</h1>
        <p className="mt-2 text-slate-600">This is the profile page.</p>

        <h2 className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-3 text-center text-sm text-slate-700">
        {data === "nothing" ? (
          "nothing"
        ) : (
          <Link href={`/profile/${data}`} className="font-medium text-slate-900 underline underline-offset-4">
            {data}
          </Link>
        )}
        </h2>

        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <button
            onClick={logout}
            className="rounded-xl bg-red-600 px-4 py-2.5 font-medium text-white transition hover:bg-red-700"
          >
            Logout
          </button>
          <button
            onClick={getUserDetails}
            className="rounded-xl bg-slate-900 px-4 py-2.5 font-medium text-white transition hover:bg-slate-800"
          >
            Get User Details
          </button>
        </div>
      </div>
    </div>
  );
}
