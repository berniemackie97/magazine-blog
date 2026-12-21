export const site = {
  name: "The Rack",
  tagline: "Bernie’s game devlog",
  description:
    "Bernie’s game devlog. Rebuilding Conquer Online 5517, scripting quests for BernieScape and making BunkerAuction and ZedZone on Roblox.",
  author: "Bernie",
  locale: "en-US",
  nav: [
    { label: "Issues", href: "/issues" },
    { label: "Publications", href: "/publications" },
    { label: "Archive", href: "/archive" },
  ],
} as const;

export type NavItem = (typeof site.nav)[number];
