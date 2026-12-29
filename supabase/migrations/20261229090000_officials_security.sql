-- Officials' security (December 2026, Part 2).
-- 1. Officials accept an undertaking (confidentiality, proper use of data and money) before their role works.
-- 2. Administrators can require two-step sign-in (an authenticator app code) for every official.
-- Both are enforced here, in has_role(), so they hold whatever page or tool is used.
-- The plain "member" role is not affected.

-- 1. The undertaking is recorded with the other declarations -----------------------------------------
alter table public.member_declarations drop constraint member_declarations_kind_check;
alter table public.member_declarations add constraint member_declarations_kind_check
  check (kind in ('alumni_declaration', 'associate_declaration', 'code_of_conduct', 'privacy_policy', 'official_undertaking'));
create index member_declarations_kind_idx on public.member_declarations (person_id, kind, wording_version);

-- The wording officials must accept now. Raise it when the wording changes: everyone accepts again.
create or replace function public.official_undertaking_version()
returns text language sql immutable set search_path = ''
as $$ select 'v1'::text; $$;
grant execute on function public.official_undertaking_version() to anon, authenticated;

-- 2. The two-step switch (off until every official has set it up) -------------------------------------
insert into public.module_settings (module_key, enabled) values ('officials_two_step', false)
on conflict (module_key) do nothing;

-- The sign-in level of this session: aal2 once a two-step code has been entered.
create or replace function public.session_aal()
returns text language sql stable set search_path = ''
as $$ select coalesce(auth.jwt() ->> 'aal', 'aal1'); $$;
grant execute on function public.session_aal() to anon, authenticated;

-- True when the signed-in official may use their role now.
create or replace function public.official_ready()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
           select 1 from public.member_declarations d
           where d.person_id = public.current_person_id()
             and d.kind = 'official_undertaking'
             and d.wording_version = public.official_undertaking_version())
     and (public.session_aal() = 'aal2'
          or not coalesce((select enabled from public.module_settings where module_key = 'officials_two_step'), false));
$$;
revoke execute on function public.official_ready() from public, anon;
grant execute on function public.official_ready() to authenticated;

-- The single permission check, now with the officials' gate.
create or replace function public.has_role(role_key text, scope text default null, scope_ref uuid default null)
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.role_assignments ra
    join public.roles r on r.id = ra.role_id
    where ra.person_id = public.current_person_id()
      and r.key = role_key
      and ra.starts_on <= current_date
      and (ra.ends_on is null or ra.ends_on >= current_date)
      and (scope is null or ra.scope_type = scope)
      and (scope_ref is null or ra.scope_id = scope_ref)
  ) and (role_key = 'member' or public.official_ready());
$$;

-- Testers and officials may give feedback; officials only once they are ready.
create or replace function public.can_give_feedback()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select public.is_admin()
      or exists (select 1 from public.member_profiles mp where mp.person_id = public.current_person_id() and mp.is_tester)
      or (public.official_ready() and exists (
            select 1 from public.role_assignments ra join public.roles r on r.id = ra.role_id and r.key <> 'member'
            where ra.person_id = public.current_person_id()
              and ra.starts_on <= current_date and (ra.ends_on is null or ra.ends_on >= current_date)));
$$;

-- What the signed-in person still has to do before their official role works.
create or replace function public.my_official_status()
returns jsonb
language sql
stable
security definer
set search_path = ''
as $$
  with mine as (
    select r.name
    from public.role_assignments ra
    join public.roles r on r.id = ra.role_id and r.key <> 'member'
    where ra.person_id = public.current_person_id()
      and ra.starts_on <= current_date and (ra.ends_on is null or ra.ends_on >= current_date)
  )
  select jsonb_build_object(
    'is_official', exists (select 1 from mine),
    'roles', coalesce((select jsonb_agg(distinct name) from mine), '[]'),
    'undertaking_version', public.official_undertaking_version(),
    'undertaking_accepted', exists (
      select 1 from public.member_declarations d
      where d.person_id = public.current_person_id() and d.kind = 'official_undertaking'
        and d.wording_version = public.official_undertaking_version()),
    'two_step_required', coalesce((select enabled from public.module_settings where module_key = 'officials_two_step'), false),
    'aal', public.session_aal()
  );
$$;
revoke execute on function public.my_official_status() from public, anon;
grant execute on function public.my_official_status() to authenticated;

