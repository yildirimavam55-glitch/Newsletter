-- RLS-Hilfsfunktionen aus dem öffentlichen API-Schema in ein privates Schema verschieben,
-- damit sie nicht über /rest/v1/rpc aufrufbar sind (Supabase Security Advisor).
create schema if not exists private;
revoke all on schema private from public, anon;
grant usage on schema private to authenticated;

alter function public.is_org_member(uuid) set schema private;
alter function public.has_org_role(uuid, public.member_role[]) set schema private;

revoke execute on function private.is_org_member(uuid) from public, anon;
revoke execute on function private.has_org_role(uuid, public.member_role[]) from public, anon;
grant execute on function private.is_org_member(uuid) to authenticated;
grant execute on function private.has_org_role(uuid, public.member_role[]) to authenticated;
