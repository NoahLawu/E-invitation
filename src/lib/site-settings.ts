import {
  bankAccounts,
  dressCode,
  events,
  faq,
  families,
  instagram,
  liveStream,
  loveStory,
  personDetails,
  rundown,
  stay,
  verse,
  weddingParty,
} from "@/data/content";
import { formatDoorCode } from "@/lib/door-code-format";
import {
  GUEST_TYPES,
  guestInviteName,
  type Guest,
  type GuestType,
  type InviteEvent,
} from "@/lib/types";

export const THEME_IDS = ["cream", "sage", "burgundy", "navy", "blush"] as const;
export type ThemeId = (typeof THEME_IDS)[number];

export type InviteEventDetails = {
  id: "ceremony" | "reception";
  title: string;
  date: string;
  time: string;
  place: string;
  address: string;
  mapsUrl: string;
  wazeUrl: string;
};

export type BankAccount = {
  bank: string;
  holder: string;
  number: string;
  logo: string;
};

export type FaqItem = {
  question: string;
  answer: string;
};

export type DressColor = {
  name: string;
  hex: string;
};

export type WhatsAppTemplate = {
  id: string;
  name: string;
  body: string;
};

export type GuestTypeStyle = {
  label: string;
  bg: string;
  fg: string;
};

export const INVITE_SECTIONS = [
  { id: "qr", label: "QR / door code" },
  { id: "couple", label: "The couple" },
  { id: "verse", label: "Verse" },
  { id: "parents", label: "Parents" },
  { id: "countdown", label: "Countdown" },
  { id: "groom", label: "Groom" },
  { id: "bride", label: "Bride" },
  { id: "loveStory", label: "Love story" },
  { id: "weddingParty", label: "Wedding party" },
  { id: "events", label: "Event details" },
  { id: "location", label: "Location" },
  { id: "rundown", label: "Rundown" },
  { id: "dressCode", label: "Dress code" },
  { id: "stay", label: "Stay and travel" },
  { id: "liveStream", label: "Live stream" },
  { id: "instagram", label: "Instagram" },
  { id: "rsvp", label: "RSVP" },
  { id: "gallery", label: "Gallery" },
  { id: "gifts", label: "Gifts" },
  { id: "registry", label: "Wedding registry" },
  { id: "faq", label: "FAQ" },
  { id: "comments", label: "Guestbook" },
  { id: "closing", label: "Closing" },
] as const;

export type InviteSectionId = (typeof INVITE_SECTIONS)[number]["id"];

export type InviteCopy = {
  coverGreeting: string;
  verse: { label: string; arabic: string; text: string; source: string };
  families: {
    label: string;
    heading: string;
    bride: { title: string; names: string };
    groom: { title: string; names: string };
  };
  loveStory: { year: string; title: string; text: string }[];
  weddingParty: { name: string; role: string }[];
  rundown: { time: string; title: string }[];
  stay: { name: string; detail: string; mapsUrl: string };
  liveStream: { label: string; url: string };
  instagram: { hashtag: string; filterUrl: string };
};

export type InviteBackdropUpload = {
  image: string;
  video: string;
};

export type InviteMedia = {
  coverImage: string;
  coverVideo: string;
  closingImage: string;
  closingVideo: string;
  backgroundVideo: string;
  bride: string;
  groom: string;
  gallery: string[];
  party: string[];
  story: string[];
  backdrops: Partial<Record<InviteSectionId, InviteBackdropUpload>>;
};

export type SiteSettings = {
  theme: ThemeId;
  couple: {
    brideName: string;
    groomName: string;
    brideFullName: string;
    groomFullName: string;
    brideParents: string;
    groomParents: string;
    brideInstagram: string;
    groomInstagram: string;
    weddingAt: string;
  };
  events: InviteEventDetails[];
  bankAccounts: BankAccount[];
  giftCopy: { title: string; note: string };
  faq: FaqItem[];
  dressCode: {
    label: string;
    note: string;
    colors: DressColor[];
    image: string;
  };
  registry: {
    label: string;
    note: string;
    url: string;
    image: string;
  };
  whatsappTemplates: WhatsAppTemplate[];
  colors: ThemeColorOverrides;
  guestTypes: Record<GuestType, GuestTypeStyle>;
  copy: InviteCopy;
  sections: Record<InviteSectionId, boolean>;
  sectionOrder: InviteSectionId[];
  musicUrl: string;
  musicVolume: number;
  media: InviteMedia;
  published: boolean;
  rsvpOpensAt: string;
  rsvpClosesAt: string;
  rsvpEditable: boolean;
  backdropTint: number;
};

