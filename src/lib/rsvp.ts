/** Permanent RSVP links live under /rsvp/:token */

export function readRsvpToken(): string | null {
  const path = window.location.pathname.replace(/\/+$/, "");
  const match = path.match(/\/rsvp\/([A-Za-z0-9_-]{6,32})$/i);
  if (match) return match[1];
  const q = new URLSearchParams(window.location.search).get("rsvp")?.trim();
  return q || null;
}

export function isAdminPath(): boolean {
  const path = window.location.pathname.replace(/\/+$/, "");
  return /\/admin$/i.test(path);
}

export function responseStoreKey(token: string) {
  return `rsvp:response:${token}`;
}

export function loadStoredResponseId(token: string): string | null {
  try {
    return localStorage.getItem(responseStoreKey(token));
  } catch {
    return null;
  }
}

export function saveStoredResponseId(token: string, id: string) {
  try {
    localStorage.setItem(responseStoreKey(token), id);
  } catch {
    /* private mode */
  }
}

export function clearStoredResponseId(token: string) {
  try {
    localStorage.removeItem(responseStoreKey(token));
  } catch {
    /* ignore */
  }
}

export type RsvpLinkInfo = {
  token: string;
  maxGuests: number;
  label: string;
  previous: {
    id: string;
    status: "accepted" | "declined";
    guest_count: number;
    attendee_names: string[];
    notes: string;
  } | null;
};

export async function fetchRsvpLink(token: string, responseId?: string | null) {
  const q = responseId ? `?responseId=${encodeURIComponent(responseId)}` : "";
  const res = await fetch(`/api/rsvp/${encodeURIComponent(token)}${q}`);
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || "RSVP link not found");
  return data as RsvpLinkInfo;
}

export async function submitRsvp(
  token: string,
  payload: {
    attending: boolean;
    guestCount: number;
    attendeeNames: string[];
    notes: string;
    language: string;
    responseId?: string | null;
  },
) {
  const method = payload.responseId ? "PATCH" : "POST";
  const res = await fetch(`/api/rsvp/${encodeURIComponent(token)}`, {
    method,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || "Could not send RSVP");
  return data as {
    id: string;
    status: "accepted" | "declined";
    guestCount: number;
    attendeeNames: string[];
    maxGuests: number;
  };
}
