"use client";

import { useLocale } from "next-intl";
import { useRouter, usePathname } from "@/navigation";
import { locales, localeNames, localeFlags } from "@/i18n/config";
import type { Locale } from "@/i18n/config";
import { useTransition, useState, useRef, useEffect } from "react";
import { Globe, CaretDown, Check } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";

export function LanguageSwitcher() {
  const locale = useLocale() as Locale;
  const router = useRouter();
  const pathname = usePathname();
  const [isPending, startTransition] = useTransition();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const handleChange = (newLocale: Locale) => {
    setIsOpen(false);
    startTransition(() => {
      router.replace(pathname, { locale: newLocale });
    });
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative inline-block" ref={dropdownRef}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        disabled={isPending}
        className={cn(
          "flex items-center gap-2 pl-3 pr-3 py-2 rounded-lg",
          "bg-dark-card/80 backdrop-blur-sm",
          "border-2 border-dark-border",
          "text-sm font-mono font-medium",
          "transition-all duration-300",
          "hover:border-primary/50",
          "focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary",
          "disabled:opacity-50 disabled:cursor-not-allowed",
          "cursor-pointer"
        )}
        aria-label="Change language"
        aria-expanded={isOpen}
        aria-haspopup="true"
      >
        <Globe className="w-4 h-4 text-muted-foreground" aria-hidden="true" />
        <span className="text-foreground">
          {localeFlags[locale]} {localeNames[locale]}
        </span>
        <CaretDown
          className={cn(
            "w-4 h-4 text-muted-foreground transition-transform",
            isOpen && "rotate-180"
          )}
          aria-hidden="true"
        />
      </button>

      {isOpen && (
        <div
          className={cn(
            "absolute right-0 mt-2 w-56 py-1 rounded-lg shadow-lg",
            "bg-dark-card/95 backdrop-blur-md",
            "border-2 border-primary/20",
            "animate-in fade-in-0 zoom-in-95 duration-200",
            "z-50"
          )}
          role="menu"
          aria-orientation="vertical"
        >
          {locales.map((loc) => (
            <button
              key={loc}
              type="button"
              onClick={() => handleChange(loc)}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-2.5",
                "text-sm font-mono font-medium text-left",
                "transition-colors duration-200",
                "hover:bg-primary/10",
                locale === loc ? "bg-primary/5 text-primary" : "text-foreground"
              )}
              role="menuitem"
            >
              <span className="text-lg">{localeFlags[loc]}</span>
              <span className="flex-1">{localeNames[loc]}</span>
              {locale === loc && (
                <Check className="w-4 h-4 text-primary" aria-hidden="true" />
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
