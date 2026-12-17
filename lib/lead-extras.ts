// Shared by the lead forms (components/common/LeadExtras.tsx) and the server actions.

export const WHEN_OPTIONS = ["This week", "Next week", "Weekend"] as const;

// LA County ZIPs start with 900-918 or 935 (Lancaster, Palmdale). A few borderline
// ZIPs may warn by mistake, so this only shows a note and never stops the form.
export function looksLikeLaCounty(zip: string): boolean {
  if (!/^\d{5}$/.test(zip)) return true;
  const p = Number(zip.slice(0, 3));
  return (p >= 900 && p <= 918) || p === 935;
}

// Server side: read and clean the two fields from a form.
export function readLeadExtras(formData: FormData): { zip: string; when: string } {
  const zip = ((formData.get("zip") as string) || "").replace(/\D/g, "").slice(0, 5);
  const w = (formData.get("when") as string) || "";
  const when = (WHEN_OPTIONS as readonly string[]).includes(w) ? w : "";
  return { zip, when };
}
