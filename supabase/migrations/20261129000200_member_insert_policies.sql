-- Mitglieder dürfen Einwilligungsnachweise (Import/manuell) und Audit-Einträge anlegen,
-- aber nie ändern oder löschen. Audit-Einträge nur im eigenen Namen.
create policy consents_insert on consents for insert
  with check (private.is_org_member(organization_id) and source in ('import', 'manual'));

create policy audit_insert on audit_log for insert
  with check (private.is_org_member(organization_id) and actor_id = auth.uid());
