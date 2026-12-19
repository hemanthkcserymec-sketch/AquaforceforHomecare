import type React from "react";

export function isUnifiedPromecHost(): boolean {
  if (typeof window === "undefined") return false;
  return (
    window.location.hostname.includes("promectools.in") ||
    window.location.port === "4173"
  );
}

export function resolveMasterAccountUrl(): string {
  return "/account";
}

export function handleUnifiedPromecLinkClick(
  e: React.MouseEvent,
  href: string
): boolean {
  if (
    !href.startsWith("https://www.promectools.in") ||
    !isUnifiedPromecHost()
  ) {
    return false;
  }
  e.preventDefault();
  const relPath = href.replace("https://www.promectools.in", "") || "/";
  window.location.href = relPath;
  return true;
}

const ACCOUNT_RETURN_STORAGE_KEY = "promec_account_return_to";

export function resolveAccountReturnUrl(): string {
  if (typeof window === "undefined") return "/";

  try {
    if (document.referrer) {
      const refUrl = new URL(document.referrer);
      const isAccountPath =
        refUrl.pathname === "/account" ||
        refUrl.pathname.startsWith("/account/") ||
        refUrl.pathname === "/aquaforceforautocare/account" ||
        refUrl.pathname.startsWith("/aquaforceforautocare/account/") ||
        refUrl.pathname === "/aquaforceforgigworkers/account" ||
        refUrl.pathname.startsWith("/aquaforceforgigworkers/account/");
      const isAllowedHost =
        refUrl.hostname.includes("promectools.in") ||
        refUrl.hostname.includes("vercel.app") ||
        refUrl.hostname === "localhost" ||
        refUrl.hostname === "127.0.0.1";

      if (!isAccountPath && isAllowedHost) {
        const target =
          refUrl.origin === window.location.origin
            ? `${refUrl.pathname}${refUrl.search}` || "/"
            : `${refUrl.origin}${refUrl.pathname}${refUrl.search}`;
        sessionStorage.setItem(ACCOUNT_RETURN_STORAGE_KEY, target);
        return target;
      }
    }

    const saved = sessionStorage.getItem(ACCOUNT_RETURN_STORAGE_KEY);
    if (saved) return saved;
  } catch {
    // Ignore storage/URL parsing errors
  }

  return "/";
}
