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
      if (!res.ok) throw new Error(json.error || "Wrong password, or the page could not load.");
      setData(json as AdminData);
      try {
        sessionStorage.setItem(SECRET_KEY, token);
      } catch {
        /* ignore */
      }
      setSecret(token);
    } catch (err) {
      setData(null);
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setBusy(false);
    }
  };

  useEffect(() => {
    if (secret) void load(secret);
  }, []);

  const copyLink = async (path: string, key: string) => {
    const url = `${origin}${path}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(key);
      setTimeout(() => setCopied(""), 1600);
    } catch {
      setError("Could not copy. Long-press the link and copy it yourself.");
    }
  };

  const signOut = () => {
    try {
      sessionStorage.removeItem(SECRET_KEY);
    } catch {
      /* ignore */
    }
    setSecret("");
    setData(null);
    setDraft("");
  };

  if (!secret || !data) {
    return (
      <div className="admin">
        <div className="admin__card">
          <p className="admin__kicker">Issa &amp; Yara</p>
          <h1>Guest replies</h1>
          <p className="admin__lead">Enter the password to see your RSVP links and who has replied.</p>
          <form
            className="admin__login"
            onSubmit={(e) => {
              e.preventDefault();
              void load(draft.trim());
            }}
          >
            <label className="admin__label" htmlFor="admin-pass">
              Password
            </label>
            <input
              id="admin-pass"
              type="password"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Password"
              autoComplete="current-password"
            />
            <button type="submit" disabled={busy || !draft.trim()}>
              {busy ? "Opening…" : "Continue"}
            </button>
          </form>
          {error && <p className="admin__error">{error}</p>}
        </div>
      </div>
    );
  }

  return (
    <div className="admin">
      <header className="admin__top">
        <div>
          <p className="admin__kicker">Issa &amp; Yara</p>
          <h1>Guest replies</h1>
        </div>
        <div className="admin__actions">
          <button type="button" onClick={() => void load(secret)} disabled={busy}>
            Refresh
          </button>
          <button type="button" className="is-quiet" onClick={signOut}>
            Sign out
          </button>
        </div>
      </header>

      {error && <p className="admin__error">{error}</p>}

      <section className="admin__summary" aria-label="Overview">
        <div>
          <strong>{data.totals.attending}</strong>
          <span>People coming</span>
        </div>
        <div>
          <strong>{data.totals.accepted}</strong>
          <span>Yes replies</span>
        </div>
        <div>
          <strong>{data.totals.declined}</strong>
          <span>No replies</span>
        </div>
        <div>
          <strong>{data.totals.responses}</strong>
          <span>Total replies</span>
        </div>
      </section>
      <p className="admin__help admin__help--summary">
        “People coming” is the headcount (e.g. 3 parties of 2 + 2 parties of 1 = 8 people). “Yes replies” is how
        many invitation links said yes.
      </p>

      <section className="admin__section">
        <h2>Send these links</h2>
        <p className="admin__help">
          Pick the link that matches how many seats the guest has. Copy it and send it on WhatsApp with the
          invitation.
        </p>
        <div className="admin__links">
          {data.links.map((row) => {
            const url = `${origin}${row.path}`;
            const key = row.token;
            return (
              <article key={key} className="admin__link-card">
                <div className="admin__link-head">
                  <h3>
                    Up to {row.maxGuests} {row.maxGuests === 1 ? "guest" : "guests"}
                  </h3>
                  <button type="button" onClick={() => void copyLink(row.path, key)}>
                    {copied === key ? "Copied!" : "Copy link"}
                  </button>
                </div>
                <p className="admin__url">{url}</p>
                <p className="admin__link-meta">
                  {row.responses} {row.responses === 1 ? "reply" : "replies"} · {row.totalAttending} coming
                </p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="admin__section">
        <h2>Latest replies</h2>
        {data.recent.length === 0 ? (
          <p className="admin__empty">No one has replied yet.</p>
        ) : (
          <ul className="admin__replies">
            {data.recent.map((row) => (
              <li key={row.id}>
                <div className="admin__reply-top">
                  <span className={`admin__badge is-${row.status}`}>
                    {row.status === "accepted" ? "Coming" : "Not coming"}
                  </span>
                  <time dateTime={row.createdAt}>{new Date(row.createdAt).toLocaleString()}</time>
                </div>
                <p className="admin__reply-main">
                  {row.status === "accepted"
                    ? `${row.guestCount} ${row.guestCount === 1 ? "guest" : "guests"} · up to ${row.maxGuests} allowed`
                    : `Declined · link allows up to ${row.maxGuests}`}
                </p>
                {row.attendeeNames.length > 0 && (
                  <p className="admin__reply-names">{row.attendeeNames.join(", ")}</p>
                )}
                {row.notes && <p className="admin__reply-note">“{row.notes}”</p>}
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
