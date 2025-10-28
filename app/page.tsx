"use client";
import Link from "next/link";
import { useSession } from "@descope/nextjs-sdk/client";
import UserInfo from "@/components/UserInfo";

export default function Home() {
  const { isAuthenticated, isSessionLoading } = useSession();

  if (isSessionLoading) {
    return <div className="container">Loading...</div>;
  }

  return (
    <div className="container">
      <h1>Welcome to Descope + Next.js</h1>
      <p>This is a proof-of-concept app demonstrating authentication.</p>

      {!isAuthenticated ? (
        <div>
          <p>Please log in to continue.</p>
          <Link href="/login">
            <button>Go to Login</button>
          </Link>
        </div>
      ) : (
        <div className="card">
          <h2>You are logged in!</h2>
          <UserInfo />
          <br />
          <Link href="/dashboard">
            <button>Go to Dashboard</button>
          </Link>
        </div>
      )}
    </div>
  );
}
