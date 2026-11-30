"use client";

import { useEffect, useRef, useState } from "react";
import { InvitationSection } from "@/components/invitation/InvitationSection";
import { lineFade, useSectionShown } from "@/components/invitation/line-fade";
import {
  countdownTarget,
  googleCalendarUrl,
  type InviteEventDetails,
} from "@/lib/site-settings";

export function CountdownSection({
  weddingAt,
  brideName,
  groomName,
  brideFullName,
  groomFullName,
  events,
}: {
  weddingAt: string;
  brideName: string;
  groomName: string;
  brideFullName: string;
  groomFullName: string;
  events: InviteEventDetails[];
}) {
  const remaining = useCountdown(weddingAt);
  const copyRef = useRef<HTMLDivElement>(null);
  const fade = lineFade(useSectionShown(copyRef), 0);
  const calendarUrl = googleCalendarUrl({
    brideName,
    groomName,
    brideFullName,
    groomFullName,
    weddingAt,
    events,
  });

  return (
    <InvitationSection section="countdown" mediaAlt="">
      <div
        ref={copyRef}
        className={`flex w-full flex-col items-center ${fade.className}`}
        style={fade.style}
      >
        <p className="text-xs tracking-[0.3em] text-white uppercase">Countdown</p>
        <div className="mt-6 grid w-full grid-cols-4 gap-2">
          <TimeBox value={remaining?.days ?? "--"} label="Days" />
          <TimeBox value={remaining?.hours ?? "--"} label="Hours" />
          <TimeBox value={remaining?.mins ?? "--"} label="Mins" />
          <TimeBox value={remaining?.secs ?? "--"} label="Secs" />
        </div>
        {calendarUrl ? (
          <a
            href={calendarUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-8 inline-flex min-h-8 shrink-0 items-center rounded-full bg-accent px-3 text-xs tracking-wide text-white"
          >
            Save the date
          </a>
        ) : null}
      </div>
    </InvitationSection>
  );
}

function useCountdown(weddingAt: string) {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    if (!weddingAt) {
      return;
    }
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, [weddingAt]);

  const target = countdownTarget(weddingAt);
  if (Number.isNaN(target)) {
    return null;
  }

  const diff = Math.max(0, target - now);
  return {
    days: String(Math.floor(diff / 86_400_000)),
    hours: String(Math.floor((diff / 3_600_000) % 24)).padStart(2, "0"),
    mins: String(Math.floor((diff / 60_000) % 60)).padStart(2, "0"),
    secs: String(Math.floor((diff / 1000) % 60)).padStart(2, "0"),
  };
}

function TimeBox({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-xl border border-line bg-card/90 px-2 py-4">
      <p className="font-display text-2xl font-light">{value}</p>
      <p className="mt-1 text-[10px] tracking-wider text-muted uppercase">
        {label}
      </p>
    </div>
  );
}
