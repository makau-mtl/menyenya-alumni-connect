-- Membership categories and fees, as agreed by the Technical Committee (poll, December 2026).
-- Ordinary, Young and Life are former students; Associate and Honorary wait for the AGM to amend
-- the constitution, so they stay switched off. The life-stage levels are retired: fees now come
-- from the category only, and anyone may offer or ask for mentoring on their profile.

-- Categories ---------------------------------------------------------------------------------------
alter table public.member_categories
  add column is_alumni boolean not null default false,
  add column can_vote boolean not null default true,
  add column founding_contribution numeric(14, 2) not null default 0 check (founding_contribution >= 0),
  add column max_years_since_leaving int check (max_years_since_leaving > 0);

-- The internal keys stay ('alumnus' is Ordinary, 'friend' is Associate) so links and records keep working.
update public.member_categories set
  name = 'Ordinary member', is_alumni = true, can_vote = true,
  description = 'A former student of Menyenya SDA High School',
  fee_amount = 2000, fee_type = 'annual', founding_contribution = 1000, sort_order = 1,
  required_fields = '["year_left"]'
where key = 'alumnus';

insert into public.member_categories
  (key, name, description, required_fields, is_alumni, can_vote, fee_amount, fee_type, founding_contribution, max_years_since_leaving, sort_order, active)
values
  ('young', 'Young member', 'A former student who left Menyenya in the last five years', '["year_left"]',
   true, true, 500, 'annual', 500, 5, 2, true),
  ('life', 'Life member', 'A former student who pays once for life', '["year_left"]',
   true, true, 30000, 'one_off', 0, null, 3, true),
  ('honorary', 'Honorary member', 'Recognised by the association for service to the school', '[]',
   false, false, 0, 'none', 0, null, 5, false)
on conflict (key) do nothing;

update public.member_categories set
  name = 'Associate member', is_alumni = false, can_vote = false,
  description = 'A spouse or friend of the school (from the first AGM)',
  fee_amount = 1500, fee_type = 'annual', founding_contribution = 0, sort_order = 4, active = false
where key = 'friend';

-- Confirmation rules (switched off): treat the new alumni categories like Ordinary.
update public.module_settings
set config = config || jsonb_build_object('young', config -> 'alumnus', 'life', config -> 'alumnus')
where module_key = 'verification' and config ? 'alumnus';

-- Life-stage levels retired (kept for the record, never deleted).
update public.membership_levels set active = false;

-- Settings for fees and the founding 100 ------------------------------------------------------------
update public.module_settings set config = config || '{
  "founding_cap": 100,
  "founding_cap_raised": false,
  "renewal_opens": "10-01",
  "grace_until": "01-31",
  "voting_cutoff": "2027-02-28"
}'::jsonb
where module_key = 'membership_fees';

alter table public.member_profiles
  add column founding_member boolean not null default false,
  add column founding_since timestamptz;

-- Places left among the founding 100 (counts members whose founding contribution is paid).
create or replace function public.founding_places_left()
returns int
language sql
stable
security definer
set search_path = ''
as $$
  select greatest(0,
    coalesce((select (config ->> 'founding_cap')::int from public.module_settings where module_key = 'membership_fees'), 100)
    - (select count(*)::int from public.member_profiles where founding_member and not is_tester));
$$;
grant execute on function public.founding_places_left() to anon, authenticated;

-- Declarations accepted at registration -------------------------------------------------------------
create table public.member_declarations (
  id uuid primary key default gen_random_uuid(),
  person_id uuid not null references public.persons (id),
  kind text not null check (kind in ('alumni_declaration', 'associate_declaration', 'code_of_conduct', 'privacy_policy')),
  wording_version text not null,
  accepted_at timestamptz not null default now()
);
create index member_declarations_person_idx on public.member_declarations (person_id);
alter table public.member_declarations enable row level security;
-- Written only by complete_registration (security definer); members see their own, administrators all.
create policy "own declarations readable" on public.member_declarations for select to authenticated
  using (person_id = public.current_person_id() or public.is_admin());

