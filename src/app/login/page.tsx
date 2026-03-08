"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { LoginForm } from "@/components/auth";
import useAuthStore from "@/store/authStore";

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
      {/* Background effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-green-400/5" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,255,0,0.05),transparent_50%)]" />

      {/* Hero text */}
      <div className="absolute top-12 left-1/2 -translate-x-1/2 text-center">
        <h1 className="text-4xl md:text-5xl font-mono font-bold text-primary mb-2">
          pika_auth
        </h1>
        <p className="text-muted-foreground text-sm">
          Secure authentication made simple
        </p>
      </div>

      {/* Login form */}
      <div className="relative z-10 w-full max-w-md">
        <LoginForm />
      </div>

      {/* Footer */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-center">
        <p className="text-xs text-muted-foreground font-mono">
          © 2026 pika_auth • Built with Next.js
        </p>
      </div>
    </div>
  );
}
