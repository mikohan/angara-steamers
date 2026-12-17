// The Lab: our idea bank and test log. Shown on the hidden page /lab (not for customers, not for Google).
// Add every headline, subheader and hero idea here so nothing gets lost.
// When an idea goes into a test, change its status and add the test id. Put the result numbers in `result`.
// Public text rules: plain 5th-grade English, no dashes, no "hot water" or degrees, no stain guarantee.

export type LabStatus = "Idea" | "Testing" | "Winner" | "Lost" | "Live now";

export type HeadlineIdea = {
  id: string; // short code to name it in chat, e.g. "H-A"
  headline: string;
  subheader?: string; // empty = keep the current subheader
  motive: string; // the reason to call that this version tests
  status: LabStatus;
  test?: string; // test id from LAB_TESTS
  result?: string; // numbers when the test ends
  added: string; // YYYY-MM-DD
};

const CURRENT_SUB =
  "We pull dirt and odor out of your couch and carpet. Fixed price, paid after you see the result. Don't like the result? We clean it again, free.";

export const HEADLINES: HeadlineIdea[] = [
  {
    id: "H-0",
    headline: "Couch & Carpet Cleaning in LA That Looks New Again",
    subheader: CURRENT_SUB,
    motive: "Before the test: what the site showed until Dec 16, 2026",
    status: "Idea",
    result: "Off the site while T-1 runs (Vlad's choice, not tested). Can come back as a version later.",
    test: "T-1",
    added: "2026-12-16",
  },
  {
    id: "H-A",
    headline:
      "Couch Cleaning at Your Home in Los Angeles. Looks New Again, or We Clean It Again Free.",
    motive: "Safety: the free re-clean",
    status: "Idea",
    result: "T-1 stopped Dec 16, 2026 before any data: too long, couch only. Vlad picked H-D.",
    test: "T-1",
    added: "2026-12-16",
  },
  {
    id: "H-B",
    headline:
      "We Clean Couches and Carpets at Your Home. You Pay After You See the Result.",
    motive: "No money risk: pay after",
    status: "Idea",
    result: "T-1 stopped Dec 16, 2026 before any data: too long, couch only. Vlad picked H-D.",
    test: "T-1",
    added: "2026-12-16",
  },
  {
    id: "H-C",
    headline: "Your Couch Looks New Again. Fixed Price, Paid After You See It.",
    motive: "The result",
    status: "Idea",
    result: "T-1 stopped Dec 16, 2026 before any data: too long, couch only. Vlad picked H-D.",
    test: "T-1",
    added: "2026-12-16",
  },
  {
    id: "H-D",
    headline: "Upholstery & Carpet Cleaning at Your Home in LA",
    subheader: "Fixed price. Pay after. Free re\u2011clean if you're not happy.", // \u2011 = hyphen that never breaks the line
    motive: "Vlad's pick: short, covers every service, all three promises in the subheader",
    status: "Live now",
    added: "2026-12-16",
  },
];

// The home page hero text (when no test runs).
export const HOME_HEADLINE_ID = "H-D";

export type MediaIdea = {
  id: string;
  label: string;
  kind: "video" | "image";
  src: string;
  poster?: string;
  note?: string;
  status: LabStatus;
};

export const HERO_MEDIA: MediaIdea[] = [
  {
    id: "M-0",
    label: "Process video (today's hero)",
    kind: "video",
    src: "/videos/land_process_720.mp4",
    status: "Live now",
  },
  {
    id: "M-1",
    label: "Vlad cleaning a gray couch (photo)",
    kind: "image",
    src: "/images/vlad-owner.webp",
    note: "Owner face in the hero: trust",
    status: "Idea",
  },
  {
    id: "M-2",
    label: "Real half-cleaned couch (photo)",
    kind: "image",
    src: "/images/lp/couch/huntington-beach-half-cleaned-tall.webp",
    note: "Real proof in one picture",
    status: "Idea",
  },
  {
    id: "M-3",
    label: "Real half-cleaned ottoman (photo)",
    kind: "image",
    src: "/images/before-after-1.jpg",
    note: "Strong contrast, a bit messy room",
    status: "Idea",
  },
];

export type LabTest = {
  id: string;
  what: string;
  where: string;
  versions: string;
  metric: string;
  stopWhen: string;
  status: "Planned" | "Running" | "Done";
  started?: string;
  result?: string;
};

export const LAB_TESTS: LabTest[] = [
  {
    id: "T-1",
    what: "Hero headline",
    where: "1) Meta ads: same ad, 3 headlines. 2) Then the website: each visitor gets one version at random.",
    versions: "H-A, H-B, H-C, one third of visitors each. H-A is the default (Google and anyone without JavaScript).",
    metric: "Leads per 100 visitors (forms, text clicks, call clicks). In ads: cost per lead.",
    stopWhen: "About 100 leads per version on the site. In ads: a clear winner on cost per lead.",
    status: "Done",
    result: "Stopped Dec 16, 2026 before any data. Vlad picked H-D for the home page. Next test: write new versions here first.",
    started: "When Vlad pushes commit (Dec 16, 2026). Count leads in GHL by tag \"hero T-1: H-A\" (H-B, H-C).",
  },
  {
    id: "T-2",
    what: "Hero subheader",
    where: "Website, after T-1 has a winner",
    versions: "Write them here first",
    metric: "Leads per 100 visitors",
    stopWhen: "About 100 leads per version",
    status: "Planned",
  },
  {
    id: "T-3",
    what: "Hero picture or video",
    where: "Meta ads first (same text, different picture), then the website",
    versions: "M-0, M-1, M-2, M-3",
    metric: "Cost per lead in ads, then leads per 100 visitors",
    stopWhen: "A clear winner in ads",
    status: "Planned",
  },
  {
    id: "T-4",
    what: "Slider picture (PROOF block)",
    where: "Pick by eye on this page, then test in ads. Not a lead test on the site: the slider is too far down to move leads.",
    versions: "PROOF-1 to PROOF-5",
    metric: "How many visitors drag the slider; cost per lead in ads",
    stopWhen: "Vlad picks",
    status: "Planned",
  },
];

// Rules for every test (agreed Dec 16, 2026).
export const LAB_RULES = [
  "Test one thing at a time. If the headline and the picture change together, we can't tell which one worked.",
  "One main number: leads per 100 visitors (forms, text clicks, call clicks).",
  "Don't stop early. Wait for the number of leads we agreed on.",
  "Every visitor keeps seeing the same version.",
  "Write the result here, even when a version loses.",
];

// The hero test running on the site now. null = no test (the home page shows HOME_HEADLINE_ID).
// Each visitor gets one letter at random and keeps it (cookie, 90 days). Leads get a GHL tag
// "hero T-1: H-A" and the version goes to Google Tag Manager as ab_test / ab_variant.
export const HERO_TEST: { id: string; cookie: string; versions: Record<string, string> } | null = null;
// T-1 was: { id: "T-1", cookie: "ab_t1", versions: { A: "H-A", B: "H-B", C: "H-C" } }

export function headlineById(id: string) {
  return HEADLINES.find((h) => h.id === id);
}
