/*
# Create leads table (single-tenant, no auth)

1. Plain-English explanation
This migration creates the table that stores leads captured by the digital
marketing agency landing page. Visitors fill the lead capture form (name,
email, WhatsApp, company and budget), and each submission is saved here.

2. New Tables
- `leads`
  - `id` (uuid, primary key, auto-generated)
  - `name` (text, not null) - visitor's full name
  - `email` (text, not null) - visitor's email
  - `whatsapp` (text, not null) - visitor's WhatsApp phone number
  - `company` (text, nullable) - visitor's company name (optional)
  - `budget` (text, not null) - selected monthly budget range
  - `message` (text, nullable) - optional message from the visitor
  - `created_at` (timestamp with time zone, defaults to now)

3. Security
- Enable RLS on `leads`.
- Grant INSERT only to `anon` and `authenticated` (the landing page has no
  sign-in, so visitors submit as `anon`).
- INSERT-only policy: the public can add leads but can never read, update or
  delete them. Reading leads is done by the agency with service-level access.

4. Important notes
- The table is write-only for the public (INSERT policy with a CHECK that the
  required fields are present). This is intentional: leads are sensitive
  business data and must not be publicly readable.
- No `user_id` column: single-tenant, no authentication in this app.
*/

CREATE TABLE IF NOT EXISTS leads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  whatsapp text NOT NULL,
  company text,
  budget text NOT NULL,
  message text,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE leads ENABLE ROW LEVEL SECURITY;

GRANT INSERT (name, email, whatsapp, company, budget, message) ON leads TO anon, authenticated;

DROP POLICY IF EXISTS "Anyone can submit a lead" ON leads;
CREATE POLICY "Anyone can submit a lead"
ON leads FOR INSERT
TO anon, authenticated
WITH CHECK (
  name IS NOT NULL AND length(trim(name)) > 0
  AND email IS NOT NULL AND email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'
  AND whatsapp IS NOT NULL AND length(trim(whatsapp)) >= 8
  AND budget IS NOT NULL AND length(trim(budget)) > 0
);
