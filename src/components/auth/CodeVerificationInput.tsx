"use client";

import React, {
  useState,
  useRef,
  useEffect,
  KeyboardEvent,
  ClipboardEvent,
} from "react";
import { cn } from "@/lib/utils";
import { useTranslations } from "next-intl";

interface CodeVerificationInputProps {
  length?: number;
  onComplete: (code: string) => void;
  disabled?: boolean;
  error?: string | null;
  autoFocus?: boolean;
  ariaLabelledBy?: string;
  ariaDescribedBy?: string;
}

export const CodeVerificationInput: React.FC<CodeVerificationInputProps> = ({
  length = 6,
  onComplete,
  disabled = false,
  error = null,
  autoFocus = false,
  ariaLabelledBy,
  ariaDescribedBy,
}) => {
  const [codes, setCodes] = useState<string[]>(Array(length).fill(""));
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
  const t = useTranslations("verification");

  useEffect(() => {
    if (autoFocus && inputRefs.current[0]) {
      inputRefs.current[0].focus();
    }
  }, [autoFocus]);

  const handleChange = (index: number, value: string) => {
    if (disabled) return;

    // Only allow digits
    const digit = value.replace(/[^0-9]/g, "");
    if (digit.length > 1) return;

    const newCodes = [...codes];
    newCodes[index] = digit;
    setCodes(newCodes);

    // Move to next input if digit entered
    if (digit && index < length - 1) {
      inputRefs.current[index + 1]?.focus();
    }

    // Call onComplete if all fields filled
    if (newCodes.every((code) => code !== "") && digit) {
      onComplete(newCodes.join(""));
    }
  };

  const handleKeyDown = (index: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (disabled) return;

    // Move to previous input on backspace if current is empty
    if (e.key === "Backspace" && !codes[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
      const newCodes = [...codes];
      newCodes[index - 1] = "";
      setCodes(newCodes);
    }

    // Move to next on arrow right
    if (e.key === "ArrowRight" && index < length - 1) {
      inputRefs.current[index + 1]?.focus();
    }

    // Move to previous on arrow left
    if (e.key === "ArrowLeft" && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: ClipboardEvent<HTMLInputElement>) => {
    if (disabled) return;

    e.preventDefault();
    const pastedData = e.clipboardData.getData("text").replace(/[^0-9]/g, "");

    if (pastedData.length === length) {
      const newCodes = pastedData.split("");
      setCodes(newCodes);
      inputRefs.current[length - 1]?.focus();
      onComplete(pastedData);
    } else if (pastedData.length > 0) {
      // Fill as many boxes as possible
      const newCodes = [...codes];
      const targetIndex = codes.findIndex((code) => code === "");
      const startIndex = targetIndex === -1 ? 0 : targetIndex;

      for (
        let i = 0;
        i < Math.min(pastedData.length, length - startIndex);
        i++
      ) {
        newCodes[startIndex + i] = pastedData[i];
      }

      setCodes(newCodes);
      const lastFilledIndex = Math.min(
        startIndex + pastedData.length - 1,
        length - 1
      );
      inputRefs.current[lastFilledIndex]?.focus();

      if (newCodes.every((code) => code !== "")) {
        onComplete(newCodes.join(""));
      }
    }
  };

  const handleFocus = (index: number) => {
    inputRefs.current[index]?.select();
  };

  const errorId = "code-verification-error";
  const describedBy =
    [ariaDescribedBy, error ? errorId : null].filter(Boolean).join(" ") ||
    undefined;

  return (
    <div className="space-y-2">
      <div
        className="flex gap-2 justify-center"
        role="group"
        aria-labelledby={ariaLabelledBy}
        aria-describedby={describedBy}
        aria-label={!ariaLabelledBy ? t("codeInputLabel") : undefined}
      >
        {codes.map((code, index) => (
          <input
            key={index}
            ref={(el) => {
              inputRefs.current[index] = el;
            }}
            type="text"
            inputMode="numeric"
            maxLength={1}
            value={code}
            onChange={(e) => handleChange(index, e.target.value)}
            onKeyDown={(e) => handleKeyDown(index, e)}
            onPaste={handlePaste}
            onFocus={() => handleFocus(index)}
            disabled={disabled}
            aria-label={t("codeLabel", { digit: index + 1, total: length })}
            aria-invalid={!!error}
            aria-required="true"
            autoComplete={index === 0 ? "one-time-code" : "off"}
            className={cn(
              "w-12 h-14 text-center text-xl font-mono font-bold rounded-lg border-2 transition-all duration-300",
              "bg-dark-card/80 text-foreground backdrop-blur-sm",
              "focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary focus:scale-105 focus:shadow-lg focus:shadow-primary/20",
              "disabled:opacity-50 disabled:cursor-not-allowed",
              error
                ? "border-destructive focus:ring-destructive focus:border-destructive animate-shake"
                : "border-dark-border hover:border-primary/50",
              code && !error && "border-primary/70 shadow-md shadow-primary/10"
            )}
          />
        ))}
      </div>
      {error && (
        <p
          id={errorId}
          className="text-sm text-destructive text-center font-mono"
          role="alert"
          aria-live="assertive"
        >
          {error}
        </p>
      )}
    </div>
  );
};
