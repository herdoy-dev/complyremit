"use client";

import { useUser } from "@clerk/nextjs";

export default function DashboardPage() {
  const { user } = useUser();

  return (
    <div className="flex flex-1 flex-col items-center justify-center text-center">
      <h1 className="text-2xl font-bold">
        {user?.firstName ? `Welcome, ${user.firstName}!` : "Welcome!"}
      </h1>
      <p className="mt-2 text-muted-foreground">
        Your dashboard is ready.
      </p>
    </div>
  );
}
