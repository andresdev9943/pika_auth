"use client";

import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { GoogleAuthButton } from "./GoogleAuthButton";
import { PhoneAuthForm } from "./PhoneAuthForm";
import { EmailAuthForm } from "./EmailAuthForm";
import { EnvelopeSimple, Phone, GoogleChromeLogo } from "@phosphor-icons/react";

export const LoginForm: React.FC = () => {
  const [activeTab, setActiveTab] = useState("google");

  return (
    <Card
      className="w-full max-w-md mx-auto glass glow-hover border-2 border-primary/20 transition-all duration-300 hover:border-primary/40"
      role="region"
      aria-label="Login form"
    >
      <CardHeader className="space-y-2 pb-6">
        <CardTitle
          className="text-2xl font-bold text-center text-shimmer"
          id="login-heading"
        >
          Welcome back
        </CardTitle>
        <CardDescription className="text-center text-muted-foreground font-mono text-xs">
          Sign in to your account using one of the methods below
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs
          value={activeTab}
          onValueChange={setActiveTab}
          className="w-full mb-3"
          orientation="horizontal"
          aria-labelledby="login-heading"
        >
          <TabsList
            variant="line"
            className="grid w-full grid-cols-3 mb-8 bg-dark-bg/50 rounded-lg border border-primary/10"
            role="tablist"
            aria-label="Sign in methods"
          >
            <TabsTrigger
              value="google"
              id="google-tab"
              className="flex items-center gap-2 transition-all duration-300 data-active:bg-primary/10 data-active:text-primary data-active:shadow-lg data-active:shadow-primary/20 hover:bg-primary/5"
              role="tab"
              aria-selected={activeTab === "google"}
              aria-controls="google-panel"
              aria-label="Sign in with Google"
            >
              <GoogleChromeLogo className="w-4 h-4" aria-hidden="true" />
              <span className="hidden sm:inline">Google</span>
              <span className="sm:hidden sr-only">Google</span>
            </TabsTrigger>
            <TabsTrigger
              value="phone"
              id="phone-tab"
              className="flex items-center gap-2 transition-all duration-300 data-active:bg-primary/10 data-active:text-primary data-active:shadow-lg data-active:shadow-primary/20 hover:bg-primary/5"
              role="tab"
              aria-selected={activeTab === "phone"}
              aria-controls="phone-panel"
              aria-label="Sign in with phone number"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span className="hidden sm:inline">Phone</span>
              <span className="sm:hidden sr-only">Phone</span>
            </TabsTrigger>
            <TabsTrigger
              value="email"
              id="email-tab"
              className="flex items-center gap-2 transition-all duration-300 data-active:bg-primary/10 data-active:text-primary data-active:shadow-lg data-active:shadow-primary/20 hover:bg-primary/5"
              role="tab"
              aria-selected={activeTab === "email"}
              aria-controls="email-panel"
              aria-label="Sign in with email"
            >
              <EnvelopeSimple className="w-4 h-4" aria-hidden="true" />
              <span className="hidden sm:inline">Email</span>
              <span className="sm:hidden sr-only">Email</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent
            value="google"
            id="google-panel"
            role="tabpanel"
            aria-labelledby="google-tab"
            className="space-y-4 animate-in fade-in-50 duration-300"
          >
            <div className="text-center mb-4">
              <p className="text-sm text-muted-foreground">
                Continue with your Google account
              </p>
            </div>
            <GoogleAuthButton />
          </TabsContent>

          <TabsContent
            value="phone"
            id="phone-panel"
            role="tabpanel"
            aria-labelledby="phone-tab"
            className="animate-in fade-in-50 duration-300"
          >
            <PhoneAuthForm />
          </TabsContent>

          <TabsContent
            value="email"
            id="email-panel"
            role="tabpanel"
            aria-labelledby="email-tab"
            className="animate-in fade-in-50 duration-300"
          >
            <EmailAuthForm />
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
};