create or replace function public.complete_registration(p jsonb)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_uid uuid := auth.uid();
  v_email text;
  v_person uuid;
  v_name text := trim(regexp_replace(coalesce(p ->> 'full_name', ''), '\s+', ' ', 'g'));
  v_phone text := regexp_replace(coalesce(p ->> 'phone', ''), '[\s\-().]', '', 'g');
  v_country text := upper(coalesce(nullif(p ->> 'phone_country', ''), 'KE'));
  v_whatsapp boolean := coalesce((p ->> 'phone_whatsapp')::boolean, true);
  v_category public.member_categories%rowtype;
  v_level public.membership_levels%rowtype;
  v_cohort uuid;
  v_year_left int;
  v_admission int;
  v_county text := p ->> 'county';
  v_cluster uuid;
  v_relationship text := nullif(trim(coalesce(p ->> 'relationship', '')), '');
  v_occupation public.occupation_status;
  v_invite public.invite_links%rowtype;
  v_profile uuid;
  v_fee numeric(14, 2) := 0;
  v_fee_type public.fee_type := 'none';
  v_dues_ref text;
  v_purpose text;
  v_consents jsonb := coalesce(p -> 'consents', '{}');
  v_other uuid;
  v_decl jsonb := coalesce(p -> 'declarations', '{}');
  v_founding numeric(14, 2) := 0;
  v_founding_ref text;
