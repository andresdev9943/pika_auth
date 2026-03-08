"use client";

import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CircleNotch, ArrowLeft } from "@phosphor-icons/react";
import { sendEmailCode, verifyEmailCode } from "@/api/auth";
import useAuthStore from "@/store/authStore";
import { toast } from "sonner";
import { CodeVerificationInput } from "./CodeVerificationInput";
import { emailSchema, type EmailFormData } from "@/schemas/auth";

type EmailAuthStep = "email" | "code";

export const EmailAuthForm: React.FC = () => {
  const [step, setStep] = useState<EmailAuthStep>("email");
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [resendCountdown, setResendCountdown] = useState(0);
  const [verificationError, setVerificationError] = useState<string | null>(
    null
  );
  const { login } = useAuthStore();

  const {
    register,
    handleSubmit,
    formState: { errors },
    setError: setFormError,
    clearErrors,
    watch,
  } = useForm<EmailFormData>({
    resolver: zodResolver(emailSchema),
    mode: "onBlur",
  });

  const emailValue = watch("email");

  useEffect(() => {
    if (resendCountdown > 0) {
      const timer = setTimeout(
        () => setResendCountdown(resendCountdown - 1),
        1000
      );
      return () => clearTimeout(timer);
    }
  }, [resendCountdown]);

  const handleSendCode = async (data: EmailFormData) => {
    try {
      setIsLoading(true);
      setEmail(data.email);

      const response = await sendEmailCode(data.email);

      if (response.success) {
        setStep("code");
        setResendCountdown(30);
        toast.success("Verification code sent to your email!");
      } else {
        const errorMessage = response.error?.message || "Failed to send code";
        setFormError("email", { message: errorMessage });
        toast.error(errorMessage);
      }
    } catch {
      const errorMessage = "An unexpected error occurred";
      setFormError("email", { message: errorMessage });
      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerifyCode = async (code: string) => {
    try {
      setIsLoading(true);
      setVerificationError(null);

      const response = await verifyEmailCode(email, code);

      if (response.success && response.data) {
        login(response.data.user, response.data.token);
        toast.success("Successfully logged in!");
      } else {
        const errorMessage =
          response.error?.message || "Invalid verification code";
        setVerificationError(errorMessage);
        toast.error(errorMessage);
      }
    } catch {
      const errorMessage = "An unexpected error occurred";
      setVerificationError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const handleResendCode = async () => {
    if (resendCountdown > 0) return;

    try {
      setIsLoading(true);

      const response = await sendEmailCode(email);

      if (response.success) {
        setResendCountdown(30);
        toast.success("Code resent!");
      } else {
        const errorMessage = response.error?.message || "Failed to resend code";
        toast.error(errorMessage);
      }
    } catch {
      const errorMessage = "An unexpected error occurred";
      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const handleBackToEmail = () => {
    setStep("email");
    setVerificationError(null);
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
          error={verificationError}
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
    <form
      onSubmit={handleSubmit(handleSendCode)}
      className="space-y-6"
      noValidate
    >
      <div className="space-y-2">
        <Label htmlFor="email" className="text-sm font-medium">
          Email address
        </Label>
        <Input
          id="email"
          type="email"
          placeholder="you@example.com"
          {...register("email", {
            onChange: () => {
              if (errors.email) {
                clearErrors("email");
              }
            },
          })}
          disabled={isLoading}
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? "email-error" : undefined}
          className="h-11"
        />
        {errors.email && (
          <p id="email-error" className="text-sm text-destructive" role="alert">
            {errors.email.message}
          </p>
        )}
      </div>

      <Button
        type="submit"
        className="w-full h-11 text-sm font-medium"
        disabled={isLoading || !emailValue}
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
