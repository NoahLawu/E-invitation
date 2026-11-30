"use client";

import { useRef } from "react";
import { InvitationSection } from "@/components/invitation/InvitationSection";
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
  const href = /^https?:\/\//i.test(registry.url.trim()) ? registry.url.trim() : "";
  const buttonClass =
    "mt-8 inline-flex min-h-12 items-center rounded-full bg-accent px-8 text-sm tracking-wide text-white";
  const content = (
    <>
      <p className="text-xs tracking-[0.3em] text-white uppercase">
        Wedding gift
      </p>
      <h2 className="font-display mt-3 text-3xl text-white">{registry.label}</h2>
      <p className="mt-2 max-w-xs text-center text-sm leading-relaxed text-white">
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
    </>
  );

  return (
    <InvitationSection section="registry" mediaAlt="">
      <div
        ref={copyRef}
        className={`flex w-full flex-col items-center ${fade.className}`}
        style={fade.style}
      >
        {registry.image ? (
          <div className="relative max-w-full">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={registry.image}
              alt=""
              className="block h-auto max-h-[84dvh] w-auto max-w-full border-0"
            />
            <div
              className="absolute inset-0 bg-background"
              style={{ opacity: tint }}
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center px-4 py-10">
              {content}
            </div>
          </div>
        ) : (
          content
        )}
      </div>
    </InvitationSection>
  );
}
