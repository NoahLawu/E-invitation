"use client";

import { FormEvent, useRef, useState } from "react";
import { submitRsvp } from "@/app/invite/actions";
import { InvitationSection } from "@/components/invitation/InvitationSection";
import { useSectionShown } from "@/components/invitation/line-fade";
import { useInviteBusy } from "@/components/invitation/InviteBusy";
import { useToast } from "@/components/ui/Toast";
import { formatWeddingWhen, rsvpWindowState } from "@/lib/site-settings";
import type { RsvpStatus } from "@/lib/types";

type RsvpSectionProps = {
  guestName: string;
  guestToken?: string;
  rsvpStatus?: RsvpStatus;
  rsvpCount?: number | null;
  invitedCount?: number;
  rsvpOpensAt?: string;
  rsvpClosesAt?: string;
  rsvpEditable?: boolean;
};

export function RsvpSection({
  guestName,
  guestToken,
  rsvpStatus = "pending",
  rsvpCount,
  invitedCount = 1,
  rsvpOpensAt = "",
  rsvpClosesAt = "",
  rsvpEditable = true,
}: RsvpSectionProps) {
  const windowState = rsvpWindowState(rsvpOpensAt, rsvpClosesAt);
  const defaultName = guestName === "Guest" ? "" : guestName;
  const [name, setName] = useState(defaultName);
  const [attending, setAttending] = useState<"yes" | "no">(
    rsvpStatus === "no" ? "no" : "yes",
  );
  const maxGuests = Math.max(1, invitedCount);
  const [guests, setGuests] = useState(() => {
    const saved = rsvpCount && rsvpCount > 0 ? rsvpCount : 1;
    return String(Math.min(maxGuests, Math.max(1, saved)));
  });
  const [saved, setSaved] = useState(rsvpStatus !== "pending");
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const toast = useToast();
  const setBusy = useInviteBusy();
  const copyRef = useRef<HTMLDivElement>(null);
  const shown = useSectionShown(copyRef);

  function setGuestCount(count: number) {
    const next = Math.min(maxGuests, Math.max(1, count));
    setGuests(String(next));
  }

  function onGuestsChange(value: string) {
    const digits = value.replace(/\D/g, "");
    if (!digits) {
      setGuests("");
      return;
    }
    setGuestCount(Number(digits));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    if (attending === "yes" && Number(guests) < 1) {
      const message = "Minimum attend is 1 person.";
      setError(message);
      toast({ tone: "error", message });
      return;
    }
    if (attending === "yes" && Number(guests) > invitedCount) {
      const message = `Maximum guest is ${invitedCount} person.`;
      setError(message);
      toast({ tone: "error", message });
      return;
    }
    setPending(true);
    setBusy(true);
    try {
      const result = await submitRsvp(new FormData(event.currentTarget));
      if (!result.ok) {
        const message = result.error ?? "Could not send RSVP.";
        setError(message);
        toast({ tone: "error", message });
        return;
      }
      setSaved(true);
      toast("RSVP saved.");
    } finally {
      setPending(false);
      setBusy(false);
    }
  }

  return (
    <InvitationSection section="rsvp" mediaAlt="">
      <div
        ref={copyRef}
        className={`flex w-full flex-col items-center ${shown ? "page-wipe is-shown" : "page-wipe"}`}
      >
      <p className="text-xs tracking-[0.3em] text-white uppercase">RSVP</p>
      <h2 className="font-display mt-3 text-3xl text-white">Will you join us?</h2>
      {windowState === "soon" ? (
        <p className="mt-5 max-w-xs text-sm text-muted">
          RSVP opens {formatWeddingWhen(rsvpOpensAt) ?? "soon"}.
        </p>
      ) : windowState === "closed" ? (
        <p className="mt-5 max-w-xs text-sm text-muted">
          RSVP closed{rsvpClosesAt ? ` ${formatWeddingWhen(rsvpClosesAt)}` : ""}.
        </p>
      ) : !guestToken ? (
        <p className="mt-5 max-w-xs text-sm text-white">
          Open your personal invite link to send an RSVP.
        </p>
      ) : saved && !rsvpEditable ? (
        <p className="mt-5 max-w-xs text-sm text-muted">
          Saved: {attending === "yes" ? "attending" : "cannot attend"}
          {attending === "yes" ? ` · ${guests}` : ""}
        </p>
      ) : (
        <form
          className="mt-5 w-full space-y-3 text-left"
          onSubmit={handleSubmit}
        >
          <input type="hidden" name="token" value={guestToken} />
          <input type="hidden" name="attending" value={attending} />
          <label className="block">
            <span className="sr-only">Name</span>
            <input
              name="name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Your name"
              autoComplete="name"
              required
              className="min-h-11 w-full rounded-xl border border-line bg-card/90 px-3 text-base outline-none"
            />
          </label>
          <div className="space-y-2 text-sm text-white">
            <p>Attend</p>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setAttending("yes")}
                className={`min-h-11 w-full rounded-xl border text-sm ${
                  attending === "yes"
                    ? "border-accent bg-accent text-white"
                    : "border-white/60 bg-transparent text-white"
                }`}
              >
                Yes
              </button>
              <button
                type="button"
                onClick={() => setAttending("no")}
                className={`min-h-11 w-full rounded-xl border text-sm ${
                  attending === "no"
                    ? "border-accent bg-accent text-white"
                    : "border-white/60 bg-transparent text-white"
                }`}
              >
                No
              </button>
            </div>
          </div>
          {attending === "yes" ? (
            <div className="flex items-center justify-between rounded-xl border border-line bg-card/90 px-3 py-2 text-sm">
              <label htmlFor="rsvp-guests">Guests</label>
              <div className="flex items-center gap-1">
                <input
                  id="rsvp-guests"
                  name="guests"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  value={guests}
                  onChange={(event) => onGuestsChange(event.target.value)}
                  aria-valuemin={1}
                  aria-valuemax={maxGuests}
                  className="w-10 bg-transparent text-right text-base text-foreground outline-none"
                />
                <div className="flex flex-col">
                  <button
                    type="button"
                    aria-label="Add guest"
                    disabled={Number(guests) >= maxGuests}
                    onClick={() => setGuestCount(Number(guests) + 1)}
                    className="flex h-6 w-7 items-center justify-center text-foreground disabled:opacity-30"
                  >
                    <svg viewBox="0 0 12 8" className="h-2 w-3" aria-hidden="true">
                      <path d="M1 6.5 6 1.5 11 6.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    aria-label="Subtract guest"
                    disabled={!guests || Number(guests) <= 1}
                    onClick={() => setGuestCount(Number(guests) - 1)}
                    className="flex h-6 w-7 items-center justify-center text-foreground disabled:opacity-30"
                  >
                    <svg viewBox="0 0 12 8" className="h-2 w-3" aria-hidden="true">
                      <path d="M1 1.5 6 6.5 11 1.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <input type="hidden" name="guests" value={0} />
          )}
          <button
            type="submit"
            disabled={pending}
            className="min-h-11 w-full rounded-full bg-accent text-sm tracking-wide text-white disabled:opacity-60"
          >
            {pending ? "Saving…" : saved ? "Update RSVP" : "Send RSVP"}
          </button>
        </form>
      )}
      {error ? <p className="mt-3 text-sm text-white">{error}</p> : null}
      </div>
    </InvitationSection>
  );
}
