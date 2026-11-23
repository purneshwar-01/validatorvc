"use client";

import * as React from "react";
import { Turnstile } from "@marsidev/react-turnstile";
import { useTheme } from "next-themes";

interface TurnstileWidgetProps {
  onSuccess: (token: string) => void;
  onError?: (error?: unknown) => void;
  onExpire?: () => void;
  className?: string;
}

export function TurnstileWidget({
  onSuccess,
  onError,
  onExpire,
  className,
}: TurnstileWidgetProps) {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

  React.useEffect(() => {
    setMounted(true);
  }, []);

  // Graceful fallback for local development or when site key is not configured
  React.useEffect(() => {
    if (!siteKey && process.env.NODE_ENV !== "production") {
      onSuccess("mock-turnstile-token");
    }
  }, [siteKey, onSuccess]);

  const handleTurnstileError = React.useCallback((err?: unknown) => {
    if (onError) onError(err);
    if (typeof window !== "undefined" && (window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1")) {
      onSuccess("mock-turnstile-token");
    }
  }, [onError, onSuccess]);

  if (!mounted || !siteKey) {
    return null;
  }

  return (
    <div className={className ?? "empty:hidden"}>
      <Turnstile
        siteKey={siteKey}
        options={{
          theme: resolvedTheme === "dark" ? "dark" : "light",
          size: "flexible",
          appearance: "interaction-only",
        }}
        onSuccess={onSuccess}
        onError={handleTurnstileError}
        onExpire={onExpire}
      />
    </div>
  );
}
