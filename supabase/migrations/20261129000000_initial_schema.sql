-- Grundschema: Mandanten, Kontakte, Einwilligungen, Kampagnen, Ereignisse, Audit-Log.
-- Jede Tabelle mit Kundendaten trägt organization_id und ist per Row-Level-Security
-- auf die Mitglieder dieser Organisation beschränkt.

create extension if not exists citext with schema extensions;

-- ---------------------------------------------------------------------------
-- Typen
-- ---------------------------------------------------------------------------
create type member_role as enum ('owner', 'admin', 'editor');
create type contact_status as enum ('pending', 'subscribed', 'unsubscribed', 'bounced', 'complained');
create type campaign_status as enum ('draft', 'scheduled', 'sending', 'sent', 'paused', 'failed');
create type sending_status as enum ('onboarding', 'active', 'paused', 'suspended');
create type email_event_type as enum ('sent', 'delivered', 'opened', 'clicked', 'bounced', 'complained', 'unsubscribed');

-- ---------------------------------------------------------------------------
-- Organisationen & Mitglieder
-- ---------------------------------------------------------------------------
create table organizations (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 2 and 120),
  plan text not null default 'free',
  sending_status sending_status not null default 'onboarding',
  daily_send_limit integer not null default 500,      -- stufenweise Freischaltung
  sender_domain text,
  sender_domain_verified boolean not null default false,
  dpa_accepted_at timestamptz,                         -- AVV-Zustimmung
  created_at timestamptz not null default now()
);

create table organization_members (
  organization_id uuid not null references organizations(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  role member_role not null default 'editor',
  created_at timestamptz not null default now(),
  primary key (organization_id, user_id)
);
create index on organization_members (user_id);

-- Hilfsfunktionen für RLS (security definer, damit sie selbst nicht an RLS scheitern)
create or replace function is_org_member(org uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from organization_members
    where organization_id = org and user_id = auth.uid()
  );
$$;

create or replace function has_org_role(org uuid, roles member_role[])
returns boolean language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from organization_members
    where organization_id = org and user_id = auth.uid() and role = any(roles)
  );
$$;


-- ---------------------------------------------------------------------------
-- Listen & Kontakte
-- ---------------------------------------------------------------------------
create table lists (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references organizations(id) on delete cascade,
  name text not null,
  double_opt_in boolean not null default true,
  tracking_enabled boolean not null default true,     -- Öffnungs-/Klick-Tracking abschaltbar
  created_at timestamptz not null default now()
);
create index on lists (organization_id);

create table contacts (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references organizations(id) on delete cascade,
  email extensions.citext not null,
  first_name text,
  last_name text,
  status contact_status not null default 'pending',
  tags text[] not null default '{}',
  last_engaged_at timestamptz,                         -- für Bereinigungsvorschläge
  unsubscribed_at timestamptz,
  created_at timestamptz not null default now(),
  unique (organization_id, email)
);
create index on contacts (organization_id, status);

create table list_contacts (
  list_id uuid not null references lists(id) on delete cascade,
  contact_id uuid not null references contacts(id) on delete cascade,
  organization_id uuid not null references organizations(id) on delete cascade,
  added_at timestamptz not null default now(),
  primary key (list_id, contact_id)
);

-- Einwilligungsnachweis (Double-Opt-in)
create table consents (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references organizations(id) on delete cascade,
  contact_id uuid not null references contacts(id) on delete cascade,
  list_id uuid references lists(id) on delete set null,
  source text not null,                                -- z. B. 'form:<id>', 'import', 'api'
  consent_text text not null,                          -- Wortlaut zum Zeitpunkt der Anmeldung
  ip_address inet,
  user_agent text,
  token_hash text,                                     -- nur Hash des Bestätigungs-Tokens
  requested_at timestamptz not null default now(),
  confirmed_at timestamptz
);
create index on consents (organization_id, contact_id);

