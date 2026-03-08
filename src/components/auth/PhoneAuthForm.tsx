"use client";

import React, { useState, useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { CircleNotch, ArrowLeft } from "@phosphor-icons/react";
import { sendPhoneCode, verifyPhoneCode } from "@/api/auth";
import useAuthStore from "@/store/authStore";
import { toast } from "sonner";
import { CodeVerificationInput } from "./CodeVerificationInput";
import PhoneInput from "react-phone-number-input";
import "react-phone-number-input/style.css";
import { phoneSchema, type PhoneFormData } from "@/schemas/auth";

type PhoneAuthStep = "phone" | "code";

export const PhoneAuthForm: React.FC = () => {
  const [step, setStep] = useState<PhoneAuthStep>("phone");
  const [phoneNumber, setPhoneNumber] = useState<string>("");
  const [isLoading, setIsLoading] = useState(false);
  const [resendCountdown, setResendCountdown] = useState(0);
  const [verificationError, setVerificationError] = useState<string | null>(
    null
  );
  const { login } = useAuthStore();

  const {
    control,
    handleSubmit,
    formState: { errors },
    setError: setFormError,
    clearErrors,
    watch,
  } = useForm<PhoneFormData>({
    resolver: zodResolver(phoneSchema),
    mode: "onBlur",
  });

  const phoneValue = watch("phone");

  useEffect(() => {
    if (resendCountdown > 0) {
      const timer = setTimeout(
        () => setResendCountdown(resendCountdown - 1),
        1000
      );
      return () => clearTimeout(timer);
    }
  }, [resendCountdown]);

  const handleSendCode = async (data: PhoneFormData) => {
    try {
      setIsLoading(true);
      setPhoneNumber(data.phone);

      const response = await sendPhoneCode(data.phone);

      if (response.success) {
        setStep("code");
        setResendCountdown(30);
        toast.success("Verification code sent!");
      } else {
        const errorMessage = response.error?.message || "Failed to send code";
        setFormError("phone", { message: errorMessage });
        toast.error(errorMessage);
      }
    } catch {
      const errorMessage = "An unexpected error occurred";
      setFormError("phone", { message: errorMessage });
      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerifyCode = async (code: string) => {
    try {
      setIsLoading(true);
      setVerificationError(null);

      const response = await verifyPhoneCode(phoneNumber, code);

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

      const response = await sendPhoneCode(phoneNumber);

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

  const handleBackToPhone = () => {
    setStep("phone");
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
        <Label htmlFor="phone" className="text-sm font-medium">
          Phone number
        </Label>
        <div className="phone-input-container">
          <Controller
            name="phone"
            control={control}
            render={({ field }) => (
              <PhoneInput
                id="phone"
                international
                defaultCountry="US"
                value={field.value}
                onChange={(value) => {
                  field.onChange(value);
                  if (errors.phone) {
                    clearErrors("phone");
                  }
                }}
                onBlur={field.onBlur}
                disabled={isLoading}
                className="flex h-11 w-full rounded-lg border-2 border-dark-border bg-dark-card px-3 py-2 text-sm transition-colors focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20 disabled:opacity-50"
                aria-invalid={!!errors.phone}
                aria-describedby={errors.phone ? "phone-error" : undefined}
              />
            )}
          />
        </div>
        {errors.phone && (
          <p id="phone-error" className="text-sm text-destructive" role="alert">
            {errors.phone.message}
          </p>
        )}
      </div>

      <Button
        type="submit"
        className="w-full h-11 text-sm font-medium"
        disabled={isLoading || !phoneValue}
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
