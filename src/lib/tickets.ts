export const CATEGORIES = [
  { value: "microsoft_365", label: "Microsoft 365" },
  { value: "networking", label: "Networking" },
  { value: "cloud_services", label: "Cloud Services" },
  { value: "cybersecurity", label: "Cybersecurity" },
  { value: "general_support", label: "General Support" },
] as const;

export const PRIORITIES = [
  { value: "low", label: "Low" },
  { value: "medium", label: "Medium" },
  { value: "high", label: "High" },
  { value: "critical", label: "Critical" },
] as const;

export const STATUSES = [
  { value: "open", label: "Open", color: "oklch(0.78 0.2 25)" },
  { value: "in_progress", label: "In Progress", color: "oklch(0.75 0.18 75)" },
  { value: "waiting_for_client", label: "Waiting for Client", color: "oklch(0.7 0.15 220)" },
  { value: "closed", label: "Closed", color: "oklch(0.55 0.02 260)" },
] as const;

export const labelFor = <T extends { value: string; label: string }>(arr: readonly T[], v: string) =>
  arr.find((x) => x.value === v)?.label ?? v;
