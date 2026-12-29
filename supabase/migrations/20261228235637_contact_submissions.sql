-- Contact form submissions. Saved by the server before email is sent, so a
-- failed Resend call does not lose the message. Public clients cannot read
-- or write this table. The service role inserts from /api/contact.

create table if not exists public.contact_submissions (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  email text not null,
  studio text,
  reason text not null,
  project_name text,
  project_city text,
  message text not null,
  media_url text,
  rights_confirmed boolean not null default false,
  ip_hash text,
  email_sent boolean not null default false,
  email_error text,
  constraint contact_submissions_reason_check
    check (reason in ('submit', 'correction', 'press', 'other')),
  constraint contact_submissions_name_len
    check (char_length(name) between 1 and 120),
  constraint contact_submissions_email_len
    check (char_length(email) between 3 and 254),
  constraint contact_submissions_message_len
    check (char_length(message) between 1 and 5000),
  constraint contact_submissions_studio_len
    check (studio is null or char_length(studio) <= 160),
  constraint contact_submissions_project_name_len
    check (project_name is null or char_length(project_name) <= 200),
  constraint contact_submissions_project_city_len
    check (project_city is null or char_length(project_city) <= 120),
  constraint contact_submissions_media_url_len
    check (media_url is null or char_length(media_url) <= 2000)
);

create index if not exists contact_submissions_created_at_idx
  on public.contact_submissions (created_at desc);

create index if not exists contact_submissions_ip_hash_created_at_idx
  on public.contact_submissions (ip_hash, created_at desc);

alter table public.contact_submissions enable row level security;

revoke all on table public.contact_submissions from public, anon, authenticated;

grant select, insert, update on table public.contact_submissions to service_role;
grant select on table public.contact_submissions to authenticated;

drop policy if exists "Admins can read contact submissions" on public.contact_submissions;
create policy "Admins can read contact submissions"
  on public.contact_submissions
  for select
  to authenticated
  using (public.has_role((select auth.uid()), 'admin'));
