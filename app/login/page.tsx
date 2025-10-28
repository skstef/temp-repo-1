"use client";

import { Descope } from "@descope/react-sdk";
import { useRouter } from "next/navigation";
import { useSession } from "@descope/nextjs-sdk/client";
import UserInfo from "@/components/UserInfo";

export default function Home() {
  const { isAuthenticated, isSessionLoading } = useSession();
  const router = useRouter();

  const onSuccess = () => {
    router.push("/dashboard");
  };

  const onError = () => {
    console.error("Descope error");
  };

  if (isSessionLoading) {
    return <div className="container">Loading session...</div>;
  }

  return (
    <div className="container">
      <h1>Descope Widget Example</h1>

      {isAuthenticated ? (
        <div className="card">
          <h2>You&apos;re logged in!</h2>
          <UserInfo />
          <br />
          <button onClick={() => router.push("/dashboard")}>
            Go to Dashboard
          </button>
        </div>
      ) : (
        <div className="card">
          <h2>Sign up or Sign in</h2>
          <Descope
            flowId="sign-up-or-in"
            theme="light"
            onSuccess={onSuccess}
            onError={onError}
            // Optional: debug mode
            // debug={true}
          />
        </div>
      )}
    </div>
  );
}
