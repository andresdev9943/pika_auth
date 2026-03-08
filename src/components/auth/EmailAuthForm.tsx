"use client";

import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CircleNotch, ArrowLeft } from "@phosphor-icons/react";
import { toast } from "sonner";
import { CodeVerificationInput } from "./CodeVerificationInput";
import { emailSchema, type EmailFormData } from "@/schemas/auth";
import { useSendEmailCode, useVerifyEmailCode } from "@/hooks";

type EmailAuthStep = "email" | "code";

export const EmailAuthForm: React.FC = () => {
  const [step, setStep] = useState<EmailAuthStep>("email");
  const [email, setEmail] = useState("");
  const [resendCountdown, setResendCountdown] = useState(0);
  const [verificationError, setVerificationError] = useState<string | null>(
    null
  );

  const sendCodeMutation = useSendEmailCode();
  const verifyCodeMutation = useVerifyEmailCode();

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
  const isLoading = sendCodeMutation.isPending || verifyCodeMutation.isPending;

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
    setEmail(data.email);

    sendCodeMutation.mutate(data.email, {
      onSuccess: (response) => {
        if (response.success) {
          setStep("code");
          setResendCountdown(30);
          toast.success("Verification code sent to your email!");
        } else {
          const errorMessage = response.error?.message || "Failed to send code";
          setFormError("email", { message: errorMessage });
          toast.error(errorMessage);
        }
      },
      onError: () => {
        const errorMessage = "An unexpected error occurred";
        setFormError("email", { message: errorMessage });
        toast.error(errorMessage);
      },
    });
  };

  const handleVerifyCode = async (code: string) => {
    setVerificationError(null);

    verifyCodeMutation.mutate(
      { email, code },
      {
        onSuccess: (response) => {
          if (!response.success) {
            const errorMessage =
              response.error?.message || "Invalid verification code";
            setVerificationError(errorMessage);
            toast.error(errorMessage);
          }
        },
        onError: () => {
          const errorMessage = "An unexpected error occurred";
          setVerificationError(errorMessage);
          toast.error(errorMessage);
        },
      }
    );
  };

  const handleResendCode = async () => {
    if (resendCountdown > 0) return;

    sendCodeMutation.mutate(email, {
      onSuccess: (response) => {
        if (response.success) {
          setResendCountdown(30);
          toast.success("Code resent!");
        } else {
          const errorMessage =
            response.error?.message || "Failed to resend code";
          toast.error(errorMessage);
        }
      },
      onError: () => {
        toast.error("An unexpected error occurred");
      },
    });
  };

  const handleBackToEmail = () => {
    setStep("email");
    setVerificationError(null);
  };

  if (step === "code") {
    return (
      <div
        className="space-y-6 animate-fade-in-up"
        role="form"
        aria-label="Email verification code input"
      >
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon-sm"
              onClick={handleBackToEmail}
              disabled={isLoading}
              aria-label="Go back to email input"
              className="hover:bg-primary/10 hover:text-primary"
            >
              <ArrowLeft aria-hidden="true" />
            </Button>
            <div>
              <h3
                className="text-lg font-semibold font-mono text-primary"
                id="verify-email-heading"
              >
                Check your email
              </h3>
              <p
                className="text-xs text-muted-foreground font-mono"
                id="verify-email-description"
              >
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
          ariaLabelledBy="verify-email-heading"
          ariaDescribedBy="verify-email-description"
        />

        <div className="text-center" role="status" aria-live="polite">
          {resendCountdown > 0 ? (
            <p className="text-sm text-muted-foreground font-mono">
              Resend code in{" "}
              <span
                className="text-primary font-bold"
                aria-label={`${resendCountdown} seconds`}
              >
                {resendCountdown}s
              </span>
            </p>
          ) : (
            <Button
              variant="link"
              onClick={handleResendCode}
              disabled={isLoading}
              className="text-primary hover:text-primary/80 font-mono"
              aria-label="Resend verification code"
            >
              Resend code
            </Button>
          )}
        </div>

        {isLoading && (
          <div
            className="flex justify-center"
            role="status"
            aria-live="polite"
            aria-label="Verifying code"
          >
            <CircleNotch
              className="animate-spin text-primary"
              size={24}
              aria-hidden="true"
            />
            <span className="sr-only">Verifying your code...</span>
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
      role="form"
      aria-label="Sign in with email"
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
          aria-required="true"
          className="h-12 bg-dark-card/80 backdrop-blur-sm"
        />
        {errors.email && (
          <p
            id="email-error"
            className="text-sm text-destructive font-mono animate-shake"
            role="alert"
            aria-live="polite"
          >
            {errors.email.message}
          </p>
        )}
      </div>

      <Button
        type="submit"
        className="w-full h-12 text-sm font-medium font-mono"
        disabled={isLoading || !emailValue}
        aria-label={
          isLoading ? "Sending verification code" : "Send verification code"
        }
      >
        {isLoading ? (
          <>
            <CircleNotch
              className="animate-spin text-primary-foreground"
              size={20}
              aria-hidden="true"
            />
            <span>Sending...</span>
          </>
        ) : (
          "Send verification code"
        )}
      </Button>
    </form>
  );
};