export const THEME_PRESETS: Record<
  ThemeId,
  { label: string; hint: string }
> = {
  cream: { label: "Cream", hint: "Warm ivory" },
  sage: { label: "Sage", hint: "Soft green" },
  burgundy: { label: "Burgundy", hint: "Wine" },
  navy: { label: "Navy", hint: "Evening blue" },
  blush: { label: "Blush", hint: "Dusty rose" },
};

export const CUSTOM_THEME_TOKENS = [
  "accent",
  "background",
  "foreground",
] as const;
export type CustomThemeToken = (typeof CUSTOM_THEME_TOKENS)[number];
export type ThemeColorOverrides = Partial<Record<CustomThemeToken, string>>;

export const THEME_PRESET_COLORS: Record<
  ThemeId,
  Record<CustomThemeToken, string>
> = {
  cream: {
    accent: "#8a6a4f",
    background: "#f7f1e8",
    foreground: "#3f3a34",
  },
  sage: {
    accent: "#5c7a62",
    background: "#eef3ea",
    foreground: "#2f3b32",
  },
  burgundy: {
    accent: "#8b3d4a",
    background: "#f6eeec",
    foreground: "#3a2a2c",
  },
  navy: {
    accent: "#3d5a80",
    background: "#eef1f6",
    foreground: "#243044",
  },
  blush: {
    accent: "#c47b86",
    background: "#f8eeed",
    foreground: "#4a3236",
  },
};

export const CUSTOM_THEME_TOKEN_LABELS: Record<CustomThemeToken, string> = {
  accent: "Accent",
  background: "Paper",
  foreground: "Text",
};

export const defaultSiteSettings: SiteSettings = {
  theme: "cream",
  couple: {
    brideName: personDetails.bride.name,
    groomName: personDetails.groom.name,
    brideFullName: personDetails.bride.fullName,
    groomFullName: personDetails.groom.fullName,
    brideParents: personDetails.bride.parents,
    groomParents: personDetails.groom.parents,
    brideInstagram: "https://www.instagram.com/intanshfra/",
    groomInstagram: "https://www.instagram.com/nlawu/",
    weddingAt: "",
  },
  events: events.map((event) => ({
    ...event,
    date: "",
    time: /^\d{2}:\d{2}/.test(event.time) ? event.time.slice(0, 5) : "",
    address:
      "Jalan Raya Cikole No.KM 22, Cikole, Kec. Lembang, Kabupaten Bandung Barat, Jawa Barat 40391",
  })),
  bankAccounts: bankAccounts.map((account) => ({ ...account, logo: "" })),
  giftCopy: {
    title: "Angpao",
    note: "For those of you who wish to give a token of love to the bride and groom, you may use the bank account details below:",
  },
  faq: faq.map((item) => ({ ...item })),
  dressCode: {
    label: dressCode.label,
    note: dressCode.note,
    colors: dressCode.colors.map((color) => ({ ...color })),
    image: "",
  },
  registry: {
    label: "Wedding Registry",
    note: "Having you celebrate this special moment with us is already a wonderful gift. For those who wish to give us something more, we sincerely appreciate your kindness and generosity.",
    url: "https://www.myregistry.com/wedding-registry/intan-shafira-and-noah-ethan-lawu-jakarta-timur-jakarta/5808135",
    image: "",
  },
  whatsappTemplates: [
    {
      id: "intan_friend",
      name: "Intan friend",
      body: "Hi {name},\n\nYou are invited to our wedding:\n{url}\nDoor code: {door_code}",
    },
    {
      id: "noah_friend",
      name: "Noah friend",
      body: "Hi {name},\n\nYou are invited to our wedding:\n{url}\nDoor code: {door_code}",
    },
    {
      id: "parents_friend",
      name: "Parents friend",
      body: "Hi {name},\n\nYou are invited to our wedding:\n{url}\nDoor code: {door_code}",
    },
    {
      id: "family",
      name: "Family",
      body: "Hi {name},\n\nYou are invited to celebrate with the family:\n{url}\nDoor code: {door_code}",
    },
  ],
  guestTypes: {
    intan_friend: { label: "Intan friend", bg: "#fce7f3", fg: "#9d174d" },
    noah_friend: { label: "Noah friend", bg: "#dbeafe", fg: "#1e3a8a" },
    parents_friend: { label: "Parents friend", bg: "#ecfccb", fg: "#3f6212" },
    family: { label: "Family", bg: "#e7e5e4", fg: "#44403c" },
    regular: { label: "Regular", bg: "#f4f4f5", fg: "#3f3f46" },
    vip: { label: "VIP", bg: "#fef3c7", fg: "#78350f" },
    vendor: { label: "Vendor", bg: "#e0f2fe", fg: "#0c4a6e" },
  },
  copy: {
    coverGreeting: "you are invited to celebrate with us.",
    verse: { ...verse },
    families: {
      label: "With their families",
      heading: "Turut mengundang",
      bride: { ...families.bride },
      groom: { ...families.groom },
    },
    loveStory: loveStory.map((beat) => ({ ...beat })),
    weddingParty: weddingParty.map((person) => ({ ...person })),
    rundown: rundown.map((item) => ({ ...item })),
    stay: { ...stay },
    liveStream: { ...liveStream },
    instagram: { ...instagram },
  },
  sections: Object.fromEntries(
    INVITE_SECTIONS.map((section) => [section.id, true]),
  ) as Record<InviteSectionId, boolean>,
  sectionOrder: INVITE_SECTIONS.map((section) => section.id),
  musicUrl: "",
  musicVolume: 100,
  media: {
    coverImage: "",
    coverVideo: "",
    closingImage: "",
    closingVideo: "",
    backgroundVideo: "",
    bride: "",
    groom: "",
    gallery: [],
    party: [],
    story: [],
    backdrops: {},
  },
  published: true,
  rsvpOpensAt: "",
  rsvpClosesAt: "",
  rsvpEditable: true,
  backdropTint: 0.45,
  colors: {},
};

