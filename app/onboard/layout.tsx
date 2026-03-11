"use client";

import { useEffect } from "react";
import { useAuth } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import Image from "next/image";

export default function OnboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isSignedIn, isLoaded } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoaded) return;
    if (!isSignedIn) {
      router.replace("/sign-in");
    }
  }, [isLoaded, isSignedIn, router]);

  if (!isLoaded || !isSignedIn) {
    return null;
  }

  return (
    <div className="flex min-h-screen flex-col bg-muted/30">
      <header className="flex items-center border-b bg-background px-6 py-4">
        <Image src="/logo.png" alt="Logo" width={32} height={27} />
        <span className="ml-3 text-sm font-medium text-muted-foreground">
          Account Setup
        </span>
      </header>
      <main className="flex flex-1 justify-center px-4 py-8 sm:px-6 lg:px-8">
        <div className="w-full max-w-4xl">{children}</div>
      </main>
    </div>
  );
}
