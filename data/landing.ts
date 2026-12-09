// Ad landing pages that hide the site menu and footer, so the only paths
// on the page lead to the form, the phone and the cart.
export const NO_CHROME_PATHS = [
  "/lp/carpet-cleaning-los-angeles",
  "/lp/couch-cleaning-los-angeles",
  "/lp/couch-cleaning-los-angeles-video",
  "/lp/carpet-cleaning-la",
  "/lp/carpet-cleaning-la-video",
  "/lp/sofa-couch-shampoo",
  "/lp/sofa-couch-shampoo-video",
];

// Every ad landing page on the site, for the internal list at /lp.
// Add a line here when a new landing page is created.
export const LANDING_PAGES: {
  group: string;
  path: string;
  name: string;
  note: string;
}[] = [
  {
    group: "Couch, new text (Dec 2026)",
    path: "/lp/sofa-couch-shampoo",
    name: "Sofa and Couch Shampoo, photo",
    note: "Version A. Text agreed on Dec 8 and 9. City from the link: ?city=Santa+Monica",
  },
  {
    group: "Couch, new text (Dec 2026)",
    path: "/lp/sofa-couch-shampoo-video",
    name: "Sofa and Couch Shampoo, video",
    note: "Version B. Same page with the hero video.",
  },
  {
    group: "New lead campaign (live since Dec 6, 2026)",
    path: "/lp/couch-cleaning-los-angeles",
    name: "Couch cleaning, photo",
    note: "Version A.",
  },
  {
    group: "New lead campaign (live since Dec 6, 2026)",
    path: "/lp/couch-cleaning-los-angeles-video",
    name: "Couch cleaning, video",
    note: "Version B.",
  },
  {
    group: "New lead campaign (live since Dec 6, 2026)",
    path: "/lp/carpet-cleaning-la",
    name: "Carpet cleaning, photo",
    note: "Version A.",
  },
  {
    group: "New lead campaign (live since Dec 6, 2026)",
    path: "/lp/carpet-cleaning-la-video",
    name: "Carpet cleaning, video",
    note: "Version B.",
  },
  {
    group: "Older pages",
    path: "/lp/carpet-cleaning-los-angeles",
    name: "Carpet cleaning in Los Angeles",
    note: "The first carpet ad page.",
  },
  {
    group: "Older pages",
    path: "/lp/upholstery-cleaning-in-los-angeles",
    name: "Upholstery cleaning in Los Angeles",
    note: "",
  },
  {
    group: "Older pages",
    path: "/lp/upholstery-cleaning-orange-county",
    name: "Upholstery cleaning in Orange County",
    note: "",
  },
  {
    group: "Older pages",
    path: "/lp/upholstery-disinfection",
    name: "Upholstery disinfection",
    note: "",
  },
];