begin
  if v_uid is null then
    raise exception 'Please sign in first' using errcode = '42501';
  end if;
  -- Closed to the public, except for administrators and people using an active testers' link.
  if not coalesce((select enabled from public.module_settings where module_key = 'registration'), false)
     and not public.is_admin()
     and not exists (select 1 from public.invite_links where token = nullif(p ->> 'invite', '') and active and tester) then
    raise exception 'Registration is not open yet' using errcode = '22023';
  end if;
  select public.normalize_email(email) into v_email from auth.users where id = v_uid and email_confirmed_at is not null;
  if v_email is null then
    raise exception 'Your email address is not confirmed yet' using errcode = '22023';
  end if;

  -- Validate everything before writing anything.
  if length(v_name) < 3 or length(v_name) > 120 or v_name !~ '\s' then
    raise exception 'Enter your full name (first and last name)' using errcode = '22023';
  end if;
  if v_country !~ '^[A-Z]{2}$' then
    raise exception 'Choose the country of your phone number' using errcode = '22023';
  end if;
  if v_country = 'KE' then
    v_phone := public.normalize_phone(v_phone);
    if v_phone is null or v_phone !~ '^\+254[17]\d{8}$' then
      raise exception 'Enter a valid Kenyan phone number, for example 0712 345 678' using errcode = '22023';
    end if;
  elsif v_phone !~ '^\+[1-9]\d{7,14}$' then
    raise exception 'Enter a valid phone number with its country code' using errcode = '22023';
  end if;

  select * into v_category from public.member_categories where key = p ->> 'category' and active;
  if v_category.id is null then
    raise exception 'Choose your membership category' using errcode = '22023';
  end if;

  if v_category.is_alumni then
    v_year_left := nullif(p ->> 'year_left', '')::int;
    select id into v_cohort from public.cohorts where year_left = v_year_left;
    if v_cohort is null then
      raise exception 'Choose the year you left Menyenya' using errcode = '22023';
    end if;
    v_admission := nullif(p ->> 'admission_year', '')::int;
    if v_admission is not null and (v_admission > v_year_left or v_admission < v_year_left - 8) then
      raise exception 'Check the year you joined Menyenya' using errcode = '22023';
    end if;
    -- Young membership: only for those who left school within the set number of years.
    if v_category.max_years_since_leaving is not null
       and v_year_left < extract(year from now())::int - v_category.max_years_since_leaving then
      raise exception 'Young membership is for alumni who left Menyenya in the last % years. Please choose Ordinary.',
        v_category.max_years_since_leaving using errcode = '22023';
    end if;
    begin
      v_occupation := (p ->> 'occupation_status')::public.occupation_status;
    exception when others then
      raise exception 'Say what you do now' using errcode = '22023';
    end;
    if v_occupation is null then
      raise exception 'Say what you do now' using errcode = '22023';
    end if;
  else
    if v_relationship is null or length(v_relationship) > 80 then
      raise exception 'Say how you are connected to the school' using errcode = '22023';
    end if;
  end if;

  if not exists (select 1 from public.counties where name = v_county and active) then
    raise exception 'Choose your county' using errcode = '22023';
  end if;
  select id into v_cluster from public.clusters where name = p ->> 'region' and active;
  if v_cluster is null then
    raise exception 'Choose your region' using errcode = '22023';
  end if;

  if coalesce((v_decl ->> 'declaration')::boolean, false) is not true then
    raise exception 'Please confirm the membership declaration' using errcode = '22023';
  end if;
  if coalesce((v_decl ->> 'code_of_conduct')::boolean, false) is not true then
    raise exception 'Please accept the code of conduct' using errcode = '22023';
  end if;
  if coalesce((v_decl ->> 'privacy')::boolean, false) is not true then
    raise exception 'Please confirm you have read the privacy policy' using errcode = '22023';
  end if;
  if coalesce((v_consents ->> 'membership_data')::boolean, false) is not true then
    raise exception 'Please agree to the association keeping your membership details' using errcode = '22023';
  end if;

  if nullif(p ->> 'invite', '') is not null then
    select * into v_invite from public.invite_links where token = p ->> 'invite' and active;
  end if;

  -- The person: already linked, or the record with this verified email (e.g. a donor), or new.
  select id into v_person from public.persons where user_id = v_uid;
  if v_person is null then
    select pc.person_id into v_person
    from public.person_contacts pc join public.persons pp on pp.id = pc.person_id
    where pc.kind = 'email' and pc.value = v_email and pp.user_id is null and pp.status = 'active'
    order by pc.created_at limit 1;
    if v_person is not null then
      update public.persons set user_id = v_uid where id = v_person;
    end if;
  end if;
  if v_person is not null and exists (select 1 from public.member_profiles where person_id = v_person) then
    raise exception 'You are already registered' using errcode = '22023';
  end if;
  if v_person is null then
    insert into public.persons (full_name, user_id) values (v_name, v_uid) returning id into v_person;
  else
    update public.persons set full_name = v_name where id = v_person;
  end if;

  -- Contacts. A phone or email that belongs to someone else is flagged for a person to check.
  insert into public.person_contacts (person_id, kind, value, is_primary, verified_at)
  values (v_person, 'email', v_email,
          not exists (select 1 from public.person_contacts where person_id = v_person and kind = 'email' and is_primary), now())
  on conflict (person_id, kind, value) do update set verified_at = coalesce(public.person_contacts.verified_at, now());

  insert into public.person_contacts (person_id, kind, value, is_primary, is_whatsapp, country)
  values (v_person, 'phone', v_phone,
          not exists (select 1 from public.person_contacts where person_id = v_person and kind = 'phone' and is_primary),
          v_whatsapp, v_country)
  on conflict (person_id, kind, value) do update set is_whatsapp = excluded.is_whatsapp, country = excluded.country;

  for v_other in
    select distinct pc.person_id from public.person_contacts pc
    where pc.person_id <> v_person and ((pc.kind = 'phone' and pc.value = v_phone) or (pc.kind = 'email' and pc.value = v_email))
  loop
    insert into public.duplicate_flags (person_a_id, person_b_id, reason)
    select v_person, v_other, case when exists (
      select 1 from public.person_contacts where person_id = v_other and kind = 'phone' and value = v_phone)
      then 'same_phone' else 'same_email' end
    on conflict do nothing;
  end loop;

  if v_cohort is not null then
    for v_other in
      select mp.person_id from public.member_profiles mp join public.persons pp on pp.id = mp.person_id
      where mp.cohort_id = v_cohort and lower(pp.full_name) = lower(v_name) and mp.person_id <> v_person
    loop
      insert into public.duplicate_flags (person_a_id, person_b_id, reason)
      values (v_person, v_other, 'same_name_cohort') on conflict do nothing;
    end loop;
  end if;

  insert into public.member_profiles (
    person_id, category_id, level_id, cohort_id, admission_year, year_left, class_or_stream,
    relationship_to_school, home_county, cluster_id, occupation_status, membership_status,
    invited_by_person_id, registration_source, registered_at, directory_visibility, is_tester
  ) values (
    v_person, v_category.id, v_level.id, v_cohort, v_admission, v_year_left,
    nullif(left(trim(coalesce(p ->> 'class_or_stream', '')), 60), ''),
    v_relationship, v_county, v_cluster, v_occupation, 'registered',
    v_invite.inviter_person_id, case when v_invite.id is not null then 'invite' else 'web' end, now(),
    '{"photo": "members", "headline": "members", "profession": "members", "cohort": "members", "region": "members"}',
    coalesce(v_invite.tester, false)
  ) returning id into v_profile;

  insert into public.member_declarations (person_id, kind, wording_version) values
    (v_person, case when v_category.is_alumni then 'alumni_declaration' else 'associate_declaration' end, 'v1'),
    (v_person, 'code_of_conduct', 'v1'),
    (v_person, 'privacy_policy', 'v2');

  foreach v_purpose in array array['membership_data', 'email_updates', 'whatsapp_updates', 'directory_listing', 'public_profile'] loop
    insert into public.consents (person_id, purpose, granted, wording_version)
    values (v_person, v_purpose::public.consent_purpose, coalesce((v_consents ->> v_purpose)::boolean, false), 'v1');
  end loop;

  -- Fees, when switched on: the category's fee, plus the founding contribution while places remain.
  if coalesce((select enabled from public.module_settings where module_key = 'membership_fees'), false) then
    v_fee := v_category.fee_amount; v_fee_type := v_category.fee_type;
    if v_fee > 0 and v_fee_type <> 'none' then
      v_dues_ref := 'MSA-M-' || extract(year from now())::int || '-' || lpad(nextval('public.dues_ref_seq')::text, 6, '0');
      insert into public.membership_dues (person_id, amount, fee_type, reference, due_for)
      values (v_person, v_fee, v_fee_type, v_dues_ref,
              case when v_fee_type = 'annual' then extract(year from now())::text else 'Life membership' end);
    end if;
    if v_category.founding_contribution > 0 and public.founding_places_left() > 0 then
      v_founding := v_category.founding_contribution;
      v_founding_ref := 'MSA-F-' || extract(year from now())::int || '-' || lpad(nextval('public.dues_ref_seq')::text, 6, '0');
      insert into public.membership_dues (person_id, amount, fee_type, reference, due_for)
      values (v_person, v_founding, 'one_off', v_founding_ref, 'Founding contribution');
    end if;
  end if;

  insert into public.notifications (person_id, to_address, template_key, payload)
  values (v_person, v_email, 'registration_welcome',
          jsonb_build_object('first_name', split_part(v_name, ' ', 1), 'dues_reference', v_dues_ref, 'dues_amount', nullif(v_fee, 0)));

  return jsonb_build_object(
    'person_id', v_person,
    'dues_reference', v_dues_ref,
    'dues_amount', case when v_dues_ref is null then null else v_fee end,
    'dues_type', case when v_dues_ref is null then null else v_fee_type end,
    'founding_reference', v_founding_ref,
    'founding_amount', case when v_founding_ref is null then null else v_founding end
  );
