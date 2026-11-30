"use client";

import { useEffect, useRef, useState, type ReactNode, Fragment } from "react";
import { ClosingSection } from "@/components/invitation/ClosingSection";
import { CommentsSection } from "@/components/invitation/CommentsSection";
import { CountdownSection } from "@/components/invitation/CountdownSection";
import { CoupleSection } from "@/components/invitation/CoupleSection";
import { Cover } from "@/components/invitation/Cover";
import { DressCodeSection } from "@/components/invitation/DressCodeSection";
import { EventsSection } from "@/components/invitation/EventsSection";
import { FaqSection } from "@/components/invitation/FaqSection";
import { GallerySection } from "@/components/invitation/GallerySection";
import { GiftSection } from "@/components/invitation/GiftSection";
import { InstagramSection } from "@/components/invitation/InstagramSection";
import { InviteBusyProvider } from "@/components/invitation/InviteBusy";
import { InviteVisualsProvider } from "@/components/invitation/InviteVisualsContext";
import { LiveStreamSection } from "@/components/invitation/LiveStreamSection";
import { LocationSection } from "@/components/invitation/LocationSection";
import { SharedSectionVideo } from "@/components/invitation/MediaBackdrop";
import { SectionPager, type SectionPagerHandle } from "@/components/invitation/SectionPager";
import { SectionMenu } from "@/components/invitation/SectionMenu";
import { LoveStorySection } from "@/components/invitation/LoveStorySection";
import {
  MusicToggle,
  type MusicToggleHandle,
} from "@/components/invitation/MusicToggle";
import { ParentsSection } from "@/components/invitation/ParentsSection";
import {
  BrideDetailSection,
  GroomDetailSection,
} from "@/components/invitation/PersonDetailSection";
import { QrSection } from "@/components/invitation/QrSection";
import { RegistrySection } from "@/components/invitation/RegistrySection";
import { RsvpSection } from "@/components/invitation/RsvpSection";
import { RundownSection } from "@/components/invitation/RundownSection";
import { StaySection } from "@/components/invitation/StaySection";
import { VerseSection } from "@/components/invitation/VerseSection";
import { WeddingPartySection } from "@/components/invitation/WeddingPartySection";
import type { GuestbookComment, InviteEvent, RsvpStatus } from "@/lib/types";
import { inviteVisuals } from "@/lib/invite-visuals";
import {
  eventsForInvite,
  inviteThemeStyle,
  isSectionVisible,
  orderedInviteSections,
  inviteSectionLabel,
  type InviteSectionId,
  type SiteSettings,
} from "@/lib/site-settings";

type InvitationShellProps = {
  guestName: string;
  guestToken?: string;
  inviteUrl?: string;
  rsvpStatus?: RsvpStatus;
  rsvpCount?: number | null;
  invitedCount?: number;
  invitedTo?: InviteEvent;
  doorCode?: string;
  comments?: Pick<GuestbookComment, "id" | "name" | "message">[];
  settings: SiteSettings;
};