-- ---------------------------------------------------------------------------
-- Kampagnen & Ereignisse
-- ---------------------------------------------------------------------------
create table campaigns (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references organizations(id) on delete cascade,
  list_id uuid references lists(id) on delete set null,
  name text not null,
  subject text,
  preheader text,
  design jsonb,                                        -- Baukasten-Struktur
  html text,                                           -- gerendertes MJML-Ergebnis
  status campaign_status not null default 'draft',
  scheduled_at timestamptz,
  sent_at timestamptz,
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index on campaigns (organization_id, status);

create table email_events (
  id bigint generated always as identity primary key,
  organization_id uuid not null references organizations(id) on delete cascade,
  campaign_id uuid references campaigns(id) on delete cascade,
  contact_id uuid references contacts(id) on delete set null,
  type email_event_type not null,
  occurred_at timestamptz not null default now(),
  meta jsonb not null default '{}'
);
create index on email_events (organization_id, campaign_id, type);

-- ---------------------------------------------------------------------------
-- Audit-Log (Exporte, Löschungen, Admin-Aktionen) – nur lesbar, nie änderbar
-- ---------------------------------------------------------------------------
create table audit_log (
  id bigint generated always as identity primary key,
  organization_id uuid references organizations(id) on delete cascade,
  actor_id uuid references auth.users(id) on delete set null,
  action text not null,
  details jsonb not null default '{}',
  created_at timestamptz not null default now()
);
create index on audit_log (organization_id, created_at desc);

-- Organisation anlegen: Ersteller wird automatisch Owner, AVV-Zustimmung wird gespeichert
create or replace function create_organization(org_name text, accept_dpa boolean)
returns uuid language plpgsql security definer set search_path = public as $$
declare new_id uuid;
begin
  if auth.uid() is null then raise exception 'not authenticated'; end if;
  if not accept_dpa then raise exception 'AVV muss akzeptiert werden'; end if;
  insert into organizations (name, dpa_accepted_at) values (org_name, now()) returning id into new_id;
  insert into organization_members (organization_id, user_id, role) values (new_id, auth.uid(), 'owner');
  insert into audit_log (organization_id, actor_id, action, details)
    values (new_id, auth.uid(), 'organization.created', jsonb_build_object('dpa_accepted', true));
  return new_id;
end;
$$;

-- ---------------------------------------------------------------------------
-- Row-Level-Security
-- ---------------------------------------------------------------------------
alter table organizations enable row level security;
alter table organization_members enable row level security;
alter table lists enable row level security;
alter table contacts enable row level security;
alter table list_contacts enable row level security;
alter table consents enable row level security;
alter table campaigns enable row level security;
alter table email_events enable row level security;
alter table audit_log enable row level security;

-- Organisationen: Mitglieder lesen, Owner/Admin ändern Namen (Versandstatus nur serverseitig)
create policy org_select on organizations for select using (is_org_member(id));
create policy org_update on organizations for update
  using (has_org_role(id, array['owner','admin']::member_role[]));
revoke update on organizations from authenticated;
grant update (name) on organizations to authenticated;

-- Mitglieder: alle Mitglieder sehen das Team, nur Owner verwalten es
create policy members_select on organization_members for select using (is_org_member(organization_id));
create policy members_manage on organization_members for all
  using (has_org_role(organization_id, array['owner']::member_role[]))
  with check (has_org_role(organization_id, array['owner']::member_role[]));

-- Fachdaten: volle Rechte für Mitglieder der eigenen Organisation
create policy lists_all on lists for all
  using (is_org_member(organization_id)) with check (is_org_member(organization_id));
create policy contacts_all on contacts for all
  using (is_org_member(organization_id)) with check (is_org_member(organization_id));
create policy list_contacts_all on list_contacts for all
  using (is_org_member(organization_id)) with check (is_org_member(organization_id));
create policy campaigns_all on campaigns for all
  using (is_org_member(organization_id)) with check (is_org_member(organization_id));

-- Einwilligungen & Ereignisse: Mitglieder lesen nur; geschrieben wird serverseitig
create policy consents_select on consents for select using (is_org_member(organization_id));
create policy events_select on email_events for select using (is_org_member(organization_id));

-- Audit-Log: nur Owner/Admin lesen
create policy audit_select on audit_log for select
  using (has_org_role(organization_id, array['owner','admin']::member_role[]));

revoke execute on function create_organization(text, boolean) from public, anon;
grant execute on function create_organization(text, boolean) to authenticated;
