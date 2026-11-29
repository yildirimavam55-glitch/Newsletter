-- Zwei-Faktor-Anmeldung (Passwort + E-Mail-Code) – in der Datenbank durchgesetzt,
-- damit auch direkte API-Aufrufe ohne zweiten Faktor keine Kundendaten sehen.
--
-- Ablauf: 1) Anmeldung mit Passwort (JWT amr = password) → Eintrag in auth_password_checks
--         2) Code per E-Mail bestätigen (neue Sitzung, amr = otp)
--         Zugriff nur, wenn die OTP-Anmeldung höchstens 15 Minuten nach einer Passwortprüfung
--         desselben Nutzers erfolgte. Nur Passwort oder nur E-Mail-Zugang reicht nicht.

create table public.auth_password_checks (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  checked_at timestamptz not null default now()
);
create index on public.auth_password_checks (user_id, checked_at desc);
alter table public.auth_password_checks enable row level security;

-- Eintrag nur mit einer frischen Passwort-Sitzung und nur für sich selbst
create policy password_check_insert on public.auth_password_checks for insert to authenticated
  with check (
    user_id = auth.uid()
    and coalesce(auth.jwt() -> 'amr', '[]'::jsonb) @> '[{"method":"password"}]'::jsonb
    and checked_at > now() - interval '1 minute'
  );

create or replace function private.second_factor_ok()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (
    select 1
    from jsonb_array_elements(coalesce(auth.jwt() -> 'amr', '[]'::jsonb)) as e
    join public.auth_password_checks c on c.user_id = auth.uid()
    where e ->> 'method' in ('otp', 'magiclink')
      and c.checked_at between to_timestamp((e ->> 'timestamp')::bigint) - interval '15 minutes'
                           and to_timestamp((e ->> 'timestamp')::bigint) + interval '1 minute'
  );
$$;
revoke execute on function private.second_factor_ok() from public, anon;
grant execute on function private.second_factor_ok() to authenticated;

-- Für die App: prüfen, ob die aktuelle Sitzung beide Faktoren hat
create or replace function public.session_second_factor_ok()
returns boolean language sql stable security invoker set search_path = public as $$
  select private.second_factor_ok();
$$;
revoke execute on function public.session_second_factor_ok() from public, anon;
grant execute on function public.session_second_factor_ok() to authenticated;

-- Mitgliedschaft zählt nur mit zweitem Faktor → alle RLS-Policies erben die Prüfung
create or replace function private.is_org_member(org uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select private.second_factor_ok() and exists (
    select 1 from organization_members
    where organization_id = org and user_id = auth.uid()
  );
$$;

create or replace function private.has_org_role(org uuid, roles member_role[])
returns boolean language sql stable security definer set search_path = public as $$
  select private.second_factor_ok() and exists (
    select 1 from organization_members
    where organization_id = org and user_id = auth.uid() and role = any(roles)
  );
$$;

-- Eigene Mitgliedschaften sehen (für die App-Navigation) ebenfalls nur mit zweitem Faktor
drop policy if exists members_select on organization_members;
create policy members_select on organization_members for select
  using (private.is_org_member(organization_id));

-- Testphase: 14 Tage Pro ab Anlage der Firma
alter table organizations alter column plan set default 'trial';
alter table organizations add column trial_ends_at timestamptz not null default (now() + interval '14 days');

create or replace function create_organization(org_name text, accept_dpa boolean)
returns uuid language plpgsql security definer set search_path = public as $$
declare new_id uuid;
begin
  if auth.uid() is null then raise exception 'not authenticated'; end if;
  if not private.second_factor_ok() then raise exception 'second factor required'; end if;
  if not accept_dpa then raise exception 'AVV muss akzeptiert werden'; end if;
  -- Eine Testphase pro Nutzer
  if exists (select 1 from organization_members where user_id = auth.uid()) then
    raise exception 'Organisation existiert bereits';
  end if;
  insert into organizations (name, dpa_accepted_at) values (org_name, now()) returning id into new_id;
  insert into organization_members (organization_id, user_id, role) values (new_id, auth.uid(), 'owner');
  insert into audit_log (organization_id, actor_id, action, details)
    values (new_id, auth.uid(), 'organization.created', jsonb_build_object('dpa_accepted', true, 'plan', 'trial'));
  return new_id;
end;
$$;