end;
$$;

revoke execute on function public.complete_registration(jsonb) from public, anon;
grant execute on function public.complete_registration(jsonb) to authenticated;

-- cohort_page: count every former-student category (Ordinary, Young, Life) as alumni.
create or replace function public.cohort_page(p_year int)
returns jsonb language plpgsql stable security definer set search_path = ''
as $$
declare
  v_cohort public.cohorts%rowtype;
  v_me uuid := public.current_person_id();
  v_mine boolean;
  v_result jsonb;
begin
  if not (public.is_member() or public.is_admin()) then
    return null;
  end if;
  select * into v_cohort from public.cohorts where year_left = p_year;
  if v_cohort.id is null then
    return null;
  end if;
  v_mine := exists (select 1 from public.member_profiles where person_id = v_me and cohort_id = v_cohort.id);

  with m as (
    select mp.person_id, mp.year_left from public.member_profiles mp
    join public.persons p on p.id = mp.person_id and p.status = 'active'
    join public.member_categories mc on mc.id = mp.category_id and mc.is_alumni
    where mp.membership_status <> 'terminated' and mp.year_left is not null
  ),
  ranks as (select year_left, count(*) as n, rank() over (order by count(*) desc) as r from m group by year_left)
  select jsonb_build_object(
    'year', v_cohort.year_left,
    'mine', v_mine,
    'can_edit', public.is_admin() or public.has_role('cohort_rep', 'cohort', v_cohort.id),
    'members', coalesce((select n from ranks where year_left = p_year), 0),
    'rank', (select r from ranks where year_left = p_year),
    'cohorts_ranked', (select count(*) from ranks),
    'welcome', coalesce((select welcome from public.class_groups where cohort_id = v_cohort.id), ''),
    'whatsapp_url', case when v_mine or public.is_admin() then (select whatsapp_url from public.class_groups where cohort_id = v_cohort.id) end,
    'reps', coalesce((
      select jsonb_agg(jsonb_build_object('person_id', p.id, 'name', p.full_name, 'photo_path', mp.photo_path,
                                          'starts_on', ra.starts_on, 'ends_on', ra.ends_on) order by ra.starts_on)
      from public.role_assignments ra
      join public.roles r on r.id = ra.role_id and r.key = 'cohort_rep'
      join public.persons p on p.id = ra.person_id and p.status = 'active'
      left join public.member_profiles mp on mp.person_id = p.id
      where ra.scope_type = 'cohort' and ra.scope_id = v_cohort.id
        and ra.starts_on <= current_date and (ra.ends_on is null or ra.ends_on >= current_date)), '[]'),
    'meetups', coalesce((
      select jsonb_agg(jsonb_build_object('id', mt.id, 'title', mt.title, 'place', mt.place, 'happens_on', mt.happens_on,
                                          'time_note', mt.time_note, 'organiser', p.full_name,
                                          'going', (select count(*) from public.meetup_responses r where r.meetup_id = mt.id and r.going)) order by mt.happens_on)
      from public.meetups mt join public.persons p on p.id = mt.organiser_id
      where mt.status = 'open' and mt.happens_on >= current_date and mt.audience = 'class' and mt.cohort_id = v_cohort.id
        and (v_mine or public.is_admin())), '[]')
  ) into v_result;
  return v_result;
