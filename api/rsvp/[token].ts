import type { VercelRequest, VercelResponse } from "@vercel/node";
import { sql, type RsvpLink, type RsvpResponse } from "../_lib/db.js";
import { fail, ok, readJson, setCors } from "../_lib/http.js";

type SubmitBody = {
  attending?: boolean;
  guestCount?: number;
  attendeeNames?: string[];
  notes?: string;
  language?: string;
  responseId?: string;
};

async function getLink(token: string): Promise<RsvpLink | null> {
  const rows = (await sql()`
    SELECT id, token, max_guests, label, active
    FROM rsvp_links
    WHERE token = ${token}
    LIMIT 1
  `) as RsvpLink[];
  return rows[0] ?? null;
}

function normalizeNames(names: unknown, count: number): string[] {
  if (!Array.isArray(names)) return [];
  return names
    .slice(0, count)
    .map((n) => String(n ?? "").trim())
    .filter(Boolean);
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  setCors(res);
  if (req.method === "OPTIONS") return res.status(204).end();

  const token = String(req.query.token ?? "").trim();
  if (!/^[A-Za-z0-9_-]{6,32}$/.test(token)) {
    return fail(res, 400, "Invalid RSVP link");
  }

  try {
    if (req.method === "GET") {
      const link = await getLink(token);
      if (!link || !link.active) return fail(res, 404, "RSVP link not found");

      const responseId = String(req.query.responseId ?? "").trim();
      let previous: RsvpResponse | null = null;
      if (responseId) {
        const rows = (await sql()`
          SELECT id, rsvp_link_id, status, guest_count, attendee_names, notes, language,
                 created_at::text, updated_at::text
          FROM rsvp_responses
          WHERE id = ${responseId}::uuid AND rsvp_link_id = ${link.id}
          LIMIT 1
        `) as RsvpResponse[];
        previous = rows[0] ?? null;
      }

      return ok(res, {
        token: link.token,
        maxGuests: link.max_guests,
        label: link.label,
        previous,
      });
    }

    if (req.method === "POST" || req.method === "PATCH") {
      const link = await getLink(token);
      if (!link || !link.active) return fail(res, 404, "RSVP link not found");

      const body = readJson<SubmitBody>(req);
      if (typeof body.attending !== "boolean") {
        return fail(res, 400, "Please choose accept or decline");
      }

      const max = link.max_guests;
      let guestCount = 0;
      let attendeeNames: string[] = [];
      let status: "accepted" | "declined" = "declined";

      if (body.attending) {
        const requested = Math.floor(Number(body.guestCount));
        if (!Number.isFinite(requested) || requested < 1) {
          return fail(res, 400, "Please choose how many guests are attending");
        }
        // Server enforces the link's maximum — never trust the client.
        if (requested > max) {
          return fail(res, 400, `This link allows at most ${max} guest(s)`);
        }
        guestCount = requested;
        attendeeNames = normalizeNames(body.attendeeNames, guestCount);
        if (attendeeNames.length !== guestCount) {
          return fail(res, 400, "Please enter a name for each attending guest");
        }
        status = "accepted";
      }

      const notes = String(body.notes ?? "").trim().slice(0, 1000);
      const language = String(body.language ?? "").trim().slice(0, 8);
      const responseId = String(body.responseId ?? "").trim();

      if (req.method === "PATCH" || responseId) {
        if (!responseId) return fail(res, 400, "Missing response id");
        const updated = (await sql()`
          UPDATE rsvp_responses
          SET status = ${status},
              guest_count = ${guestCount},
              attendee_names = ${attendeeNames},
              notes = ${notes},
              language = ${language},
              updated_at = NOW()
          WHERE id = ${responseId}::uuid AND rsvp_link_id = ${link.id}
          RETURNING id, status, guest_count, attendee_names, notes, language,
                    created_at::text, updated_at::text
        `) as RsvpResponse[];
        if (!updated[0]) return fail(res, 404, "Previous response not found");
        return ok(res, {
          id: updated[0].id,
          status: updated[0].status,
          guestCount: updated[0].guest_count,
          attendeeNames: updated[0].attendee_names,
          maxGuests: max,
        });
      }

      const inserted = (await sql()`
        INSERT INTO rsvp_responses
          (rsvp_link_id, status, guest_count, attendee_names, notes, language)
        VALUES
          (${link.id}, ${status}, ${guestCount}, ${attendeeNames}, ${notes}, ${language})
        RETURNING id, status, guest_count, attendee_names, notes, language,
                  created_at::text, updated_at::text
      `) as RsvpResponse[];

      return ok(
        res,
        {
          id: inserted[0].id,
          status: inserted[0].status,
          guestCount: inserted[0].guest_count,
          attendeeNames: inserted[0].attendee_names,
          maxGuests: max,
        },
        201,
      );
    }

    return fail(res, 405, "Method not allowed");
  } catch (err) {
    console.error(err);
    return fail(res, 500, "Server error");
  }
}
