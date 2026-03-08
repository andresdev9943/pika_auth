"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { LoginForm } from "@/components/auth";
import useAuthStore from "@/store/authStore";
import { ThemeToggle } from "@/components/ThemeToggle";

export default function LoginPage() {
  const router = useRouter();
  const { isAuthenticated } = useAuthStore();

  useEffect(() => {
    if (isAuthenticated) {
      router.push("/app");
    }
  }, [isAuthenticated, router]);

  if (isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-dark-bg p-4 relative overflow-hidden">
      {/* Theme toggle */}
      <div className="absolute top-4 right-4 z-50 animate-fade-in-up">
        <ThemeToggle />
      </div>

      {/* Animated background grid */}
      <div className="absolute inset-0 opacity-20" aria-hidden="true">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--grid-light)_1px,transparent_1px),linear-gradient(to_bottom,var(--grid-light)_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,var(--grid-dark)_1px,transparent_1px),linear-gradient(to_bottom,var(--grid-dark)_1px,transparent_1px)] bg-[size:4rem_4rem]" />
      </div>

      {/* Background gradient effects */}
      <div
        className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/5 animate-pulse-glow"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,color-mix(in_oklch,var(--primary)_8%,transparent),transparent_50%)]"
        aria-hidden="true"
      />

      {/* Floating orbs */}
      <div
        className="absolute top-20 left-20 w-64 h-64 bg-primary/10 rounded-full blur-3xl animate-float"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-20 right-20 w-80 h-80 bg-primary/5 rounded-full blur-3xl animate-float"
        style={{ animationDelay: "1s" }}
        aria-hidden="true"
      />

      {/* Hero text */}
      <header className="absolute top-12 left-1/2 -translate-x-1/2 text-center animate-fade-in-up">
        <h1 className="text-4xl md:text-5xl font-mono font-bold text-shimmer mb-2">
          pika_auth
        </h1>
        <p className="text-muted-foreground text-sm font-mono">
          Secure authentication made simple
        </p>
      </header>

      {/* Login form */}
      <main
        className="relative z-10 w-full max-w-md animate-fade-in-up"
        style={{ animationDelay: "0.2s" }}
      >
        <LoginForm />
      </main>

      {/* Footer */}
      <footer
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-center animate-fade-in-up"
        style={{ animationDelay: "0.4s" }}
      >
        <p className="text-xs text-muted-foreground font-mono">
          © 2026 pika_auth • Built with Next.js
        </p>
      </footer>
    </div>
  );
}