export function isThemeId(value: string): value is ThemeId {
  return (THEME_IDS as readonly string[]).includes(value);
}

function withBrideMother(parents: string) {
  return parents.replace(
    /Mrs\. Endang(?!\s+Murtikarini)/g,
    "Mrs. Endang Murtikarini",
  );
}

function clockOnly(time: string) {
  const match = time.trim().match(/^(\d{1,2}):(\d{2})(?::\d{2})?$/);
  if (!match) {
    return "";
  }
  return `${match[1].padStart(2, "0")}:${match[2]}`;
}

function presentEvent(event: InviteEventDetails): InviteEventDetails {
  if (event.id === "ceremony") {
    const title = /\(\s*family only\s*\)/i.test(event.title)
      ? event.title
      : `${event.title.trim() || "Ceremony"} (Family only)`;
    const time =
      clockOnly(event.time) === "07:30" || event.time.trim() === "07:30 AM - 09:30"
        ? "07:30 AM - 09:30 AM"
        : event.time;
    return { ...event, title, time };
  }
  if (event.id === "reception" && clockOnly(event.time) === "10:00") {
    return { ...event, time: "11:00 AM - 02:00 PM" };
  }
  return event;
}

export function eventsForInvite(
  allEvents: InviteEventDetails[],
  invitedTo: InviteEvent = "both",
) {
  if (invitedTo === "both") {
    return allEvents;
  }
  return allEvents.filter((event) => event.id === invitedTo);
}

export function clampBackdropTint(value: unknown) {
  const tint = typeof value === "number" ? value : Number(value);
  if (!Number.isFinite(tint) || tint <= 0) {
    return defaultSiteSettings.backdropTint;
  }
  return Math.min(1, Math.max(0, tint));
}

/** 100 is the file’s original loudness. */
export function clampMusicVolume(value: unknown) {
  const volume = typeof value === "number" ? value : Number(value);
  if (!Number.isFinite(volume)) {
    return defaultSiteSettings.musicVolume;
  }
  return Math.min(100, Math.max(1, Math.round(volume)));
}

const previousGiftNote =
  "For those of you who want to give a token of love to the bride and groom, you can use the E-wallet below:";

function currentGiftNote(note: string) {
  if (note.trim() === previousGiftNote) {
    return defaultSiteSettings.giftCopy.note;
  }
  return note;
}

