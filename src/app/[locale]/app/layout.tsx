"use client";

import { useEffect } from "react";
import { useRouter } from "@/navigation";
import useAuthStore from "@/store/authStore";
import { useTranslations } from "next-intl";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { isAuthenticated, user } = useAuthStore();
  const t = useTranslations("common");

  useEffect(() => {
    if (!isAuthenticated || !user) {
      router.push("/login");
    }
  }, [isAuthenticated, user, router]);

  if (!isAuthenticated || !user) {
    return (
      <div
        className="min-h-screen flex items-center justify-center bg-dark-bg relative overflow-hidden"
        role="status"
        aria-live="polite"
        aria-label="Loading authentication status"
      >
        {/* Background effects */}
        <div className="absolute inset-0 opacity-20" aria-hidden="true">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--grid-light)_1px,transparent_1px),linear-gradient(to_bottom,var(--grid-light)_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,var(--grid-dark)_1px,transparent_1px),linear-gradient(to_bottom,var(--grid-dark)_1px,transparent_1px)] bg-[size:4rem_4rem]" />
        </div>
        <div
          className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,color-mix(in_oklch,var(--primary)_8%,transparent),transparent_50%)]"
          aria-hidden="true"
        />

        <div className="relative z-10 flex flex-col items-center gap-4">
          <div
            className="w-12 h-12 border-4 border-primary/30 border-t-primary rounded-full animate-spin"
            aria-hidden="true"
          />
          <div className="text-primary text-lg font-mono animate-pulse">
            {t("loading")}
          </div>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
