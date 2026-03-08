import { defineRouting } from "next-intl/routing";
import { createNavigation } from "next-intl/navigation";

export const routing = defineRouting({
  locales: ["en-US", "es-ES", "fr-FR", "zh-CN"],
  defaultLocale: "en-US",
});

export const { Link, redirect, usePathname, useRouter } =
  createNavigation(routing);