export function mergeSiteSettings(raw: unknown): SiteSettings {
  const parsed =
    raw && typeof raw === "object" ? (raw as Partial<SiteSettings>) : {};
  const guestTypes = { ...defaultSiteSettings.guestTypes };
  for (const type of GUEST_TYPES) {
    guestTypes[type] = {
      ...defaultSiteSettings.guestTypes[type],
      ...(parsed.guestTypes?.[type] ?? {}),
    };
  }
  const legacyFriend = (
    parsed.guestTypes as { friend?: GuestTypeStyle } | undefined
  )?.friend;
  if (legacyFriend && !parsed.guestTypes?.parents_friend) {
    const label = legacyFriend.label?.trim();
    guestTypes.parents_friend = {
      ...guestTypes.parents_friend,
      ...legacyFriend,
      label: !label || label.toLowerCase() === "friend" ? "Parents friend" : label,
    };
  }

  const theme = parsed.theme ?? "";
  return {
    theme: isThemeId(theme) ? theme : defaultSiteSettings.theme,
    couple: {
      ...defaultSiteSettings.couple,
      ...parsed.couple,
      brideParents: withBrideMother(
        parsed.couple?.brideParents ?? defaultSiteSettings.couple.brideParents,
      ),
    },
    events: (
      Array.isArray(parsed.events) && parsed.events.length > 0
        ? parsed.events.map((event, index) => ({
            ...(defaultSiteSettings.events[index] ??
              defaultSiteSettings.events[0]),
            ...event,
          }))
        : defaultSiteSettings.events
    ).map(presentEvent),
    bankAccounts: Array.isArray(parsed.bankAccounts)
      ? parsed.bankAccounts.map((item) => ({
          bank: String(item.bank ?? "").trim(),
          holder: String(item.holder ?? "").trim(),
          number: String(item.number ?? "").trim(),
          logo: typeof item.logo === "string" ? item.logo : "",
        }))
      : defaultSiteSettings.bankAccounts,
    giftCopy: {
      title:
        typeof parsed.giftCopy?.title === "string"
          ? parsed.giftCopy.title
          : defaultSiteSettings.giftCopy.title,
      note: currentGiftNote(
        typeof parsed.giftCopy?.note === "string"
          ? parsed.giftCopy.note
          : defaultSiteSettings.giftCopy.note,
      ),
    },
    faq: Array.isArray(parsed.faq) ? parsed.faq : defaultSiteSettings.faq,
    dressCode: {
      ...defaultSiteSettings.dressCode,
      ...parsed.dressCode,
      colors: parsed.dressCode?.colors ?? defaultSiteSettings.dressCode.colors,
      image:
        typeof parsed.dressCode?.image === "string"
          ? parsed.dressCode.image
          : "",
    },
    registry: {
      ...defaultSiteSettings.registry,
      ...parsed.registry,
      label:
        typeof parsed.registry?.label === "string" && parsed.registry.label.trim()
          ? parsed.registry.label
          : defaultSiteSettings.registry.label,
      note:
        typeof parsed.registry?.note === "string" && parsed.registry.note.trim()
          ? parsed.registry.note
          : defaultSiteSettings.registry.note,
      url:
        typeof parsed.registry?.url === "string" && parsed.registry.url.trim()
          ? parsed.registry.url.trim()
          : defaultSiteSettings.registry.url,
      image:
        typeof parsed.registry?.image === "string" ? parsed.registry.image : "",
    },
    whatsappTemplates: shareMessageTemplates(parsed.whatsappTemplates),
    guestTypes,
    copy: mergeCopy(parsed.copy),
    sections: mergeSections(parsed.sections),
    sectionOrder: mergeSectionOrder(parsed.sectionOrder),
    musicUrl:
      typeof parsed.musicUrl === "string"
        ? parsed.musicUrl
        : defaultSiteSettings.musicUrl,
    musicVolume: clampMusicVolume(parsed.musicVolume),
    media: mergeInviteMedia(parsed.media),
    published:
      typeof parsed.published === "boolean"
        ? parsed.published
        : defaultSiteSettings.published,
    rsvpOpensAt:
      typeof parsed.rsvpOpensAt === "string"
        ? parsed.rsvpOpensAt
        : defaultSiteSettings.rsvpOpensAt,
    rsvpClosesAt:
      typeof parsed.rsvpClosesAt === "string"
        ? parsed.rsvpClosesAt
        : defaultSiteSettings.rsvpClosesAt,
    rsvpEditable:
      typeof parsed.rsvpEditable === "boolean"
        ? parsed.rsvpEditable
        : defaultSiteSettings.rsvpEditable,
    backdropTint: clampBackdropTint(parsed.backdropTint),
    colors: sanitizeThemeColors(parsed.colors),
  };
}

function mergeInviteMedia(raw: InviteMedia | undefined): InviteMedia {
  const parsed: Partial<InviteMedia> = raw ?? {};
  return {
    coverImage:
      typeof parsed.coverImage === "string" ? parsed.coverImage : "",
    coverVideo:
      typeof parsed.coverVideo === "string" ? parsed.coverVideo : "",
    closingImage:
      typeof parsed.closingImage === "string" ? parsed.closingImage : "",
    closingVideo:
      typeof parsed.closingVideo === "string" ? parsed.closingVideo : "",
    backgroundVideo:
      typeof parsed.backgroundVideo === "string" ? parsed.backgroundVideo : "",
    bride: typeof parsed.bride === "string" ? parsed.bride : "",
    groom: typeof parsed.groom === "string" ? parsed.groom : "",
    gallery: Array.isArray(parsed.gallery)
      ? parsed.gallery.filter(
          (value): value is string =>
            typeof value === "string" && value.trim().length > 0,
        )
      : [],
    party: Array.isArray(parsed.party)
      ? parsed.party.map((value) => (typeof value === "string" ? value : ""))
      : [],
    story: Array.isArray(parsed.story)
      ? parsed.story.map((value) => (typeof value === "string" ? value : ""))
      : [],
    backdrops: mergeBackdrops(parsed.backdrops),
  };
}

