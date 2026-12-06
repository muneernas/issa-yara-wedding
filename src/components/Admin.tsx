import { useEffect, useMemo, useState } from "react";
import "./Admin.css";

type LinkRow = {
  token: string;
  maxGuests: number;
  label: string;
  path: string;
  responses: number;
  totalAttending: number;
  accepted: number;
  declined: number;
};

type RecentRow = {
  id: string;
  status: string;
  guestCount: number;
  attendeeNames: string[];
  notes: string;
  createdAt: string;
  label: string;
  maxGuests: number;
};

type AdminData = {
  links: LinkRow[];
  totals: { responses: number; attending: number; accepted: number; declined: number };
  recent: RecentRow[];
};

const SECRET_KEY = "wedding-admin-secret";

export function Admin() {
  const [secret, setSecret] = useState(() => {
    try {
      return sessionStorage.getItem(SECRET_KEY) ?? "";
    } catch {
      return "";
    }
  });
  const [draft, setDraft] = useState("");
  const [data, setData] = useState<AdminData | null>(null);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState("");
  const [busy, setBusy] = useState(false);

  const origin = useMemo(() => window.location.origin, []);

  const load = async (token: string) => {
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/admin/rsvp", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || "Could not load RSVP data");
      setData(json as AdminData);
      try {
        sessionStorage.setItem(SECRET_KEY, token);
      } catch {
        /* ignore */
      }
      setSecret(token);
    } catch (err) {
      setData(null);
      setError(err instanceof Error ? err.message : "Error");
    } finally {
      setBusy(false);
    }
  };

  useEffect(() => {
    if (secret) void load(secret);
  }, []);

  const copyLink = async (path: string, label: string) => {
    const url = `${origin}${path}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(label);
      setTimeout(() => setCopied(""), 1600);
    } catch {
      setError("Could not copy — select the URL manually.");
    }
  };

  const runSetup = async () => {
    if (!secret) return;
    setBusy(true);
    setError("");
    try {
      const res = await fetch("/api/admin/setup", {
        method: "POST",
        headers: { Authorization: `Bearer ${secret}` },
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || "Setup failed");
      await load(secret);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Setup failed");
    } finally {
      setBusy(false);
    }
  };

  if (!secret || !data) {
    return (
      <div className="admin">
        <div className="admin__card">
          <h1>RSVP Admin</h1>
          <p>Enter the admin password to view links and responses.</p>
          <form
            className="admin__login"
            onSubmit={(e) => {
              e.preventDefault();
              void load(draft.trim());
            }}
          >
            <input
              type="password"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Admin password"
              autoComplete="current-password"
            />
            <button type="submit" disabled={busy || !draft.trim()}>
              {busy ? "Loading…" : "Open"}
            </button>
          </form>
          {error && <p className="admin__error">{error}</p>}
          <p className="admin__hint">
            First time? After setting <code>DATABASE_URL</code> and <code>ADMIN_SECRET</code> on Vercel,
            sign in here and click “Initialize database”.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="admin">
      <header className="admin__top">
        <div>
          <h1>RSVP Admin</h1>
          <p>
            {data.totals.responses} responses · {data.totals.attending} attending · {data.totals.declined}{" "}
            declined
          </p>
        </div>
        <div className="admin__actions">
          <button type="button" onClick={() => void load(secret)} disabled={busy}>
            Refresh
          </button>
          <button type="button" onClick={() => void runSetup()} disabled={busy}>
            Initialize database
          </button>
          <button
            type="button"
            className="is-quiet"
            onClick={() => {
              try {
                sessionStorage.removeItem(SECRET_KEY);
              } catch {
                /* ignore */
              }
              setSecret("");
              setData(null);
            }}
          >
            Sign out
          </button>
        </div>
      </header>

      {error && <p className="admin__error">{error}</p>}

      <section className="admin__section">
        <h2>Permanent RSVP links</h2>
        <div className="admin__table-wrap">
          <table>
            <thead>
              <tr>
                <th>Link</th>
                <th>Maximum guests</th>
                <th>Responses</th>
                <th>Total attending</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {data.links.map((row) => (
                <tr key={row.token}>
                  <td>
                    <strong>{row.label}</strong>
                    <div className="admin__url">
                      {origin}
                      {row.path}
                    </div>
                  </td>
                  <td>{row.maxGuests}</td>
                  <td>{row.responses}</td>
                  <td>{row.totalAttending}</td>
                  <td>
                    <button type="button" onClick={() => void copyLink(row.path, row.label)}>
                      {copied === row.label ? "Copied" : "Copy Link"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="admin__section">
        <h2>By maximum</h2>
        <div className="admin__stats">
          {data.links.map((row) => (
            <article key={row.token}>
              <h3>Maximum {row.maxGuests}</h3>
              <p>
                Responses: <strong>{row.responses}</strong>
              </p>
              <p>
                Total attending: <strong>{row.totalAttending}</strong>
              </p>
              <p className="admin__muted">
                Accepted {row.accepted} · Declined {row.declined}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="admin__section">
        <h2>Recent responses</h2>
        <div className="admin__table-wrap">
          <table>
            <thead>
              <tr>
                <th>When</th>
                <th>Link</th>
                <th>Status</th>
                <th>Guests</th>
                <th>Names</th>
                <th>Notes</th>
              </tr>
            </thead>
            <tbody>
              {data.recent.length === 0 ? (
                <tr>
                  <td colSpan={6}>No responses yet.</td>
                </tr>
              ) : (
                data.recent.map((row) => (
                  <tr key={row.id}>
                    <td>{new Date(row.createdAt).toLocaleString()}</td>
                    <td>
                      {row.label} (max {row.maxGuests})
                    </td>
                    <td>{row.status}</td>
                    <td>{row.guestCount}</td>
                    <td>{row.attendeeNames.join(", ") || "—"}</td>
                    <td>{row.notes || "—"}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