end;
$$;

-- community_breakdown: count every former-student category (Ordinary, Young, Life) as alumni.
create or replace function public.community_breakdown()
returns jsonb language sql stable security definer set search_path = ''
as $$
  with m as (
    select mp.*, case when mc.is_alumni then 'alumnus' else 'friend' end as category, cl.name as region
    from public.member_profiles mp
    join public.persons p on p.id = mp.person_id and p.status = 'active'
    join public.member_categories mc on mc.id = mp.category_id
    left join public.clusters cl on cl.id = mp.cluster_id
    where mp.membership_status <> 'terminated'
  )
  select case when public.is_member() or public.is_admin() then jsonb_build_object(
    'classes', coalesce((select jsonb_agg(jsonb_build_object('year', year_left, 'count', n) order by year_left desc)
                         from (select year_left, count(*) as n from m where category = 'alumnus' and year_left is not null group by year_left) x), '[]'),
    'regions', coalesce((select jsonb_agg(jsonb_build_object('name', region, 'count', n) order by n desc)
                         from (select region, count(*) as n from m where region is not null group by region) x), '[]'),
    'decades', coalesce((select jsonb_agg(jsonb_build_object('decade', d, 'count', n) order by d)
                         from (select (year_left / 10) * 10 as d, count(*) as n from m where category = 'alumnus' and year_left is not null group by 1) x), '[]'),
    'joined_by_month', coalesce((select jsonb_agg(jsonb_build_object('month', to_char(mo, 'YYYY-MM'), 'count', n) order by mo)
                                 from (select date_trunc('month', registered_at) as mo, count(*) as n from m where registered_at is not null
                                       group by 1 order by 1 desc limit 12) x), '[]'),
    'female', (select case when count(*) >= 5 then count(*) end from m where gender = 'female'),
    'male', (select case when count(*) >= 5 then count(*) end from m where gender = 'male'),
    'gender_answered', (select count(*) from m where gender in ('female', 'male')),
    'alumni', (select count(*) from m where category = 'alumnus'),
    'friends', (select count(*) from m where category = 'friend'),
    'total', (select count(*) from m)
  ) end;
$$;

