"use client";

import { useRef } from "react";
import { InvitationSection } from "@/components/invitation/InvitationSection";
import { useInviteVisuals } from "@/components/invitation/InviteVisualsContext";
import { lineFade, useSectionShown } from "@/components/invitation/line-fade";
import type { SiteSettings } from "@/lib/site-settings";

export function RegistrySection({
  registry,
  tint,
}: {
  registry: SiteSettings["registry"];
  tint: number;
}) {
  const copyRef = useRef<HTMLDivElement>(null);
  const fade = lineFade(useSectionShown(copyRef), 0);
  const visuals = useInviteVisuals();
  const photo = registry.image || visuals?.backdrops.registry.image || "";
  const href = /^https?:\/\//i.test(registry.url.trim()) ? registry.url.trim() : "";
  const buttonClass =
    "mt-8 inline-flex min-h-12 items-center rounded-full bg-accent px-8 text-sm tracking-wide text-white";
  const titles = (
    <div className="flex flex-col items-center">
      <p className="text-xs tracking-[0.3em] text-white uppercase">
        Wedding gift
      </p>
      <h2 className="font-display mt-3 text-3xl text-white">{registry.label}</h2>
    </div>
  );
  const details = (
    <div className="flex flex-col items-center">
      <p className="max-w-xs text-center text-sm leading-relaxed text-white">
        {registry.note}
      </p>
      {href ? (
        <a
          href={href}
          target="_blank"
          rel="noreferrer"
          className={buttonClass}
        >
          Open Wedding Registry
        </a>
      ) : (
        <span className={buttonClass}>Open Wedding Registry</span>
      )}
    </div>
  );

  return (
    <InvitationSection section="registry" image="" video="" mediaAlt="">
      <div
        ref={copyRef}
        className={`flex w-full flex-col items-center ${fade.className}`}
        style={fade.style}
      >
        {photo ? (
          <div className="relative h-[564px] w-[333px] max-h-[84dvh] max-w-full">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={photo}
              alt=""
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div
              className="absolute inset-0 bg-background"
              style={{ opacity: tint }}
            />
            <div className="absolute inset-0 flex flex-col items-center px-4 pb-8">
              <div className="mt-[14rem]">{titles}</div>
              <div className="mt-16">{details}</div>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center">
            {titles}
            <div className="mt-16">{details}</div>
          </div>
        )}
      </div>
    </InvitationSection>
  );
}
