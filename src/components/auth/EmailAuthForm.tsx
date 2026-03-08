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
import { useTranslations } from "next-intl";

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
  const t = useTranslations("auth");
  const tCommon = useTranslations("common");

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
          toast.success(t("verificationCodeSentEmail"));
        } else {
          const errorMessage = response.error?.message || t("failedToSendCode");
          setFormError("email", { message: errorMessage });
          toast.error(errorMessage);
        }
      },
      onError: () => {
        const errorMessage = tCommon("unexpectedError");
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

    sendCodeMutation.mutate(email, {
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

  const handleBackToEmail = () => {
    setStep("email");
    setVerificationError(null);
  };

  if (step === "code") {
    return (
      <div
        className="space-y-6 animate-fade-in-up"
        role="form"
        aria-label={t("emailVerificationCodeInput")}
      >
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon-sm"
              onClick={handleBackToEmail}
              disabled={isLoading}
              aria-label={t("goBackToEmailInput")}
              className="hover:bg-primary/10 hover:text-primary"
            >
              <ArrowLeft aria-hidden="true" />
            </Button>
            <div>
              <h3
                className="text-lg font-semibold font-mono text-primary"
                id="verify-email-heading"
              >
                {t("verifyEmail")}
              </h3>
              <p
                className="text-xs text-muted-foreground font-mono"
                id="verify-email-description"
              >
                {t("enterCodeSentTo", { contact: email })}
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
      aria-label={t("signInWithEmail")}
    >
      <div className="space-y-2">
        <Label htmlFor="email" className="text-sm font-medium">
          {t("emailAddress")}
        </Label>
        <Input
          id="email"
          type="email"
          placeholder={t("emailPlaceholder")}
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
