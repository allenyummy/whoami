export type AppIconId = "xiangqi" | "stock" | "zone" | "notes" | "default";

export interface PortalApp {
  id: string;
  name: string;
  url: string;
  icon: AppIconId;
  category: string;
  /** Optional short description shown in List View or tooltip */
  note?: string;
}

export interface SocialLink {
  id: "github" | "linkedin" | "medium" | "gmail";
  label: string;
  url: string;
}

/**
 * Add or edit your lets-* applications here.
 * Update each `url` to the live deployment URL (custom domain or GitHub Pages).
 */
export const PORTAL_APPS: PortalApp[] = [
  {
    id: "lets-xiangqi",
    name: "lets-xiangqi",
    url: "https://allenyummy.github.io/lets-xiangqi/",
    icon: "xiangqi",
    category: "Game",
    note: "Face-to-face Chinese Chess",
  },
  {
    id: "lets-stock",
    name: "lets-stock",
    url: "https://lets-stock.vercel.app",
    icon: "stock",
    category: "Finance",
    note: "Private family stock ledger",
  },
  {
    id: "lets-zone",
    name: "lets-zone",
    url: "https://lets-zone.vercel.app",
    icon: "zone",
    category: "Fitness",
    note: "Street territory capture fitness app",
  },
  {
    id: "startup-notes",
    name: "startup-notes",
    url: "https://allenyummy.github.io/startup-notes/",
    icon: "notes",
    category: "Notes",
    note: "YouTube 創業影片中英文筆記",
  },
];

export const PROFILE = {
  name: "Yulun",
  fullName: "Yu-Lun Chiang",
  bio: "I'm Yulun. Being a reader and developer and delivering impacts on society.",
  avatarFile: "PhotoSticker.svg",
  homeUrl: "https://allenyummy.github.io/whoami/",
};

export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: "github",
    label: "GitHub",
    url: "https://github.com/allenyummy",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    url: "https://www.linkedin.com/in/yulun-chiang/",
  },
  {
    id: "medium",
    label: "Medium",
    url: "https://medium.com/@allenyummy",
  },
  {
    id: "gmail",
    label: "Gmail",
    url: "https://mail.google.com/mail/?view=cm&fs=1&tf=1&to=chiangyulun0914@gmail.com",
  },
];
