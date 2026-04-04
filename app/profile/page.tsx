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
    <div className="flex flex-col items-center justify-center min-h-screen py-2">
      <h1>Profile</h1>
      <hr />
      <p>This is the profile page.</p>
      <h2 className="p-3 rounded-2xl bg-gray-700 mt-4">
        {data === "nothing" ? (
          "nothing"
        ) : (
          <Link href={`/profile/${data}`}>{data}</Link>
        )}
      </h2>
      <hr />
      <button
        onClick={logout}
        className="bg-red-500 text-white px-4 py-2 rounded-2xl mt-4 hover:bg-red-600 transition duration-300 cursor-pointer"
      >
        Logout
      </button>
      <button
        onClick={getUserDetails}
        className="bg-purple-500 text-white px-4 py-2 rounded-2xl mt-4 hover:bg-purple-600 transition duration-300 cursor-pointer"
      >
        Get User Details
      </button>
    </div>
  );
}