export function InvitationShell({
  guestName,
  guestToken,
  inviteUrl,
  rsvpStatus = "pending",
  rsvpCount,
  invitedCount = 1,
  invitedTo = "both",
  doorCode,
  comments = [],
  settings,
}: InvitationShellProps) {
  const [opened, setOpened] = useState(false);
  const [soundtrackOn, setSoundtrackOn] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [pageIndex, setPageIndex] = useState(0);
  const musicRef = useRef<MusicToggleHandle>(null);
  const soundtrackRef = useRef<HTMLVideoElement>(null);
  const shellRef = useRef<HTMLDivElement>(null);
  const pagerRef = useRef<SectionPagerHandle>(null);
  const soundtrackStarted = useRef(false);
  const pendingPage = useRef<number | null>(null);
  const visuals = inviteVisuals(settings);

  useEffect(() => {
    const urls = [
      visuals.backdrops.bride.image,
      visuals.backdrops.groom.image,
    ].filter(Boolean);
    for (const url of urls) {
      const image = new Image();
      image.decoding = "sync";
      image.src = url;
      void image.decode?.().catch(() => undefined);
    }
  }, [visuals.backdrops.bride.image, visuals.backdrops.groom.image]);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("invite-locked");
    document.body.classList.add("invite-locked");

    function pin() {
      const viewport = window.visualViewport;
      const top = viewport?.offsetTop ?? 0;
      const left = viewport?.offsetLeft ?? 0;
      if (
        window.scrollX !== 0 ||
        window.scrollY !== 0 ||
        root.scrollTop !== 0 ||
        document.body.scrollTop !== 0
      ) {
        window.scrollTo(0, 0);
        root.scrollTop = 0;
        document.body.scrollTop = 0;
      }
      if (viewport) {
        root.style.setProperty("--invite-h", `${viewport.height}px`);
      }
      const shell = shellRef.current;
      if (!shell) {
        return;
      }
      shell.style.transform =
        top || left ? `translate3d(${left}px, ${top}px, 0)` : "";
    }

    function onFocusIn(event: FocusEvent) {
      const target = event.target;
      if (
        !(target instanceof HTMLInputElement) &&
        !(target instanceof HTMLTextAreaElement)
      ) {
        return;
      }
      pin();
      window.setTimeout(pin, 50);
      window.setTimeout(pin, 150);
      window.setTimeout(pin, 400);
    }

    pin();
    document.addEventListener("focusin", onFocusIn);
    window.addEventListener("scroll", pin);
    window.visualViewport?.addEventListener("scroll", pin);
    window.visualViewport?.addEventListener("resize", pin);
    return () => {
      root.classList.remove("invite-locked");
      document.body.classList.remove("invite-locked");
      root.style.removeProperty("--invite-h");
      document.removeEventListener("focusin", onFocusIn);
      window.removeEventListener("scroll", pin);
      window.visualViewport?.removeEventListener("scroll", pin);
      window.visualViewport?.removeEventListener("resize", pin);
      if (shellRef.current) {
        shellRef.current.style.transform = "";
      }
    };
  }, []);

  useEffect(() => {
    if (!opened || pendingPage.current == null) {
      return;
    }
    const index = pendingPage.current;
    pendingPage.current = null;
    pagerRef.current?.goTo(index);
  }, [opened]);

  const menuItems = orderedInviteSections(settings)
    .filter((id) => isSectionVisible(settings, id) && (id !== "qr" || inviteUrl))
    .map((id, index) => ({
      index: index + 1,
      id,
      label: inviteSectionLabel(id),
    }))
    .filter((item) => item.id !== "closing")
    .map(({ index, label }) => ({ index, label }));

  function openPage(index: number) {
    setMenuOpen(false);
    if (!opened) {
      pendingPage.current = index;
      setOpened(true);
      musicRef.current?.prime();
      return;
    }
    pagerRef.current?.goTo(index);
  }
  const couple = settings.couple;
  const copy = settings.copy;

  function renderSection(id: InviteSectionId): ReactNode {
    if (!isSectionVisible(settings, id)) {
      return null;
    }

    switch (id) {
      case "qr":
        return inviteUrl ? (
          <QrSection
            guestName={guestName}
            inviteUrl={inviteUrl}
            doorCode={doorCode}
          />
        ) : null;
      case "couple":
        return (
          <CoupleSection
            brideName={couple.brideName}
            groomName={couple.groomName}
            bridePhoto={visuals.bride}
            groomPhoto={visuals.groom}
          />
        );
      case "verse":
        return <VerseSection verse={copy.verse} />;
      case "parents":
        return <ParentsSection families={copy.families} />;
      case "countdown":
        return (
          <CountdownSection
            weddingAt={couple.weddingAt}
            brideName={couple.brideName}
            groomName={couple.groomName}
            brideFullName={couple.brideFullName}
            groomFullName={couple.groomFullName}
            events={eventsForInvite(settings.events, invitedTo)}
          />
        );
      case "bride":
        return (
          <BrideDetailSection
            person={{
              role: "The bride",
              name: couple.brideName,
              fullName: couple.brideFullName,
              parents: couple.brideParents,
              instagram: couple.brideInstagram,
            }}
          />
        );
      case "groom":
        return (
          <GroomDetailSection
            person={{
              role: "The groom",
              name: couple.groomName,
              fullName: couple.groomFullName,
              parents: couple.groomParents,
              instagram: couple.groomInstagram,
            }}
          />
        );
      case "loveStory":
        return (
          <LoveStorySection
            beats={copy.loveStory}
            photos={visuals.story}
          />
        );
      case "weddingParty":
        return (
          <WeddingPartySection
            party={copy.weddingParty}
            portraits={visuals.party}
          />
        );
      case "events":
        return <EventsSection invitedTo={invitedTo} events={settings.events} />;
      case "location":
        return (
          <LocationSection invitedTo={invitedTo} events={settings.events} />
        );
      case "rundown":
        return <RundownSection items={copy.rundown} />;
      case "dressCode":
        return (
          <DressCodeSection
            dressCode={settings.dressCode}
            tint={settings.backdropTint}
          />
        );
      case "stay":
        return <StaySection stay={copy.stay} />;
      case "liveStream":
        return <LiveStreamSection liveStream={copy.liveStream} />;
      case "instagram":
        return <InstagramSection instagram={copy.instagram} />;
      case "rsvp":
        return (
          <RsvpSection
            guestName={guestName}
            guestToken={guestToken}
            rsvpStatus={rsvpStatus}
            rsvpCount={rsvpCount}
            invitedCount={invitedCount}
            rsvpOpensAt={settings.rsvpOpensAt}
            rsvpClosesAt={settings.rsvpClosesAt}
            rsvpEditable={settings.rsvpEditable}
          />
        );
      case "gallery":
        return <GallerySection photos={visuals.gallery} />;
      case "gifts":
        return (
          <GiftSection
            accounts={settings.bankAccounts}
            title={settings.giftCopy.title}
            note={settings.giftCopy.note}
          />
        );
      case "registry":
        return (
          <RegistrySection
            registry={settings.registry}
            tint={settings.backdropTint}
          />
        );
      case "faq":
        return <FaqSection faq={settings.faq} />;
      case "comments":
        return (
          <CommentsSection
            guestName={guestName}
            guestToken={guestToken}
            comments={comments}
          />
        );
      case "closing":
        return <ClosingSection />;
      default:
        return null;
    }
  }

  return (
    <div
      ref={shellRef}
      data-theme={settings.theme}
      className="h-[var(--invite-h)] overflow-hidden bg-[var(--chrome)]"
      style={inviteThemeStyle(settings.colors)}
    >
      <InviteBusyProvider>
        <InviteVisualsProvider visuals={visuals}>
          <SectionPager
            ref={pagerRef}
            enabled={opened}
            className="relative isolate mx-auto h-[var(--invite-h)] w-full max-w-[430px] bg-background shadow-[0_0_40px_color-mix(in_srgb,var(--foreground)_12%,transparent)]"
            onIndexChange={(index) => {
              setPageIndex(index);
              if (index < 1 || soundtrackStarted.current) {
                return;
              }
              soundtrackStarted.current = true;
              setSoundtrackOn(true);
              musicRef.current?.start(true);
            }}
            background={
              visuals.backgroundVideo ? (
                <SharedSectionVideo
                  src={visuals.backgroundVideo}
                  mediaRef={soundtrackRef}
                />
              ) : null
            }
          >
            <Cover
              guestName={guestName}
              brideName={couple.brideName}
              groomName={couple.groomName}
              weddingAt={couple.weddingAt}
              greeting={copy.coverGreeting}
              opened={opened}
              image={visuals.coverImage}
              onOpen={() => {
                setOpened(true);
                musicRef.current?.prime();
              }}
            />

            {opened
              ? orderedInviteSections(settings).map((id) => (
                  <Fragment key={id}>{renderSection(id)}</Fragment>
                ))
              : null}
          </SectionPager>

          <SectionMenu
            items={menuItems}
            current={pageIndex}
            open={menuOpen}
            visible={soundtrackOn}
            onOpen={() => setMenuOpen(true)}
            onClose={() => setMenuOpen(false)}
            onSelect={openPage}
          />

          {visuals.backgroundVideo ? (
            <MusicToggle
              ref={musicRef}
              mediaRef={soundtrackRef}
              volume={settings.musicVolume}
              visible={soundtrackOn}
            />
          ) : null}
        </InviteVisualsProvider>
      </InviteBusyProvider>
    </div>
  );
}
