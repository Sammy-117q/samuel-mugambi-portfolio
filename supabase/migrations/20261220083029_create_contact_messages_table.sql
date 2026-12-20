/*
# Create contact_messages table for portfolio contact form

1. Plain-English explanation
   Samuel Mugambi's portfolio site includes a contact form. Visitors fill in their
   name, email, subject, and message. The browser writes each submission directly
   to this table using the public (anon) key. Nobody can read the submissions back
   through the public key — Samuel reads them privately in the Supabase dashboard.

2. New Tables
   - `contact_messages`
     - `id` (uuid, primary key, auto-generated)
     - `name` (text, not null) — visitor's name
     - `email` (text, not null) — visitor's reply-to address
     - `subject` (text, not null) — short topic line
     - `message` (text, not null) — the body of the message
     - `created_at` (timestamptz, defaults to now)

3. Security
   - Row Level Security is ENABLED on `contact_messages`.
   - Grants: `anon` and `authenticated` get INSERT only, on the four content
     columns (id is auto-generated; created_at has a default). No SELECT grant
     means no one can read submissions through the public key.
   - Policies: one INSERT-only policy for anon, one for authenticated, with
     WITH CHECK constraints enforcing server-side length and format limits so a
     crafted request cannot bypass the frontend validation:
       - name: 1–120 characters
       - email: must contain a local part and a domain (basic shape check)
       - subject: 1–200 characters
       - message: 1–5000 characters
   - No SELECT / UPDATE / DELETE policies exist, so those verbs are denied to
     both anon and authenticated even if grants were widened by accident.

4. Important notes
   - Single-tenant, no-auth app: the form is filled by anonymous visitors.
   - There is intentionally no public read path. To review messages, sign in to
     the Supabase dashboard (service role) or query with the service role key.
*/

CREATE TABLE IF NOT EXISTS contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  subject text NOT NULL,
  message text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON contact_messages FROM anon, authenticated;

GRANT INSERT (name, email, subject, message) ON contact_messages TO anon, authenticated;

DROP POLICY IF EXISTS "anon_can_submit_contact_message" ON contact_messages;
CREATE POLICY "anon_can_submit_contact_message"
ON contact_messages FOR INSERT
TO anon
WITH CHECK (
  char_length(name) BETWEEN 1 AND 120
  AND char_length(email) BETWEEN 3 AND 254
  AND email ~ '^[^@[:space:]]+@[^@[:space:]]+\.[^@[:space:]]+$'
  AND char_length(subject) BETWEEN 1 AND 200
  AND char_length(message) BETWEEN 1 AND 5000
);

DROP POLICY IF EXISTS "authenticated_can_submit_contact_message" ON contact_messages;
CREATE POLICY "authenticated_can_submit_contact_message"
ON contact_messages FOR INSERT
TO authenticated
WITH CHECK (
  char_length(name) BETWEEN 1 AND 120
  AND char_length(email) BETWEEN 3 AND 254
  AND email ~ '^[^@[:space:]]+@[^@[:space:]]+\.[^@[:space:]]+$'
  AND char_length(subject) BETWEEN 1 AND 200
  AND char_length(message) BETWEEN 1 AND 5000
);
