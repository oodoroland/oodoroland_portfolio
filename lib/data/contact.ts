export interface ContactLink {
  key: string;
  href: string;
  label: string;
  meta: string;
  external?: boolean;
}

export const CONTACT_LINKS: ContactLink[] = [
  { key: "email", href: "mailto:roland@oodoroland.com", label: "roland@oodoroland.com", meta: "EMAIL" },
  {
    key: "github",
    href: "https://github.com/oodoroland",
    label: "github.com/oodoroland",
    meta: "GITHUB",
    external: true,
  },
  {
    key: "linkedin",
    href: "https://linkedin.com/in/roland-uchenna-oodo",
    label: "linkedin.com/in/roland-uchenna-oodo",
    meta: "LINKEDIN",
    external: true,
  },
  {
    key: "portfolio",
    href: "https://oodoroland.com",
    label: "oodoroland.com",
    meta: "PORTFOLIO SOURCE / WRITING",
    external: true,
  },
];
