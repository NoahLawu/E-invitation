"use client";

import { InvitationSection } from "@/components/invitation/InvitationSection";
import { fillCoverGreeting, formatWeddingWhen } from "@/lib/site-settings";

type CoverProps = {
  guestName: string;
  brideName: string;
  groomName: string;
  weddingAt?: string;
  greeting: string;
  opened: boolean;
  onOpen: () => void;
  image: string;
  video?: string;
};

export function Cover({
  guestName,
  brideName,
  groomName,
  weddingAt,
  greeting,
  opened,
  onOpen,
  image,
  video,
}: CoverProps) {
  const when = weddingAt ? formatWeddingWhen(weddingAt, false, "en-GB") : null;
  const line = fillCoverGreeting(greeting, guestName);
  return (
    <InvitationSection
      image={image}
      video={video}
      mediaAlt=""
      priority
      cropBottom
    >
      <p className="text-xs tracking-[0.35em] text-white/80 uppercase">
        The wedding of
      </p>
      <h1 className="font-display mt-6 text-5xl leading-tight text-white">
        {brideName}
        <span className="mt-2 block text-2xl font-normal text-white italic">
          &amp;
        </span>
        {groomName}
      </h1>
      <p className="mt-10 max-w-xs rounded-2xl bg-zinc-200/55 px-4 py-2.5 text-sm font-medium leading-relaxed text-[#3f3a34] shadow-sm">
        Dear {guestName},
        <br />
        {line}
      </p>
      {when ? (
        <p className="mt-4 text-xs tracking-wide text-white/90">{when}</p>
      ) : null}
      {opened ? (
        <p className="mt-12 animate-bounce text-xs tracking-[0.3em] text-white uppercase">
          Swipe up
        </p>
      ) : (
        <button
          type="button"
          onClick={onOpen}
          className="mt-12 min-h-12 rounded-full bg-accent px-8 text-sm tracking-wide text-white transition-opacity hover:opacity-90"
        >
          Open Invitation
        </button>
      )}
    </InvitationSection>
  );
}
