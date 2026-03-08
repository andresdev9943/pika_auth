"use client";

import React, { useState, useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { CircleNotch, ArrowLeft } from "@phosphor-icons/react";
import { toast } from "sonner";
import { CodeVerificationInput } from "./CodeVerificationInput";
import PhoneInput from "react-phone-number-input";
import "react-phone-number-input/style.css";
import { phoneSchema, type PhoneFormData } from "@/schemas/auth";
import { useSendPhoneCode, useVerifyPhoneCode } from "@/hooks";
import { useTranslations } from "next-intl";

type PhoneAuthStep = "phone" | "code";

export const PhoneAuthForm: React.FC = () => {
  const [step, setStep] = useState<PhoneAuthStep>("phone");
  const [phoneNumber, setPhoneNumber] = useState<string>("");
  const [resendCountdown, setResendCountdown] = useState(0);
  const [verificationError, setVerificationError] = useState<string | null>(
    null
  );

  const sendCodeMutation = useSendPhoneCode();
  const verifyCodeMutation = useVerifyPhoneCode();
  const t = useTranslations("auth");
  const tCommon = useTranslations("common");
  const tVerification = useTranslations("verification");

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

  const handleSendCode = async (data: PhoneFormData) => {
    setPhoneNumber(data.phone);

    sendCodeMutation.mutate(data.phone, {
      onSuccess: (response) => {
        if (response.success) {
          setStep("code");
          setResendCountdown(30);
          toast.success(t("verificationCodeSent"));
        } else {
          const errorMessage = response.error?.message || t("failedToSendCode");
          setFormError("phone", { message: errorMessage });
          toast.error(errorMessage);
        }
      },
      onError: () => {
        const errorMessage = tCommon("unexpectedError");
        setFormError("phone", { message: errorMessage });
        toast.error(errorMessage);
      },
    });
  };

  const handleVerifyCode = async (code: string) => {
    setVerificationError(null);

    verifyCodeMutation.mutate(
      { phoneNumber, code },
      {
        onSuccess: (response) => {
          if (!response.success) {
            const errorMessage =
              response.error?.message || t("invalidVerificationCode");
            setVerificationError(errorMessage);
            toast.error(errorMessage);
          }
        },
        onError: () => {
          const errorMessage = tCommon("unexpectedError");
          setVerificationError(errorMessage);
          toast.error(errorMessage);
        },
      }
    );
  };

  const handleResendCode = async () => {
    if (resendCountdown > 0) return;

    sendCodeMutation.mutate(phoneNumber, {
      onSuccess: (response) => {
        if (response.success) {
          setResendCountdown(30);
          toast.success(t("codeResent"));
        } else {
          const errorMessage =
            response.error?.message || t("failedToResendCode");
          toast.error(errorMessage);
        }
      },
      onError: () => {
        toast.error(tCommon("unexpectedError"));
      },
    });
  };

  const handleBackToPhone = () => {
    setStep("phone");
    setVerificationError(null);
  };

  if (step === "code") {
    return (
      <div
        className="space-y-6 animate-fade-in-up"
        role="form"
        aria-label={t("phoneVerificationCodeInput")}
      >
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon-sm"
              onClick={handleBackToPhone}
              disabled={isLoading}
              aria-label={t("goBackToPhoneInput")}
              className="hover:bg-primary/10 hover:text-primary"
            >
              <ArrowLeft aria-hidden="true" />
            </Button>
            <div>
              <h3
                className="text-lg font-semibold font-mono text-primary"
                id="verify-phone-heading"
              >
                {t("verifyPhone")}
              </h3>
              <p
                className="text-xs text-muted-foreground font-mono"
                id="verify-phone-description"
              >
                {t("enterCodeSentTo", { contact: phoneNumber })}
              </p>
            </div>
          </div>
        </div>

        <CodeVerificationInput
          onComplete={handleVerifyCode}
          disabled={isLoading}
          error={verificationError}
          autoFocus
          ariaLabelledBy="verify-phone-heading"
          ariaDescribedBy="verify-phone-description"
        />

        <div className="text-center" role="status" aria-live="polite">
          {resendCountdown > 0 ? (
            <p className="text-sm text-muted-foreground font-mono">
              {t("resendCodeIn")}{" "}
              <span
                className="text-primary font-bold"
                aria-label={`${resendCountdown} ${tCommon("seconds", { count: resendCountdown })}`}
              >
                {t("seconds", { count: resendCountdown })}
              </span>
            </p>
          ) : (
            <Button
              variant="link"
              onClick={handleResendCode}
              disabled={isLoading}
              className="text-primary hover:text-primary/80 font-mono"
              aria-label={t("resendVerificationCode")}
            >
              {t("resendCode")}
            </Button>
          )}
        </div>

        {isLoading && (
          <div
            className="flex justify-center"
            role="status"
            aria-live="polite"
            aria-label={t("verifyingCode")}
          >
            <CircleNotch
              className="animate-spin text-primary"
              size={24}
              aria-hidden="true"
            />
            <span className="sr-only">{tCommon("verifying")}</span>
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
      aria-label={t("signInWithPhone")}
    >
      <div className="space-y-2">
        <Label htmlFor="phone" className="text-sm font-medium">
          {t("phoneNumber")}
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
                className="flex h-12 w-full rounded-lg border-2 border-dark-border bg-dark-card/80 backdrop-blur-sm px-3 py-2 text-sm transition-all duration-300 hover:border-primary/50 focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/30 disabled:opacity-50"
                aria-invalid={!!errors.phone}
                aria-describedby={errors.phone ? "phone-error" : undefined}
                aria-required="true"
              />
            )}
          />
        </div>
        {errors.phone && (
          <p
            id="phone-error"
            className="text-sm text-destructive font-mono animate-shake"
            role="alert"
            aria-live="polite"
          >
            {errors.phone.message}
          </p>
        )}
      </div>

      <Button
        type="submit"
        className="w-full h-12 text-sm font-medium font-mono"
        disabled={isLoading || !phoneValue}
        aria-label={
          isLoading ? t("sendingVerificationCode") : t("sendVerificationCode")
        }
      >
        {isLoading ? (
          <>
            <CircleNotch
              className="animate-spin text-primary-foreground"
              size={20}
              aria-hidden="true"
            />
            <span>{tCommon("sending")}</span>
          </>
        ) : (
          t("sendVerificationCode")
        )}
      </Button>
    </form>
  );
};
