import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
const features = [
  {
    title: "Global Payments, Simplified",
    description:
      "Send and receive stablecoin or fiat payments with seamless on-off ramps in 200+ countries.",
  },
  {
    title: "Multi-Currency Accounts",
    description:
      "Open dedicated USD, EUR, GBP, and CAD accounts to hold and move funds like a local business.",
  },
  {
    title: "Secure Wallet Infrastructure",
    description:
      "Access self-custodial, multichain wallets with institutional-grade compliance and security partners.",
  },
];

export default async function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { userId } = await auth();

  if (userId) {
    redirect("/");
  }

  return (
    <div className="flex min-h-screen">
      {/* Left side — auth form */}
      <div className="flex flex-1 flex-col items-center justify-center bg-background px-6 py-12">
        <div className="w-full max-w-md">
          {children}
        </div>
      </div>

      {/* Right side — feature panel (hidden on mobile) */}
      <div className="relative hidden w-1/2 flex-col items-center justify-center overflow-hidden bg-blue-100/70 px-12 dark:bg-blue-950/30 lg:flex">
        {/* Decorative circles */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 right-0 h-72 w-72 rounded-full border-[16px] border-blue-200/60 dark:border-blue-800/40"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-16 -right-16 h-80 w-80 rounded-full border-[16px] border-blue-200/60 dark:border-blue-800/40"
        />

        <div className="relative z-10 w-full max-w-md space-y-5">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-xl bg-white/80 p-6 shadow-sm backdrop-blur dark:bg-white/10"
            >
              <h3 className="text-lg font-semibold text-foreground">
                {feature.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
