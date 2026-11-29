"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useFormStatus } from "react-dom";
import { setInviteSent } from "@/app/admin/actions";

export function CopyText({
  value,
  label = "Copy",
  markGuestId,
}: {
  value: string;
  label?: string;
  markGuestId?: string;
}) {
  const [copied, setCopied] = useState(false);
  const router = useRouter();

  async function copyValue() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
      if (markGuestId) {
        await setInviteSent(markGuestId, true);
        router.refresh();
      }
    } catch {
      setCopied(false);
    }
  }

  return (
    <button
      type="button"
      onClick={copyValue}
      className="rounded-md border border-zinc-300 px-3 py-1.5 text-sm hover:bg-zinc-50"
    >
      {copied ? "Copied" : label}
    </button>
  );
}

export function ConfirmSubmit({
  label,
  confirmLabel,
  pendingLabel = "Working…",
  className,
}: {
  label: string;
  confirmLabel: string;
  pendingLabel?: string;
  className?: string;
}) {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className={`disabled:opacity-60 ${className ?? ""}`}
      onClick={(event) => {
        if (pending) {
          event.preventDefault();
          return;
        }
        if (!window.confirm(confirmLabel)) {
          event.preventDefault();
        }
      }}
    >
      {pending ? pendingLabel : label}
    </button>
  );
}
