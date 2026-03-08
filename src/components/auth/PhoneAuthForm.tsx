"use client";

import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { CircleNotch, ArrowLeft } from "@phosphor-icons/react";
import { sendPhoneCode, verifyPhoneCode } from "@/api/auth";
import useAuthStore from "@/store/authStore";
import { toast } from "sonner";
import { CodeVerificationInput } from "./CodeVerificationInput";
import PhoneInput from "react-phone-number-input";
import "react-phone-number-input/style.css";

type PhoneAuthStep = "phone" | "code";

export const PhoneAuthForm: React.FC = () => {
  const [step, setStep] = useState<PhoneAuthStep>("phone");
  const [phoneNumber, setPhoneNumber] = useState<string>("");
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

  const handleSendCode = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!phoneNumber) {
      setError("Please enter a phone number");
      return;
    }

    try {
      setIsLoading(true);
      setError(null);

      const response = await sendPhoneCode(phoneNumber);

      if (response.success) {
        setStep("code");
        setResendCountdown(30);
        toast.success("Verification code sent!");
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

      const response = await verifyPhoneCode(phoneNumber, code);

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

      const response = await sendPhoneCode(phoneNumber);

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

  const handleBackToPhone = () => {
    setStep("phone");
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
              onClick={handleBackToPhone}
              disabled={isLoading}
              aria-label="Back to phone input"
            >
              <ArrowLeft />
            </Button>
            <div>
              <h3 className="text-lg font-semibold">Verify your phone</h3>
              <p className="text-sm text-muted-foreground">
                Enter the code sent to {phoneNumber}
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
        <Label htmlFor="phone" className="text-sm font-medium">
          Phone number
        </Label>
        <div className="phone-input-container">
          <PhoneInput
            id="phone"
            international
            defaultCountry="US"
            value={phoneNumber}
            onChange={(value) => {
              setPhoneNumber(value || "");
              setError(null);
            }}
            disabled={isLoading}
            className="flex h-11 w-full rounded-lg border-2 border-dark-border bg-dark-card px-3 py-2 text-sm transition-colors focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20 disabled:opacity-50"
            aria-invalid={!!error}
            aria-describedby={error ? "phone-error" : undefined}
          />
        </div>
        {error && (
          <p id="phone-error" className="text-sm text-destructive" role="alert">
            {error}
          </p>
        )}
      </div>

      <Button
        type="submit"
        className="w-full h-11 text-sm font-medium"
        disabled={isLoading || !phoneNumber}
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
