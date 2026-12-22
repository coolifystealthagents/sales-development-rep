import type { ReactNode } from "react";

const shapes: Record<string, ReactNode> = {
  calendar: <><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18m-13 5h2m4 0h2m-8 3h2"/></>,
  check: <><rect x="3" y="3" width="18" height="18" rx="3"/><path d="m7 12 3 3 7-7"/></>,
  database: <><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 4 16 4 16 0V5M4 12c0 4 16 4 16 0"/></>,
  list: <><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></>,
  search: <><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/></>,
};
const homeIcons: Record<string, string> = {
  "prospect-research": "search",
  "list-building-enrichment": "list",
  "outreach-operations": "mail",
  "crm-hygiene": "database",
  "meeting-coordination": "calendar",
  "sequence-quality-review": "check"
};
const capabilityIcons: Record<string, string> = {};
export function ServiceCapabilityIcon({ item, area }: { item: string; area: "home" | "scope" }) {
  const shape = shapes[(area === "home" ? homeIcons : capabilityIcons)[item]];
  if (!shape) return null;
  return <svg data-home-service-icon={area === "home" ? "" : undefined} data-native-scope-icon={area === "scope" ? "" : undefined}
    aria-hidden="true" focusable="false" width="24" height="24" viewBox="0 0 24 24"
    fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"
    style={{ width: 24, height: 24, flex: "0 0 24px", marginTop: 1 }}>{shape}</svg>;
}
