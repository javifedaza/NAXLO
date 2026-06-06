CREATE TABLE public.contact_submissions (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  company text,
  email text not null,
  message text not null,
  language text,
  created_at timestamptz not null default now()
);

GRANT INSERT ON public.contact_submissions TO anon, authenticated;
GRANT ALL ON public.contact_submissions TO service_role;

ALTER TABLE public.contact_submissions ENABLE ROW LEVEL SECURITY;

-- Allow anyone to insert a submission
CREATE POLICY "Anyone can submit contact form"
ON public.contact_submissions
FOR INSERT
TO anon, authenticated
WITH CHECK (
  length(name) between 1 and 200
  AND length(email) between 3 and 320
  AND length(message) between 1 and 5000
  AND (company IS NULL OR length(company) <= 200)
);

-- No SELECT policy: clients cannot read submissions. Only service_role (backend) can read.