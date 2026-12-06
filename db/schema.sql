-- Neon / Postgres schema for token-based RSVP links (no guest database)

CREATE TABLE IF NOT EXISTS rsvp_links (
  id SERIAL PRIMARY KEY,
  token TEXT NOT NULL UNIQUE,
  max_guests INTEGER NOT NULL CHECK (max_guests BETWEEN 1 AND 7),
  label TEXT NOT NULL,
  active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS rsvp_responses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  rsvp_link_id INTEGER NOT NULL REFERENCES rsvp_links (id) ON DELETE CASCADE,
  status TEXT NOT NULL CHECK (status IN ('accepted', 'declined')),
  guest_count INTEGER NOT NULL DEFAULT 0 CHECK (guest_count >= 0),
  attendee_names TEXT[] NOT NULL DEFAULT '{}',
  notes TEXT NOT NULL DEFAULT '',
  language TEXT NOT NULL DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS rsvp_responses_link_idx ON rsvp_responses (rsvp_link_id);
CREATE INDEX IF NOT EXISTS rsvp_responses_created_idx ON rsvp_responses (created_at DESC);

-- Permanent reusable links (tokens do not reveal the guest limit)
INSERT INTO rsvp_links (token, max_guests, label)
VALUES
  ('k7mN2pQx', 1, 'RSVP 1'),
  ('vR9wL4hT', 2, 'RSVP 2'),
  ('qH3cY8nB', 3, 'RSVP 3'),
  ('sD6fJ1mK', 4, 'RSVP 4'),
  ('pW5tA9xE', 5, 'RSVP 5'),
  ('zL2uG7rC', 6, 'RSVP 6'),
  ('mX4nQ8wF', 7, 'RSVP 7')
ON CONFLICT (token) DO NOTHING;
