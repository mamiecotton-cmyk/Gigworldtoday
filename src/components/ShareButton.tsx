"use client";

import { useState } from "react";

type Props = {
  url: string; // absolute URL or path (path is resolved against the current origin)
  title: string;
  text?: string;
  label?: string;
  className?: string;
};

export default function ShareButton({ url, title, text, label = "Share with a friend", className }: Props) {
  const [copied, setCopied] = useState(false);

  const onShare = async () => {
    const full = url.startsWith("http") ? url : `${window.location.origin}${url}`;
    try {
      if (navigator.share) {
        await navigator.share({ title, text, url: full });
        return;
      }
    } catch {
      // user cancelled the share sheet; fall through to copy only on real errors
      return;
    }
    try {
      await navigator.clipboard.writeText(full);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      window.prompt("Copy this link:", full);
    }
  };

  return (
    <button
      type="button"
      onClick={onShare}
      className={
        className ??
        "inline-flex items-center gap-2 border-2 border-amber-500 text-amber-700 font-semibold px-4 py-2 rounded-lg hover:bg-amber-50"
      }
    >
      {copied ? "Link copied!" : label}
    </button>
  );
}
