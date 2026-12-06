import type { VercelRequest, VercelResponse } from "@vercel/node";
import { sql } from "../_lib/db.js";
import { fail, ok, requireAdmin, setCors } from "../_lib/http.js";

export default async function handler(req: VercelRequest, res: VercelResponse) {
  setCors(res);
  if (req.method === "OPTIONS") return res.status(204).end();
  if (req.method !== "GET") return fail(res, 405, "Method not allowed");
  if (!requireAdmin(req, res)) return;

  try {
    const links = (await sql()`
      SELECT
        l.id,
        l.token,
        l.max_guests,
        l.label,
        l.active,
        COUNT(r.id)::int AS responses,
        COALESCE(SUM(CASE WHEN r.status = 'accepted' THEN r.guest_count ELSE 0 END), 0)::int AS total_attending,
        COALESCE(SUM(CASE WHEN r.status = 'accepted' THEN 1 ELSE 0 END), 0)::int AS accepted,
        COALESCE(SUM(CASE WHEN r.status = 'declined' THEN 1 ELSE 0 END), 0)::int AS declined
      FROM rsvp_links l
      LEFT JOIN rsvp_responses r ON r.rsvp_link_id = l.id
      GROUP BY l.id
      ORDER BY l.max_guests ASC
    `) as Array<{
      id: number;
      token: string;
      max_guests: number;
      label: string;
      active: boolean;
      responses: number;
      total_attending: number;
      accepted: number;
      declined: number;
    }>;

    const recent = (await sql()`
      SELECT
        r.id,
        r.status,
        r.guest_count,
        r.attendee_names,
        r.notes,
        r.language,
        r.created_at::text,
        r.updated_at::text,
        l.token,
        l.max_guests,
        l.label
      FROM rsvp_responses r
      JOIN rsvp_links l ON l.id = r.rsvp_link_id
      ORDER BY r.created_at DESC
      LIMIT 100
    `) as Array<{
      id: string;
      status: string;
      guest_count: number;
      attendee_names: string[];
      notes: string;
      language: string;
      created_at: string;
      updated_at: string;
      token: string;
      max_guests: number;
      label: string;
    }>;

    const totals = links.reduce(
      (acc, row) => {
        acc.responses += row.responses;
        acc.attending += row.total_attending;
        acc.accepted += row.accepted;
        acc.declined += row.declined;
        return acc;
      },
      { responses: 0, attending: 0, accepted: 0, declined: 0 },
    );

    return ok(res, {
      links: links.map((l) => ({
        id: l.id,
        token: l.token,
        maxGuests: l.max_guests,
        label: l.label,
        active: l.active,
        path: `/rsvp/${l.token}`,
        responses: l.responses,
        totalAttending: l.total_attending,
        accepted: l.accepted,
        declined: l.declined,
      })),
      totals,
      recent: recent.map((r) => ({
        id: r.id,
        status: r.status,
        guestCount: r.guest_count,
        attendeeNames: r.attendee_names,
        notes: r.notes,
        language: r.language,
        createdAt: r.created_at,
        updatedAt: r.updated_at,
        token: r.token,
        maxGuests: r.max_guests,
        label: r.label,
      })),
    });
  } catch (err) {
    console.error(err);
    return fail(res, 500, "Server error");
  }
}