-- dashboard_stats: count every former-student category (Ordinary, Young, Life) as alumni.
create or replace function public.dashboard_stats()
returns jsonb language plpgsql stable security definer set search_path = ''
as $$
declare
  v_me uuid := public.current_person_id();
  v_mine public.member_profiles%rowtype;
  v_result jsonb;
begin
  if not public.is_member() then
    return null;
  end if;
  select * into v_mine from public.member_profiles where person_id = v_me;

  with m as (
    select mp.*, case when mc.is_alumni then 'alumnus' else 'friend' end as category, cl.name as region
    from public.member_profiles mp
    join public.persons p on p.id = mp.person_id and p.status = 'active'
    join public.member_categories mc on mc.id = mp.category_id
    left join public.clusters cl on cl.id = mp.cluster_id
    where mp.membership_status <> 'terminated'
  ),
  classes as (
    select year_left, count(*) as n, rank() over (order by count(*) desc) as r
    from m where category = 'alumnus' and year_left is not null group by year_left
  ),
  g as (select gender, count(*) as n from m where gender in ('female', 'male') group by gender)
  select jsonb_build_object(
    'total', (select count(*) from m),
    'alumni', (select count(*) from m where category = 'alumnus'),
    'friends', (select count(*) from m where category = 'friend'),
    'classes_represented', (select count(*) from classes),
    'my_class', v_mine.year_left,
    'my_class_count', (select n from classes where year_left = v_mine.year_left),
    'my_class_rank', (select r from classes where year_left = v_mine.year_left),
    'my_region', (select name from public.clusters where id = v_mine.cluster_id),
    'my_region_count', (select count(*) from m where cluster_id = v_mine.cluster_id),
    'regions', coalesce((select jsonb_agg(jsonb_build_object('name', region, 'count', case when n >= 5 then n end) order by n desc)
                         from (select region, count(*) as n from m where region is not null group by region) x), '[]'),
    'top_classes', coalesce((select jsonb_agg(jsonb_build_object('year', year_left, 'count', n) order by n desc, year_left)
                             from (select * from classes order by n desc, year_left limit 5) x), '[]'),
    'female', (select case when n >= 5 then n end from g where gender = 'female'),
    'male', (select case when n >= 5 then n end from g where gender = 'male'),
    'gender_answered', (select coalesce(sum(n), 0) from g),
    'sponsors', (select count(*) from public.supporters where kind = 'sponsor' and status = 'published'),
    'partners', (select count(*) from public.supporters where kind = 'partner' and status = 'published'),
    'live_causes', (select count(*) from public.causes where lifecycle in ('live', 'construction', 'preparation'))
  ) into v_result;
  return v_result;
end;
$$;

-- public_figures: count every former-student category (Ordinary, Young, Life) as alumni.
create or replace function public.public_figures()
returns jsonb language sql stable security definer set search_path = ''
as $$
  with m as (
    select mp.year_left, mp.cluster_id, case when mc.is_alumni then 'alumnus' else 'friend' end as category
    from public.member_profiles mp
    join public.persons p on p.id = mp.person_id and p.status = 'active'
    join public.member_categories mc on mc.id = mp.category_id
    where mp.membership_status <> 'terminated'
  ),
  s as (select * from public.school_stats order by as_of desc, created_at desc limit 1),
  f as (select * from public.school_stats where annual_fee_kes is not null or term_fee_kes is not null order by as_of desc, created_at desc limit 1),
  n as (select * from public.school_stats where needy_admitted_per_year is not null order by as_of desc, created_at desc limit 1)
  select jsonb_build_object(
    'members', (select count(*) from m),
    'alumni', (select count(*) from m where category = 'alumnus'),
    'friends', (select count(*) from m where category = 'friend'),
    'classes', (select count(distinct year_left) from m where category = 'alumnus' and year_left is not null),
    'regions', (select count(distinct cluster_id) from m where cluster_id is not null),
    'students', (select students from s),
    'needy_students', (select needy_students from s),
    'supported_by_alumni', (select supported_by_alumni from s),
    'school_as_of', (select as_of from s),
    'fees_year', (select fees_year from f),
    'term_fee_kes', (select term_fee_kes from f),
    'annual_fee_kes', (select annual_fee_kes from f),
    'needy_admitted_per_year', (select needy_admitted_per_year from n)
  );
$$;
