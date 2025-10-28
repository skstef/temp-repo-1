"use client";

import { useUser, useSession } from "@descope/nextjs-sdk/client";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import UserInfo from "@/components/UserInfo";

export default function Dashboard() {
  const { user } = useUser();
  const { isAuthenticated, isSessionLoading } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (!isSessionLoading && !isAuthenticated) {
      router.push("/login");
    }
  }, [isAuthenticated, isSessionLoading, router]);

  if (isSessionLoading)
    return (
      <div className="container">
        <div className="card">Loading...</div>
      </div>
    );
  if (!isAuthenticated) return null;

  return (
    <div className="container">
      <h1>Dashboard</h1>
      <div className="card">
        <h2>Welcome back, {user?.name || "User"}!</h2>
        <UserInfo />
        <p>This is a protected page. Only authenticated users can see it.</p>
      </div>
    </div>
  );
}