function mergeBackdrops(
  raw: InviteMedia["backdrops"] | undefined,
): InviteMedia["backdrops"] {
  if (!raw || typeof raw !== "object") {
    return {};
  }
  const next: InviteMedia["backdrops"] = {};
  for (const section of INVITE_SECTIONS) {
    const row = raw[section.id];
    if (!row || typeof row !== "object") {
      continue;
    }
    next[section.id] = {
      image: typeof row.image === "string" ? row.image : "",
      video: typeof row.video === "string" ? row.video : "",
    };
  }
  return next;
}

const ARABIC_LETTER =
  /[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]/;

function splitVerseText(text: string) {
  const arabic: string[] = [];
  const english: string[] = [];
  for (const token of text.split(/\s+/)) {
    if (!token) {
      continue;
    }
    if (ARABIC_LETTER.test(token)) {
      arabic.push(token);
    } else {
      english.push(token);
    }
  }
  return { arabic: arabic.join(" "), english: english.join(" ") };
}

function normalizeVerse(verse: InviteCopy["verse"]): InviteCopy["verse"] {
  const arabic = (verse.arabic ?? "").trim();
  const text = verse.text ?? "";
  if (arabic || !ARABIC_LETTER.test(text)) {
    return { ...verse, arabic, text };
  }
  const split = splitVerseText(text);
  return {
    ...verse,
    arabic: split.arabic,
    text: split.english || text,
  };
}

function mergeCopy(raw: Partial<InviteCopy> | undefined): InviteCopy {
  const copy = raw ?? {};
  return {
    coverGreeting:
      copy.coverGreeting ?? defaultSiteSettings.copy.coverGreeting,
    verse: normalizeVerse({
      ...defaultSiteSettings.copy.verse,
      ...copy.verse,
    }),
    families: {
      ...defaultSiteSettings.copy.families,
      ...copy.families,
      bride: {
        ...defaultSiteSettings.copy.families.bride,
        ...copy.families?.bride,
      },
      groom: {
        ...defaultSiteSettings.copy.families.groom,
        ...copy.families?.groom,
      },
    },
    loveStory: Array.isArray(copy.loveStory)
      ? copy.loveStory
      : defaultSiteSettings.copy.loveStory,
    weddingParty: Array.isArray(copy.weddingParty)
      ? copy.weddingParty
      : defaultSiteSettings.copy.weddingParty,
    rundown: Array.isArray(copy.rundown)
      ? copy.rundown
      : defaultSiteSettings.copy.rundown,
    stay: { ...defaultSiteSettings.copy.stay, ...copy.stay },
    liveStream: {
      ...defaultSiteSettings.copy.liveStream,
      ...copy.liveStream,
    },
    instagram: {
      ...defaultSiteSettings.copy.instagram,
      ...copy.instagram,
    },
  };
}

function mergeSections(
  raw: Partial<Record<InviteSectionId, boolean>> | undefined,
): Record<InviteSectionId, boolean> {
  const sections = { ...defaultSiteSettings.sections };
  for (const section of INVITE_SECTIONS) {
    const value = raw?.[section.id];
    if (typeof value === "boolean") {
      sections[section.id] = value;
    }
  }
  return sections;
}

export function isInviteSectionId(value: string): value is InviteSectionId {
  return INVITE_SECTIONS.some((section) => section.id === value);
}

export function mergeSectionOrder(raw: unknown): InviteSectionId[] {
  const seen = new Set<InviteSectionId>();
  const order: InviteSectionId[] = [];
  if (Array.isArray(raw)) {
    for (const item of raw) {
      if (typeof item === "string" && isInviteSectionId(item) && !seen.has(item)) {
        seen.add(item);
        order.push(item);
      }
    }
  }
  for (const section of INVITE_SECTIONS) {
    if (!seen.has(section.id)) {
      order.push(section.id);
    }
  }
  const savedHasRegistry =
    Array.isArray(raw) && raw.some((item) => item === "registry");
  if (!savedHasRegistry) {
    const without = order.filter((id) => id !== "registry") as InviteSectionId[];
    const gifts = without.indexOf("gifts");
    if (gifts !== -1) {
      without.splice(gifts + 1, 0, "registry");
      return groomBeforeBrideWhenStock(without);
    }
  }
  return groomBeforeBrideWhenStock(order);
}

