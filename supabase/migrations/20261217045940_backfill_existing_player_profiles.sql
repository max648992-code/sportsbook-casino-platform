-- Backfill player profiles for accounts created before the profile trigger was installed.
insert into public.profiles (user_id, phone, display_name, currency_id, created_at)
select
    u.id,
    u.phone,
    coalesce(u.raw_user_meta_data ->> 'display_name', ''),
    u.raw_user_meta_data ->> 'currencyId',
    coalesce(u.created_at, now())
from auth.users u
on conflict (user_id) do nothing;
