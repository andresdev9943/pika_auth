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
    <Card className="w-full max-w-md mx-auto shadow-2xl shadow-primary/10 border-dark-border bg-dark-card/80 backdrop-blur-sm">
      <CardHeader className="space-y-2 pb-6">
        <CardTitle className="text-2xl font-bold text-center bg-gradient-to-r from-primary to-green-400 bg-clip-text text-transparent">
          Welcome back
        </CardTitle>
        <CardDescription className="text-center text-muted-foreground">
          Sign in to your account using one of the methods below
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs
          value={activeTab}
          onValueChange={setActiveTab}
          className="w-full"
          orientation="horizontal"
        >
          <TabsList
            variant="line"
            className="grid w-full grid-cols-3 mb-8 bg-dark-bg/50 p-1 rounded-lg"
            role="tablist"
            aria-label="Sign in methods"
          >
            <TabsTrigger
              value="google"
              className="flex items-center gap-2 data-active:bg-primary/10 data-active:text-primary"
              role="tab"
              aria-selected={activeTab === "google"}
              aria-controls="google-panel"
            >
              <GoogleChromeLogo className="w-4 h-4" />
              <span className="hidden sm:inline">Google</span>
            </TabsTrigger>
            <TabsTrigger
              value="phone"
              className="flex items-center gap-2 data-active:bg-primary/10 data-active:text-primary"
              role="tab"
              aria-selected={activeTab === "phone"}
              aria-controls="phone-panel"
            >
              <Phone className="w-4 h-4" />
              <span className="hidden sm:inline">Phone</span>
            </TabsTrigger>
            <TabsTrigger
              value="email"
              className="flex items-center gap-2 data-active:bg-primary/10 data-active:text-primary"
              role="tab"
              aria-selected={activeTab === "email"}
              aria-controls="email-panel"
            >
              <EnvelopeSimple className="w-4 h-4" />
              <span className="hidden sm:inline">Email</span>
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

        <div className="mt-8 pt-6 border-t border-dark-border">
          <p className="text-xs text-center text-muted-foreground">
            By continuing, you agree to our{" "}
            <a href="#" className="text-primary hover:underline">
              Terms of Service
            </a>{" "}
            and{" "}
            <a href="#" className="text-primary hover:underline">
              Privacy Policy
            </a>
          </p>
        </div>
      </CardContent>
    </Card>
  );
};
