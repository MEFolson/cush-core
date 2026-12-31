-- Briefing requests kept by the website when email delivery is unavailable.
create table if not exists briefing_enquiries (
  id text primary key,
  created_at timestamptz not null default now(),
  name text not null,
  institution text not null,
  role text not null default '',
  email text not null,
  corridor text not null default '',
  brief text not null default '',
  reference text not null default '',
  delivered boolean not null default false
);
