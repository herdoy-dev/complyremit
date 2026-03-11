"use client";

import { useEffect } from "react";
import { useAuth } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import Image from "next/image";

const shapes = [
  // Circles
  { type: "circle", size: 180, color: "bg-blue-400/15", top: "8%", left: "5%", duration: "22s", delay: "0s" },
  { type: "circle", size: 120, color: "bg-violet-400/15", top: "65%", left: "85%", duration: "26s", delay: "-4s" },
  { type: "circle", size: 90, color: "bg-pink-400/12", top: "30%", left: "75%", duration: "20s", delay: "-8s" },
  { type: "circle", size: 200, color: "bg-cyan-400/10", top: "75%", left: "15%", duration: "28s", delay: "-2s" },
  { type: "circle", size: 60, color: "bg-amber-400/15", top: "15%", left: "55%", duration: "18s", delay: "-6s" },
  // Squares (rounded)
  { type: "square", size: 100, color: "bg-emerald-400/12", top: "50%", left: "40%", duration: "24s", delay: "-3s" },
  { type: "square", size: 70, color: "bg-orange-400/12", top: "10%", left: "80%", duration: "21s", delay: "-10s" },
  { type: "square", size: 130, color: "bg-indigo-400/10", top: "80%", left: "60%", duration: "30s", delay: "-7s" },
  // Triangles (via border trick as a div)
  { type: "triangle", size: 80, color: "bg-rose-400/12", top: "45%", left: "10%", duration: "25s", delay: "-5s" },
  { type: "triangle", size: 60, color: "bg-teal-400/12", top: "20%", left: "35%", duration: "19s", delay: "-12s" },
  // Dots
  { type: "circle", size: 40, color: "bg-fuchsia-400/20", top: "55%", left: "50%", duration: "16s", delay: "-9s" },
  { type: "circle", size: 50, color: "bg-sky-400/15", top: "85%", left: "30%", duration: "23s", delay: "-1s" },
];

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
    <div className="relative flex min-h-screen flex-col overflow-hidden bg-muted/30">
      {/* Animated background shapes */}
      <div className="pointer-events-none fixed inset-0 -z-0 overflow-hidden">
        {shapes.map((shape, i) => (
          <div
            key={i}
            className={`absolute blur-2xl ${shape.color}`}
            style={{
              width: shape.size,
              height: shape.size,
              top: shape.top,
              left: shape.left,
              borderRadius:
                shape.type === "circle"
                  ? "50%"
                  : shape.type === "square"
                    ? "20%"
                    : "30% 70% 50%",
              animation: `onboard-float ${shape.duration} ease-in-out ${shape.delay} infinite`,
            }}
          />
        ))}
      </div>

      <header className="relative z-10 flex items-center border-b bg-background/80 px-6 py-4 backdrop-blur-sm">
        <Image src="/logo.png" alt="Logo" width={32} height={27} />
        <span className="ml-3 text-sm font-medium text-muted-foreground">
          Account Setup
        </span>
      </header>
      <main className="relative z-10 flex flex-1 justify-center px-4 py-8 sm:px-6 lg:px-8">
        <div className="w-full max-w-4xl">{children}</div>
      </main>
    </div>
  );
}
