"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";

interface CopyEmailButtonProps {
  email: string;
  dark?: boolean;
  className?: string;
}

export function CopyEmailButton({
  email,
  dark = false,
  className,
}: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      // Fallback: open mail client if clipboard permission is unavailable
      window.location.href = `mailto:${email}`;
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={copied ? `Copied ${email}` : `Copy email address ${email}`}
      className={cn(
        "group inline-flex items-center gap-3 border-b pb-1.5 text-left transition-colors duration-300 cursor-pointer",
        dark
          ? "border-obsidian-rule text-obsidian-ink hover:border-accent"
          : "border-rule-strong text-ink hover:border-accent",
        className
      )}
    >
      <span className="font-serif text-2xl sm:text-3xl tracking-tight">
        {email}
      </span>
      <span
        className={cn(
          "inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.08em] transition-colors",
          copied
            ? "text-accent"
            : dark
            ? "text-obsidian-muted group-hover:text-obsidian-ink"
            : "text-ink-tertiary group-hover:text-ink"
        )}
      >
        {copied ? (
          <>
            <Check className="h-3.5 w-3.5" aria-hidden="true" />
            Copied
          </>
        ) : (
          <>
            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
            Copy
          </>
        )}
      </span>
    </button>
  );
}
