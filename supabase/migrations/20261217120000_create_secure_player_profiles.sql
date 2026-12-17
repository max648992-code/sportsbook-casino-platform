-- NANGAI VIP private player profile records.
-- This migration deliberately excludes wallet balances, payments, and bets.
create table if not exists public.profiles (
    user_id uuid primary key references auth.users(id) on delete cascade,
    phone text,
    display_name text not null default '',
    avatar_url text,
    currency_id text,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

revoke all on table public.profiles from anon, authenticated;
grant select on table public.profiles to authenticated;
grant update (display_name, avatar_url) on table public.profiles to authenticated;

drop policy if exists "Players can read their own profile" on public.profiles;
create policy "Players can read their own profile"
    on public.profiles for select
    to authenticated
    using ((select auth.uid()) = user_id);

drop policy if exists "Players can update their own profile" on public.profiles;
create policy "Players can update their own profile"
    on public.profiles for update
    to authenticated
    using ((select auth.uid()) = user_id)
    with check ((select auth.uid()) = user_id);

create or replace function public.create_profile_for_new_auth_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
    insert into public.profiles (user_id, phone, display_name, currency_id)
    values (
        new.id,
        new.phone,
        coalesce(new.raw_user_meta_data ->> 'display_name', ''),
        new.raw_user_meta_data ->> 'currencyId'
    )
    on conflict (user_id) do update
    set phone = excluded.phone;
    return new;
end;
$$;

revoke execute on function public.create_profile_for_new_auth_user() from public, anon, authenticated;

drop trigger if exists on_auth_user_created_create_profile on auth.users;
create trigger on_auth_user_created_create_profile
    after insert on auth.users
    for each row execute function public.create_profile_for_new_auth_user();

create or replace function public.set_profile_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
    new.updated_at = now();
    return new;
end;
$$;

revoke execute on function public.set_profile_updated_at() from public, anon, authenticated;

drop trigger if exists set_profiles_updated_at on public.profiles;
create trigger set_profiles_updated_at
    before update on public.profiles
    for each row execute function public.set_profile_updated_at();

-- Backfill users who existed before the profile trigger was installed.
insert into public.profiles (user_id, phone, display_name, currency_id, created_at)
select
    u.id,
    u.phone,
    coalesce(u.raw_user_meta_data ->> 'display_name', ''),
    u.raw_user_meta_data ->> 'currencyId',
    coalesce(u.created_at, now())
from auth.users u
on conflict (user_id) do nothing;
