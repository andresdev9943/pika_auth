"use client";

import { useRouter } from "@/navigation";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import useAuthStore from "@/store/authStore";
import {
  SignOut,
  User,
  EnvelopeSimple,
  Phone,
  Calendar,
} from "@phosphor-icons/react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { useTranslations } from "next-intl";

export default function AppPage() {
  const router = useRouter();
  const { user, logout } = useAuthStore();
  const t = useTranslations("dashboard");

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-dark-bg p-4 md:p-8 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 opacity-20" aria-hidden="true">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--grid-light)_1px,transparent_1px),linear-gradient(to_bottom,var(--grid-light)_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,var(--grid-dark)_1px,transparent_1px),linear-gradient(to_bottom,var(--grid-dark)_1px,transparent_1px)] bg-[size:4rem_4rem]" />
      </div>
      <div
        className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,color-mix(in_oklch,var(--primary)_5%,transparent),transparent_50%)]"
        aria-hidden="true"
      />

      <div className="max-w-4xl mx-auto space-y-6 relative z-10">
        {/* Header */}
        <header className="flex items-center justify-between animate-fade-in-up">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold font-mono text-shimmer">
              {t("title")}
            </h1>
            <p className="text-muted-foreground text-sm mt-1 font-mono">
              {t("welcome")}
            </p>
          </div>
          <nav
            className="flex items-center gap-3"
            aria-label={t("userActions")}
          >
            <LanguageSwitcher />
            <ThemeToggle />
            <Button
              variant="outline"
              onClick={handleLogout}
              className="gap-2 border-2 hover:border-destructive hover:text-destructive transition-all duration-300 hover:shadow-lg hover:shadow-destructive/20"
              aria-label={t("signOut", { ns: "auth" })}
            >
              <SignOut className="w-4 h-4" aria-hidden="true" />
              <span className="font-mono">{t("logout", { ns: "auth" })}</span>
            </Button>
          </nav>
        </header>

        {/* User Info Card */}
        <main>
          <Card
            className="glass glow-hover border-2 border-primary/20 animate-fade-in-up transition-all duration-300"
            style={{ animationDelay: "0.1s" }}
            role="region"
            aria-label={t("profileInfoRegion")}
          >
            <CardHeader>
              <CardTitle className="flex items-center gap-2 font-mono">
                <User className="w-5 h-5 text-primary" aria-hidden="true" />
                <span className="text-primary">{t("profileInfo")}</span>
              </CardTitle>
              <CardDescription className="font-mono text-xs">
                {t("profileDescription")}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Name */}
                <div className="space-y-1 p-3 rounded-lg bg-primary/5 dark:bg-primary/5 border border-primary/10 transition-all hover:border-primary/30 backdrop-blur-sm bg-card/50">
                  <label className="text-xs text-muted-foreground uppercase tracking-wide font-mono">
                    {t("name")}
                  </label>
                  <p className="text-sm font-medium font-mono text-primary">
                    {user.name}
                  </p>
                </div>

                {/* Email */}
                {user.email && (
                  <div className="space-y-1 p-3 rounded-lg bg-primary/5 dark:bg-primary/5 border border-primary/10 transition-all hover:border-primary/30 backdrop-blur-sm bg-card/50">
                    <label className="text-xs text-muted-foreground uppercase tracking-wide flex items-center gap-1 font-mono">
                      <EnvelopeSimple className="w-3 h-3" aria-hidden="true" />
                      {t("email")}
                    </label>
                    <p className="text-sm font-medium font-mono text-primary">
                      {user.email}
                    </p>
                  </div>
                )}

                {/* Phone */}
                {user.phone && (
                  <div className="space-y-1 p-3 rounded-lg bg-primary/5 dark:bg-primary/5 border border-primary/10 transition-all hover:border-primary/30 backdrop-blur-sm bg-card/50">
                    <label className="text-xs text-muted-foreground uppercase tracking-wide flex items-center gap-1 font-mono">
                      <Phone className="w-3 h-3" aria-hidden="true" />
                      {t("phone")}
                    </label>
                    <p className="text-sm font-medium font-mono text-primary">
                      {user.phone}
                    </p>
                  </div>
                )}

                {/* Provider */}
                <div className="space-y-1 p-3 rounded-lg bg-primary/5 dark:bg-primary/5 border border-primary/10 transition-all hover:border-primary/30 backdrop-blur-sm bg-card/50">
                  <label className="text-xs text-muted-foreground uppercase tracking-wide font-mono">
                    {t("authMethod")}
                  </label>
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center px-3 py-1.5 rounded-lg bg-primary/20 text-primary text-xs font-bold font-mono border border-primary/30 shadow-sm shadow-primary/20">
                      {user.provider.toUpperCase()}
                    </span>
                  </div>
                </div>

                {/* Created At */}
                <div className="space-y-1 p-3 rounded-lg bg-primary/5 dark:bg-primary/5 border border-primary/10 transition-all hover:border-primary/30 backdrop-blur-sm bg-card/50">
                  <label className="text-xs text-muted-foreground uppercase tracking-wide flex items-center gap-1 font-mono">
                    <Calendar className="w-3 h-3" aria-hidden="true" />
                    {t("memberSince")}
                  </label>
                  <p className="text-sm font-medium font-mono text-primary">
                    {new Date(user.createdAt).toLocaleDateString(undefined, {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </p>
                </div>

                {/* User ID */}
                <div className="space-y-1 p-3 rounded-lg bg-primary/5 dark:bg-primary/5 border border-primary/10 transition-all hover:border-primary/30 backdrop-blur-sm bg-card/50">
                  <label className="text-xs text-muted-foreground uppercase tracking-wide font-mono">
                    {t("userId")}
                  </label>
                  <p className="text-xs font-mono text-primary/70 break-all">
                    {user.id}
                  </p>
                </div>
              </div>

              {/* Avatar */}
              {user.avatarUrl && (
                <div className="pt-4 border-t border-primary/20">
                  <label className="text-xs text-muted-foreground uppercase tracking-wide block mb-3 font-mono">
                    {t("avatar")}
                  </label>
                  <img
                    src={user.avatarUrl}
                    alt={t("profilePictureOf", { name: user.name })}
                    className="w-20 h-20 rounded-full border-4 border-primary/30 shadow-lg shadow-primary/20 hover:scale-105 transition-transform duration-300"
                  />
                </div>
              )}
            </CardContent>
          </Card>
        </main>

        {/* Success Message */}
        <aside aria-label={t("authStatus")}>
          <Card
            className="bg-primary/5 dark:bg-primary/5 border-2 border-primary/30 shadow-lg shadow-primary/10 animate-fade-in-up backdrop-blur-sm bg-card/80"
            style={{ animationDelay: "0.2s" }}
            role="status"
          >
            <CardContent className="py-6">
              <div className="flex items-start gap-3">
                <div
                  className="w-3 h-3 rounded-full bg-primary mt-1 animate-pulse-glow shadow-lg shadow-primary/50"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-sm font-bold text-primary font-mono">
                    {t("authSuccessful")}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1.5 font-mono leading-relaxed">
                    {t.rich("authSuccessDescription", {
                      provider: user.provider,
                      bold: (chunks) => (
                        <span className="text-primary font-bold">{chunks}</span>
                      ),
                    })}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </aside>
      </div>
    </div>
  );
}