-- An official accepts the undertaking (only someone holding an official role can).
create or replace function public.accept_official_undertaking(p_version text)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_person uuid := public.current_person_id();
begin
  if v_person is null then
    raise exception 'Please sign in first';
  end if;
  if p_version is distinct from public.official_undertaking_version() then
    raise exception 'The undertaking has been updated. Please reload the page and read it again.';
  end if;
  if not exists (
    select 1 from public.role_assignments ra join public.roles r on r.id = ra.role_id and r.key <> 'member'
    where ra.person_id = v_person
      and ra.starts_on <= current_date and (ra.ends_on is null or ra.ends_on >= current_date)) then
    raise exception 'Only officials accept the undertaking';
  end if;
  if not exists (
    select 1 from public.member_declarations
    where person_id = v_person and kind = 'official_undertaking' and wording_version = p_version) then
    insert into public.member_declarations (person_id, kind, wording_version) values (v_person, 'official_undertaking', p_version);
    insert into public.audit_log (actor_person_id, action, entity_type, entity_id, after)
    values (v_person, 'official_undertaking.accept', 'persons', v_person, jsonb_build_object('wording_version', p_version));
  end if;
end;
$$;
revoke execute on function public.accept_official_undertaking(text) from public, anon;
grant execute on function public.accept_official_undertaking(text) to authenticated;

-- For administrators: every current official, whether they accepted the undertaking and set up two-step.
create or replace function public.officials_security_overview()
returns table (person_id uuid, full_name text, roles text, undertaking_accepted_at timestamptz, two_step_set_up boolean)
language sql
stable
security definer
set search_path = ''
as $$
  select p.id, p.full_name,
         string_agg(distinct r.name, ', ' order by r.name),
         (select max(d.accepted_at) from public.member_declarations d
           where d.person_id = p.id and d.kind = 'official_undertaking'
             and d.wording_version = public.official_undertaking_version()),
         exists (select 1 from auth.mfa_factors f where f.user_id = p.user_id and f.status = 'verified')
  from public.role_assignments ra
  join public.roles r on r.id = ra.role_id and r.key <> 'member'
  join public.persons p on p.id = ra.person_id
  where public.is_admin()
    and ra.starts_on <= current_date and (ra.ends_on is null or ra.ends_on >= current_date)
  group by p.id, p.full_name, p.user_id
  order by p.full_name;
$$;
revoke execute on function public.officials_security_overview() from public, anon;
grant execute on function public.officials_security_overview() to authenticated;

-- Only an administrator who has signed in with two-step may switch the requirement on, so the
-- person switching it on can't lock themselves out by mistake.
create or replace function public.guard_two_step_switch()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if new.module_key = 'officials_two_step' and new.enabled and not old.enabled
     and current_user = 'authenticated' and public.session_aal() <> 'aal2' then
    raise exception 'Set up two-step sign-in for your own account first, then switch it on for everyone.';
  end if;
  return new;
end;
$$;
create trigger module_settings_two_step_guard before update on public.module_settings
  for each row execute function public.guard_two_step_switch();

-- 3. The bursary fund (formerly "Keep a child in school") is paused until the committee sets its rules -----
-- Welfare already starts switched off. The cause is kept, with its history, and can be reopened.
update public.causes set lifecycle = 'draft' where slug = 'bursary-fund' and lifecycle in ('preparation', 'live');

-- 4. Security advisor clean-up: visitors (not signed in) can no longer run functions they never need --
-- Trigger functions run automatically when rows change; nobody calls them directly.
do $$
declare f record;
begin
  for f in
    select p.oid::regprocedure as sig
    from pg_proc p join pg_namespace n on n.oid = p.pronamespace
    where n.nspname = 'public' and p.prorettype = 'trigger'::regtype
  loop
    execute format('revoke execute on function %s from public, anon, authenticated', f.sig);
  end loop;
end;
$$;
-- Checks that only mean something for a signed-in member.
revoke execute on function public.can_confirm(uuid) from public, anon;
revoke execute on function public.can_handle_case(public.case_kind) from public, anon;
revoke execute on function public.can_see_contacts(uuid) from public, anon;
revoke execute on function public.confirmations_waiting() from public, anon;
revoke execute on function public.is_member() from public, anon;
revoke execute on function public.can_see_meetup(uuid) from public, anon;
revoke execute on function public.has_consent(uuid, public.consent_purpose) from public, anon;
revoke execute on function public.member_photo_visible(text) from public, anon;
