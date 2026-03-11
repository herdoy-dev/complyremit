"use client";

import { useEffect } from "react";
import { useAuth, useClerk, useUser } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { LogOut } from "lucide-react";
import { toast } from "sonner";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isSignedIn, isLoaded } = useAuth();
  const { user } = useUser();
  const { signOut } = useClerk();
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

  const displayName =
    user?.fullName || user?.emailAddresses[0]?.emailAddress || "";
  const email = user?.emailAddresses[0]?.emailAddress || "";
  const initials = displayName
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  return (
    <div className="flex min-h-screen flex-col lg:flex-row">
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex lg:w-64 lg:flex-col sticky top-0 h-screen border-r bg-sidebar text-sidebar-foreground">
        <div className="flex h-16 items-center px-6 border-b border-sidebar-border">
          <Image src="/logo.png" alt="Logo" width={32} height={27} />
        </div>

        <nav className="flex-1" />

        <div className="border-t border-sidebar-border p-3">
          <div className="flex w-full items-center gap-3 rounded-md px-2 py-2 text-sm">
            <Avatar size="sm">
              <AvatarImage src={user?.imageUrl} alt={displayName} />
              <AvatarFallback>{initials}</AvatarFallback>
            </Avatar>
            <div className="min-w-0 flex-1 text-left">
              <p className="truncate text-sm font-medium leading-tight">
                {displayName}
              </p>
              <p className="truncate text-xs text-sidebar-foreground/60">
                {email}
              </p>
            </div>
            <button
              onClick={async () => {
                try {
                  await signOut();
                } catch {
                  toast.error("Failed to sign out. Please try again.");
                }
              }}
              className="rounded-md p-1.5 text-sidebar-foreground/50 hover:bg-sidebar-accent hover:text-sidebar-foreground transition-colors"
              title="Sign out"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>
      </aside>

      <main className="min-w-0 flex-1 flex flex-col">
        {/* Mobile header */}
        <div className="flex items-center justify-between border-b px-4 py-3 lg:hidden">
          <Image src="/logo.png" alt="Logo" width={28} height={24} />
          <button
            onClick={async () => {
              try {
                await signOut();
              } catch {
                toast.error("Failed to sign out. Please try again.");
              }
            }}
            className="rounded-md p-1.5 text-muted-foreground hover:text-foreground transition-colors"
            title="Sign out"
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>

        <div className="mx-auto flex flex-1 flex-col max-w-3xl lg:max-w-5xl w-full px-4 py-8">
          {children}
        </div>
      </main>
    </div>
  );
}
