// components/UserInfo.tsx
"use client";

import { useDescope, useUser } from "@descope/nextjs-sdk/client";

export default function UserInfo() {
  const { user } = useUser();
  const { logout } = useDescope();

  if (!user) return null;

  return (
    <div>
      <p>
        <strong>Name:</strong> {user.name}
      </p>
      <p>
        <strong>Email:</strong> {user.email}
      </p>
      <p>
        <strong>User ID:</strong> {user.userId}
      </p>
      <button onClick={() => logout()}>Logout</button>
    </div>
  );
}