function groomBeforeBrideWhenStock(order: InviteSectionId[]) {
  const bride = order.indexOf("bride");
  const groom = order.indexOf("groom");
  if (
    bride === -1 ||
    groom !== bride + 1 ||
    order[bride - 1] !== "countdown" ||
    order[groom + 1] !== "loveStory"
  ) {
    return order;
  }
  const next = [...order];
  next[bride] = "groom";
  next[groom] = "bride";
  return next;
}

export function orderedInviteSections(settings: SiteSettings) {
  return mergeSectionOrder(settings.sectionOrder);
}

export function inviteSectionLabel(id: InviteSectionId) {
  return INVITE_SECTIONS.find((section) => section.id === id)?.label ?? id;
}

export function isSectionVisible(
  settings: SiteSettings,
  id: InviteSectionId,
) {
  return settings.sections[id] !== false;
}

export function fillCoverGreeting(greeting: string, guestName: string) {
  return greeting.replaceAll("{name}", guestName);
}

export function rsvpWindowState(
  opensAt: string,
  closesAt: string,
  now = new Date(),
): "soon" | "open" | "closed" {
  const start = opensAt ? new Date(`${opensAt}T00:00:00`) : null;
  const end = closesAt ? new Date(`${closesAt}T23:59:59`) : null;
  if (start && !Number.isNaN(start.getTime()) && now < start) {
    return "soon";
  }
  if (end && !Number.isNaN(end.getTime()) && now > end) {
    return "closed";
  }
  return "open";
}

export function shareMessageTemplates(raw: unknown): WhatsAppTemplate[] {
  const saved = Array.isArray(raw) ? (raw as WhatsAppTemplate[]) : [];
  return defaultSiteSettings.whatsappTemplates.map((fallback) => {
    const match = savedTemplate(saved, fallback.id, fallback.name);
    const legacyFriend =
      fallback.id === "intan_friend" ? savedTemplate(saved, "friend", "Friend") : undefined;
    const body =
      typeof match?.body === "string"
        ? match.body
        : typeof legacyFriend?.body === "string"
          ? legacyFriend.body
          : fallback.body;
    return { id: fallback.id, name: fallback.name, body };
  });
}

function savedTemplate(saved: WhatsAppTemplate[], id: string, name: string) {
  const label = name.trim().toLowerCase();
  return saved.find(
    (item) =>
      item?.id === id || item?.name?.trim().toLowerCase() === label,
  );
}

export function whatsAppTemplateForGuest(
  templates: WhatsAppTemplate[],
  guestType: string,
) {
  const id =
    guestType === "family"
      ? "family"
      : guestType === "noah_friend"
        ? "noah_friend"
        : guestType === "parents_friend" || guestType === "friend"
          ? "parents_friend"
          : "intan_friend";
  return (
    shareMessageTemplates(templates).find((item) => item.id === id) ??
    shareMessageTemplates(templates)[0]
  );
}

export function copyInviteValue(
  guest: Guest,
  inviteUrl: string,
  templates: WhatsAppTemplate[],
) {
  const type = guest.guest_type as string;
  if (
    type !== "parents_friend" &&
    type !== "friend" &&
    type !== "intan_friend" &&
    type !== "noah_friend" &&
    type !== "family"
  ) {
    return inviteUrl;
  }
  const template = whatsAppTemplateForGuest(templates, type);
  const message = fillWhatsAppTemplate(template?.body ?? "", guest, inviteUrl);
  if (!message) {
    return inviteUrl;
  }
  return message.includes(inviteUrl) ? message : `${message}\n${inviteUrl}`;
}

export function fillWhatsAppTemplate(
  body: string,
  guest: Guest,
  inviteUrl: string,
) {
  const eventLabel =
    guest.invited_to === "ceremony"
      ? "ceremony"
      : guest.invited_to === "reception"
        ? "reception"
        : "ceremony and reception";
  const inviteName = guestInviteName(guest);
  return body
    .replaceAll("{invite_name}", inviteName)
    .replaceAll("{invite-name}", inviteName)
    .replaceAll("{name}", inviteName)
    .replaceAll("{url}", inviteUrl)
    .replaceAll(
      "{door_code}",
      guest.door_code ? formatDoorCode(guest.door_code) : "",
    )
    .replaceAll("{event}", eventLabel)
    .trim();
}

