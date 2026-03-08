"use client";

import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CircleNotch, ArrowLeft } from "@phosphor-icons/react";
import { sendEmailCode, verifyEmailCode } from "@/api/auth";
import useAuthStore from "@/store/authStore";
import { toast } from "sonner";
import { CodeVerificationInput } from "./CodeVerificationInput";

type EmailAuthStep = "email" | "code";

export const EmailAuthForm: React.FC = () => {
  const [step, setStep] = useState<EmailAuthStep>("email");
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [resendCountdown, setResendCountdown] = useState(0);
  const { login } = useAuthStore();

  useEffect(() => {
    if (resendCountdown > 0) {
      const timer = setTimeout(
        () => setResendCountdown(resendCountdown - 1),
        1000
      );
      return () => clearTimeout(timer);
    }
  }, [resendCountdown]);

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleSendCode = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email) {
      setError("Please enter an email address");
      return;
    }

    if (!validateEmail(email)) {
      setError("Please enter a valid email address");
      return;
    }

    try {
      setIsLoading(true);
      setError(null);

      const response = await sendEmailCode(email);

      if (response.success) {
        setStep("code");
        setResendCountdown(30);
        toast.success("Verification code sent to your email!");
      } else {
        const errorMessage = response.error?.message || "Failed to send code";
        setError(errorMessage);
        toast.error(errorMessage);
      }
    } catch {
      const errorMessage = "An unexpected error occurred";
      setError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerifyCode = async (code: string) => {
    try {
      setIsLoading(true);
      setError(null);

      const response = await verifyEmailCode(email, code);

      if (response.success && response.data) {
        login(response.data.user, response.data.token);
        toast.success("Successfully logged in!");
      } else {
        const errorMessage =
          response.error?.message || "Invalid verification code";
        setError(errorMessage);
        toast.error(errorMessage);
      }
    } catch {
      const errorMessage = "An unexpected error occurred";
      setError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const handleResendCode = async () => {
    if (resendCountdown > 0) return;

    try {
      setIsLoading(true);
      setError(null);

      const response = await sendEmailCode(email);

      if (response.success) {
        setResendCountdown(30);
        toast.success("Code resent!");
      } else {
        const errorMessage = response.error?.message || "Failed to resend code";
        setError(errorMessage);
        toast.error(errorMessage);
      }
    } catch {
      const errorMessage = "An unexpected error occurred";
      setError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const handleBackToEmail = () => {
    setStep("email");
    setError(null);
  };

  if (step === "code") {
    return (
      <div className="space-y-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon-sm"
              onClick={handleBackToEmail}
              disabled={isLoading}
              aria-label="Back to email input"
            >
              <ArrowLeft />
            </Button>
            <div>
              <h3 className="text-lg font-semibold">Check your email</h3>
              <p className="text-sm text-muted-foreground">
                Enter the code sent to {email}
              </p>
            </div>
          </div>
        </div>

        <CodeVerificationInput
          onComplete={handleVerifyCode}
          disabled={isLoading}
          error={error}
          autoFocus
        />

        <div className="text-center">
          {resendCountdown > 0 ? (
            <p className="text-sm text-muted-foreground">
              Resend code in {resendCountdown}s
            </p>
          ) : (
            <Button
              variant="link"
              onClick={handleResendCode}
              disabled={isLoading}
              className="text-primary"
            >
              Resend code
            </Button>
          )}
        </div>

        {isLoading && (
          <div className="flex justify-center">
            <CircleNotch className="animate-spin text-primary" />
          </div>
        )}
      </div>
    );
  }

  return (
    <form onSubmit={handleSendCode} className="space-y-6" noValidate>
      <div className="space-y-2">
        <Label htmlFor="email" className="text-sm font-medium">
          Email address
        </Label>
        <Input
          id="email"
          type="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setError(null);
          }}
          onBlur={() => {
            if (email && !validateEmail(email)) {
              setError("Please enter a valid email address");
            }
          }}
          disabled={isLoading}
          aria-invalid={!!error}
          aria-describedby={error ? "email-error" : undefined}
          className="h-11"
        />
        {error && (
          <p id="email-error" className="text-sm text-destructive" role="alert">
            {error}
          </p>
        )}
      </div>

      <Button
        type="submit"
        className="w-full h-11 text-sm font-medium"
        disabled={isLoading || !email}
      >
        {isLoading ? (
          <>
            <CircleNotch className="animate-spin" />
            <span>Sending...</span>
          </>
        ) : (
          "Send verification code"
        )}
      </Button>
    </form>
  );
};
