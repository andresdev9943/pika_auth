"use client";

import { useRouter } from "next/navigation";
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

export default function AppPage() {
  const router = useRouter();
  const { user, logout } = useAuthStore();

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-dark-bg p-4 md:p-8">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold font-mono text-primary">
              Dashboard
            </h1>
            <p className="text-muted-foreground text-sm mt-1">
              Welcome back to pika_auth
            </p>
          </div>
          <Button variant="outline" onClick={handleLogout} className="gap-2">
            <SignOut className="w-4 h-4" />
            Logout
          </Button>
        </div>

        {/* User Info Card */}
        <Card className="shadow-xl shadow-primary/5">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="w-5 h-5 text-primary" />
              Profile Information
            </CardTitle>
            <CardDescription>
              Your account details and authentication method
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Name */}
              <div className="space-y-1">
                <label className="text-xs text-muted-foreground uppercase tracking-wide">
                  Name
                </label>
                <p className="text-sm font-medium">{user.name}</p>
              </div>

              {/* Email */}
              {user.email && (
                <div className="space-y-1">
                  <label className="text-xs text-muted-foreground uppercase tracking-wide flex items-center gap-1">
                    <EnvelopeSimple className="w-3 h-3" />
                    Email
                  </label>
                  <p className="text-sm font-medium">{user.email}</p>
                </div>
              )}

              {/* Phone */}
              {user.phone && (
                <div className="space-y-1">
                  <label className="text-xs text-muted-foreground uppercase tracking-wide flex items-center gap-1">
                    <Phone className="w-3 h-3" />
                    Phone
                  </label>
                  <p className="text-sm font-medium">{user.phone}</p>
                </div>
              )}

              {/* Provider */}
              <div className="space-y-1">
                <label className="text-xs text-muted-foreground uppercase tracking-wide">
                  Authentication Method
                </label>
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center px-2 py-1 rounded-md bg-primary/10 text-primary text-xs font-medium">
                    {user.provider.toUpperCase()}
                  </span>
                </div>
              </div>

              {/* Created At */}
              <div className="space-y-1">
                <label className="text-xs text-muted-foreground uppercase tracking-wide flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  Member Since
                </label>
                <p className="text-sm font-medium">
                  {new Date(user.createdAt).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </p>
              </div>

              {/* User ID */}
              <div className="space-y-1">
                <label className="text-xs text-muted-foreground uppercase tracking-wide">
                  User ID
                </label>
                <p className="text-xs font-mono text-muted-foreground break-all">
                  {user.id}
                </p>
              </div>
            </div>

            {/* Avatar */}
            {user.avatarUrl && (
              <div className="pt-4 border-t border-dark-border">
                <label className="text-xs text-muted-foreground uppercase tracking-wide block mb-2">
                  Avatar
                </label>
                <img
                  src={user.avatarUrl}
                  alt={user.name}
                  className="w-20 h-20 rounded-full border-2 border-primary/20"
                />
              </div>
            )}
          </CardContent>
        </Card>

        {/* Success Message */}
        <Card className="bg-primary/5 border-primary/20">
          <CardContent className="py-6">
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 rounded-full bg-primary mt-1.5" />
              <div>
                <p className="text-sm font-medium text-primary">
                  Authentication Successful
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  You have successfully logged in using {user.provider}{" "}
                  authentication. Your session is now active and persisted in
                  local storage.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