export function dateInputValue(value: string) {
  if (!value) {
    return "";
  }
  const match = value.match(/^(\d{4}-\d{2}-\d{2})/);
  if (match) {
    return match[1];
  }
  return localDateTimeParts(value)?.date ?? "";
}

export function timeInputValue(value: string) {
  if (!value) {
    return "";
  }
  if (/^\d{2}:\d{2}/.test(value)) {
    return value.slice(0, 5);
  }
  if (!/[T ]/.test(value)) {
    return "";
  }
  return localDateTimeParts(value)?.time ?? "";
}

export function combineDateTime(date: string, time: string) {
  if (!date) {
    return "";
  }
  return time ? `${date}T${time}` : date;
}

export function formatWeddingWhen(
  weddingAt: string,
  includeTime = true,
  locale = "id-ID",
) {
  const date = toLocalDate(weddingAt);
  if (!date) {
    return weddingAt || null;
  }
  const hasTime = includeTime && Boolean(timeInputValue(weddingAt));
  return date.toLocaleString(locale, {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    ...(hasTime ? { hour: "2-digit" as const, minute: "2-digit" as const } : {}),
  });
}

export function formatEventWhen(date: string, time: string) {
  return formatWeddingWhen(combineDateTime(date, time));
}

export function countdownTarget(
  weddingAt: string,
  events: InviteEventDetails[] = [],
) {
  const weddingDate = dateInputValue(weddingAt);
  let earliest = Number.POSITIVE_INFINITY;
  for (const event of events) {
    const date = dateInputValue(event.date) || weddingDate;
    const clocks = eventClocks(event.time);
    if (!date || !clocks) {
      continue;
    }
    const parsed = new Date(
      `${date}T${pad(clocks.start.h)}:${pad(clocks.start.m)}:00`,
    );
    const time = parsed.getTime();
    if (!Number.isNaN(time) && time < earliest) {
      earliest = time;
    }
  }
  if (Number.isFinite(earliest)) {
    return earliest;
  }
  return toLocalDate(weddingAt)?.getTime() ?? Number.NaN;
}

export function googleCalendarUrl(input: {
  brideName: string;
  groomName: string;
  brideFullName: string;
  groomFullName: string;
  weddingAt: string;
  events: InviteEventDetails[];
}) {
  const bride = calendarPerson(input.brideName, input.brideFullName);
  const groom = calendarPerson(input.groomName, input.groomFullName);
  const title =
    bride && groom ? `Wedding of ${bride} & ${groom}` : "Wedding celebration";
  const weddingDate = dateInputValue(input.weddingAt);
  const spans = input.events.flatMap((event) => {
    const date = dateInputValue(event.date) || weddingDate;
    const clocks = eventClocks(event.time);
    if (!date || !clocks) {
      return [];
    }
    return [{ date, ...clocks }];
  });

  let dates = "";
  if (spans.length > 0) {
    const start = spans.reduce((earliest, span) =>
      calendarKey(span.date, span.start) < calendarKey(earliest.date, earliest.start)
        ? span
        : earliest,
    );
    const end = spans.reduce((latest, span) =>
      calendarKey(span.date, span.end) > calendarKey(latest.date, latest.end)
        ? span
        : latest,
    );
    dates = `${calendarStamp(start.date, start.start)}/${calendarStamp(end.date, end.end)}`;
  } else {
    const date = weddingDate;
    const start = parseClock(timeInputValue(input.weddingAt));
    if (date && start) {
      dates = `${calendarStamp(date, start)}/${calendarStamp(date, addHours(start, 5))}`;
    } else if (date) {
      dates = `${date.replaceAll("-", "")}/${addCalendarDays(date, 1)}`;
    }
  }
  if (!dates) {
    return "";
  }

  const details = [
    bride && groom
      ? `You are invited to the wedding of ${bride} and ${groom}.`
      : "You are invited to our wedding celebration.",
    "",
    ...input.events.flatMap((event) => calendarEventLines(event, weddingDate)),
  ]
    .join("\n")
    .trim();
  const location = calendarLocation(input.events);
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: title,
    dates,
    details,
    ctz: "Asia/Jakarta",
  });
  if (location) {
    params.set("location", location);
  }
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

function calendarPerson(name: string, fullName: string) {
  const full = fullName.trim();
  if (full && !/placeholder/i.test(full)) {
    return full;
  }
  return name.trim();
}

