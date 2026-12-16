// How many couches and carpets Angara Steamers has cleaned. THE one place for this number.
// Rule from Vlad (Dec 16, 2026): about 3 couches or carpets a day since we opened
// on April 10, 2023 (the Google Business Profile opening date). The number grows by itself,
// so it is never out of date. Pages are built on the server, so it updates on every new build.
const OPENED_UTC = Date.UTC(2023, 3, 10); // April 10, 2023 (months start at 0)
const JOBS_PER_DAY = 3;
const DAY_MS = 24 * 60 * 60 * 1000;

// Exact estimate, e.g. 4038.
export function jobsDone(now: Date = new Date()): number {
  const days = Math.max(0, Math.floor((now.getTime() - OPENED_UTC) / DAY_MS));
  return days * JOBS_PER_DAY;
}

// Rounded down to the hundred, for people: "4,000+".
export function jobsDoneLabel(now: Date = new Date()): string {
  const rounded = Math.floor(jobsDone(now) / 100) * 100;
  return `${rounded.toLocaleString("en-US")}+`;
}

// Full line for headers: "4,000+ couches and carpets cleaned since 2023".
export function jobsDoneLine(now: Date = new Date()): string {
  return `${jobsDoneLabel(now)} couches and carpets cleaned since 2023`;
}

// Years in business, counted from the opening date: 3 (Dec 2026).
export function yearsInBusiness(now: Date = new Date()): number {
  return Math.floor((now.getTime() - OPENED_UTC) / (365.25 * DAY_MS));
}
