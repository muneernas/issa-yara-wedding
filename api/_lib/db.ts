import { neon } from "@neondatabase/serverless";

export function sql() {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL is not configured");
  return neon(url);
}

export type RsvpLink = {
  id: number;
  token: string;
  max_guests: number;
  label: string;
  active: boolean;
};

export type RsvpResponse = {
  id: string;
  rsvp_link_id: number;
  status: "accepted" | "declined";
  guest_count: number;
  attendee_names: string[];
  notes: string;
  language: string;
  created_at: string;
  updated_at: string;
};