function calendarEventLines(event: InviteEventDetails, weddingDate: string) {
  const date = dateInputValue(event.date) || weddingDate;
  const when = date ? formatWeddingWhen(date, false, "en-GB") || "" : "";
  return [
    event.title.trim() || "Celebration",
    when,
    event.time.trim(),
    event.place.trim(),
    event.address.trim(),
    "",
  ].filter((line, index, lines) => line || lines[index - 1]);
}

function calendarLocation(events: InviteEventDetails[]) {
  const places = events
    .map((event) => [event.place.trim(), event.address.trim()].filter(Boolean).join(", "))
    .filter(Boolean);
  return [...new Set(places)].join(" / ");
}

type Clock = { h: number; m: number };

function eventClocks(time: string) {
  const parts = time
    .trim()
    .split(/\s+[–—-]\s+/)
    .map((part) => parseClock(part))
    .filter((clock): clock is Clock => Boolean(clock));
  if (parts.length >= 2) {
    return { start: parts[0], end: parts[1] };
  }
  if (parts.length === 1) {
    return { start: parts[0], end: addHours(parts[0], 2) };
  }
  return null;
}

function parseClock(value: string): Clock | null {
  const match = value.trim().match(/^(\d{1,2}):(\d{2})(?::\d{2})?\s*(am|pm)?$/i);
  if (!match) {
    return null;
  }
  let h = Number(match[1]);
  const m = Number(match[2]);
  const meridiem = match[3]?.toLowerCase();
  if (meridiem === "pm" && h < 12) {
    h += 12;
  }
  if (meridiem === "am" && h === 12) {
    h = 0;
  }
  if (h > 23 || m > 59) {
    return null;
  }
  return { h, m };
}

function addHours(clock: Clock, hours: number): Clock {
  const total = clock.h * 60 + clock.m + hours * 60;
  return { h: Math.floor(total / 60) % 24, m: total % 60 };
}

function calendarKey(date: string, clock: Clock) {
  return `${date}T${pad(clock.h)}${pad(clock.m)}`;
}

function calendarStamp(date: string, clock: Clock) {
  return `${date.replaceAll("-", "")}T${pad(clock.h)}${pad(clock.m)}00`;
}

function addCalendarDays(date: string, days: number) {
  const [year, month, day] = date.split("-").map(Number);
  const next = new Date(Date.UTC(year, month - 1, day + days));
  return `${next.getUTCFullYear()}${pad(next.getUTCMonth() + 1)}${pad(next.getUTCDate())}`;
}

function pad(value: number) {
  return String(value).padStart(2, "0");
}

function localDateTimeParts(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return null;
  }
  return {
    date: `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`,
    time: `${pad(date.getHours())}:${pad(date.getMinutes())}`,
  };
}

function toLocalDate(value: string) {
  const date = dateInputValue(value);
  const time = timeInputValue(value);
  if (!date) {
    return null;
  }
  const parsed = new Date(`${date}T${time || "00:00"}:00`);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
}

export function parseThemeColor(value: unknown): string | null {
  if (typeof value !== "string") {
    return null;
  }
  const hex = value.trim();
  if (/^#[0-9a-f]{6}$/i.test(hex)) {
    return hex.toLowerCase();
  }
  const short = hex.match(/^#([0-9a-f]{3})$/i);
  if (!short) {
    return null;
  }
  const [a, b, c] = short[1];
  return `#${a}${a}${b}${b}${c}${c}`.toLowerCase();
}

export function sanitizeThemeColors(raw: unknown): ThemeColorOverrides {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
    return {};
  }
  const input = raw as Record<string, unknown>;
  const colors: ThemeColorOverrides = {};
  for (const token of CUSTOM_THEME_TOKENS) {
    const parsed = parseThemeColor(input[token]);
    if (parsed) {
      colors[token] = parsed;
    }
  }
  return colors;
}

export function dropMatchingPresetColors(
  theme: ThemeId,
  colors: ThemeColorOverrides,
): ThemeColorOverrides {
  const next: ThemeColorOverrides = {};
  for (const token of CUSTOM_THEME_TOKENS) {
    const value = colors[token];
    if (value && value !== THEME_PRESET_COLORS[theme][token]) {
      next[token] = value;
    }
  }
  return next;
}

export function themeTokenValue(
  theme: ThemeId,
  colors: ThemeColorOverrides,
  token: CustomThemeToken,
) {
  return colors[token] ?? THEME_PRESET_COLORS[theme][token];
}

export function inviteThemeStyle(colors: ThemeColorOverrides) {
  const style: Record<string, string> = {};
  for (const token of CUSTOM_THEME_TOKENS) {
    const value = colors[token];
    if (value) {
      style[`--${token}`] = value;
    }
  }
  return style;
}
